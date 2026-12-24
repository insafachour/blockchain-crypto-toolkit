const { randomBytes } = require("node:crypto");
const { sha256 } = require("ethereum-cryptography/sha256");
const { keccak256 } = require("ethereum-cryptography/keccak");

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

function benchmark(iterations) {
    let totalSHA = 0;
    let totalKeccak = 0;

    for (let i = 0; i < iterations; i++) {
        const original = randomBytes(32);
        const modified = Buffer.from(original);

        const bit = Math.floor(Math.random() * 256);
        modified[Math.floor(bit / 8)] ^= 1 << (bit % 8);

        totalSHA += hammingDistance(
            sha256(original), sha256(modified)
        );

        totalKeccak += hammingDistance(
            keccak256(original), keccak256(modified)
        );
    }

    console.table({
        "SHA-256": {
            "Average avalanche (%)": 
                (totalSHA / (iterations * 256) * 100).toFixed(2)
        },
        "Keccak-256": {
            "Average avalanche (%)": 
                (totalKeccak / (iterations * 256) * 100).toFixed(2)
        }
    });
}

benchmark(1000);