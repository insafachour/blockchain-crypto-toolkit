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
