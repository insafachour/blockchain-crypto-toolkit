const { sha256 } = require("ethereum-cryptography/sha256");
const { keccak256 } = require("ethereum-cryptography/keccak");
const { toHex, utf8ToBytes } = require("ethereum-cryptography/utils");

function compareHashes(message) {
    const bytes = utf8ToBytes(message);

    console.log("Message:", message);
    console.log("SHA-256:", toHex(sha256(bytes)));
    console.log("Keccak-256:", toHex(keccak256(bytes)));
}

compareHashes("Blockchain");
compareHashes("blockchain");

function hammingDistance(hash1, hash2) {
    let count = 0;

    for (let i = 0; i < hash1.length; i++) {
        let xor = hash1[i] ^ hash2[i];

        while (xor !== 0) {
            count += xor & 1;
            xor >>>= 1;
        }
    }

    return count;
}

const hash1 = sha256(utf8ToBytes("Blockchain"));
const hash2 = sha256(utf8ToBytes("blockchain"));

const distance = hammingDistance(hash1, hash2);

console.log("Different bits:", distance);
console.log("Avalanche effect:", (distance / 256 * 100).toFixed(2) + "%");

const k1 = keccak256(utf8ToBytes("Blockchain"));
const k2 = keccak256(utf8ToBytes("blockchain"));

const d = hammingDistance(k1, k2);

console.log("Keccak-256:", (d / 256 * 100).toFixed(2) + "%");