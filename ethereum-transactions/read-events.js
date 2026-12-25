require("dotenv").config();
const { ethers } = require("ethers");

const provider = new ethers.JsonRpcProvider(
    `https://eth-sepolia.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY}`
);

const iface = new ethers.Interface([
    "event Transfer(address indexed from, address indexed to, uint256 value)"
]);

async function main() {
    const latest = await provider.getBlockNumber();

    const logs = await provider.getLogs({
        fromBlock: latest - 4,
        toBlock: latest,
        topics: [iface.getEvent("Transfer").topicHash]
    });

    for (const log of logs) {
        // Select ERC-20-style events
        if (log.topics.length !== 3 || log.data.length !== 66) {
            continue;
        }

        const event = iface.parseLog(log);

        console.log("Contract:", log.address);
        console.log("From:", event.args.from);
        console.log("To:", event.args.to);
        console.log("Amount:", event.args.value.toString());
        console.log("----------------");
    }
}

main().catch(error => console.error(error.code));