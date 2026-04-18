import { useState } from "react";
import { RECIPES } from "../App";

export default function RecipeList({ navigate }) {
  const [search, setSearch] = useState("");

  const filtered = RECIPES.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .recipe-card {
          background: #0f0f18;
          border: 1px solid #1e1e2a;
          border-radius: 8px;
          padding: 28px;
          cursor: pointer;
          transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
          display: flex;
          flex-direction: column;
          gap: 12px;
          animation: fadeUp 0.5s ease both;
        }
        .recipe-card:hover {
          border-color: #e8c87a55;
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
        }
        .cook-btn {
          margin-top: auto;
          padding: 10px 18px;
          background: transparent;
          border: 1px solid #2a2a38;
          border-radius: 3px;
          color: #a09990;
          font-family: inherit;
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.2s;
          align-self: flex-start;
        }
        .cook-btn:hover {
          background: #e8c87a;
          border-color: #e8c87a;
          color: #0a0a0f;
        }
        .search-input {
          width: 100%;
          max-width: 420px;
          padding: 12px 18px;
          background: #0f0f18;
          border: 1px solid #2a2a38;
          border-radius: 4px;
          color: #f0ede8;
          font-size: 15px;
          font-family: inherit;
          outline: none;
          transition: border-color 0.2s;
          box-sizing: border-box;
        }
        .search-input:focus { border-color: #e8c87a; }
        .search-input::placeholder { color: #3a3a4a; }
      `}</style>

      <div style={listStyles.page}>
        <div style={listStyles.inner}>
          {/* Header */}
          <div style={listStyles.header}>
            <div>
              <p style={listStyles.eyebrow}>Browse all</p>
              <h1 style={listStyles.title}>Recipes</h1>
              <p style={listStyles.subtitle}>
                Click any recipe to open the hands-free cooking mode with voice guidance.
              </p>
            </div>
          </div>

          {/* Search */}
          <div style={{ marginBottom: "48px" }}>
            <input
              className="search-input"
              placeholder="🔍  Search recipes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Voice reminder */}
          <div style={listStyles.voiceBanner}>
            <span style={{ fontSize: "20px" }}>🎙️</span>
            <span style={{ fontSize: "13px", color: "#6a6a7a" }}>
              Once you open a recipe, you can navigate with your voice —
              <span style={{ color: "#e8c87a" }}> "next"</span>,
              <span style={{ color: "#e8c87a" }}> "previous"</span>,
              <span style={{ color: "#e8c87a" }}> "repeat"</span>,
              <span style={{ color: "#e8c87a" }}> "set timer 3 minutes"</span>
            </span>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <p style={{ color: "#4a4a5a", textAlign: "center", marginTop: "60px", fontSize: "16px" }}>
              No recipes found for "{search}"
            </p>
          ) : (
            <div style={listStyles.grid}>
              {filtered.map((recipe, i) => (
                <div
                  key={recipe.id}
                  className="recipe-card"
                  style={{ animationDelay: `${i * 0.07}s` }}
                  onClick={() => navigate("detail", recipe)}
                >
                  {/* Emoji */}
                  <div style={listStyles.cardEmoji}>{recipe.emoji}</div>

                  {/* Meta */}
                  <div style={listStyles.cardMeta}>
                    <span style={listStyles.metaBadge}>{recipe.time}</span>
                    <span style={listStyles.metaBadge}>{recipe.difficulty}</span>
                    <span style={listStyles.metaBadge}>{recipe.steps.length} steps</span>
                  </div>

                  {/* Name */}
                  <h3 style={listStyles.cardName}>{recipe.name}</h3>

                  {/* Description */}
                  <p style={listStyles.cardDesc}>{recipe.description}</p>

                  {/* First step preview */}
                  <div style={listStyles.preview}>
                    <span style={{ fontSize: "10px", color: "#3a3a4a", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "6px", display: "block" }}>Step 1</span>
                    <span style={{ fontSize: "13px", color: "#5a5a6a" }}>{recipe.steps[0]}</span>
                  </div>

                  <button className="cook-btn" onClick={(e) => { e.stopPropagation(); navigate("detail", recipe); }}>
                    Start Cooking →
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

const listStyles = {
  page: {
    minHeight: "100vh",
    padding: "60px 32px 80px",
    background: "#0a0a0f",
  },
  inner: {
    maxWidth: "1100px",
    margin: "0 auto",
  },
  header: {
    marginBottom: "40px",
  },
  eyebrow: {
    fontSize: "11px",
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "#e8c87a",
    margin: "0 0 10px",
  },
  title: {
    fontSize: "40px",
    fontWeight: "700",
    color: "#f0ede8",
    margin: "0 0 12px",
    fontFamily: "'Georgia', serif",
  },
  subtitle: {
    fontSize: "15px",
    color: "#5a5a6a",
    margin: 0,
    lineHeight: 1.65,
  },
  voiceBanner: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "14px 20px",
    background: "#0f0f18",
    border: "1px solid #1e1e2a",
    borderRadius: "6px",
    marginBottom: "40px",
    flexWrap: "wrap",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "20px",
  },
  cardEmoji: {
    fontSize: "40px",
    lineHeight: 1,
  },
  cardMeta: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
  },
  metaBadge: {
    padding: "3px 10px",
    background: "#1a1a22",
    border: "1px solid #2a2a38",
    borderRadius: "100px",
    fontSize: "11px",
    color: "#6a6a7a",
    letterSpacing: "0.05em",
  },
  cardName: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#f0ede8",
    margin: 0,
    fontFamily: "'Georgia', serif",
  },
  cardDesc: {
    fontSize: "14px",
    color: "#5a5a6a",
    margin: 0,
    lineHeight: 1.6,
  },
  preview: {
    background: "#0a0a12",
    border: "1px solid #1e1e2a",
    borderRadius: "4px",
    padding: "12px 14px",
  },
};
