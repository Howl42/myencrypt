const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export function encrypt(text: string, key: string): string {
  let result = "";
  for (let i = 0; i < text.length; i++) {
    const textCode = text.charCodeAt(i);
    const keyCode = key.charCodeAt(i % key.length);
    const xor = textCode ^ keyCode;

    // Konversi hasil XOR ke 2 karakter base62
    const index1 = xor % 62;
    const index2 = Math.floor(xor / 62) % 62;

    result += chars[index1] + chars[index2];
  }
  return result;
}

export function decrypt(cipher: string, key: string): string {
  let result = "";
  for (let i = 0; i < cipher.length; i += 2) {
    const c1 = chars.indexOf(cipher[i]);
    const c2 = chars.indexOf(cipher[i + 1]);

    if (c1 === -1 || c2 === -1) continue;

    const xor = c1 + c2 * 62;
    const keyCode = key.charCodeAt((i / 2) % key.length);
    const textCode = xor ^ keyCode;
    result += String.fromCharCode(textCode);
  }
  return result;
}
