import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { signOut } from "firebase/auth";
import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  getDocs,
  Timestamp
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function ShopkeeperDashboard() {
  const [user, setUser] = useState(null);
  const [shopName, setShopName] = useState("Shopkeeper");
  const [pickups, setPickups] = useState([]);
  const [credits, setCredits] = useState(30);
  const [form, setForm] = useState({
    type: "",
    weight: "",
    datetime: "",
    address: "",
    notes: ""
  });
  const [notify, setNotify] = useState([
    "Upcoming pickup: Tomorrow, 11AM.",
    "Credits added for pickup #123.",
    "Pickup #122 delayed due to weather."
  ]);
  const [tab, setTab] = useState("dashboard");
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = auth.onAuthStateChanged(u => {
      setUser(u);
      // You can set shopName from Firestore here for a real app
      if (!u) navigate("/shopkeeper-login");
      else loadPickups(u.uid);
    });
    return () => unsub();
  }, [navigate]);

  async function loadPickups(uid) {
    const q = query(
      collection(db, "waste"),
      where("shopkeeperId", "==", uid),
      orderBy("submittedAt", "desc")
    );
    const res = await getDocs(q);
    setPickups(
      res.docs.map(d => ({
        id: d.id,
        ...d.data(),
        date: d.data().submittedAt
          ? new Date(d.data().submittedAt).toLocaleString()
          : ""
      }))
    );
  }

  async function submitPickup(e) {
    e.preventDefault();
    if (!form.type || !form.weight || !form.datetime || !form.address) return;
    await addDoc(collection(db, "waste"), {
      shopkeeperId: user.uid,
      shopkeeperEmail: user.email,
      ...form,
      status: "pending",
      credits: 5,
      submittedAt: new Date().toISOString()
    });
    setForm({ type: "", weight: "", datetime: "", address: "", notes: "" });
    loadPickups(user.uid);
    setTab("pickups");
  }

  function logout() {
    signOut(auth);
    navigate("/shopkeeper-login");
  }

  return (
    <div style={styles.bg}>
      {/* HEADER */}
      <div style={styles.header}>
        <img src="https://img.icons8.com/color/48/recycle.png" alt="GreenCycle" />
        <h2 style={{ flex: 1, marginLeft: "1rem" }}>
          Welcome, {shopName}!
        </h2>
        <nav style={styles.nav}>
          <button onClick={() => setTab("dashboard")} style={styles.navBtn}>Dashboard</button>
          <button onClick={() => setTab("pickups")} style={styles.navBtn}>My Pickups</button>
          <button onClick={() => setTab("payments")} style={styles.navBtn}>Payments</button>
          <button onClick={() => setTab("support")} style={styles.navBtn}>Support</button>
          <button onClick={logout} style={styles.navBtn}>Logout</button>
        </nav>
      </div>

      {/* MAIN CONTENT TABS */}
      <div style={styles.content}>
        {/* Dashboard overview */}
        {tab === "dashboard" && (
          <>
            <h3>Dashboard Overview</h3>
            <div style={styles.stats}>
              <Card label="Total Pickups" value={pickups.length} />
              <Card label="Compost Credits" value={credits} />
              <Card
                label="Upcoming Pickup"
                value={
                  pickups.length > 0
                    ? pickups[0].datetime
                    : "No pickups scheduled"
                }
              />
              <Card
                label="Pending Requests"
                value={pickups.filter(p => p.status === "pending").length}
              />
            </div>
            <h4>Notifications</h4>
            <ul>
              {notify.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          </>
        )}

        {/* Pickups tab */}
        {tab === "pickups" && (
          <div style={{ margin: "2rem 0" }}>
            <h3>Request New Pickup</h3>
            <form onSubmit={submitPickup} style={styles.form}>
              <select
                style={styles.input}
                value={form.type}
                onChange={e => setForm({ ...form, type: e.target.value })}
                required
              >
                <option value="">Type of Waste</option>
                <option value="Vegetable">Vegetable</option>
                <option value="Fruit">Fruit</option>
                <option value="Bakery">Bakery</option>
              </select>
              <input
                style={styles.input}
                placeholder="Weight (kg)"
                type="number"
                min="0.1"
                value={form.weight}
                onChange={e => setForm({ ...form, weight: e.target.value })}
                required
              />
              <input
                style={styles.input}
                type="datetime-local"
                value={form.datetime}
                onChange={e => setForm({ ...form, datetime: e.target.value })}
                required
              />
              <input
                style={styles.input}
                placeholder="Pickup Address"
                value={form.address}
                onChange={e => setForm({ ...form, address: e.target.value })}
                required
              />
              <textarea
                style={styles.input}
                placeholder="Notes (optional)"
                value={form.notes}
                onChange={e => setForm({ ...form, notes: e.target.value })}
              />
              <button style={styles.button} type="submit">
                Request Pickup
              </button>
            </form>
            <h3>Pickup History</h3>
            <table border="1" cellPadding={10} style={styles.table}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Weight</th>
                  <th>Credits</th>
                </tr>
              </thead>
              <tbody>
                {pickups.map(p => (
                  <tr key={p.id}>
                    <td>{p.id.slice(-5)}</td>
                    <td>{p.date}</td>
                    <td>{p.status}</td>
                    <td>{p.weight}</td>
                    <td>{p.credits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Payments tab */}
        {tab === "payments" && (
          <div style={{ margin: "2rem 0" }}>
            <h3>Compost Credits</h3>
            <p style={{ fontSize: "1.2rem" }}>Total Credits: <b>{credits}</b></p>
            <p>Transfer or redeem rewards coming soon.</p>
          </div>
        )}

        {/* Support tab */}
        {tab === "support" && (
          <div style={{ margin: "2rem 0" }}>
            <h3>Support</h3>
            <p>
              For any help, contact GreenCycle NGO:<br />
              <b>Email:</b> support@greencycle.org<br />
              <b>Hotline:</b> +91-99999-88888
            </p>
            <button
              style={styles.button}
              onClick={() => alert("Live chat coming soon!")}
            >
              Chat with Support
            </button>
          </div>
        )}
      </div>

      <footer style={styles.footer}>
        © 2025 GreenCycle. Together for a sustainable future.
      </footer>
    </div>
  );
}

function Card({ label, value }) {
  return (
    <div style={{
      background: "#e8f5e9",
      borderRadius: "8px",
      padding: "1rem",
      fontWeight: 600,
      textAlign: "center",
      minWidth: "140px"
    }}>
      <div style={{ fontSize: "1.9rem", color: "#00695c" }}>{value}</div>
      <div>{label}</div>
    </div>
  );
}

const styles = {
  bg: { minHeight: "100vh", background: "#fafafa" },
  header: {
    display: "flex",
    alignItems: "center",
    background: "#334f1e",
    color: "white",
    padding: "1rem 2rem"
  },
  nav: { display: "flex", gap: "1rem" },
  navBtn: {
    background: "none",
    border: "none",
    color: "#fff",
    fontWeight: 600,
    fontSize: "1.13rem",
    cursor: "pointer",
    padding: "0.5rem"
  },
  content: {
    maxWidth: "800px",
    margin: "2rem auto",
    background: "#fff",
    borderRadius: "16px",
    padding: "2rem",
    boxShadow: "0 14px 40px #0001"
  },
  stats: {
    display: "flex",
    gap: "1.2rem",
    marginBottom: "1.5rem"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "0.8rem",
    maxWidth: "470px"
  },
  input: {
    padding: "0.95rem",
    borderRadius: "6px",
    border: "1px solid #8D6E63",
    fontSize: "1rem",
    background: "#eef5ea"
  },
  button: {
    marginTop: "0.3rem",
    background: "#43a047",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "0.9rem",
    fontWeight: 600,
    fontSize: "1rem",
    cursor: "pointer"
  },
  table: {
    marginTop: "1.3rem",
    borderCollapse: "collapse",
    width: "100%",
    background: "#f9fbe7"
  },
  footer: {
    marginTop: "2rem",
    padding: "1.2rem",
    background: "#38913b",
    color: "#fff",
    textAlign: "center",
    borderTopLeftRadius: "18px",
    borderTopRightRadius: "18px",
    letterSpacing: "0.1em"
  }
};
