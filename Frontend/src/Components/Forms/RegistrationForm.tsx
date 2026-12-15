import React, { useState } from "react";
import Field from "../Forms/Field";
import { handleChange } from "../../TypeScript/ReactUtils";
import { Signup, validate } from "../../TypeScript/Signup";

export function RegistrationForm() {
  const [req, setReq] = useState<Signup>({
    name: null,
    password: null,
    confirm: null
  });

  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.SubmitEvent) {
    event.preventDefault();
    const err = validate(req);
    if (err) {
      setError(err)
    }
    else {
      alert('Success!');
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
      onChange={handleChange(setReq)} 
    />
  
  const password = (id: string) =>
    <input
      type='password'
      id={id}
      name='password'
      minLength={15}
      maxLength={64}
      required
      onChange={handleChange(setReq)} 
    />

  const confirmPass = (id: string) =>
    <input
      type='password'
      id={id}
      name='confirm'
      minLength={req.password?.length}
      maxLength={req.password?.length}
      required
      onChange={handleChange(setReq)} 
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
