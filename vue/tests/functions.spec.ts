/**
 * Basic happy-flow unit tests for the front-end helper functions.
 *
 * These tests exercise the pure helpers in `src/lib/functions.ts`.
 *
 * Suggestions for the team Tester to extend these tests:
 * - cover `validate_all_fields` with realistic field definitions
 * - add deterministic cases for the random_* helpers by seeding the
 *   random source or asserting on the output format/charset only
 */
import { describe, expect, it } from 'vitest';
import { pad, padFloat, is_valid, random_token, random_from_list } from '@/lib/functions';

describe('functions', () => {
    it('pads numbers to the requested number of digits', () => {
        expect(pad(3)).toBe('03');
        expect(pad(3, 4)).toBe('0003');
        expect(pad(1234)).toBe('1234');
    });

    it('pads floats with a whole part and truncated/expanded decimals', () => {
        expect(padFloat(3.5, 1, 2)).toBe('3.50');
        expect(padFloat(3.567, 1, 2)).toBe('3.56');
        expect(padFloat(3.5, 3, 0)).toBe('003');
    });

    it('validates positive numeric ids and unwraps id objects', () => {
        expect(is_valid(1)).toBe(true);
        expect(is_valid({ id: 5 })).toBe(true);
        expect(is_valid(0)).toBe(false);
        expect(is_valid('')).toBe(false);
    });

    it('generates a 16-character lowercase alphanumeric token', () => {
        const token = random_token();
        expect(token).toMatch(/^[a-z0-9]{16}$/);
    });

    it('picks a character from the given list', () => {
        const chars = 'ab';
        const picked = random_from_list(chars);
        expect(chars.includes(picked)).toBe(true);
    });
});
