import { it, expect, describe } from "@jest/globals"
import { Signup, validate } from "../../src/TypeScript/Signup"

describe('Signup', () => {
  it('Has same password', () => {
    // Given
    const pass: string = "Lorem ipsum"
    const signup: Signup = {
      name: null,
      password: pass,
      confirm: pass
    };

    // When
    const err: string | null = validate(signup);

    // Then
    expect(err).toBeNull();
  })

  const passwords: {left: string, right: string}[] = [
    {left: 'Lorem ipsum', right: 'lorem ipsum'}, 
    {left: 'Lorem ipsum', right: ""}
  ];

  it.each(passwords)('Has different password', ({left, right}) => {
    // Given
    const signup: Signup = {
      name: null,
      password: left,
      confirm: right
    };

    // When
    const err: string | null = validate(signup);

    // Then
    expect(err).toBeTruthy();
  })
})
