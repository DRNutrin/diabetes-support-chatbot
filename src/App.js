import React from "react";
import Chatbot from "./components/Chatbot";

function App() {
  return (
    <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "Arial, sans-serif" }}>
      <h1>Type 1 Diabetes Support Chatbot</h1>
      <Chatbot />
      <p style={{ fontSize: "0.9em", color: "#888", marginTop: 32 }}>
        <strong>Disclaimer:</strong> This chatbot provides general support and information. Always consult your healthcare provider for personalized advice.
      </p>
    </div>
  );
}

export default App;
