import { useState } from "react";

export function LoginPill() {
  const [loggedIn, setLoggedIn] = useState(true);
  return (
    <button
      type="button"
      className={`login-pill${loggedIn ? "" : " logged-out"}`}
      onClick={() => setLoggedIn((v) => !v)}
    >
      <div
        className="login-avatar"
        style={loggedIn ? undefined : { background: "var(--ink-faint)" }}
      >
        {loggedIn ? "YS" : "?"}
      </div>
      <span className="login-status">
        <span className="dot-online" />
        {loggedIn ? "Logged in" : "Tap to log in"}
      </span>
    </button>
  );
}
