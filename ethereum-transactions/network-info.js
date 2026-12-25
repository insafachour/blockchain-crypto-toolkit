require("dotenv").config();
const { ethers } = require("ethers");

const apiKey = process.env.ALCHEMY_API_KEY;

const provider = new ethers.JsonRpcProvider(
    `https://eth-sepolia.g.alchemy.com/v2/${apiKey}`
);

async function main() {
    const network = await provider.getNetwork();
    const blockNumber = await provider.getBlockNumber();

    console.log("Network:", network.name);
    console.log("Chain ID:", network.chainId.toString());
    console.log("Latest block:", blockNumber);
}

main().catch(console.error);