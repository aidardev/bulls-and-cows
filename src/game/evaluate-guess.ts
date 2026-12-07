type GuessResult = {
    bulls: number;
    cows: number;
};

export const evaluateGuess = (secret: string, guess: string): GuessResult => {
    const guessArr = [...guess];

    const bulls = guessArr.filter((char, index) => char === secret[index]).length;

    const cows = guessArr.filter(
        (char, index) => secret.includes(char) && char !== secret[index],
    ).length;

    return { bulls, cows };
};
