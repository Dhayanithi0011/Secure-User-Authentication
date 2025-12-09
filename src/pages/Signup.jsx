import { useState } from "react";
import { Link } from "react-router-dom";
import { API } from "../config";

export default function Signup() {
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup(e) {
    e.preventDefault();
    setMsg("");
    setLoading(true);
    const form = new FormData(e.target);
    const username = form.get("username")?.trim();
    const password = form.get("password");

    if (!username || !password) {
      setMsg("Enter username & password");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${API}/api/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setMsg("Signup successful — redirecting to login...");
        setTimeout(() => (window.location.href = "/login"), 900);
      } else {
        setMsg(data.error || "Signup failed");
      }
    } catch {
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
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="white" strokeOpacity="0.12" strokeWidth="1.2" />
            <path d="M8 13c2-3 8-3 10 0" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <h2>Create account</h2>
        </div>

        <form className="form" onSubmit={handleSignup}>
          <div className="field">
            <input name="username" id="su-username" />
            <label htmlFor="su-username">Enter username</label>
            <span className="underline" />
          </div>

          <div className="field">
            <input name="password" id="su-password" type="password" />
            <label htmlFor="su-password">Enter password</label>
            <span className="underline" />
          </div>

          <button className={`btn primary ${loading ? "loading" : ""}`} type="submit">
            {loading ? "Creating…" : "Sign Up"}
            <span className="btn-ring" />
          </button>

          <p className="msg">{msg}</p>
        </form>

        <div className="alt">
          <span>Already have an account?</span>
          <Link to="/login" className="link">Login</Link>
        </div>
      </div>
    </div>
  );
}
