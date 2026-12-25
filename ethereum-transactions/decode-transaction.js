const { ethers } = require("ethers");

const abi = [
    "function transfer(address to, uint256 amount)"
];

const iface = new ethers.Interface(abi);

// Simulate encoded transaction data
const data = iface.encodeFunctionData("transfer", [
    "0x0000000000000000000000000000000000000001",
    100
]);

console.log("Encoded data:", data);

// Decode transaction data
const decoded = iface.parseTransaction({ data });

console.log("Function:", decoded.name);
console.log("Recipient:", decoded.args[0]);
console.log("Amount:", decoded.args[1].toString());

const signature = "transfer(address,uint256)";

const hash = ethers.id(signature);
const selector = hash.slice(0, 10);

console.log("Function signature:", signature);
console.log("Keccak-256:", hash);
console.log("Function selector:", selector);