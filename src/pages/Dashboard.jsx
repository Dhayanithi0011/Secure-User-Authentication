import { useEffect, useState } from "react";
import { API } from "../config";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`${API}/api/profile`, { credentials: "include" })
      .then(res => {
        if (!res.ok) { window.location.href = "/login"; return null; }
        return res.json();
      })
      .then(data => data && setUser(data.username))
      .catch(() => window.location.href = "/login");
  }, []);

  async function logout() {
    await fetch(`${API}/api/logout`, { method: "POST", credentials: "include" });
    window.location.href = "/login";
  }

  return (
    <div className="auth-page">
      <div className="animated-bg small">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
      </div>

      <div className="card glass-card">
        <div className="logo"><h2>Dashboard</h2></div>
        <p className="small">Welcome back, <strong>{user || "User"}</strong></p>
        <p>Have a nice day Man!</p>
        <button className="btn" onClick={logout}>Logout</button>
      </div>
    </div>
  );
}
