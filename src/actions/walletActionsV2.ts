"use server";

import { createClient } from "@/utils/supabase/server";
import { createClient as createClientAdmin } from "@supabase/supabase-js";
// Add necessary imports for Raydium (Serum DEX dependency)
import { decryptPrivateKey, encryptPrivateKey, generateSolanaWallet } from "@/utils/usdc/wallet";
import { createAssociatedTokenAccountInstruction, createTransferCheckedInstruction, getAccount, getAssociatedTokenAddress } from '@solana/spl-token';
import { Connection, Keypair, PublicKey, sendAndConfirmTransaction, SystemProgram, Transaction, VersionedTransaction } from '@solana/web3.js';
import { z } from "zod";
// Existing constants
const SOLANA_RPC_URL = process.env.NODE_ENV === "development" ? "https://api.devnet.solana.com" : "https://api.mainnet-beta.solana.com";
const USDC_MINT_ADDRESS = process.env.NODE_ENV === "development" 
  ? "4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU" // Devnet USDC
  : "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"; // Mainnet USDC
const SOL_MINT_ADDRESS = "So11111111111111111111111111111111111111112";

// New constants for SOL management
const MINIMUM_SOL_BALANCE = 0.01; // Minimum SOL needed for transactions
const INITIAL_SOL_FUNDING = 0.05; // Initial SOL amount for new wallets
const SOLANA_LAMPORTS_PER_SOL = 1_000_000_000; // 1 SOL = 1 billion lamports
const USDC_DECIMALS = 1_000_000; // USDC has 6 decimals


// Helper function to get SOL balance
const connection = new Connection(SOLANA_RPC_URL);


// Define the fee percentage (0.5% is a reasonable starting point)
const TRANSACTION_FEE_PERCENTAGE = 0.005; // 0.5%
// Define minimum fee in USDC (to ensure fees cover at least the Solana transaction costs)
const MINIMUM_FEE_USDC = 0.01; // 1 cent minimum fee



export const getSolBalanceV2 = async (walletAddress: string): Promise<number> => {
    const connection = new Connection(SOLANA_RPC_URL);
    const balance = await connection.getBalance(new PublicKey(walletAddress));
    return balance / SOLANA_LAMPORTS_PER_SOL;
};


/**
 * Calculate the platform fee for a transaction
 * @param amount The transaction amount in USDC
 * @returns The fee amount in USDC
 */
function calculateTransactionFee(amount: number): number {
  const percentageFee = amount * TRANSACTION_FEE_PERCENTAGE;
  return Math.max(percentageFee, MINIMUM_FEE_USDC);
}


// Jupiter V6 API base URL
const JUPITER_API = 'https://quote-api.jup.ag/v6';

async function swapOnDEX(
  walletAddress: string,
  amount: number,
  fromToken: string,
  toToken: string
): Promise<number> {
  try {
    const supabase = await createClient();

     const { data: walletData } = await supabase
        .from("user_wallets")
        .select("encrypted_private_key")
        .eq("solana_address", walletAddress)
        .single();

    if (!walletData) {
      throw new Error("Wallet not found");
    }

    const privateKeyBytes = decryptPrivateKey(walletData.encrypted_private_key);
    const userKeypair = Keypair.fromSecretKey(new Uint8Array(privateKeyBytes));

    // Step 1: Get a quote from Jupiter using fetch
    const quoteParams = new URLSearchParams({
      inputMint: fromToken === 'USDC' ? USDC_MINT_ADDRESS : SOL_MINT_ADDRESS,
      outputMint: toToken === 'SOL' ? SOL_MINT_ADDRESS : USDC_MINT_ADDRESS,
      amount: Math.floor(amount * 10 ** 6).toString(), // USDC has 6 decimals, ensure integer
      slippageBps: '50', // 0.5% slippage tolerance (adjust as needed)
    });

    const quoteResponse = await fetch(`${JUPITER_API}/quote?${quoteParams.toString()}`);
    if (!quoteResponse.ok) {
      throw new Error(`Quote request failed: ${quoteResponse.statusText}`);
    }
    const quote = await quoteResponse.json();
    const outAmount = quote.outAmount / 10 ** 9; // SOL has 9 decimals

    // Step 2: Get the swap transaction using fetch
    const swapResponse = await fetch(`${JUPITER_API}/swap`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        quoteResponse: quote,
        userPublicKey: userKeypair.publicKey.toString(),
        wrapAndUnwrapSol: true, // Automatically handle SOL wrapping/unwrapping
        dynamicComputeUnitLimit: true, // Optimize compute units
        prioritizationFeeLamports: 10000, // Small priority fee for faster processing
      }),
    });

    if (!swapResponse.ok) {
      throw new Error(`Swap request failed: ${swapResponse.statusText}`);
    }
    const swapData = await swapResponse.json();
    const swapTransactionBuf = Buffer.from(swapData.swapTransaction, 'base64');
    const transaction = VersionedTransaction.deserialize(swapTransactionBuf);

    // Step 3: Sign and send the transaction
    transaction.sign([userKeypair]);
    const rawTransaction = transaction.serialize();
    const signature = await connection.sendRawTransaction(rawTransaction, {
      skipPreflight: true,
      maxRetries: 2,
    });

    // Confirm the transaction
    const latestBlockhash = await connection.getLatestBlockhash();
    await connection.confirmTransaction({
      signature,
      blockhash: latestBlockhash.blockhash,
      lastValidBlockHeight: latestBlockhash.lastValidBlockHeight,
    });

    console.log(`Swap completed: ${signature}`);
    return outAmount; // Return the amount of SOL received
  } catch (error) {
    console.error('Swap failed:', error instanceof Error ? error.message : String(error));
    throw new Error('Failed to execute swap on Jupiter');
  }
}
/**
 * Transfers SOL from the platform fee wallet to a specified wallet address
 * @param recipientAddress The wallet address to receive SOL
 * @param amount The amount of SOL to transfer
 * @returns Object containing success status and transaction ID if successful
 */
async function transferSolFromFeeWallet(
  recipientAddress: string,
  amount: number
): Promise<{ success: boolean; txid?: string; message?: string }> {
  try {
    const supabaseAdmin = createClientAdmin(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { data: feeWallet, error: feeWalletError } = await supabaseAdmin
      .from("platform_wallets")
      .select("solana_address, encrypted_private_key")
      .eq("wallet_type", "fees")
      .single();

    if (feeWalletError || !feeWallet) {
      console.error("Error fetching fee wallet:", feeWalletError);
      return { success: false, message: "Failed to fetch fee wallet" };
    }

    const feeKeypair = Keypair.fromSecretKey(
      new Uint8Array(decryptPrivateKey(feeWallet.encrypted_private_key))
    );
    
    const feeWalletSolBalance = await getSolBalanceV2(feeWallet.solana_address);
    if (feeWalletSolBalance < amount) {
      console.error("Fee wallet has insufficient SOL balance");
      return { success: false, message: "Fee wallet has insufficient SOL balance" };
    }

    // Transfer SOL to recipient wallet
    const transaction = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: feeKeypair.publicKey,
        toPubkey: new PublicKey(recipientAddress),
        lamports: Math.round(amount * SOLANA_LAMPORTS_PER_SOL)
      })
    );

    const txid = await sendAndConfirmTransaction(
      connection, 
      transaction, 
      [feeKeypair],
      { commitment: 'confirmed' }
    );
    
    return { success: true, txid };
  } catch (error) {
    console.error("Error transferring SOL from fee wallet:", error);
    return { 
      success: false, 
      message: error instanceof Error ? error.message : "Unknown error" 
    };
  }
}

// Update ensureMinimumSolBalance to use the new function
async function ensureMinimumSolBalance(
  walletAddress: string,
): Promise<boolean> {
  try {
    const solBalance = await getSolBalanceV2(walletAddress);
    if (solBalance >= MINIMUM_SOL_BALANCE) return true;

    const supabase = await createClient();
    
    // First check if user has USDC to swap
    const usdcBalance = await getUSDCBalanceV2(walletAddress);
    
    // If user has enough USDC, swap some to SOL
    if (usdcBalance >= 0.5) { // Require at least 0.5 USDC to perform a swap
      // Get user's private key
      const { data: walletData } = await supabase
        .from("user_wallets")
        .select("encrypted_private_key")
        .eq("solana_address", walletAddress)
        .single();
      
      if (walletData) {
        const privateKeyBytes = decryptPrivateKey(walletData.encrypted_private_key);
        const userKeypair = Keypair.fromSecretKey(new Uint8Array(privateKeyBytes));
        
        // Swap 0.5 USDC to SOL
        const swapResult = await swapOnDEX(walletAddress, 0.5, 'USDC', 'SOL');
        if (swapResult) {
          // Wait for transaction to confirm and balance to update
          await new Promise(resolve => setTimeout(resolve, 2000));
          return true;
        }
      }
    }

    // If swap failed or user doesn't have USDC, fall back to transfer from fee wallet
    const result = await transferSolFromFeeWallet(walletAddress, MINIMUM_SOL_BALANCE);
    return result.success;
  } catch (error) {
    console.error("Error ensuring minimum SOL balance:", error);
    return false;
  }
}

// Update createUserWallet to use the new function
export async function createUserWallet(): Promise<{
  success: boolean;
  message: string;
  wallet?: {
    address: string;
    balance: number;
  };
}> {
  try {
    const supabase = await createClient();
    const supabaseAdmin = createClientAdmin(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return { success: false, message: "Authentication required" };
    }

    const { data: existingWallet } = await supabase
      .from("user_wallets")
      .select("solana_address")
      .eq("user_id", user.id)
      .single();

    if (existingWallet) {
      return {
        success: false,
        message: "User already has a wallet",
        wallet: {
          address: existingWallet.solana_address,
          balance: await getUSDCBalanceV2(existingWallet.solana_address)
        }
      };
    }

    // Generate new wallet
    const wallet = await generateSolanaWallet();
    const encryptedKey = encryptPrivateKey(wallet.privateKey);

    // First insert the wallet into the database
    const { error: insertError } = await supabase
      .from("user_wallets")
      .insert({
        user_id: user.id,
        solana_address: wallet.address,
        encrypted_private_key: encryptedKey,
        created_at: new Date().toISOString()
      });
      
    if (insertError) {
      console.error("Error inserting wallet into database:", insertError);
      return { success: false, message: "Failed to save wallet" };
    }
    
    // Then fund the wallet with SOL from fee wallet
    const result = await transferSolFromFeeWallet(wallet.address, INITIAL_SOL_FUNDING);
    
    if (!result.success) {
      console.error("Error funding wallet:", result.message);
      // Wallet was created but funding failed - we should log this for manual follow-up
      // but still return success to the user
      console.warn(`Wallet ${wallet.address} created but not funded. Manual funding required.`);
    }
    
    return {
      success: true,
      message: result.success 
        ? "Wallet created and funded successfully" 
        : "Wallet created but funding delayed. Please try again later.",
      wallet: {
        address: wallet.address,
        balance: 0
      }
    };
  } catch (error) {
    console.error("Error creating user wallet:", error);
    return { success: false, message: "Failed to create wallet" };
  }
}

const sendUSDCSchema = z.object({
  amount: z.number()
    .positive("Amount must be positive")
    .min(5, "Minimum transfer amount is 5 USDC"),
  recipientAddress: z.string().min(32, "Invalid Solana address"),
});

// Updated sendUSDC with improved error handling
export async function sendUSDC(
  amount: number,
  recipientAddress: string
) {
  try {
    const validation = sendUSDCSchema.safeParse({ amount, recipientAddress });
    if (!validation.success) {
      return {
        success: false,
        message: validation.error.errors[0].message,
        code: "VALIDATION_ERROR",
      };
    }

    // Validate recipient address format
    try {
      new PublicKey(recipientAddress);
    } catch (error) {
      return {
        success: false,
        message: "Invalid Solana address format",
        code: "INVALID_ADDRESS",
      };
    }

    const fee = calculateTransactionFee(amount);
    const amountAfterFee = amount - fee;
    if (amountAfterFee <= 0) {
      return {
        success: false,
        message: "Amount after fee is too small",
        code: "AMOUNT_TOO_SMALL",
      };
    }

    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return { success: false, message: "Authentication required", code: "AUTH_ERROR" };
    }

    const { data: walletData, error: walletError } = await supabase
      .from("user_wallets")
      .select("solana_address, encrypted_private_key")
      .eq("user_id", user.id)
      .single();

    if (walletError || !walletData) {
      return { success: false, message: "Wallet not found", code: "WALLET_ERROR" };
    }

    // Ensure minimum SOL balance
    const hasEnoughSol = await ensureMinimumSolBalance(
      walletData.solana_address,
    );
    if (!hasEnoughSol) {
      return {
        success: false,
        message: "Insufficient SOL for transaction fees",
        code: "INSUFFICIENT_SOL"
      };
    }

    const currentBalance = await getUSDCBalanceV2(walletData.solana_address);
    if (currentBalance < amount) {
      return {
        success: false,
        message: "Insufficient balance",
        code: "INSUFFICIENT_FUNDS",
      };
    }

    const privateKeyBytes = decryptPrivateKey(walletData.encrypted_private_key);
    const senderKeypair = Keypair.fromSecretKey(new Uint8Array(privateKeyBytes));
    const senderPublicKey = senderKeypair.publicKey;
    const recipientPublicKey = new PublicKey(recipientAddress);
    const usdcMint = new PublicKey(USDC_MINT_ADDRESS);

    const senderTokenAccount = await getAssociatedTokenAddress(usdcMint, senderPublicKey);
    const recipientTokenAccount = await getAssociatedTokenAddress(usdcMint, recipientPublicKey);

    const transaction = new Transaction();

    try {
      await getAccount(connection, recipientTokenAccount);
    } catch (error: any) {
      if (error.name === 'TokenAccountNotFoundError') {
        transaction.add(
          createAssociatedTokenAccountInstruction(
            senderPublicKey,
            recipientTokenAccount,
            recipientPublicKey,
            usdcMint
          )
        );
      } else {
        throw error;
      }
    }

    const supabaseAdmin = createClientAdmin(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { data: feeWallet, error: feeWalletError } = await supabaseAdmin
      .from("platform_wallets")
      .select("solana_address")
      .eq("wallet_type", "fees")
      .single();

    const tokenAmount = Math.round(amount * USDC_DECIMALS);
    if (feeWallet && !feeWalletError) {
      const feePublicKey = new PublicKey(feeWallet.solana_address);
      const feeTokenAccount = await getAssociatedTokenAddress(usdcMint, feePublicKey);

      try {
        await getAccount(connection, feeTokenAccount);
      } catch (error: any) {
        if (error.name === 'TokenAccountNotFoundError') {
          transaction.add(
            createAssociatedTokenAccountInstruction(
              senderPublicKey,
              feeTokenAccount,
              feePublicKey,
              usdcMint
            )
          );
        } else {
          throw error;
        }
      }

      const feeTokenAmount = Math.round(fee * USDC_DECIMALS);
      transaction.add(
        createTransferCheckedInstruction(
          senderTokenAccount,
          usdcMint,
          feeTokenAccount,
          senderPublicKey,
          feeTokenAmount,
          6
        )
      );

      const recipientTokenAmount = Math.round(amountAfterFee * USDC_DECIMALS);
      transaction.add(
        createTransferCheckedInstruction(
          senderTokenAccount,
          usdcMint,
          recipientTokenAccount,
          senderPublicKey,
          recipientTokenAmount,
          6
        )
      );
    } else {
      transaction.add(
        createTransferCheckedInstruction(
          senderTokenAccount,
          usdcMint,
          recipientTokenAccount,
          senderPublicKey,
          tokenAmount,
          6
        )
      );
    }

    const signature = await sendAndConfirmTransaction(connection, transaction, [senderKeypair]);

    return {
      success: true,
      signature,
      amount: feeWallet ? amountAfterFee : amount,
      recipient: recipientAddress,
      fee: feeWallet ? fee : 0,
    };
  } catch (error) {
    console.error("Error sending USDC:", error);
    return {
      success: false,
      message: "Failed to send USDC",
      code: "TRANSACTION_ERROR",
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

export const getRPCUrl =async () => {
  return SOLANA_RPC_URL;
};

// Add validation schema
const userSchema = z.object({
  email: z.string().email("Invalid email format"),
  username: z.string().min(3, "Username must be at least 3 characters"),
});

// Define response type
type CreateUserResponse =
  | {
      success: true;
      user: {
        id: string;
        email: string;
        username: string;
        solanaAddress: string;
      };
    }
  | { success: false; message: string; code?: string };

/**
 * Create a new user with a Solana wallet
 * @param email User's email address
 * @param username User's username
 * @returns Result of user creation with wallet info
 */
export async function createUser(
  email: string,
  username: string
): Promise<CreateUserResponse> {
  try {
    // Validate inputs
    const validation = userSchema.safeParse({ email, username });
    if (!validation.success) {
      return {
        success: false,
        message: validation.error.errors[0].message,
        code: "VALIDATION_ERROR",
      };
    }

    // Initialize Supabase client
    const supabase = await createClient();
    const supabaseAdmin = createClientAdmin(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    // Check if user already exists
    const { data: existingUser, error: queryError } = await supabase
      .from("profiles")
      .select("id")
      .eq("email", email)
      .single();

    if (queryError && queryError.code !== "PGRST116") {
      // PGRST116 is "no rows returned" error
      console.error("Error checking existing user:", queryError);
      return { success: false, message: "Database error", code: "DB_ERROR" };
    }

    if (existingUser) {
      return {
        success: false,
        message: "User already exists",
        code: "USER_EXISTS",
      };
    }

    // Generate a Solana wallet
    const wallet = await generateSolanaWallet();
    const encryptedKey = encryptPrivateKey(wallet.privateKey);

    // Create auth user first
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password: Math.random().toString(36).slice(-8), // Generate a random password
      options: {
        data: {
          username,
          solanaAddress: wallet.address,
        },
      },
    });

    if (authError) {
      console.error("Error creating auth user:", authError);
      return {
        success: false,
        message: "Failed to create user account",
        code: "AUTH_ERROR",
      };
    }

    const userId = authData.user?.id;
    if (!userId) {
      return {
        success: false,
        message: "Failed to create user",
        code: "USER_CREATION_ERROR",
      };
    }

    // Store user profile with wallet info
    const { data: profileData, error: profileError } = await supabase
      .from("profiles")
      .upsert({
        id: userId,
        email,
        username,
      });

    // Store wallet info in a separate table
    const { error: walletError } = await supabase
      .from("user_wallets")
      .insert({
        user_id: userId,
        solana_address: wallet.address,
        encrypted_private_key: encryptedKey,
        created_at: new Date().toISOString()
      });

    if (profileError || walletError) {
      console.error("Error storing user data:", profileError || walletError);
      return {
        success: false,
        message: "Failed to store user data",
        code: "STORAGE_ERROR",
      };
    }

    // Fund new wallet with SOL from fee wallet
    await transferSolFromFeeWallet(wallet.address, INITIAL_SOL_FUNDING);
    // We continue even if funding fails - the wallet is still created

    console.log(`User created successfully: ${userId}`);

    return {
      success: true,
      user: {
        id: userId,
        email,
        username,
        solanaAddress: wallet.address,
      },
    };
  } catch (error) {
    console.error("Error creating user:", error);
    return {
      success: false,
      message: "Internal server error",
      code: "INTERNAL_ERROR",
    };
  }
}


export const getUSDCBalanceV2 = async (walletAddress: string): Promise<number> => {
  try {
    const connection = new Connection(SOLANA_RPC_URL);
    const accounts = await connection.getTokenAccountsByOwner(
      new PublicKey(walletAddress),
      {
        mint: new PublicKey(USDC_MINT_ADDRESS),
      }
    );
    console.log("accounts found:", accounts.value.length);
     
    let totalBalance = 0;
    
    for (const { pubkey, account } of accounts.value) {
      try {
        // Get the balance using getTokenAccountBalance which properly decodes the data
        const accountBalance = await connection.getTokenAccountBalance(pubkey);
        console.log(
          `Account ${pubkey.toString()}: ${accountBalance.value.uiAmount} USDC`
        );
        
        // Use uiAmount which is already correctly formatted with decimals
        // Or use the raw amount and divide by decimals yourself
        if (accountBalance.value.uiAmount !== null) {
          totalBalance += accountBalance.value.uiAmount;
          console.log("adddd by uiamount");
        } else {
          totalBalance += Number(accountBalance.value.amount) / 10**6;
          console.log("adddd by raw amount");
        }
      } catch (err) {
        console.warn(`Failed to get token account balance for account ${pubkey.toString()}`, err);
        // Continue with other accounts even if one fails
      }
    }


    
    console.log("Total USDC balance:", totalBalance);
    
    const solBalance = await getSolBalanceV2(walletAddress);
    console.log("Total SOL balance:", solBalance);
    return totalBalance;
  } catch (error) {
    console.error("Error fetching USDC balance:", error);
    return 0; // Return 0 for any errors
  }
};

/**
 * Test function to swap USDC to SOL for a given wallet
 * @param walletAddress The Solana address of the wallet to swap from
 * @param amountUSDC The amount of USDC to swap for SOL
 * @returns Object containing success status, transaction ID, and error message if applicable
 */
export async function testSwapUSDCtoSOL(
  walletAddress: string,
  amountUSDC: number
): Promise<{ success: boolean; txid?: string; message?: string; solReceived?: number }> {
  try {
    const supabase = await createClient();
    
    // Validate inputs
    if (amountUSDC <= 0) {
      return { success: false, message: "Amount must be positive" };
    }
    
    // Get wallet data
    const { data: walletData, error: walletError } = await supabase
      .from("user_wallets")
      .select("encrypted_private_key")
      .eq("solana_address", walletAddress)
      .single();
      
    if (walletError || !walletData) {
      return { success: false, message: "Wallet not found" };
    }
    
    // Check USDC balance
    const usdcBalance = await getUSDCBalanceV2(walletAddress);
    if (usdcBalance < amountUSDC) {
      return { 
        success: false, 
        message: `Insufficient USDC balance. Available: ${usdcBalance}, Required: ${amountUSDC}` 
      };
    }
    
    // Use swapOnDEX 
    const solReceived = await swapOnDEX(walletAddress, amountUSDC, 'USDC', 'SOL');
    
    return { 
      success: true, 
      message: `Successfully swapped ${amountUSDC} USDC to approximately ${solReceived.toFixed(6)} SOL`,
      solReceived
    };
  } catch (error) {
    console.error("Error in test swap USDC to SOL:", error);
    return { 
      success: false, 
      message: error instanceof Error ? error.message : "Unknown error occurred" 
    };
  }
}


