const { secp256k1 } = require("ethereum-cryptography/secp256k1");
const { sha256 } = require("ethereum-cryptography/sha256");
const { utf8ToBytes, toHex } = require("ethereum-cryptography/utils");

const privateKey = secp256k1.utils.randomPrivateKey();
const publicKey = secp256k1.getPublicKey(privateKey);

const message = "Insaf approves this document";
const hash = sha256(utf8ToBytes(message));

// Sign with private key
const signature = secp256k1.sign(hash, privateKey);

// Verify with public key
const valid = secp256k1.verify(signature, hash, publicKey);

console.log("Message:", message);
console.log("Signature:", signature.toCompactHex());
console.log("Valid signature:", valid);


const modifiedMessage = "Insaf rejects this document";

const modifiedHash = sha256(
    utf8ToBytes(modifiedMessage)
);

const modifiedValid = secp256k1.verify(
    signature, modifiedHash, publicKey
);

console.log("Original message:", valid);
console.log("Modified message:", modifiedValid);


const attackerPrivateKey = secp256k1.utils.randomPrivateKey();

const fakeSignature = secp256k1.sign(
    hash, attackerPrivateKey
);

const fakeValid = secp256k1.verify(
    fakeSignature, hash, publicKey
);

console.log("Fake signature:", fakeValid);