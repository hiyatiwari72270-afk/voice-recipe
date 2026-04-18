export default function About() {
  const team = [
    { name: "Hiya Tiwari", role: "Developer & Designer", emoji: "👩‍💻" },
  ];

  const tech = [
    { name: "React + Vite", desc: "Frontend framework for fast, modern UI", icon: "⚛️" },
    { name: "Python Flask", desc: "Backend API server for recipe data", icon: "🐍" },
    { name: "Web Speech API", desc: "Voice recognition and text-to-speech", icon: "🎙️" },
    { name: "Google Cloud STT", desc: "Accurate cloud-based speech recognition", icon: "☁️" },
  ];

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .about-card {
          background: #0f0f18;
          border: 1px solid #1e1e2a;
          border-radius: 8px;
          padding: 24px;
          transition: border-color 0.25s, transform 0.25s;
        }
        .about-card:hover {
          border-color: #e8c87a33;
          transform: translateY(-3px);
        }
      `}</style>

      <div style={aboutStyles.page}>
        <div style={aboutStyles.inner}>
          {/* Hero */}
          <div style={aboutStyles.hero}>
            <p style={aboutStyles.eyebrow}>About the project</p>
            <h1 style={aboutStyles.title}>Voice Recipe Assistant</h1>
            <p style={aboutStyles.subtitle}>
              A Human-Computer Interaction project built at VIT, designed to solve the real problem
              of hands-free recipe navigation in the kitchen.
            </p>
          </div>

          {/* Mission */}
          <div style={aboutStyles.section}>
            <div style={aboutStyles.missionCard}>
              <span style={{ fontSize: "40px", marginBottom: "20px", display: "block" }}>🎯</span>
              <h2 style={aboutStyles.missionTitle}>Our Mission</h2>
              <p style={aboutStyles.missionText}>
                Cooking should be a joy, not a juggling act. We built this app because we saw a
                real problem: people constantly washing their hands to tap their phones mid-recipe.
                Voice Recipe Assistant removes that friction entirely — you speak, it listens, you cook.
              </p>
            </div>
          </div>

          {/* Tech stack */}
          <div style={aboutStyles.section}>
            <p style={aboutStyles.eyebrow}>How it's built</p>
            <h2 style={aboutStyles.sectionTitle}>Technology Stack</h2>
            <div style={aboutStyles.grid4}>
              {tech.map((t) => (
                <div key={t.name} className="about-card">
                  <div style={{ fontSize: "32px", marginBottom: "14px" }}>{t.icon}</div>
                  <h3 style={{ margin: "0 0 8px", color: "#f0ede8", fontSize: "16px", fontFamily: "'Georgia', serif" }}>{t.name}</h3>
                  <p style={{ margin: 0, fontSize: "13px", color: "#5a5a6a", lineHeight: 1.6 }}>{t.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* HCI principles */}
          <div style={aboutStyles.section}>
            <p style={aboutStyles.eyebrow}>Design philosophy</p>
            <h2 style={aboutStyles.sectionTitle}>HCI Principles Applied</h2>
            <div style={aboutStyles.grid3}>
              {[
                { title: "Accessibility", icon: "♿", text: "Hands-free design ensures anyone with limited mobility can cook confidently." },
                { title: "Efficiency", icon: "⚡", text: "One voice command replaces multiple touch interactions, reducing cognitive load." },
                { title: "User-Centered", icon: "👥", text: "Designed from real user research — 80% of cooks struggle with device interaction." },
                { title: "Feedback", icon: "🔊", text: "Audio + visual confirmation of every action ensures the user stays in control." },
                { title: "Error Recovery", icon: "🔁", text: "Simple 'repeat' command lets users recover immediately from missed instructions." },
                { title: "Learnability", icon: "📖", text: "Natural language commands — no complex syntax, no learning curve required." },
              ].map((p) => (
                <div key={p.title} className="about-card">
                  <div style={{ fontSize: "28px", marginBottom: "12px" }}>{p.icon}</div>
                  <h3 style={{ margin: "0 0 8px", color: "#f0ede8", fontSize: "15px" }}>{p.title}</h3>
                  <p style={{ margin: 0, fontSize: "13px", color: "#5a5a6a", lineHeight: 1.6 }}>{p.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Team */}
          <div style={aboutStyles.section}>
            <p style={aboutStyles.eyebrow}>Built by</p>
            <h2 style={aboutStyles.sectionTitle}>The Team</h2>
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
              {team.map((m) => (
                <div key={m.name} className="about-card" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "20px 28px" }}>
                  <div style={{ fontSize: "40px" }}>{m.emoji}</div>
                  <div>
                    <p style={{ margin: 0, fontSize: "17px", fontWeight: 600, color: "#f0ede8", fontFamily: "'Georgia', serif" }}>{m.name}</p>
                    <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#5a5a6a" }}>{m.role}</p>
                    <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#e8c87a", letterSpacing: "0.05em" }}>VIT · HCI Project 2026</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* UN SDGs */}
          <div style={{ ...aboutStyles.section, borderTop: "1px solid #1e1e2a", paddingBottom: "0" }}>
            <p style={aboutStyles.eyebrow}>UN Sustainable Development Goals</p>
            <h2 style={aboutStyles.sectionTitle}>Global Impact</h2>
            <div style={aboutStyles.sdgGrid}>
              {[
                { num: "SDG 3", title: "Good Health", desc: "Encourages home cooking for healthier lifestyles" },
                { num: "SDG 9", title: "Innovation", desc: "Demonstrates practical AI + voice tech integration" },
                { num: "SDG 12", title: "Responsible Consumption", desc: "Reduces food waste through guided, step-by-step cooking" },
              ].map((s) => (
                <div key={s.num} style={aboutStyles.sdgCard}>
                  <span style={aboutStyles.sdgNum}>{s.num}</span>
                  <div>
                    <p style={{ margin: 0, fontWeight: 600, color: "#f0ede8", fontSize: "14px" }}>{s.title}</p>
                    <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#5a5a6a" }}>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

const aboutStyles = {
  page: {
    minHeight: "100vh",
    padding: "60px 32px 80px",
    background: "#0a0a0f",
  },
  inner: {
    maxWidth: "1100px",
    margin: "0 auto",
  },
  hero: {
    maxWidth: "640px",
    marginBottom: "72px",
  },
  eyebrow: {
    fontSize: "11px",
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "#e8c87a",
    margin: "0 0 12px",
  },
  title: {
    fontSize: "40px",
    fontWeight: "700",
    color: "#f0ede8",
    margin: "0 0 16px",
    fontFamily: "'Georgia', serif",
  },
  subtitle: {
    fontSize: "16px",
    color: "#5a5a6a",
    lineHeight: 1.75,
    margin: 0,
  },
  section: {
    marginBottom: "72px",
  },
  sectionTitle: {
    fontSize: "28px",
    fontWeight: "600",
    color: "#f0ede8",
    margin: "8px 0 32px",
    fontFamily: "'Georgia', serif",
  },
  missionCard: {
    background: "#0f0f18",
    border: "1px solid #1e1e2a",
    borderRadius: "8px",
    padding: "40px",
    maxWidth: "680px",
  },
  missionTitle: {
    fontSize: "24px",
    fontWeight: "600",
    color: "#f0ede8",
    margin: "0 0 16px",
    fontFamily: "'Georgia', serif",
  },
  missionText: {
    fontSize: "16px",
    color: "#6a6a7a",
    lineHeight: 1.8,
    margin: 0,
  },
  grid4: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
  },
  grid3: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "16px",
  },
  sdgGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    maxWidth: "600px",
  },
  sdgCard: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    padding: "16px 20px",
    background: "#0f0f18",
    border: "1px solid #1e1e2a",
    borderRadius: "6px",
  },
  sdgNum: {
    padding: "6px 12px",
    background: "rgba(232,200,122,0.1)",
    border: "1px solid rgba(232,200,122,0.2)",
    borderRadius: "4px",
    color: "#e8c87a",
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "0.08em",
    whiteSpace: "nowrap",
  },
};
