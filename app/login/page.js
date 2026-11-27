export default async function Login({ searchParams }) {
  const sp = await searchParams;
  return (
    <div className="wrap" style={{ maxWidth: 420, paddingTop: 70 }}>
      <svg width="54" height="24" viewBox="0 0 44 20" fill="none" stroke="#1F5F7A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 11h10l3-7 5 13 4-10 3 4h17" /></svg>
      <div className="eyebrow" style={{ marginTop: 10 }}>Junior Doctors' Clinic</div>
      <h1 style={{ margin: "6px 0 24px" }}>Doctor sign-in</h1>
      <form action="/api/login" method="post" className="box">
        <label>Name<input type="text" name="username" autoComplete="username" autoCapitalize="none" required /></label>
        <label>Password<input type="password" name="password" autoComplete="current-password" required /></label>
        {sp?.error && <p className="error">That name or password didn't work. Try again.</p>}
        <button className="btn" style={{ width: "100%" }}>Open my casebook</button>
      </form>
    </div>
  );
}
