import React, { useState } from "react";

function Settings() {
  const [passwords, setPasswords] = useState({ current: "", new: "" });
  const [notifications, setNotifications] = useState({ email: true, push: false });

  const handlePasswordChange = () => {
    if (!passwords.current || !passwords.new) {
        alert("Please fill in both fields");
        return;
    }
    // Simulation - in a real app, this would send a PUT request to backend
    alert("✅ Password successfully changed!");
    setPasswords({ current: "", new: "" });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>⚙️ Settings</h2>

      {/* 1. Account Security */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>🔐 Account Security</h3>
        <p style={styles.subText}>Update your password to keep your account safe.</p>
        
        <div style={styles.inputGroup}>
            <input 
                type="password"
                placeholder="Current Password"
                value={passwords.current}
                onChange={e => setPasswords({...passwords, current: e.target.value})}
                style={styles.input}
            />
            <input 
                type="password"
                placeholder="New Password"
                value={passwords.new}
                onChange={e => setPasswords({...passwords, new: e.target.value})}
                style={styles.input}
            />
            <button onClick={handlePasswordChange} style={styles.saveBtn}>Update Password</button>
        </div>
      </div>

      {/* 2. Preferences */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>🔔 Notifications</h3>
        <div style={styles.toggleRow}>
            <span>Email Notifications</span>
            <button 
                onClick={() => setNotifications({...notifications, email: !notifications.email})}
                style={notifications.email ? styles.toggleOn : styles.toggleOff}
            >
                {notifications.email ? "ON" : "OFF"}
            </button>
        </div>
        <div style={styles.toggleRow}>
            <span>Push Notifications</span>
            <button 
                onClick={() => setNotifications({...notifications, push: !notifications.push})}
                style={notifications.push ? styles.toggleOn : styles.toggleOff}
            >
                {notifications.push ? "ON" : "OFF"}
            </button>
        </div>
      </div>

      {/* 3. Danger Zone */}
      <div style={{...styles.card, borderColor: "#ef4444"}}>
        <h3 style={{...styles.cardTitle, color: "#ef4444"}}>⚠️ Danger Zone</h3>
        <p style={styles.subText}>Once you delete your account, there is no going back.</p>
        <button onClick={() => alert("This feature is disabled for safety!")} style={styles.deleteBtn}>
            Delete My Account
        </button>
      </div>
    </div>
  );
}

// --- Styles ---
const styles = {
  container: { color: "white", maxWidth: "700px", margin: "0 auto" },
  header: { borderBottom: "2px solid #3c4c6e", paddingBottom: "10px", marginBottom: "20px" },
  card: {
    background: "linear-gradient(145deg, #2a3b55, #1e293b)",
    padding: "25px", borderRadius: "12px", border: "1px solid #3c4c6e", marginBottom: "20px"
  },
  cardTitle: { margin: "0 0 10px 0", color: "white" },
  subText: { color: "#94a3b8", fontSize: "14px", marginBottom: "15px" },
  inputGroup: { display: "flex", gap: "10px", flexDirection: "column" },
  input: {
    padding: "12px", borderRadius: "6px", border: "1px solid #475569",
    background: "#0f172a", color: "white"
  },
  saveBtn: {
    padding: "12px", background: "#3b82f6", color: "white",
    border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold"
  },
  toggleRow: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.1)"
  },
  toggleOn: { background: "#22c55e", color: "white", padding: "5px 15px", border: "none", borderRadius: "20px", cursor: "pointer" },
  toggleOff: { background: "#475569", color: "#ccc", padding: "5px 15px", border: "none", borderRadius: "20px", cursor: "pointer" },
  deleteBtn: {
    background: "transparent", border: "1px solid #ef4444", color: "#ef4444",
    padding: "10px", borderRadius: "6px", cursor: "pointer", width: "100%"
  }
};

export default Settings;