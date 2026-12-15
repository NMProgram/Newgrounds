import { useState } from "react";
import Field from "../Forms/Field";

type Signup = {
  name: string | null;
  password: string | null;
  confirmPass: string | null;
};

export function RegistrationForm() {
  const [req, setReq] = useState<Signup>({
    name: null,
    password: null,
    confirmPass: null
  });

  const [error, setError] = useState<string | null>(null);

  function validate(req: Signup) {
    if (req.password !== req.confirmPass) {
      setError("Passwords do not match.")
    } 
    else {
      return true;
    }
  }

  function handleSubmit(event: React.SubmitEvent) {
    event.preventDefault();
    if (validate(req)) {
      alert("Success!")
    }
  }

  const username = (id: string) => 
    <input
      type='text'
      id={id}
      name='username'
      value={req.name ?? ''}
      minLength={3}
      maxLength={64}
      required
      onChange={(e) => setReq({ ...req, name: e.target.value })} 
    />
  
  const password = (id: string) =>
    <input
      type='password'
      id={id}
      name='password'
      value={req.password ?? ''}
      minLength={15}
      maxLength={64}
      required
      onChange={(e) => setReq({ ...req, password: e.target.value })} 
    />

  const confirmPass = (id: string) =>
    <input
      type='password'
      id={id}
      name='confirm'
      value={req.confirmPass ?? ''}
      required
      onChange={(e) => setReq({ ...req, confirmPass: e.target.value })} 
    />

  return (
    <form onSubmit={handleSubmit}>
      <Field label='Username: '>{username}</Field>
      <Field label='Password: '>{password}</Field>
      <Field label='Confirm Password: '>{confirmPass}</Field>
      <button type='submit'>Submit</button>
      <p className="error">{error}</p>
    </form>
  );
}
