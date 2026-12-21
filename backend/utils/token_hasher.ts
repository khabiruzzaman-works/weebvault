export function hash_token(token:string):string {
  return new Bun.CryptoHasher("sha256").update(token).digest("hex");
}
