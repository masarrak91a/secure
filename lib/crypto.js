import CryptoJS from "crypto-js";

const IV_BYTES = 8;
const KEY_BYTES = 24;

function getEncryptionKey() {
  const secret =
    process.env.NEXT_PUBLIC_ENCRYPTION_KEY ||
    process.env.ENCRYPTION_KEY ||
    "secure-messaging-assignment-key";

  if (!secret) {
    throw new Error("ENCRYPTION_KEY is not configured");
  }

  const key = CryptoJS.SHA256(secret);
  key.sigBytes = KEY_BYTES;
  key.clamp();

  return key;
}

function generateIv() {
  return CryptoJS.lib.WordArray.random(IV_BYTES);
}

function parseIv(iv) {
  return CryptoJS.enc.Base64.parse(iv);
}

export function encryptMessage(message) {
  const iv = generateIv();
  const encrypted = CryptoJS.TripleDES.encrypt(message, getEncryptionKey(), {
    iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });

  return {
    ciphertext: encrypted.ciphertext.toString(CryptoJS.enc.Base64),
    hexCiphertext: encrypted.ciphertext.toString(CryptoJS.enc.Hex),
    iv: iv.toString(CryptoJS.enc.Base64),
  };
}

export function decryptMessage({ ciphertext, iv }) {
  const decrypted = CryptoJS.TripleDES.decrypt(
    { ciphertext: CryptoJS.enc.Base64.parse(ciphertext) },
    getEncryptionKey(),
    {
      iv: parseIv(iv),
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    }
  );

  return decrypted.toString(CryptoJS.enc.Utf8);
}
