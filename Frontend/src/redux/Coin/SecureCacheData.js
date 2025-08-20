import { YOUR_SECRET_KEY } from "@/config/api";
import CryptoJS from "crypto-js"; 

export const encryptData = (data) => {
  try {
    const ciphertext = CryptoJS.AES.encrypt(data, YOUR_SECRET_KEY).toString();
    return ciphertext;
  } catch (error) {
    console.error("Encryption error:", error);
    return null;
  }
};


export const decryptData = (cryptedData) => {
  try {
    const bytes = CryptoJS.AES.decrypt(cryptedData, YOUR_SECRET_KEY);
    const plaintext = bytes.toString(CryptoJS.enc.Utf8);
    return plaintext;
  } catch (error) {
    console.error("Decryption error:", error);
    return null;
  }
};
