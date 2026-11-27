export default function TopBar({ session }) {
  return (
    <div className="topbar">
      <a href="/" className="brand">
        <svg width="40" height="18" viewBox="0 0 44 20" fill="none" stroke="#1F5F7A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 11h10l3-7 5 13 4-10 3 4h17" /></svg>
        <b>JUNIOR DOCTORS' CLINIC</b>
      </a>
      <div className="who">
        {session.role === "teacher" && <a href="/teacher">Teacher view</a>}
        <span>Dr {session.name}</span>
        <form action="/api/logout" method="post"><button className="btn ghost small">Log out</button></form>
      </div>
    </div>
  );
}
