import { Keypair, Transaction } from "@solana/web3.js";
import CryptoJS from "crypto-js";

const ENCRYPTION_SECRET = process.env.ENCRYPTION_SECRET || "supersecretkey";

/**
 * Generates a new Solana wallet for a user.
 */
export const generateSolanaWallet = () => {
  const keypair = Keypair.generate();
  return {
    address: keypair.publicKey.toBase58(),
    privateKey: Array.from(keypair.secretKey), // Store as array for consistent handling
  };
};

/**
 * Encrypts a private key before storing it
 */
export const encryptPrivateKey = (privateKey: number[] | Uint8Array) => {
  // Convert to JSON string before encryption
  const privateKeyString = JSON.stringify(privateKey);
  return CryptoJS.AES.encrypt(privateKeyString, ENCRYPTION_SECRET).toString();
};

/**
 * Decrypts a private key using the app's encryption key
 * @param encryptedKey The encrypted private key string
 * @returns The decrypted private key as a Uint8Array
 */
export const decryptPrivateKey = (encryptedKey: string): Uint8Array => {
  try {
    // Get the encryption key from environment variables
    const encryptionKey = process.env.ENCRYPTION_SECRET || "supersecretkey";

    // Decrypt the data
    const bytes = CryptoJS.AES.decrypt(encryptedKey, encryptionKey);

    // Convert to string (should be a JSON array)
    const decryptedString = bytes.toString(CryptoJS.enc.Utf8);

    try {
      // Try to parse as JSON array
      const privateKeyArray = JSON.parse(decryptedString);
      return new Uint8Array(privateKeyArray);
    } catch (e) {
      console.error("Failed to parse decrypted key as JSON:", e);

      // Fallback to hex conversion if JSON parsing fails
      const privateKeyHex = bytes.toString(CryptoJS.enc.Hex);
      return new Uint8Array(
        privateKeyHex.match(/.{1,2}/g)!.map((byte) => parseInt(byte, 16)),
      );
    }
  } catch (error) {
    console.error("Error decrypting private key:", error);
    throw new Error("Failed to decrypt private key: " + error);
  }
};

/**
 * Reconstructs a Keypair from a decrypted private key and signs a transaction
 * @param transaction The transaction to sign
 * @param decryptedPrivateKey The decrypted private key array
 * @returns Signed transaction
 */
export const signTransaction = (
  transaction: Transaction,
  decryptedPrivateKey: number[],
) => {
  // Convert the number array back to Uint8Array for Keypair reconstruction
  const secretKey = Uint8Array.from(decryptedPrivateKey);

  // Reconstruct the keypair from the secret key
  const keypair = Keypair.fromSecretKey(secretKey);

  // Sign the transaction
  transaction.sign(keypair);

  return transaction;
};
