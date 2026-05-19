/**
 * @format
 */

import {cn, generateId} from '../src/lib/utils';

describe('utils', () => {
  test('cn merges tailwind classes', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4');
    expect(cn('text-red-500', null, undefined, 'font-bold')).toBe(
      'text-red-500 font-bold',
    );
  });

  test('generateId returns a UUID-like string', () => {
    const id = generateId();
    expect(id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
    );
    expect(generateId()).not.toBe(id);
  });
});
