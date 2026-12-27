import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const NAMES = ['red', 'pink', 'purple', 'blue', 'teal', 'green', 'amber', 'orange'];
const LIGHT = { red: '#B91C1C', orange: '#C2410C', amber: '#A16207', green: '#4D7C0F', teal: '#0F766E', blue: '#0369A1', purple: '#7E22CE', pink: '#BE185D' };
// Dark uses the lighter shades the dark boards draw.
const DARK = { red: '#FCA5A5', orange: '#FDBA74', amber: '#FCD34D', green: '#BEF264', teal: '#5EEAD4', blue: '#7DD3FC', purple: '#D8B4FE', pink: '#F9A8D4' };
const OLD = ['red', 'pink', 'purple', 'deepPurple', 'indigo', 'blue', 'cyan', 'teal', 'green', 'deepOrange', 'brown', 'blueGrey'];

const read = (theme) => readFileSync(new URL(`../css/themes/${theme}.css`, import.meta.url), 'utf8');
const values = (css, prefix) => Object.fromEntries([...css.matchAll(new RegExp(`--${prefix}-([A-Za-z]+): (#[0-9A-Fa-f]{6});`, 'g'))].map((m) => [m[1], m[2].toUpperCase()]));

for (const [theme, expected] of [['light', LIGHT], ['dark', DARK]]) {
  test(`${theme} has the 8 custom tracker colours at the board's values`, () => {
    const found = values(read(theme), 'custom-tracker');
    assert.deepEqual(Object.keys(found).sort(), [...NAMES].sort());
    assert.deepEqual(found, expected);
  });

  test(`${theme} keeps the 12 first-version tracker colours`, () => {
    assert.deepEqual(Object.keys(values(read(theme), 'tracker-color')), OLD);
  });
}
