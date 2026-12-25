require("dotenv").config();
const { ethers } = require("ethers");

const provider = new ethers.JsonRpcProvider(
    `https://eth-sepolia.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY}`
);

async function main() {
    const block = await provider.getBlock("latest");

    if (block.transactions.length === 0) {
        console.log("No transactions in this block.");
        return;
    }

    const txHash = block.transactions[0];

    console.log("Transaction hash:", txHash);

    const trace = await provider.send(
        "debug_traceTransaction",
        [txHash, { tracer: "callTracer" }]
    );

    console.log(JSON.stringify(trace, null, 2));
}

main().catch(error => console.error(error.message));