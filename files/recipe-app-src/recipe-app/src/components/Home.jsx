import { RECIPES } from "../App";

export default function Home({ navigate, isLoggedIn, onLoginClick }) {
  const features = [
    { icon: "🎙️", title: "Voice Control", desc: "Navigate recipes hands-free with natural voice commands like 'next step' or 'repeat'." },
    { icon: "🤲", title: "Hands-Free", desc: "No touching required. Keep your phone clean while your hands stay busy in the kitchen." },
    { icon: "📋", title: "Step-by-Step", desc: "Every recipe broken into clear, manageable steps with audio readout." },
    { icon: "⏱️", title: "Smart Timer", desc: "Say 'set timer 5 minutes' and get an audio alert when it's done." },
  ];

  return (
    <>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-title {
          animation: fadeUp 0.7s ease both;
        }
        .hero-sub {
          animation: fadeUp 0.7s 0.15s ease both;
        }
        .hero-btns {
          animation: fadeUp 0.7s 0.3s ease both;
        }
        .feature-card {
          background: #0f0f18;
          border: 1px solid #1e1e2a;
          border-radius: 6px;
          padding: 28px 24px;
          transition: border-color 0.25s, transform 0.25s;
          cursor: default;
        }
        .feature-card:hover {
          border-color: #e8c87a44;
          transform: translateY(-4px);
        }
        .get-started-btn {
          padding: 14px 36px;
          background: #e8c87a;
          color: #0a0a0f;
          border: none;
          border-radius: 3px;
          font-family: inherit;
          font-size: 13px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s, transform 0.1s;
        }
        .get-started-btn:hover { background: #f0d485; transform: translateY(-1px); }
        .get-started-btn:active { transform: scale(0.98); }
        .secondary-btn {
          padding: 14px 36px;
          background: transparent;
          color: #a09990;
          border: 1px solid #2a2a38;
          border-radius: 3px;
          font-family: inherit;
          font-size: 13px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s;
        }
        .secondary-btn:hover { border-color: #e8c87a; color: #e8c87a; }
        .recipe-thumb {
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 18px;
          background: #0f0f18;
          border: 1px solid #1e1e2a;
          border-radius: 4px;
          transition: border-color 0.2s, transform 0.2s;
        }
        .recipe-thumb:hover { border-color: #e8c87a44; transform: translateX(4px); }
      `}</style>

      {/* Hero */}
      <section style={homeStyles.hero}>
        {/* Decorative orbs */}
        <div style={homeStyles.orb1} />
        <div style={homeStyles.orb2} />

        <div style={homeStyles.heroContent}>
          <div style={{ fontSize: "72px", animation: "float 4s ease-in-out infinite", display: "inline-block", marginBottom: "24px" }}>
            🍳
          </div>
          <p style={homeStyles.eyebrow} className="hero-title">
            Voice-Controlled Cooking
          </p>
          <h1 style={homeStyles.heroTitle} className="hero-title">
            Cook smarter.<br />
            <span style={{ color: "#e8c87a" }}>Hands completely free.</span>
          </h1>
          <p style={homeStyles.heroSub} className="hero-sub">
            Navigate recipes, hear step-by-step instructions, and set timers —
            all without touching your screen. Just say the word.
          </p>
          <div style={homeStyles.heroBtns} className="hero-btns">
            <button
              className="get-started-btn"
              onClick={() => navigate("recipes")}
            >
              Browse Recipes
            </button>
            {!isLoggedIn && (
              <button className="secondary-btn" onClick={onLoginClick}>
                Sign In
              </button>
            )}
          </div>

          {/* Voice hint */}
          <div style={homeStyles.voiceHint}>
            <span style={{ fontSize: "18px" }}>🎙️</span>
            <span style={{ fontSize: "13px", color: "#5a5a6a", letterSpacing: "0.04em" }}>
              Try saying: <span style={{ color: "#e8c87a" }}>"next step"</span> · <span style={{ color: "#e8c87a" }}>"repeat"</span> · <span style={{ color: "#e8c87a" }}>"set timer 5 minutes"</span>
            </span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={homeStyles.section}>
        <div style={homeStyles.sectionInner}>
          <div style={homeStyles.sectionHeader}>
            <p style={homeStyles.eyebrow}>Why use it</p>
            <h2 style={homeStyles.sectionTitle}>Built for the kitchen</h2>
          </div>
          <div style={homeStyles.grid4}>
            {features.map((f) => (
              <div key={f.title} className="feature-card">
                <div style={{ fontSize: "32px", marginBottom: "16px" }}>{f.icon}</div>
                <h3 style={homeStyles.featureTitle}>{f.title}</h3>
                <p style={homeStyles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Recipes */}
      <section style={{ ...homeStyles.section, background: "#0a0a0f" }}>
        <div style={homeStyles.sectionInner}>
          <div style={homeStyles.sectionHeader}>
            <p style={homeStyles.eyebrow}>Quick access</p>
            <h2 style={homeStyles.sectionTitle}>Popular recipes</h2>
          </div>
          <div style={homeStyles.grid3}>
            {RECIPES.slice(0, 3).map((r) => (
              <div
                key={r.id}
                className="recipe-thumb"
                onClick={() => navigate("detail", r)}
              >
                <span style={{ fontSize: "28px" }}>{r.emoji}</span>
                <div>
                  <p style={{ margin: 0, fontWeight: 600, color: "#f0ede8", fontSize: "15px" }}>{r.name}</p>
                  <p style={{ margin: "3px 0 0", fontSize: "12px", color: "#5a5a6a" }}>{r.time} · {r.difficulty}</p>
                </div>
                <span style={{ marginLeft: "auto", color: "#3a3a4a", fontSize: "18px" }}>→</span>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "32px" }}>
            <button className="secondary-btn" onClick={() => navigate("recipes")}>
              View all recipes
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ ...homeStyles.section, borderTop: "1px solid #1e1e2a" }}>
        <div style={{ ...homeStyles.sectionInner, textAlign: "center", maxWidth: "600px" }}>
          <h2 style={{ ...homeStyles.sectionTitle, marginBottom: "16px" }}>
            Ready to cook hands-free?
          </h2>
          <p style={{ color: "#5a5a6a", fontSize: "15px", marginBottom: "32px", lineHeight: 1.7 }}>
            Pick a recipe, press the mic button, and let your voice do the rest.
          </p>
          <button className="get-started-btn" onClick={() => navigate("recipes")}>
            Start Cooking
          </button>
        </div>
      </section>
    </>
  );
}

const homeStyles = {
  hero: {
    position: "relative",
    minHeight: "90vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "80px 32px",
    overflow: "hidden",
  },
  orb1: {
    position: "absolute",
    width: "500px",
    height: "500px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(232,200,122,0.06) 0%, transparent 70%)",
    top: "-100px",
    left: "-100px",
    pointerEvents: "none",
  },
  orb2: {
    position: "absolute",
    width: "400px",
    height: "400px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(122,162,232,0.05) 0%, transparent 70%)",
    bottom: "-50px",
    right: "-50px",
    pointerEvents: "none",
  },
  heroContent: {
    textAlign: "center",
    maxWidth: "700px",
    position: "relative",
    zIndex: 1,
  },
  eyebrow: {
    fontSize: "11px",
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "#e8c87a",
    margin: "0 0 16px",
  },
  heroTitle: {
    fontSize: "clamp(36px, 6vw, 64px)",
    fontWeight: "700",
    lineHeight: 1.15,
    color: "#f0ede8",
    margin: "0 0 24px",
    fontFamily: "'Georgia', serif",
  },
  heroSub: {
    fontSize: "17px",
    color: "#6a6a7a",
    lineHeight: 1.75,
    margin: "0 0 40px",
    maxWidth: "520px",
    marginLeft: "auto",
    marginRight: "auto",
  },
  heroBtns: {
    display: "flex",
    gap: "16px",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  voiceHint: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    marginTop: "48px",
    padding: "12px 24px",
    background: "#0f0f18",
    border: "1px solid #1e1e2a",
    borderRadius: "100px",
    display: "inline-flex",
  },
  section: {
    padding: "80px 32px",
    background: "#0d0d15",
  },
  sectionInner: {
    maxWidth: "1100px",
    margin: "0 auto",
  },
  sectionHeader: {
    marginBottom: "48px",
  },
  sectionTitle: {
    fontSize: "32px",
    fontWeight: "600",
    color: "#f0ede8",
    margin: "8px 0 0",
    fontFamily: "'Georgia', serif",
  },
  grid4: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
  },
  grid3: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "12px",
  },
  featureTitle: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#f0ede8",
    margin: "0 0 10px",
  },
  featureDesc: {
    fontSize: "14px",
    color: "#5a5a6a",
    lineHeight: 1.65,
    margin: 0,
  },
};
