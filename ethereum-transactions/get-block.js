require("dotenv").config();
const { ethers } = require("ethers");

const provider = new ethers.JsonRpcProvider(
    `https://eth-sepolia.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY}`
);

async function main() {
    const block = await provider.getBlock("latest");

    console.log("Block number:", block.number);
    console.log("Hash:", block.hash);
    console.log("Previous hash:", block.parentHash);
    console.log("Timestamp:", new Date(block.timestamp * 1000));
    console.log("Number of transactions:", block.transactions.length);
}

main().catch(console.error);