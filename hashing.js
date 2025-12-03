const crypto = require("crypto");

console.log("\n MD5 Hashing: ");
const md5Hash = crypto.createHash("md5").update("password123").digest("hex");
console.log("Input: password123");
console.log("MD5 HashedPassword: ", md5Hash);

const sha256Hash = crypto
  .createHash("sha256")
  .update("password123")
  .digest("hex");
console.log("Input: password123");
console.log("sha256 HashedPassword: ", sha256Hash);

const sha512Hash = crypto
  .createHash("sha512")
  .update("password123")
  .digest("hex");
console.log("Input: password123");
console.log("sha512 HashedPassword: ", sha512Hash);
