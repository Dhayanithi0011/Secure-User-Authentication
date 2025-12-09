import { useState } from "react";
import { Link } from "react-router-dom";
import { API } from "../config";

export default function Login() {
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg("");
    setLoading(true);
    const form = new FormData(e.target);
    const username = form.get("username")?.trim();
    const password = form.get("password");

    if (!username || !password) {
      setMsg("Please enter username and password");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${API}/api/login`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok) window.location.href = "/dashboard";
      else setMsg(data.error || "Login failed");
    } catch (err) {
      setMsg("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="animated-bg">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
      </div>

      <div className="card glass-card">
        <div className="logo">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none">    
          </svg>
          <h2 className="text-center">User Authentication</h2>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <input name="username" id="username" autoComplete="username" />
            <label htmlFor="username">Username</label>
            <span className="underline" />
          </div>

          <div className="field">
            <input name="password" id="password" type="password" autoComplete="current-password" />
            <label htmlFor="password">Password</label>
            <span className="underline" />
          </div>

          <button className={`btn primary ${loading ? "loading" : ""}`} type="submit" aria-busy={loading}>
            {loading ? "Signing in…" : "Login"}
            <span className="btn-ring" />
          </button>

          <p className="msg">{msg}</p>
        </form>

        <div className="alt">
          <span>Don't have an account?</span>
          <Link to="/signup" className="link">Sign up</Link>
        </div>
      </div>
    </div>
  );
}
