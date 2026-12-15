import React, { useState } from "react";
import Field from "../Forms/Field";

type Signup = {
  name: string | null;
  password: string | null;
  confirm: string | null;
};

export function RegistrationForm() {
  const [req, setReq] = useState<Signup>({
    name: null,
    password: null,
    confirm: null
  });

  const [error, setError] = useState<string | null>(null);

  function validate(req: Signup) {
    if (req.password !== req.confirm) {
      setError("Passwords do not match.")
    } 
    else {
      return true;
    }
  }

  function handleInput(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target;
    setReq(prev => ({
      ...prev,
      [name]: value
    }))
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
      name='name'
      minLength={3}
      maxLength={64}
      required
      onChange={handleInput} 
    />
  
  const password = (id: string) =>
    <input
      type='password'
      id={id}
      name='password'
      minLength={15}
      maxLength={64}
      required
      onChange={handleInput} 
    />

  const confirmPass = (id: string) =>
    <input
      type='password'
      id={id}
      name='confirm'
      minLength={req.password?.length}
      maxLength={req.password?.length}
      required
      onChange={handleInput} 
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
