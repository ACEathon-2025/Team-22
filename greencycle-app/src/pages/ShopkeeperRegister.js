import React, { useState } from "react";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function ShopkeeperRegister() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      // save user info to Firestore under 'shopkeepers' collection
      await setDoc(doc(db, "shopkeepers", result.user.uid), {
        uid: result.user.uid,
        email: email,
        role: "shopkeeper",
        createdAt: new Date(),
      });
      alert("Registration successful!");
      navigate("/shopkeeper-login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
      <div style={styles.background}>
      <div style={styles.card}>
        <h1 style={styles.title}>Shopkeeper Register</h1>
        <form onSubmit={handleRegister} style={styles.form}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            required
            onChange={e => setEmail(e.target.value)}
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password (min 6 characters)"
            value={password}
            required
            minLength={6}
            onChange={e => setPassword(e.target.value)}
            style={styles.input}
          />
          {error && <p style={styles.error}>{error}</p>}
          <button type="submit" style={styles.button}>Register</button>
        </form>
        <button
          style={styles.linkButton}
          onClick={() => navigate("/shopkeeper-login")}
        >
          Already have an account? Login
        </button>
      </div>
    </div>
  );
}

const styles = {
  background: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#eafaf1"
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(76, 175, 80, 0.1)",
    padding: "2.2rem 1.5rem",
    maxWidth: "400px",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  title: {
    fontWeight: "700",
    color: "#4CAF50",
    marginBottom: "1.2rem",
    fontSize: "2rem",
    textAlign: "center"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1.2rem",
    width: "100%"
  },
  input: {
    padding: "1rem",
    fontSize: "1rem",
    borderRadius: "6px",
    border: "1px solid #8D6E63",
    background: "#f2faf6"
  },
  button: {
    padding: "1rem",
    background: "#4CAF50",
    color: "#fff",
    fontWeight: "bold",
    border: "none",
    borderRadius: "6px",
    fontSize: "1.1rem",
    cursor: "pointer",
    marginTop: "0.5rem"
  },
  error: {
    color: "red",
    margin: 0,
    textAlign: "center",
    fontSize: "0.97rem"
  },
  linkButton: {
    border: "none",
    background: "none",
    color: "#8D6E63",
    textDecoration: "underline",
    cursor: "pointer",
    marginTop: "1rem",
    fontSize: "1rem"
  }
};