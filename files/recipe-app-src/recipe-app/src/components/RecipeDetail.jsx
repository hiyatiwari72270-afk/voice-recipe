import { useState, useEffect } from "react";

export default function RecipeDetail({ recipe, navigate }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [status, setStatus] = useState("Voice mode is off");
  const [isContinuous, setIsContinuous] = useState(false);

  // 🔊 Text-to-speech
  const speak = (text) => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
  };

  // 🎤 Pre-request mic permission (fix delay issue)
  useEffect(() => {
    navigator.mediaDevices?.getUserMedia({ audio: true })
      .then(stream => stream.getTracks().forEach(track => track.stop()))
      .catch(() => {});
  }, []);

  // 🎙️ Start listening function
  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setStatus("👂 Listening...");
    };

    recognition.onresult = (event) => {
      const command = event.results[0][0].transcript.toLowerCase();
      setStatus(`🧠 Heard: ${command}`);

      if (command.includes("next")) {
        setStepIndex((prev) =>
          Math.min(prev + 1, recipe.steps.length - 1)
        );
      } else if (command.includes("previous")) {
        setStepIndex((prev) => Math.max(prev - 1, 0));
      } else if (command.includes("repeat")) {
        speak(recipe.steps[stepIndex]);
      }
    };

    recognition.onerror = () => {
      setStatus("⚠️ Error listening...");
    };

    recognition.onend = () => {
      if (isContinuous) {
        startListening(); // 🔁 auto restart (Alexa-like)
      } else {
        setStatus("Voice mode off");
      }
    };

    recognition.start();
  };

  // 🔄 Auto start when toggle ON
  useEffect(() => {
    if (isContinuous) {
      startListening();
    }
  }, [isContinuous]);

  // 🔊 Speak step when it changes
  useEffect(() => {
    if (recipe?.steps?.length > 0) {
      speak(recipe.steps[stepIndex]);
    }
  }, [stepIndex]);

  if (!recipe) {
    return <div style={{ padding: "20px" }}>No recipe selected</div>;
  }

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <button onClick={() => navigate("recipes")}>← Back</button>

      <h1>{recipe.name}</h1>

      {/* Progress */}
      <p>
        Step {stepIndex + 1} of {recipe.steps.length}
      </p>

      {/* Current Step */}
      <div
        style={{
          padding: "20px",
          margin: "20px 0",
          background: "#1e1e1e",
          borderRadius: "10px",
        }}
      >
        {recipe.steps[stepIndex]}
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={() =>
            setStepIndex((prev) => Math.max(prev - 1, 0))
          }
        >
          Previous
        </button>

        <button
          onClick={() =>
            setStepIndex((prev) =>
              Math.min(prev + 1, recipe.steps.length - 1)
            )
          }
        >
          Next
        </button>
      </div>

      {/* 🎤 Voice Control Panel */}
      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          background: "#2a2a2a",
          borderRadius: "10px",
        }}
      >
        <h3>Voice Control</h3>

        <button
          onClick={() => setIsContinuous(!isContinuous)}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            background: isContinuous ? "red" : "green",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          {isContinuous ? "Stop Listening" : "Start Voice Mode"}
        </button>

        <p style={{ marginTop: "10px" }}>{status}</p>

        <p style={{ fontSize: "12px", opacity: 0.7 }}>
          Try saying: "next", "previous", "repeat"
        </p>
      </div>
    </div>
  );
}