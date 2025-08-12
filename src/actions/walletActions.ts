"use server";
import { createClient } from "@/utils/supabase/server";
import { createClient as createClientAdmin } from "@supabase/supabase-js";

import { decryptPrivateKey, encryptPrivateKey, generateSolanaWallet } from "@/utils/usdc/wallet";
import { createAssociatedTokenAccountInstruction, createTransferCheckedInstruction, getAccount, getAssociatedTokenAddress } from "@solana/spl-token";
import {
  Connection,
  Keypair,
  PublicKey,
  sendAndConfirmTransaction,
  Transaction
} from "@solana/web3.js";

import { z } from "zod"; // Add zod for validation
 const SOLANA_RPC_URL = process.env.NODE_ENV === "development" ? "https://api.devnet.solana.com" : "https://api.mainnet-beta.solana.com";
// Use different USDC mint addresses for devnet and mainnet
const USDC_MINT_ADDRESS = process.env.NODE_ENV === "development" 
  ? "4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU" // Devnet USDC address
  : "EPjFWdd5AufqSSqeM2q9JxWZ4r6EJh6Gx9D1XvWaPjK"; // Mainnet USDC address



const connection = new Connection(SOLANA_RPC_URL);

// Define response types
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

type SendUSDCResponse =
  | {
      success: true;
      signature: string;
      amount: number;
      recipient: string;
      fee: number;
      error?: any;
    }
  | { success: false; message: string; code?: string; error?: any };

type WalletInfoResponse =
  | {
      success: true;
      wallet: {
        address: string;
        balance: number;
        owner: {
          id: string;
          username: string;
        };
      };
    }
  | { success: false; message: string; code?: string };

type SendUSDCByContactResponse =
  | {
      success: true;
      transferId: string;
      amount: number;
      fee: number;
      recipient: string;
      recipientType: "email" | "phone";
      status: "completed" | "pending";
      signature?: string;
      error?: any;
    }
  | { success: false; message: string; code?: string; error?: any };

// Validation schemas
const userSchema = z.object({
  email: z.string().email("Invalid email format"),
  username: z.string().min(3, "Username must be at least 3 characters"),
});

const sendUSDCSchema = z.object({
  amount: z.number().positive("Amount must be positive"),
  recipientAddress: z.string().min(32, "Invalid Solana address"),
});

const sendUSDCByContactSchema = z.object({
  amount: z.number().positive("Amount must be positive"),
  recipientContact: z.string().min(3, "Invalid contact information"),
  contactType: z.enum(["email", "phone"], {
    errorMap: () => ({ message: "Contact type must be 'email' or 'phone'" }),
  }),
  message: z.string().optional(),
});

// Define the fee percentage (0.5% is a reasonable starting point)
const TRANSACTION_FEE_PERCENTAGE = 0.005; // 0.5%
// Define minimum fee in USDC (to ensure fees cover at least the Solana transaction costs)
const MINIMUM_FEE_USDC = 0.01; // 1 cent minimum fee

/**
 * Calculate the platform fee for a transaction
 * @param amount The transaction amount in USDC
 * @returns The fee amount in USDC
 */
function calculateTransactionFee(amount: number): number {
  const percentageFee = amount * TRANSACTION_FEE_PERCENTAGE;
  return Math.max(percentageFee, MINIMUM_FEE_USDC);
}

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
    const wallet = generateSolanaWallet();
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

    // Store wallet info in a separate table or update the user record
    const { error: walletError } = await supabase
      .from("user_wallets") // Assuming you have a table for wallets
      .insert({
        user_id: userId,
        solana_address: wallet.address,
        encrypted_private_key: encryptedKey,
      });

    if (profileError || walletError) {
      console.error("Error storing user data:", profileError || walletError);
      return {
        success: false,
        message: "Failed to store user data",
        code: "STORAGE_ERROR",
      };
    }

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

/**
 * Get a user's USDC balance on Solana.
 * @param walletAddress The Solana wallet address to check
 * @returns The USDC balance as a number with proper decimal places
 */
export const getUSDCBalance = async (walletAddress: string): Promise<number> => {
  try {
    const userPublicKey = new PublicKey(walletAddress);
    const usdcMint = new PublicKey(USDC_MINT_ADDRESS);
    
    // Get the associated token account address
    const usdcTokenAccount = await getAssociatedTokenAddress(
      usdcMint,
      userPublicKey
    );

    try {
      // Try to get the account info
      const accountInfo = await getAccount(connection, usdcTokenAccount);
      return Number(accountInfo.amount) / 1_000_000; // Convert USDC (6 decimals)
    } catch (error: any) {
      // If the token account doesn't exist, it means the user has 0 USDC
      if (error.name === 'TokenAccountNotFoundError') {
        return 0;
      }
      throw error; // Re-throw other errors
    }
  } catch (error) {
    console.error("Error fetching USDC balance:", error);
    return 0;
  }
};

/**
 * Send USDC from the current user's wallet to another address
 * @param amount Amount of USDC to send (in standard units, not lamports)
 * @param recipientAddress Recipient's Solana wallet address
 * @returns Transaction result with signature if successful
 */
export async function sendUSDC(
  amount: number,
  recipientAddress: string
): Promise<SendUSDCResponse> {
  try {
    // Validate inputs
    const validation = sendUSDCSchema.safeParse({ amount, recipientAddress });
    if (!validation.success) {
      return {
        success: false,
        message: validation.error.errors[0].message,
        code: "VALIDATION_ERROR",
      };
    }

    // Calculate fee
    const fee = calculateTransactionFee(amount);
    const amountAfterFee = amount - fee;
    if (process.env.NODE_ENV === "development") {
      console.log("amountAfterFee", amountAfterFee);
    }
    // Ensure amount after fee is still positive
    if (amountAfterFee <= 0) {
      return {
        success: false,
        message: "Amount after fee is too small",
        code: "AMOUNT_TOO_SMALL",
      };
    }

    // Initialize Supabase client
    const supabase = await createClient();
    
    // Get the current authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return { 
        success: false, 
        message: "Authentication required", 
        code: "AUTH_ERROR" 
      };
    }
    
    // Get the user's wallet info from the database
    const { data: walletData, error: walletError } = await supabase
      .from("user_wallets")
      .select("solana_address, encrypted_private_key")
      .eq("user_id", user.id)
      .single();
    
    if (walletError || !walletData) {
      console.error("Error fetching user wallet:", walletError);
      return { 
        success: false, 
        message: "Wallet not found", 
        code: "WALLET_ERROR" 
      };
    }

    // Check if user has sufficient balance
    const currentBalance = await getUSDCBalance(walletData.solana_address);
    if (currentBalance < amount) {
      return {
        success: false,
        message: "Insufficient balance",
        code: "INSUFFICIENT_FUNDS",
        error: "Insufficient balance",
      };
    }

    // Import necessary functions from Solana libraries
    if (process.env.NODE_ENV === "development") {
      console.log("currentBalance", currentBalance);
    }
   

    // Decrypt the private key
    const privateKeyBytes = decryptPrivateKey(walletData.encrypted_private_key);
    
    // Create a keypair from the private key
    const senderKeypair = Keypair.fromSecretKey(new Uint8Array(privateKeyBytes));
    if (process.env.NODE_ENV === "development") {
      console.log("Successfully created keypair");
    }
    
    // Setup public keys
    const senderPublicKey = senderKeypair.publicKey;
    const recipientPublicKey = new PublicKey(recipientAddress);
    const usdcMint = new PublicKey(USDC_MINT_ADDRESS);
    
    // Get token accounts
    const senderTokenAccount = await getAssociatedTokenAddress(
      usdcMint,
      senderPublicKey
    );
    
    const recipientTokenAccount = await getAssociatedTokenAddress(
      usdcMint,
      recipientPublicKey
    );
    
    // Create a new transaction
    const transaction = new Transaction();
    
    // Check if recipient token account exists, if not create it
    try {
      await getAccount(connection, recipientTokenAccount);
    } catch (error: any) {
      if (error.name === 'TokenAccountNotFoundError') {
        // Add instruction to create the associated token account for recipient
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
    
    // Get the platform fee wallet

    const supabaseAdmin = createClientAdmin(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

    const { data: feeWallet, error: feeWalletError } = await supabaseAdmin
      .from("platform_wallets")
      .select("solana_address")
      .eq("wallet_type", "fees")
      .single();

    if (feeWalletError) {
      console.error("Error fetching fee wallet:", feeWalletError);
      // If we can't find the fee wallet, we'll just send the full amount to the recipient
      // and not take a fee for this transaction
    }
    
    // Convert amount to token units (USDC has 6 decimals)
    const tokenAmount = Math.round(amount * 1_000_000);
    
    // If we have a fee wallet, send the fee to it
    if (feeWallet) {
      const feePublicKey = new PublicKey(feeWallet.solana_address);
      const feeTokenAccount = await getAssociatedTokenAddress(
        usdcMint,
        feePublicKey
      );
      
      // Check if fee token account exists, if not create it
      try {
        await getAccount(connection, feeTokenAccount);
      } catch (error: any) {
        if (error.name === 'TokenAccountNotFoundError') {
          // Add instruction to create the associated token account for fee wallet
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
      
      // Convert fee to token units (USDC has 6 decimals)
      const feeTokenAmount = Math.round(fee * 1_000_000);
      
      // Add the fee transfer instruction
      transaction.add(
        createTransferCheckedInstruction(
          senderTokenAccount,
          usdcMint,
          feeTokenAccount,
          senderPublicKey,
          feeTokenAmount,
          6 // USDC decimals
        )
      );
      
      // Convert amount after fee to token units
      const recipientTokenAmount = Math.round(amountAfterFee * 1_000_000);
      
      // Add the transfer instruction for the recipient (amount minus fee)
      transaction.add(
        createTransferCheckedInstruction(
          senderTokenAccount,
          usdcMint,
          recipientTokenAccount,
          senderPublicKey,
          recipientTokenAmount,
          6 // USDC decimals
        )
      );
    } else {
      // If no fee wallet, send the full amount to recipient
      // Use a different variable name to avoid shadowing
      const fullTokenAmount = Math.round(amount * 1_000_000);
      
      // Add the transfer instruction
      transaction.add(
        createTransferCheckedInstruction(
          senderTokenAccount,
          usdcMint,
          recipientTokenAccount,
          senderPublicKey,
          fullTokenAmount,
          6 // USDC decimals
        )
      );
    }
    
    if (process.env.NODE_ENV === "development") {
      console.log("transaction", transaction, senderTokenAccount, senderTokenAccount.toString());
      console.log("Sender wallet address:", senderPublicKey.toString());
      console.log("Recipient wallet address:", recipientPublicKey.toString());
      console.log("USDC mint address:", usdcMint.toString());
      console.log("sender usdc balance", await getUSDCBalance(senderPublicKey.toString()));
    }
    // Sign and send the transaction
    const signature = await sendAndConfirmTransaction(
      connection,
      transaction,
      [senderKeypair]
    );
    
    if (process.env.NODE_ENV === "development") {
      console.log(`USDC transfer successful: ${signature}`);
    }
    
    return {
      success: true,
      signature,
      amount: feeWallet ? amountAfterFee : amount, // Return the amount that was actually sent to recipient
      recipient: recipientAddress,
      fee: feeWallet ? fee : 0, // Include the fee in the response
    };
  } catch (error) {
    console.error("Error sending USDC:", error);
    return {
      success: false,
      message: "Failed to send USDC",
      code: "TRANSACTION_ERROR",
      error,
    };
  }
}

/**
 * Get detailed wallet information for the current authenticated user
 * @returns Wallet information including address and balance
 */
export async function getUserWalletInfo(): Promise<WalletInfoResponse> {
  try {
    const supabase = await createClient();
    
    // Get the current authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return { 
        success: false, 
        message: "Authentication required", 
        code: "AUTH_ERROR" 
      };
    }
    
    // Get the user's wallet and profile information
    const { data: walletData, error: walletError } = await supabase
      .from("user_wallets")
      .select("solana_address")
      .eq("user_id", user.id)
      .single();
    
    if (walletError || !walletData) {
      console.error("Error fetching user wallet:", walletError);
      return { 
        success: false, 
        message: "Wallet not found", 
        code: "WALLET_ERROR" 
      };
    }

    // Get the USDC balance
    const balance = await getUSDCBalance(walletData.solana_address);
    
    return {
      success: true,
      wallet: {
        address: walletData.solana_address,
        balance,
        owner: {
          id: user.id,
          username: user.email || ""
        }
      }
    };
  } catch (error) {
    console.error("Error getting wallet information:", error);
    return {
      success: false,
      message: "Failed to retrieve wallet information",
      code: "INTERNAL_ERROR",
    };
  }
}

/**
 * Send USDC to a user by their email or phone number
 * If the recipient doesn't have an account, funds will be held in escrow until they sign up
 * 
 * @param amount Amount of USDC to send (in standard units)
 * @param recipientContact Recipient's email or phone number
 * @param contactType Type of contact information ('email' or 'phone')
 * @param message Optional message to include with the transfer
 * @returns Transfer result with status and details
 */
export async function sendUSDCByContact(
  amount: number,
  recipientContact: string,
  contactType: "email" | "phone",
  message?: string
): Promise<SendUSDCByContactResponse> {
  try {
    // Validate inputs
    const validation = sendUSDCByContactSchema.safeParse({
      amount,
      recipientContact,
      contactType,
      message,
    });
    
    if (!validation.success) {
      return {
        success: false,
        message: validation.error.errors[0].message,
        code: "VALIDATION_ERROR",
      };
    }

    // Calculate fee
    const fee = calculateTransactionFee(amount);
    const amountAfterFee = amount - fee;
    
    // Ensure amount after fee is still positive
    if (amountAfterFee <= 0) {
      return {
        success: false,
        message: "Amount after fee is too small",
        code: "AMOUNT_TOO_SMALL",
      };
    }

    // Initialize Supabase client
    const supabase = await createClient();
    
    // Get the current authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return { 
        success: false, 
        message: "Authentication required", 
        code: "AUTH_ERROR" 
      };
    }
    
    // Get the sender's wallet info
    const { data: senderWallet, error: senderWalletError } = await supabase
      .from("user_wallets")
      .select("solana_address, encrypted_private_key")
      .eq("user_id", user.id)
      .single();
    
    if (senderWalletError || !senderWallet) {
      console.error("Error fetching sender wallet:", senderWalletError);
      return { 
        success: false, 
        message: "Sender wallet not found", 
        code: "WALLET_ERROR" 
      };
    }

    // Check if sender has sufficient balance
    const currentBalance = await getUSDCBalance(senderWallet.solana_address);
    if (currentBalance < amount) {
      return {
        success: false,
        message: "Insufficient balance",
        code: "INSUFFICIENT_FUNDS",
      };
    }

    // Check if recipient already has an account
    let recipientQuery;
    
    if (contactType === "email") {
      recipientQuery = supabase.from("profiles").select("id").eq("email", recipientContact);
    } else {
      recipientQuery = supabase.from("profiles").select("id").eq("phone", recipientContact);
    }
    
    const { data: recipientProfile, error: recipientProfileError } = await recipientQuery
      .single();
    
    if (recipientProfileError && recipientProfileError.code !== "PGRST116") {
      console.error("Error checking recipient:", recipientProfileError);
      return {
        success: false,
        message: "Error checking recipient",
        code: "DB_ERROR",
      };
    }

    // If recipient exists, send directly to their wallet
    if (recipientProfile) {
      // Get recipient's wallet
      const { data: recipientWallet, error: recipientWalletError } = await supabase
        .from("user_wallets")
        .select("solana_address")
        .eq("user_id", recipientProfile.id)
        .single();
      
      if (recipientWalletError || !recipientWallet) {
        console.error("Error fetching recipient wallet:", recipientWalletError);
        return {
          success: false,
          message: "Recipient wallet not found",
          code: "WALLET_ERROR",
        };
      }

      // Send USDC directly to recipient's wallet (with fee already calculated)
      const transferResult = await sendUSDC(amount, recipientWallet.solana_address);
      
      if (!transferResult.success) {
        return transferResult;
      }

      // Record the transfer in the database
      const { data: transferRecord, error: transferRecordError } = await supabase
        .from("transfers")
        .insert({
          sender_id: user.id,
          recipient_id: recipientProfile.id,
          amount: transferResult.amount,
          fee: transferResult.fee,
          status: "completed",
          transaction_signature: transferResult.signature,
          message: message || null,
        })
        .select("id")
        .single();
      
      if (transferRecordError) {
        console.error("Error recording transfer:", transferRecordError);
        // Note: The transfer was successful on-chain, so we return success even if DB recording fails
      }

      return {
        success: true,
        transferId: transferRecord?.id || "unknown",
        amount: transferResult.amount,
        fee: transferResult.fee,
        recipient: recipientContact,
        recipientType: contactType,
        status: "completed",
        signature: transferResult.signature,
      };
    } 
    // If recipient doesn't exist, create a pending transfer
    else {
      // Get or create the platform escrow wallet
      const { data: escrowWallet, error: escrowWalletError } = await supabase
        .from("platform_wallets")
        .select("solana_address")
        .eq("wallet_type", "escrow")
        .single();
      
      if (escrowWalletError || !escrowWallet) {
        console.error("Error fetching escrow wallet:", escrowWalletError);
        return {
          success: false,
          message: "Platform escrow wallet not found",
          code: "ESCROW_ERROR",
        };
      }

      // Send USDC to the escrow wallet (with fee already calculated)
      const transferResult = await sendUSDC(amount, escrowWallet.solana_address);
      
      if (!transferResult.success) {
        return transferResult;
      }

      // Create a pending transfer record
      const { data: pendingTransfer, error: pendingTransferError } = await supabase
        .from("pending_transfers")
        .insert({
          sender_id: user.id,
          recipient_contact: recipientContact,
          recipient_contact_type: contactType,
          amount: transferResult.amount,
          fee: transferResult.fee,
          status: "pending",
          transaction_signature: transferResult.signature,
          message: message || null,
          expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days expiry
        })
        .select("id")
        .single();
      
      if (pendingTransferError) {
        console.error("Error creating pending transfer:", pendingTransferError);
        return {
          success: false,
          message: "Failed to create pending transfer",
          code: "DB_ERROR",
        };
      }

      // Send notification to recipient
      await sendTransferNotification(
        recipientContact,
        contactType,
        amount,
        user.user_metadata?.username || user.email || "A user",
        pendingTransfer.id
      );

      return {
        success: true,
        transferId: pendingTransfer.id,
        amount: transferResult.amount,
        fee: transferResult.fee,
        recipient: recipientContact,
        recipientType: contactType,
        status: "pending",
      };
    }
  } catch (error) {
    console.error("Error sending USDC by contact:", error);
    return {
      success: false,
      message: "Failed to send USDC",
      code: "TRANSACTION_ERROR",
      error,
    };
  }
}

/**
 * Send a notification to a recipient about a pending transfer
 * @param recipientContact Email or phone number of the recipient
 * @param contactType Type of contact (email or phone)
 * @param amount Amount of USDC being sent
 * @param senderName Name of the sender
 * @param transferId ID of the pending transfer
 */
async function sendTransferNotification(
  recipientContact: string,
  contactType: "email" | "phone",
  amount: number,
  senderName: string,
  transferId: string
): Promise<void> {
  try {
    // Create a claim URL with the transfer ID
    const claimUrl = `${process.env.NEXT_PUBLIC_APP_URL}/claim/${transferId}`;
    
    if (contactType === "email") {
      // Send email notification
      // This is a placeholder - you would integrate with your email service
      console.log(`Sending email to ${recipientContact} about pending transfer of ${amount} USDC`);
      
      // Example email integration (replace with your actual email service)
      // await sendEmail({
      //   to: recipientContact,
      //   subject: `${senderName} sent you ${amount} USDC`,
      //   body: `You've received ${amount} USDC from ${senderName}. Create an account to claim your funds: ${claimUrl}`
      // });
    } else {
      // Send SMS notification
      // This is a placeholder - you would integrate with your SMS service
      console.log(`Sending SMS to ${recipientContact} about pending transfer of ${amount} USDC`);
      
      // Example SMS integration (replace with your actual SMS service)
      // await sendSMS({
      //   to: recipientContact,
      //   message: `${senderName} sent you ${amount} USDC. Create an account to claim your funds: ${claimUrl}`
      // });
    }
  } catch (error) {
    console.error("Error sending notification:", error);
    // We don't throw here to prevent the main function from failing
    // The transfer is still valid even if notification fails
  }
}

/**
 * Claim a pending transfer after creating an account
 * @param transferId ID of the pending transfer to claim
 * @returns Result of the claim operation
 */
export async function claimPendingTransfer(transferId: string): Promise<{
  success: boolean;
  message: string;
  signature?: string;
}> {
  try {
    const supabase = await createClient();
    
    // Get the current authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return { 
        success: false, 
        message: "Authentication required"
      };
    }
    
    // Get the pending transfer
    const { data: pendingTransfer, error: transferError } = await supabase
      .from("pending_transfers")
      .select("*")
      .eq("id", transferId)
      .eq("status", "pending")
      .single();
    
    if (transferError || !pendingTransfer) {
      console.error("Error fetching pending transfer:", transferError);
      return { 
        success: false, 
        message: "Transfer not found or already claimed"
      };
    }
    
    // Verify that the current user is the intended recipient
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("email, phone")
      .eq("id", user.id)
      .single();
    
    if (profileError || !profile) {
      console.error("Error fetching user profile:", profileError);
      return { 
        success: false, 
        message: "User profile not found"
      };
    }
    
    const isRecipient = 
      (pendingTransfer.recipient_contact_type === "email" && profile.email === pendingTransfer.recipient_contact) ||
      (pendingTransfer.recipient_contact_type === "phone" && profile.phone === pendingTransfer.recipient_contact);
    
    if (!isRecipient) {
      return { 
        success: false, 
        message: "You are not the intended recipient of this transfer"
      };
    }
    
    // Get the recipient's wallet
    const { data: recipientWallet, error: walletError } = await supabase
      .from("user_wallets")
      .select("solana_address")
      .eq("user_id", user.id)
      .single();
    
    if (walletError || !recipientWallet) {
      console.error("Error fetching recipient wallet:", walletError);
      return { 
        success: false, 
        message: "Recipient wallet not found"
      };
    }
    
    // Get the platform escrow wallet
    const { data: escrowWallet, error: escrowWalletError } = await supabase
      .from("platform_wallets")
      .select("solana_address, encrypted_private_key")
      .eq("wallet_type", "escrow")
      .single();
    
    if (escrowWalletError || !escrowWallet) {
      console.error("Error fetching escrow wallet:", escrowWalletError);
      return { 
        success: false, 
        message: "Platform escrow wallet not found"
      };
    }
    
    // Transfer USDC from escrow to recipient
    // Note: This would use a server-side wallet to sign the transaction
    // For security, this should be done in a secure environment
    
    // Decrypt the escrow private key
    const privateKeyBytes = decryptPrivateKey(escrowWallet.encrypted_private_key);
    
    // Create a keypair from the private key
    const escrowKeypair = Keypair.fromSecretKey(new Uint8Array(privateKeyBytes));
    
    // Setup public keys
    const escrowPublicKey = escrowKeypair.publicKey;
    const recipientPublicKey = new PublicKey(recipientWallet.solana_address);
    const usdcMint = new PublicKey(USDC_MINT_ADDRESS);
    
    // Get token accounts
    const escrowTokenAccount = await getAssociatedTokenAddress(
      usdcMint,
      escrowPublicKey
    );
    
    const recipientTokenAccount = await getAssociatedTokenAddress(
      usdcMint,
      recipientPublicKey
    );
    
    // Create a new transaction
    const transaction = new Transaction();
    
    // Check if recipient token account exists, if not create it
    try {
      await getAccount(connection, recipientTokenAccount);
    } catch (error: any) {
      if (error.name === 'TokenAccountNotFoundError') {
        // Add instruction to create the associated token account for recipient
        transaction.add(
          createAssociatedTokenAccountInstruction(
            escrowPublicKey,
            recipientTokenAccount,
            recipientPublicKey,
            usdcMint
          )
        );
      } else {
        throw error;
      }
    }
    
    // Convert amount to token units (USDC has 6 decimals)
    const tokenAmount = Math.round(pendingTransfer.amount * 1_000_000);
    
    // Add the transfer instruction
    transaction.add(
      createTransferCheckedInstruction(
        escrowTokenAccount,
        usdcMint,
        recipientTokenAccount,
        escrowPublicKey,
        tokenAmount,
        6 // USDC decimals
      )
    );
    
    // Sign and send the transaction
    const signature = await sendAndConfirmTransaction(
      connection,
      transaction,
      [escrowKeypair]
    );
    
    // Update the pending transfer status
    const { error: updateError } = await supabase
      .from("pending_transfers")
      .update({
        status: "completed",
        claimed_at: new Date(),
        recipient_id: user.id,
        claim_transaction_signature: signature
      })
      .eq("id", transferId);
    
    if (updateError) {
      console.error("Error updating pending transfer:", updateError);
      // The transfer was successful on-chain, so we return success even if DB update fails
    }
    
    // Record the completed transfer in the transfers table
    const { error: transferRecordError } = await supabase
      .from("transfers")
      .insert({
        sender_id: pendingTransfer.sender_id,
        recipient_id: user.id,
        amount: pendingTransfer.amount,
        fee: pendingTransfer.fee,
        status: "completed",
        transaction_signature: signature,
        message: pendingTransfer.message,
        pending_transfer_id: transferId
      });
    
    if (transferRecordError) {
      console.error("Error recording completed transfer:", transferRecordError);
      // The transfer was successful on-chain, so we return success even if DB recording fails
    }
    
    return {
      success: true,
      message: "Transfer claimed successfully",
      signature
    };
  } catch (error) {
    console.error("Error claiming pending transfer:", error);
    return {
      success: false,
      message: "Failed to claim transfer"
    };
  }
}


//TODO test out the transfers pending after we do the first initila test
/**
 * Get all pending transfers for the current user
 * @returns List of pending transfers waiting to be claimed
 */
export async function getPendingTransfersForUser(): Promise<{
  success: boolean;
  pendingTransfers?: Array<{
    id: string;
    amount: number;
    sender: any;
    message?: string;
    createdAt: string;
  }>;
  message?: string;
}> {
    /**
     * -- Create pending_transfers table to track transfers to users who don't have accounts yet
CREATE TABLE public.pending_transfers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID NOT NULL REFERENCES auth.users(id),
  recipient_contact TEXT NOT NULL,
  recipient_contact_type TEXT NOT NULL CHECK (recipient_contact_type IN ('email', 'phone')),
  recipient_id UUID REFERENCES auth.users(id),
  amount NUMERIC NOT NULL CHECK (amount > 0),
  status TEXT NOT NULL CHECK (status IN ('pending', 'completed', 'expired', 'refunded')),
  message TEXT,
  transaction_signature TEXT NOT NULL,
  claim_transaction_signature TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  claimed_at TIMESTAMP WITH TIME ZONE,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  CONSTRAINT pending_transfers_recipient_id_check CHECK (
    (status = 'pending' AND recipient_id IS NULL) OR
    (status IN ('completed', 'expired', 'refunded'))
  )
);

-- Create transfers table to track completed transfers
CREATE TABLE public.transfers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID NOT NULL REFERENCES auth.users(id),
  recipient_id UUID NOT NULL REFERENCES auth.users(id),
  amount NUMERIC NOT NULL CHECK (amount > 0),
  status TEXT NOT NULL CHECK (status IN ('completed', 'failed')),
  transaction_signature TEXT NOT NULL,
  message TEXT,
  pending_transfer_id UUID REFERENCES public.pending_transfers(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create platform_wallets table to store platform-owned wallets like escrow
CREATE TABLE public.platform_wallets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wallet_type TEXT NOT NULL UNIQUE CHECK (wallet_type IN ('escrow', 'fees', 'treasury')),
  solana_address TEXT NOT NULL UNIQUE,
  encrypted_private_key TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.pending_transfers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transfers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.platform_wallets ENABLE ROW LEVEL SECURITY;

-- Create policies for pending_transfers
CREATE POLICY "Users can view their own pending transfers as sender" 
  ON public.pending_transfers
  FOR SELECT
  USING (auth.uid() = sender_id);

CREATE POLICY "Users can view pending transfers addressed to them" 
  ON public.pending_transfers
  FOR SELECT
  USING (
    status = 'pending' AND
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND
      (
        (recipient_contact_type = 'email' AND email = recipient_contact) OR
        (recipient_contact_type = 'phone' AND phone = recipient_contact)
      )
    )
  );

-- Create policies for transfers
CREATE POLICY "Users can view their own transfers" 
  ON public.transfers
  FOR SELECT
  USING (auth.uid() = sender_id OR auth.uid() = recipient_id);

-- Create policies for platform_wallets (admin only)
CREATE POLICY "Only admins can view platform wallets" 
  ON public.platform_wallets
  FOR SELECT
  USING (auth.jwt() ->> 'role' = 'service_role');

CREATE POLICY "Only admins can insert platform wallets" 
  ON public.platform_wallets
  FOR INSERT
  WITH CHECK (auth.jwt() ->> 'role' = 'service_role');

CREATE POLICY "Only admins can update platform wallets" 
  ON public.platform_wallets
  FOR UPDATE
  USING (auth.jwt() ->> 'role' = 'service_role');
     * 
     */
  try {
    const supabase = await createClient();
    
    // Get the current authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return { 
        success: false, 
        message: "Authentication required"
      };
    }
    
    // Get the user's contact information
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("email, phone")
      .eq("id", user.id)
      .single();
    
    if (profileError || !profile) {
      console.error("Error fetching user profile:", profileError);
      return { 
        success: false, 
        message: "User profile not found"
      };
    }
    
    // Query for pending transfers matching the user's email or phone
    const { data: pendingTransfers, error: transfersError } = await supabase
      .from("pending_transfers")
      .select(`
        id,
        amount,
        message,
        created_at,
        sender_id,
        profiles(username, email)
      `)
      .eq("status", "pending")
      .or(`recipient_contact.eq.${profile.email},recipient_contact.eq.${profile.phone}`)
      .order("created_at", { ascending: false });
    
    if (transfersError) {
      console.error("Error fetching pending transfers:", transfersError);
      return { 
        success: false, 
        message: "Failed to fetch pending transfers"
      };
    }
    
    // Format the response
    const formattedTransfers = pendingTransfers.map(transfer => ({
      id: transfer.id,
      amount: transfer.amount,
      sender: transfer.profiles  ?? "Unknown sender",
      message: transfer.message,
      createdAt: transfer.created_at
    }));
    
    return {
      success: true,
      pendingTransfers: formattedTransfers
    };
  } catch (error) {
    console.error("Error getting pending transfers:", error);
    return {
      success: false,
      message: "Failed to get pending transfers"
    };
  }
}

/**
 * 
 * -- Create user_wallets table to store Solana wallet information
CREATE TABLE public.user_wallets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  solana_address TEXT NOT NULL,
  encrypted_private_key TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add a unique constraint on user_id to ensure one wallet per user
ALTER TABLE public.user_wallets ADD CONSTRAINT user_wallets_user_id_key UNIQUE (user_id);

-- Add a unique constraint on solana_address to ensure addresses are unique
ALTER TABLE public.user_wallets ADD CONSTRAINT user_wallets_solana_address_key UNIQUE (solana_address);

-- Enable Row Level Security
ALTER TABLE public.user_wallets ENABLE ROW LEVEL SECURITY;

-- Create policy to allow users to view only their own wallet
CREATE POLICY "Users can view their own wallet" 
  ON public.user_wallets
  FOR SELECT
  USING (auth.uid() = user_id);

-- Create policy to allow users to insert their own wallet
CREATE POLICY "Users can insert their own wallet" 
  ON public.user_wallets
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create policy to allow users to update their own wallet
CREATE POLICY "Users can update their own wallet" 
  ON public.user_wallets
  FOR UPDATE
  USING (auth.uid() = user_id);

-- Create policy to allow service role to manage all wallets
CREATE POLICY "Service role can manage all wallets" 
  ON public.user_wallets
  USING (auth.jwt() ->> 'role' = 'service_role');

-- Add this table to realtime publication for live updates
ALTER PUBLICATION supabase_realtime ADD TABLE public.user_wallets;

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update updated_at
CREATE TRIGGER set_updated_at
BEFORE UPDATE ON public.user_wallets
FOR EACH ROW
EXECUTE FUNCTION public.handle_updated_at();

-- Add comment to table
COMMENT ON TABLE public.user_wallets IS 'Stores encrypted Solana wallet information for users';
 * 
 */

/**
 * Create a new wallet for the current authenticated user
 * @returns Result of wallet creation
 */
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
    
    // Get the current authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return { 
        success: false, 
        message: "Authentication required" 
      };
    }
    
    // Check if user already has a wallet
    const { data: existingWallet, error: walletCheckError } = await supabase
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
          balance: await getUSDCBalance(existingWallet.solana_address)
        }
      };
    }
    
    // Generate a new Solana wallet
    const wallet = generateSolanaWallet();
    const encryptedKey = encryptPrivateKey(wallet.privateKey);
    
    // Store the wallet in the database
    const { error: insertError } = await supabase
      .from("user_wallets")
      .insert({
        user_id: user.id,
        solana_address: wallet.address,
        encrypted_private_key: encryptedKey
      });
    
    if (insertError) {
      console.error("Error creating wallet:", insertError);
      return {
        success: false,
        message: "Failed to create wallet"
      };
    }
    
    return {
      success: true,
      message: "Wallet created successfully",
      wallet: {
        address: wallet.address,
        balance: 0 // New wallet starts with 0 balance
      }
    };
  } catch (error) {
    console.error("Error creating user wallet:", error);
    return {
      success: false,
      message: "Failed to create wallet"
    };
  }
}

export const getRPCUrl =async () => {
  return SOLANA_RPC_URL;
};


