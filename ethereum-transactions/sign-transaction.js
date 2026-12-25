const { ethers } = require("ethers");

async function main() {
    // Temporary test wallets
    const wallet = ethers.Wallet.createRandom();
    const receiver = ethers.Wallet.createRandom();

    const transaction = {
        to: receiver.address,
        value: ethers.parseEther("0.001"),
        nonce: 0,
        gasLimit: 21000,
        maxFeePerGas: ethers.parseUnits("2", "gwei"),
        maxPriorityFeePerGas: ethers.parseUnits("1", "gwei"),
        chainId: 11155111,
        type: 2
    };

    const signed = await wallet.signTransaction(transaction);

    const decoded = ethers.Transaction.from(signed);

    console.log("Sender:", wallet.address);
    console.log("Recovered sender:", decoded.from);
    console.log("Transaction hash:", decoded.hash);
    console.log("Signature valid:", decoded.from === wallet.address);
}

main().catch(console.error);