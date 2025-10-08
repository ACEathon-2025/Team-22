import React from "react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <header style={{ textAlign: "center", marginTop: "2rem" }}>
        <h1 style={{ color: "#4CAF50", fontSize: "2.5rem" }}>
          GreenCycle ♻
        </h1>
        <h2 style={{ color: "#8D6E63", marginTop: "0.5rem" }}>
          Turning waste into value — connecting vendors and compost makers.
        </h2>
      </header>

      <main style={styles.main}>
        <button
          style={{ ...styles.button, backgroundColor: "#4CAF50" }}
          onClick={() => navigate("/shopkeeper-login")}
        >
          🛒 Shopkeeper Login
        </button>
        <button
          style={{ ...styles.button, backgroundColor: "#8D6E63" }}
          onClick={() => navigate("/ngo-login")}
        >
          🌿 NGO / Compost Maker Login
        </button>
      </main>

      <footer
        style={{
          color: "#8D6E63",
          fontSize: "0.85rem",
          textAlign: "center",
          marginBottom: "1rem",
        }}
      >
        © 2025 GreenCycle | Sustainable Future Initiative
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem",
    backgroundColor: "white",
  },
  main: {
    flexGrow: 1,
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
    justifyContent: "center",
    alignItems: "center",
    maxWidth: "320px",
    width: "100%",
    margin: "3rem auto",
  },
  button: {
    width: "100%",
    padding: "1.2rem",
    fontSize: "1.3rem",
    fontWeight: "600",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
  },
};
