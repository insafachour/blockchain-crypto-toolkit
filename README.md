# blockchain-crypto-toolkit
Practical exploration of cryptographic primitives and Ethereum fundamentals.
## Avalanche Effect Analysis

### Experimental Methodology
- Sample size: 1,000 random messages
- Input size: 256 bits
- Mutation: Single random bit flip
- Metric: Hamming distance

### Results

| Algorithm | Average avalanche effect |
|-----------|--------------------------|
| SHA-256   | 50.14%                   |
| Keccak-256| 49.80%                   |

### Conclusion
Both algorithms exhibit an avalanche effect
close to the expected theoretical average of 50%.
These results do not establish the overall
cryptographic security of either algorithm.


## Digital Signatures and Ethereum Addresses

### Features
- Secure test private key generation
- Public key derivation using secp256k1
- Ethereum address derivation using Keccak-256
- ECDSA signature generation and verification

### Security tests

| Test | Expected result |
|------|-----------------|
| Original message | Valid |
| Modified message | Invalid |
| Forged signature | Invalid |

## Merkle Trees and Proofs

### Features
- Dynamic binary Merkle tree construction
- Merkle root calculation
- Automatic inclusion proof generation
- Transaction inclusion verification

### Proof Scalability

| Transactions | Proof hashes |
|-------------:|-------------:|
| 4            | 2            |
| 16           | 4            |
| 256          | 8            |
| 1024         | 10           |
| 65536        | 16           |

The proof size grows logarithmically: O(log n).

This educational implementation demonstrates
efficient data integrity and inclusion verification.

## Mini Blockchain and Consensus Models

### Features
- Block creation and hash chaining
- Blockchain integrity verification
- Transaction tampering detection
- Proof of Work simulation
- Mining difficulty experiment
- Proof of Stake selection simulation
- Simplified slashing mechanism

### Limitations
This educational implementation does not include
a distributed peer-to-peer network or a production
consensus protocol.

## Ethereum Transactions

### Features
- Ethereum Sepolia connectivity through Alchemy
- Block and transaction inspection
- Transaction receipt analysis
- ABI encoding and decoding
- Function selector calculation
- Smart contract event inspection
- Offline transaction signing and sender recovery

### Technologies
Node.js, ethers.js, Alchemy, JSON-RPC and Ethereum.

### Limitations
Transaction tracing requires Debug API access.
Transaction signing is demonstrated offline.

## Smart Contract Security Laboratory

### Features
- Broken access control demonstration
- Secure access control implementation
- Role-Based Access Control with OpenZeppelin
- Automated Solidity security tests
- Fuzz testing
- Role revocation verification
- Privilege escalation prevention

### Tools
Solidity, Hardhat 3, OpenZeppelin.