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

  function handleSubmit(event: React.SubmitEvent) {
    event.preventDefault();
    console.log(req);
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label='Username: '>
        {(id: string) => <input
          type='text'
          id={id}
          name='username'
          value={req.name ?? ''}
          minLength={3}
          maxLength={64}
          required
          onChange={(e) => setReq({ ...req, name: e.target.value })} />}
      </Field>

      <Field label='Password: '>
        {(id: string) => <input
          type='password'
          id={id}
          name='password'
          value={req.password ?? ''}
          minLength={15}
          maxLength={64}
          required
          onChange={(e) => setReq({ ...req, password: e.target.value })} />}
      </Field>

      <Field label='Confirm Password: '>
        {(id: string) => <input
          type='password'
          id={id}
          name='confirm'
          value={req.confirmPass ?? ''}
          required
          onChange={(e) => setReq({ ...req, confirmPass: e.target.value })} />}
      </Field>

      <button type='submit'>Submit</button>
    </form>
  );
}
