import React, { useState } from "react";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function ShopkeeperLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/shopkeeper-dashboard");
      alert("Shopkeeper logged in!");
      // redirect after login if needed
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={{ color: "#4CAF50" }}>Shopkeeper Login</h1>
      <form onSubmit={handleLogin} style={styles.form}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit" style={{ ...styles.button, backgroundColor: "#4CAF50" }}>
          Login
        </button>
        <button
  style={{
    marginTop: "1rem",
    border: "none",
    background: "none",
    color: "#4CAF50",
    textDecoration: "underline",
    cursor: "pointer",
  }}
  onClick={() => navigate("/shopkeeper-register")}
>
  Don&apos;t have an account? Register
</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "360px",
    margin: "3rem auto",
    padding: "1rem",
    textAlign: "center",
    backgroundColor: "#fff",
    borderRadius: "8px",
    boxShadow: "0 0 10px #ccc",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    marginTop: "1.5rem",
  },
  input: {
    padding: "0.8rem",
    fontSize: "1rem",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "1rem",
    fontSize: "1.2rem",
    fontWeight: "600",
    border: "none",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
  },
};
