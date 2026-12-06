import { describe, expect, it } from 'vitest';
import { evaluateGuess } from './evaluate-guess';

describe('evaluateGuess', () => {
    it('counts exact and misplaced matches separately', () => {
        expect(evaluateGuess('1234', '1325')).toEqual({
            bulls: 1,
            cows: 2,
        });
    });

    it('returns zero bulls and cows when no digits match', () => {
        expect(evaluateGuess('1234', '5678')).toEqual({
            bulls: 0,
            cows: 0,
        });
    });
});
