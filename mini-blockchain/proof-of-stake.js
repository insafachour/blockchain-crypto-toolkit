const validators = [
    { name: "Insaf", stake: 50 },
    { name: "Alice", stake: 30 },
    { name: "Bob", stake: 20 }
];

function selectValidator(validators) {
    const totalStake = validators.reduce(
        (sum, v) => sum + v.stake, 0
    );

    let random = Math.random() * totalStake;

    for (const validator of validators) {
        random -= validator.stake;

        if (random < 0) {
            return validator.name;
        }
    }
}

const results = {
    Insaf: 0,
    Alice: 0,
    Bob: 0
};

for (let i = 0; i < 1000; i++) {
    const selected = selectValidator(validators);
    results[selected]++;
}

console.table(results);

function slashValidator(name, penaltyRate) {
    const validator = validators.find(
        v => v.name === name
    );

    if (validator) {
        validator.stake *= (1 - penaltyRate);
    }
}

slashValidator("Insaf", 0.20);

console.table(validators);