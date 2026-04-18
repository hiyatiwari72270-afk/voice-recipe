import { useState } from "react";

export default function Login({ onLogin, onClose }) {
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (mode === "signup" && !name.trim()) e.name = "Name is required";
    if (!email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Enter a valid email";
    if (!password) e.password = "Password is required";
    else if (password.length < 6) e.password = "Minimum 6 characters";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1200);
  };

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .login-input {
          width: 100%;
          padding: 14px 16px;
          background: #111118;
          border: 1px solid #2a2a38;
          border-radius: 4px;
          color: #f0ede8;
          font-size: 15px;
          font-family: inherit;
          transition: border-color 0.2s, box-shadow 0.2s;
          box-sizing: border-box;
          outline: none;
        }
        .login-input:focus {
          border-color: #e8c87a;
          box-shadow: 0 0 0 3px rgba(232, 200, 122, 0.08);
        }
        .login-input::placeholder { color: #4a4a5a; }
        .submit-btn {
          width: 100%;
          padding: 14px;
          border: none;
          border-radius: 4px;
          font-family: inherit;
          font-size: 13px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          background: linear-gradient(135deg, #e8c87a, #d4a855, #e8c87a);
          background-size: 200% auto;
          color: #0a0a0f;
          font-weight: 700;
          transition: background-position 0.3s, transform 0.1s;
        }
        .submit-btn:hover { background-position: right center; }
        .submit-btn:active { transform: scale(0.99); }
        .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .mode-tab {
          flex: 1;
          padding: 10px;
          background: none;
          border: none;
          font-family: inherit;
          font-size: 13px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: color 0.2s;
          border-bottom: 2px solid transparent;
        }
        .mode-tab.active {
          color: #e8c87a;
          border-bottom-color: #e8c87a;
        }
        .mode-tab:not(.active) { color: #4a4a5a; }
        .mode-tab:not(.active):hover { color: #8a8a9a; }
      `}</style>

      <div style={loginStyles.overlay} onClick={onClose}>
        <div
          style={loginStyles.modal}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <div style={{ fontSize: "36px", marginBottom: "8px" }}>🍳</div>
            <h1 style={loginStyles.title}>Voice Recipe Assistant</h1>
            <p style={loginStyles.subtitle}>Your hands-free kitchen companion</p>
          </div>

          {/* Tabs */}
          <div style={loginStyles.tabs}>
            <button
              className={`mode-tab ${mode === "login" ? "active" : ""}`}
              onClick={() => { setMode("login"); setErrors({}); }}
            >
              Sign In
            </button>
            <button
              className={`mode-tab ${mode === "signup" ? "active" : ""}`}
              onClick={() => { setMode("signup"); setErrors({}); }}
            >
              Create Account
            </button>
          </div>

          {/* Form */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "24px" }}>
            {mode === "signup" && (
              <div>
                <input
                  className="login-input"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                {errors.name && <p style={loginStyles.error}>{errors.name}</p>}
              </div>
            )}
            <div>
              <input
                className="login-input"
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && <p style={loginStyles.error}>{errors.email}</p>}
            </div>
            <div>
              <input
                className="login-input"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errors.password && <p style={loginStyles.error}>{errors.password}</p>}
            </div>

            <button
              className="submit-btn"
              onClick={handleSubmit}
              disabled={loading}
              style={{ marginTop: "8px" }}
            >
              {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </div>

          {/* Close */}
          <button
            onClick={onClose}
            style={loginStyles.closeBtn}
          >
            ✕
          </button>

          <p style={{ textAlign: "center", fontSize: "12px", color: "#3a3a4a", marginTop: "24px" }}>
            By continuing, you agree to our Terms of Service
          </p>
        </div>
      </div>
    </>
  );
}

const loginStyles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.85)",
    backdropFilter: "blur(8px)",
    zIndex: 200,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  modal: {
    background: "#0f0f18",
    border: "1px solid #1e1e2a",
    borderRadius: "8px",
    padding: "40px",
    width: "100%",
    maxWidth: "420px",
    position: "relative",
    animation: "fadeIn 0.25s ease",
  },
  title: {
    fontSize: "22px",
    fontWeight: "600",
    color: "#f0ede8",
    margin: 0,
    fontFamily: "'Georgia', serif",
  },
  subtitle: {
    fontSize: "13px",
    color: "#5a5a6a",
    margin: "6px 0 0",
    letterSpacing: "0.04em",
  },
  tabs: {
    display: "flex",
    borderBottom: "1px solid #1e1e2a",
  },
  error: {
    fontSize: "12px",
    color: "#e07a7a",
    margin: "6px 0 0",
    letterSpacing: "0.02em",
  },
  closeBtn: {
    position: "absolute",
    top: "16px",
    right: "16px",
    background: "none",
    border: "none",
    color: "#4a4a5a",
    cursor: "pointer",
    fontSize: "16px",
    padding: "4px 8px",
    transition: "color 0.2s",
  },
};
