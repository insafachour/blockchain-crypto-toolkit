const { randomBytes } = require("node:crypto");
const { performance } = require("node:perf_hooks");
const { sha256 } = require("ethereum-cryptography/sha256");
const { keccak256 } = require("ethereum-cryptography/keccak");

function benchmark(hashFunction, message, iterations) {

    // Warm-up
    for (let i = 0; i < 1000; i++) {
        hashFunction(message);
    }

    const start = performance.now();

    for (let i = 0; i < iterations; i++) {
        hashFunction(message);
    }

    const duration = performance.now() - start;

    return {
        "Total time (ms)": duration.toFixed(2),
        "Hashes/sec": Math.round(iterations * 1000 / duration)
    };
}

const iterations = 10000;
const sizes = [32, 256, 1024, 4096];

for (const size of sizes) {
    const message = randomBytes(size);

    console.log(`\nMessage size: ${size} bytes`);

    console.table({
        "SHA-256": benchmark(sha256, message, iterations),
        "Keccak-256": benchmark(keccak256, message, iterations)
    });
}