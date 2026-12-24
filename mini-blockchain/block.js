const { sha256 } = require("ethereum-cryptography/sha256");
const { utf8ToBytes, toHex } = require("ethereum-cryptography/utils");

class Block {
    constructor(index, transactions, previousHash) {
        this.index = index;
        this.timestamp = Date.now();
        this.transactions = transactions;
        this.previousHash = previousHash;
        this.nonce = 0;
        this.hash = this.calculateHash();
    }

    calculateHash() {
        const data = JSON.stringify([
            this.index,
            this.timestamp,
            this.transactions,
            this.previousHash,
             this.nonce
        ]);

        return toHex(sha256(utf8ToBytes(data)));
    }
    mineBlock(difficulty) {
    const target = "0".repeat(difficulty);

    while (!this.hash.startsWith(target)) {
        this.nonce++;
        this.hash = this.calculateHash();
    }

    console.log("Block mined:", this.hash);
    console.log("Nonce:", this.nonce);
}
}

class Blockchain {
    constructor() {
        this.chain = [new Block(0, [], "0")];
    }

    addBlock(transactions) {
        const previousBlock = this.chain[this.chain.length - 1];

        const newBlock = new Block(
            this.chain.length,
            transactions,
            previousBlock.hash
        );
        newBlock.mineBlock(4);

        this.chain.push(newBlock);
    }


isChainValid() {
    for (let i = 0; i < this.chain.length; i++) {
        const current = this.chain[i];

        if (current.hash !== current.calculateHash()) {
            return false;
        }

        if (i > 0) {
            const previous = this.chain[i - 1];

            if (current.previousHash !== previous.hash) {
                return false;
            }
        }
        if (i > 0 && !current.hash.startsWith("0000")) {
               return false;
}
    }

    return true;
}
}

const blockchain = new Blockchain();

blockchain.addBlock(["Insaf sends 10 to Alice"]);
blockchain.addBlock(["Alice sends 5 to Bob"]);

console.log(blockchain.chain);

console.log("Before modification:",
    blockchain.isChainValid()
);

blockchain.chain[1].transactions = [
    "Insaf sends 999 to Alice"
];

console.log("After modification:",
    blockchain.isChainValid()
);

for (let difficulty = 1; difficulty <= 4; difficulty++) {
    const block = new Block(1, ["Test transaction"], "0");

    const start = performance.now();

    block.mineBlock(difficulty);

    const duration = performance.now() - start;

    console.log("Difficulty:", difficulty);
    console.log("Time (ms):", duration.toFixed(2));
    console.log("-------------------");
}