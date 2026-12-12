import { describe, expect, test } from "@jest/globals"

function sum(a: number, b: number)
{
  return a + b;
}

test('adds a + b', () => {
  const a: number = 1
  const b: number = 2
  const exp: number = 3

  const value = sum(a, b);

  expect(exp).toEqual(value);
})
