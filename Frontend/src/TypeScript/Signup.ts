export type Signup = {
  name: string | null;
  password: string | null;
  confirm: string | null;
};

export function validate(signup: Signup): string | null {
  if (signup.password !== signup.confirm) {
    return "Passwords do not match."
  }
  return null;
}
