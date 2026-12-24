const { sha256 } = require("ethereum-cryptography/sha256");
const { utf8ToBytes, toHex } = require("ethereum-cryptography/utils");

const transactions = [
    "Alice sends 100 to Bob",
    "Bob sends 5 to Insaf",
    "Insaf sends 3 to Sara",
    "Sara sends 2 to Alice"
];

// Hash each transaction
const leaves = transactions.map(
    tx => sha256(utf8ToBytes(tx))
);

// Combine and hash two nodes
function hashPair(left, right) {
    return sha256(Buffer.concat([left, right]));
}

// Intermediate level
const H12 = hashPair(leaves[0], leaves[1]);
const H34 = hashPair(leaves[2], leaves[3]);

// Merkle Root
const root = hashPair(H12, H34);

console.log("Merkle Root:", toHex(root));

function verifyTransaction(transaction, proof, expectedRoot) {
    let currentHash = sha256(utf8ToBytes(transaction));

    for (const node of proof) {
        if (node.position === "right") {
            currentHash = hashPair(currentHash, node.hash);
        } else {
            currentHash = hashPair(node.hash, currentHash);
        }
    }

    return toHex(currentHash) === toHex(expectedRoot);
}

const proof = [
    { position: "right", hash: leaves[1] },
    { position: "right", hash: H34 }
];

console.log("Original transaction:",
    verifyTransaction(transactions[0], proof, root)
);

console.log("Fake transaction:",
    verifyTransaction("Alice sends 999 to Bob", proof, root)
);


function buildMerkleTree(transactions) {
    if (transactions.length === 0) {
        throw new Error("No transactions");
    }

    let level = transactions.map(
        tx => sha256(utf8ToBytes(tx))
    );

    while (level.length > 1) {
        const nextLevel = [];

        for (let i = 0; i < level.length; i += 2) {
            const left = level[i];
            const right = level[i + 1] || left;

            nextLevel.push(hashPair(left, right));
        }

        level = nextLevel;
    }

    return level[0];
}

console.log("Automatic Merkle Root:",
    toHex(buildMerkleTree(transactions))
);

function generateProof(transactions, index) {
    if (!Number.isInteger(index) || index < 0 ||
        index >= transactions.length) {
        throw new Error("Invalid transaction index");
    }

    let level = transactions.map(
        tx => sha256(utf8ToBytes(tx))
    );

    const proof = [];

    while (level.length > 1) {
        const isRight = index % 2 === 1;
        const siblingIndex = isRight ? index - 1 : index + 1;

        proof.push({
            position: isRight ? "left" : "right",
            hash: level[siblingIndex] || level[index]
        });

        const nextLevel = [];

        for (let i = 0; i < level.length; i += 2) {
            nextLevel.push(
                hashPair(level[i], level[i + 1] || level[i])
            );
        }

        index = Math.floor(index / 2);
        level = nextLevel;
    }

    return proof;
}


const automaticProof = generateProof(transactions, 2);

console.log("Proof verified:",
    verifyTransaction(
        transactions[2],
        automaticProof,
        buildMerkleTree(transactions)
    )
);



for (const size of [4, 16, 256, 1024, 65536]) {
    const txs = Array.from(
        { length: size },
        (_, i) => `Transaction ${i}`
    );

    const proof = generateProof(txs, 0);

    console.log(
        `${size} transactions: ${proof.length} proof hashes`
    );
}