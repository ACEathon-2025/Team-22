import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import {
  collection,
  query,
  onSnapshot,
  orderBy,
  addDoc
} from "firebase/firestore";

export default function NGODashboard() {
  const [user, setUser] = useState(null);
  const [ngoName, setNGOName] = useState("NGO");
  const [tab, setTab] = useState("dashboard");

  // Real-time states
  const [pickups, setPickups] = useState([]);
  const [shops, setShops] = useState([]);
  const [composts, setComposts] = useState([]);

  // Compost record form state
  const [compostForm, setCompostForm] = useState({
    date: "",
    weight: "",
    type: ""
  });

  const navigate = useNavigate();

  useEffect(() => {
    const unsubAuth = auth.onAuthStateChanged(u => {
      setUser(u);
      if (!u) navigate("/ngo-login");
    });

    // Real-time listeners
    const qPickups = query(collection(db, "waste"), orderBy("submittedAt", "desc"));
    const unsubPickups = onSnapshot(qPickups, snap =>
      setPickups(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })))
    );
    const unsubShops = onSnapshot(collection(db, "shopkeepers"), snap =>
      setShops(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })))
    );
    const unsubCompost = onSnapshot(collection(db, "compost"), snap =>
      setComposts(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })))
    );

    return () => {
      unsubAuth();
      unsubPickups();
      unsubShops();
      unsubCompost();
    };
  }, [navigate]);

  async function handleCompostAdd(e) {
    e.preventDefault();
    await addDoc(collection(db, "compost"), {
      date: compostForm.date,
      weight: compostForm.weight,
      type: compostForm.type
    });
    setCompostForm({ date: '', weight: '', type: '' });
  }

  function logout() {
    signOut(auth);
    navigate("/ngo-login");
  }

  return (
    <div style={styles.bg}>
      {/* HEADER */}
      <div style={styles.header}>
        <img src="https://img.icons8.com/color/48/recycle.png" alt="GreenCycle" />
        <h2 style={{ flex: 1, marginLeft: "1rem" }}>Welcome, {ngoName}!</h2>
        <nav style={styles.nav}>
          <button onClick={() => setTab("dashboard")} style={styles.navBtn}>Dashboard</button>
          <button onClick={() => setTab("pickups")} style={styles.navBtn}>Pickup Requests</button>
          <button onClick={() => setTab("compost")} style={styles.navBtn}>Compost Records</button>
          <button onClick={() => setTab("partners")} style={styles.navBtn}>Partner Shops</button>
          <button onClick={logout} style={styles.navBtn}>Logout</button>
        </nav>
      </div>

      <div style={styles.content}>
        {/* Dashboard Overview */}
        {tab === "dashboard" && (
          <>
            <h3>Dashboard Overview</h3>
            <div style={styles.stats}>
              <Card label="Total Partner Shops" value={shops.length} />
              <Card label="Pending Pickups" value={pickups.filter(p => p.status === "pending" || p.status === "Pending").length} />
              <Card label="Completed Pickups" value={pickups.filter(p => p.status === "completed" || p.status === "Completed").length} />
              <Card label="Total Waste Collected" value={pickups.reduce((s, p) => s + (parseFloat(p.weight)||0), 0) + " kg"} />
              <Card label="Compost Produced" value={composts.reduce((s, c) => s + (parseFloat(c.weight)||0), 0) + " kg"} />
            </div>
          </>
        )}

        {/* Pickup management */}
        {tab === "pickups" && (
          <div style={{margin: "2rem 0"}}>
            <h3>Pickup Management</h3>
            <table border={1} cellPadding={10} style={styles.table}>
              <thead>
                <tr>
                  <th>ID</th><th>Shop</th><th>Date</th>
                  <th>Status</th><th>Weight</th>
                </tr>
              </thead>
              <tbody>
                {pickups.map(p => (
                  <tr key={p.id}>
                    <td>{p.id.slice(0,6)}</td>
                    <td>{p.shopkeeperEmail || "Unknown"}</td>
                    <td>{p.submittedAt ? new Date(p.submittedAt).toLocaleString() : ""}</td>
                    <td>{p.status}</td>
                    <td>{p.weight} kg</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Compost tracking */}
        {tab === "compost" && (
          <div style={{margin: "2rem 0"}}>
            <h3>Add New Compost Record</h3>
            <form onSubmit={handleCompostAdd} style={{margin: "1rem 0"}}>
              <input type="date"
                value={compostForm.date}
                onChange={e => setCompostForm(f => ({ ...f, date: e.target.value }))}
                required style={{marginRight:"1rem"}} />
              <input type="number" min="0.1"
                value={compostForm.weight}
                onChange={e => setCompostForm(f => ({ ...f, weight: e.target.value }))}
                required placeholder="Weight (kg)" style={{marginRight:"1rem"}} />
              <input type="text"
                value={compostForm.type}
                onChange={e => setCompostForm(f => ({ ...f, type: e.target.value }))}
                required placeholder="Type/Quality" style={{marginRight:"1rem"}} />
              <button type="submit">Add Compost</button>
            </form>
            <h3>Compost Records</h3>
            <table border={1} cellPadding={10} style={styles.table}>
              <thead>
                <tr><th>ID</th><th>Date</th><th>Weight</th><th>Quality/Type</th></tr>
              </thead>
              <tbody>
                {composts.map(c => (
                  <tr key={c.id}>
                    <td>{c.id.slice(0,6)}</td>
                    <td>{c.date}</td>
                    <td>{c.weight}</td>
                    <td>{c.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Partner shops */}
        {tab === "partners" && (
          <div style={{margin: "2rem 0"}}>
            <h3>Partner Shops Directory</h3>
            <table border={1} cellPadding={10} style={styles.table}>
              <thead>
                <tr><th>Name</th><th>Email</th></tr>
              </thead>
              <tbody>
                {shops.map(s => (
                  <tr key={s.id}>
                    <td>{s.shopName || s.email || "Shop"}</td>
                    <td>{s.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <footer style={styles.footer}>
        © 2025 GreenCycle. Empowering sustainable ecosystems.
      </footer>
    </div>
  );
}

// Reusable stat card
function Card({label, value}) {
  return (
    <div style={{
      background: "#f3f9e1",
      borderRadius: "8px",
      padding: "1rem",
      fontWeight: 600,
      textAlign:"center",
      minWidth: "120px"
    }}>
      <div style={{fontSize: "1.5rem", color: "#753800"}}>{value}</div>
      <div>{label}</div>
    </div>
  );
}

const styles = {
  bg: { minHeight: "100vh", background: "#f7f7f0" },
  header: {
    display: "flex", alignItems: "center",
    background: "#937100", color: "white", padding: "1rem 2rem"
  },
  nav: { display: "flex", gap: "0.8rem" },
  navBtn: { background: "none", border: "none", color: "#fff", fontWeight: 600, fontSize: "1.1rem", cursor: "pointer", padding: "0.5rem" },
  content: {
    maxWidth: "900px", margin: "2rem auto",
    background: "#fff", borderRadius: "16px", padding: "2rem", boxShadow: "0 14px 40px #0001"
  },
  stats: { display: "flex", gap: "1.1rem", flexWrap: "wrap", marginBottom: "1.5rem" },
  table: { marginTop: "1.2rem", borderCollapse: "collapse", width: "100%", background: "#fafaf4" },
  button: { marginTop: "0.3rem", background: "#937100", color: "#fff", border: "none", borderRadius: "6px", padding: "0.9rem", fontWeight: 600 },
  footer: { marginTop: "2rem", padding: "1.2rem", background: "#937100", color: "#fff", textAlign: "center", borderTopLeftRadius: "12px", borderTopRightRadius: "12px", letterSpacing: "0.1em" }
};
