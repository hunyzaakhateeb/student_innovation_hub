import React, { useState, useEffect } from "react";

function Profile() {
  const [data, setData] = useState({
    name: "",
    email: "",
    usn: "",
    semester: "",
    bio: ""
  });
  const [isEditing, setIsEditing] = useState(false);

  // 1. Fetch Profile Data on Load
  useEffect(() => {
    fetch("http://localhost:5001/api/profile")
      .then(res => res.json())
      .then(profile => setData(profile))
      .catch(err => console.error("Error loading profile"));
  }, []);

  // 2. Save Profile Data
  const handleSave = () => {
    fetch("http://localhost:5001/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(updatedProfile => {
      setData(updatedProfile);
      setIsEditing(false); // Turn off edit mode
      alert("Profile Updated Successfully! ✅");
    })
    .catch(err => alert("Failed to save profile"));
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>👤 Student Profile</h2>

      <div style={styles.card}>
        {/* Avatar Placeholder */}
        <div style={styles.avatarSection}>
            <div style={styles.avatarCircle}>
                {data.name ? data.name.charAt(0).toUpperCase() : "U"}
            </div>
            {!isEditing && <h3 style={{color: "white"}}>{data.name}</h3>}
        </div>

        {/* Form Fields */}
        <div style={styles.formGrid}>
            <label style={styles.label}>Full Name</label>
            <input 
                disabled={!isEditing} 
                value={data.name} 
                onChange={e => setData({...data, name: e.target.value})}
                style={isEditing ? styles.inputEdit : styles.input}
            />

            <label style={styles.label}>College Email</label>
            <input 
                disabled={!isEditing} 
                value={data.email} 
                onChange={e => setData({...data, email: e.target.value})}
                style={isEditing ? styles.inputEdit : styles.input}
            />

            <label style={styles.label}>USN (ID)</label>
            <input 
                disabled={!isEditing} 
                value={data.usn} 
                onChange={e => setData({...data, usn: e.target.value})}
                style={isEditing ? styles.inputEdit : styles.input}
            />

            <label style={styles.label}>Semester</label>
            <input 
                disabled={!isEditing} 
                value={data.semester} 
                onChange={e => setData({...data, semester: e.target.value})}
                style={isEditing ? styles.inputEdit : styles.input}
            />
        </div>

        <label style={styles.label}>Bio / Skills</label>
        <textarea 
            disabled={!isEditing} 
            value={data.bio} 
            onChange={e => setData({...data, bio: e.target.value})}
            style={isEditing ? styles.textareaEdit : styles.textarea}
        />

        {/* Buttons */}
        <div style={styles.btnGroup}>
            {!isEditing ? (
                <button onClick={() => setIsEditing(true)} style={styles.editBtn}>
                    ✏️ Edit Profile
                </button>
            ) : (
                <>
                    <button onClick={handleSave} style={styles.saveBtn}>💾 Save Changes</button>
                    <button onClick={() => setIsEditing(false)} style={styles.cancelBtn}>Cancel</button>
                </>
            )}
        </div>
      </div>
    </div>
  );
}

// --- Styles ---
const styles = {
  container: { color: "white", maxWidth: "600px", margin: "0 auto" },
  header: { borderBottom: "2px solid #3c4c6e", paddingBottom: "10px" },
  card: {
    background: "linear-gradient(145deg, #2a3b55, #1e293b)",
    padding: "30px",
    borderRadius: "15px",
    border: "1px solid #3c4c6e",
    marginTop: "20px"
  },
  avatarSection: { textAlign: "center", marginBottom: "20px" },
  avatarCircle: {
    width: "80px", height: "80px", borderRadius: "50%",
    background: "#3b82f6", color: "white", fontSize: "35px",
    fontWeight: "bold", display: "flex", alignItems: "center",
    justifyContent: "center", margin: "0 auto 10px auto"
  },
  formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" },
  label: { display: "block", fontSize: "12px", color: "#94a3b8", marginBottom: "5px" },
  input: {
    width: "100%", padding: "10px", borderRadius: "6px",
    border: "none", background: "transparent", color: "white",
    fontSize: "14px", borderBottom: "1px solid #475569"
  },
  inputEdit: {
    width: "100%", padding: "10px", borderRadius: "6px",
    border: "1px solid #3b82f6", background: "#0f172a", color: "white",
    fontSize: "14px"
  },
  textarea: {
    width: "100%", padding: "10px", borderRadius: "6px",
    border: "none", background: "rgba(0,0,0,0.2)", color: "#cbd5e1",
    minHeight: "80px", marginBottom: "20px"
  },
  textareaEdit: {
    width: "100%", padding: "10px", borderRadius: "6px",
    border: "1px solid #3b82f6", background: "#0f172a", color: "white",
    minHeight: "80px", marginBottom: "20px"
  },
  btnGroup: { display: "flex", gap: "10px", justifyContent: "flex-end" },
  editBtn: { padding: "10px 20px", borderRadius: "6px", border: "none", background: "#475569", color: "white", cursor: "pointer" },
  saveBtn: { padding: "10px 20px", borderRadius: "6px", border: "none", background: "#22c55e", color: "white", cursor: "pointer" },
  cancelBtn: { padding: "10px 20px", borderRadius: "6px", border: "none", background: "#ef4444", color: "white", cursor: "pointer" }
};

export default Profile;