const fs = require("node:fs");
const { sha256 } = require("ethereum-cryptography/sha256");
const { toHex } = require("ethereum-cryptography/utils");

function hashFile(filePath) {
    const content = fs.readFileSync(filePath);
    return toHex(sha256(content));
}

function verifyFile(filePath, expectedHash) {
    return hashFile(filePath) === expectedHash;
}

const [command, file, expectedHash] = process.argv.slice(2);

if (command === "hash" && file) {
    console.log(hashFile(file));

} else if (command === "verify" && file && expectedHash) {
    if (verifyFile(file, expectedHash)) {
        console.log("File integrity verified.");
    } else {
        console.log("Warning: hash mismatch!");
    }

} else {
    console.log("Usage: hash <file> or verify <file> <hash>");
}