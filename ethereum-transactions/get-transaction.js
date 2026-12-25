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
    const tx = await provider.getTransaction(txHash);

    console.log("Transaction hash:", tx.hash);
    console.log("From:", tx.from);
    console.log("To:", tx.to);
    console.log("Value:", ethers.formatEther(tx.value), "ETH");
    console.log("Nonce:", tx.nonce);
    console.log("Gas limit:", tx.gasLimit.toString());
    console.log("Input data:", tx.data);
    const receipt = await provider.getTransactionReceipt(txHash);

    console.log("Status:",
        receipt.status === 1 ? "Success" : "Failed"
    );

    console.log("Gas used:", receipt.gasUsed.toString());

    console.log("Transaction fee:",
        ethers.formatEther(receipt.fee), "ETH"
    );

    console.log("Number of events:", receipt.logs.length);
}

main().catch(console.error);