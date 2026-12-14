export default function RegisterPage() {
  return (
    <div className="registerPage">
      <h1>Sign Up</h1>
  
      <form>
        <p className="input">
          <label htmlFor='username'>Username: </label>
          <input type="text" id='username' name='username' minLength={3} maxLength={64} required />
        </p>

        <p className="input">
          <label htmlFor='password'>Password: </label>
          <input type='password' id='password' name='password' minLength={15} maxLength={64} required />
        </p>

        <p className="input">
          <label htmlFor='confirm'>Confirm Password: </label>
          <input type='password' id='confirm' name='confirm' minLength={15} maxLength={64} required />
        </p>

        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}
