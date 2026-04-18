import { useState } from "react";

export default function Navbar({ page, navigate, isLoggedIn, onLoginClick, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState(null);

  const links = [
    { key: "home", label: "Home" },
    { key: "recipes", label: "Recipes" },
    { key: "about", label: "About" },
  ];

  return (
    <>
      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .nav-link {
          position: relative;
          padding: 6px 0;
          font-size: 15px;
          letter-spacing: 0.04em;
          color: #a09990;
          background: none;
          border: none;
          cursor: pointer;
          font-family: inherit;
          transition: color 0.2s;
          text-transform: uppercase;
          font-size: 12px;
          letter-spacing: 0.1em;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background: #e8c87a;
          transition: width 0.25s ease;
        }
        .nav-link:hover { color: #f0ede8; }
        .nav-link:hover::after { width: 100%; }
        .nav-link.active { color: #f0ede8; }
        .nav-link.active::after { width: 100%; background: #e8c87a; }
        .auth-btn {
          padding: 8px 20px;
          border-radius: 2px;
          font-family: inherit;
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.2s;
        }
        .login-btn {
          background: transparent;
          border: 1px solid #e8c87a;
          color: #e8c87a;
        }
        .login-btn:hover {
          background: #e8c87a;
          color: #0a0a0f;
        }
        .logout-btn {
          background: #1a1a22;
          border: 1px solid #3a3a4a;
          color: #a09990;
        }
        .logout-btn:hover {
          border-color: #e8c87a;
          color: #e8c87a;
        }
      `}</style>
      <nav style={navStyles.nav}>
        <div style={navStyles.inner}>
          {/* Logo */}
          <button
            onClick={() => navigate("home")}
            style={navStyles.logo}
          >
            <span style={navStyles.logoIcon}>🍳</span>
            <span style={navStyles.logoText}>Voice Recipe</span>
            <span style={navStyles.logoBadge}>Assistant</span>
          </button>

          {/* Links */}
          <div style={navStyles.links}>
            {links.map((link) => (
              <button
                key={link.key}
                className={`nav-link ${page === link.key ? "active" : ""}`}
                onClick={() => navigate(link.key)}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Auth */}
          <div>
            {isLoggedIn ? (
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "12px", color: "#7a7a8a", letterSpacing: "0.05em" }}>
                  👤 Signed in
                </span>
                <button className="auth-btn logout-btn" onClick={onLogout}>
                  Logout
                </button>
              </div>
            ) : (
              <button className="auth-btn login-btn" onClick={onLoginClick}>
                Sign In
              </button>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}

const navStyles = {
  nav: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    background: "rgba(10, 10, 15, 0.92)",
    backdropFilter: "blur(16px)",
    borderBottom: "1px solid #1e1e2a",
    height: "72px",
  },
  inner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 32px",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 0,
  },
  logoIcon: {
    fontSize: "22px",
  },
  logoText: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#f0ede8",
    fontFamily: "'Georgia', serif",
    letterSpacing: "0.02em",
  },
  logoBadge: {
    fontSize: "11px",
    color: "#e8c87a",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    borderLeft: "1px solid #3a3a4a",
    paddingLeft: "10px",
    marginLeft: "2px",
  },
  links: {
    display: "flex",
    gap: "36px",
    alignItems: "center",
  },
};
