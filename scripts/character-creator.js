function statRoller() {
        let rolls = [];
        for (let i = 0; i < 4; i++) {
            rolls.push(Math.floor(Math.random() * 6) + 1);
        }
        let lowest = Math.min(...rolls);
        let total = rolls.reduce((a, b) => a + b, 0) - lowest;
        return total;
    }