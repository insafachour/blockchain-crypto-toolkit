const { secp256k1 } = require("ethereum-cryptography/secp256k1");
const { toHex } = require("ethereum-cryptography/utils");
const { keccak256 } = require("ethereum-cryptography/keccak");

// Generate a test private key
const privateKey = secp256k1.utils.randomPrivateKey();

// Derive the uncompressed public key
const publicKey = secp256k1.getPublicKey(privateKey, false);

// Derive the Ethereum address
const hash = keccak256(publicKey.slice(1));
const address = "0x" + toHex(hash.slice(-20));

console.log("Public key:", toHex(publicKey));
console.log("Ethereum address:", address);