import Field from "../Forms/Field";

export default function RegisterPage() {
  return (
    <div className="registerPage">
      <h1>Sign Up</h1>
      <RegistrationForm />
    </div>
  )
}

function RegistrationForm() {
  return (
    <form>
      <Field label='Username: '>
        {(id: string) => <input type='text' id={id} name='username' minLength={3} maxLength={64} required />}
      </Field>

      <Field label='Password: '>
        {(id: string) => <input type='password' id={id} name='password' minLength={15} maxLength={64} required />}
      </Field>

      <Field label='Confirm Password: '>
        {(id: string) => <input type='password' id={id} name='confirm' required />}
      </Field>

      <button type='submit'>Submit</button>
    </form>
  );
}
