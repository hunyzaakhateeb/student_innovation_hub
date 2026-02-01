import React, { useState } from "react";

function Connect() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSend = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all fields.");
      return;
    }
    // Simulate sending an email/message
    alert(`Thank you, ${formData.name}! Your message has been sent to the Innovation Team. 🚀`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>🌐 Connect With Us</h2>
      <p style={styles.subText}>
        Have a project idea? Want to mentor? Or just curious? Reach out to us!
      </p>

      <div style={styles.grid}>
        {/* LEFT COLUMN: Contact Info */}
        <div style={styles.infoColumn}>
          
          {/* Contact Details Card */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>📍 Visit Us</h3>
            <p style={styles.text}>
              <strong>Atria Innovation Hub</strong><br/>
              Atria Institute of Technology<br/>
              ASKB Campus, 1st Main Rd, Hebbal<br/>
              Bengaluru, Karnataka 560024
            </p>
            
            <div style={styles.divider}></div>

            <h3 style={styles.cardTitle}>📞 Contact Info</h3>
            <p style={styles.row}>📧 <span>innovation@atria.edu</span></p>
            <p style={styles.row}>📱 <span>+91 98765 43210</span></p>
          </div>

          {/* Social Links */}
          <div style={styles.socialBox}>
            <p style={{marginBottom: "10px", color: "#94a3b8"}}>Follow our updates:</p>
            <div style={styles.socialButtons}>
                <button style={{...styles.socialBtn, background: "#0077b5"}}>LinkedIn</button>
                <button style={{...styles.socialBtn, background: "#E1306C"}}>Instagram</button>
                <button style={{...styles.socialBtn, background: "#333"}}>GitHub</button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Message Form */}
        <div style={styles.formColumn}>
          <form style={styles.formCard} onSubmit={handleSend}>
            <h3 style={styles.cardTitle}>✉️ Send a Message</h3>
            
            <label style={styles.label}>Your Name</label>
            <input 
              style={styles.input} 
              placeholder="John Doe" 
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />

            <label style={styles.label}>Email Address</label>
            <input 
              style={styles.input} 
              placeholder="john@example.com" 
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />

            <label style={styles.label}>Message</label>
            <textarea 
              style={styles.textarea} 
              placeholder="I am interested in joining the robotics team..." 
              value={formData.message}
              onChange={e => setFormData({...formData, message: e.target.value})}
            />

            <button type="submit" style={styles.sendBtn}>🚀 Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}

// --- Styles ---
const styles = {
  container: { color: "white", maxWidth: "1000px", margin: "0 auto", padding: "20px" },
  header: { borderBottom: "2px solid #3c4c6e", paddingBottom: "10px", marginBottom: "10px" },
  subText: { color: "#94a3b8", marginBottom: "30px" },
  
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px" },
  
  // Columns
  infoColumn: { display: "flex", flexDirection: "column", gap: "20px" },
  formColumn: { },

  // Cards
  card: {
    background: "linear-gradient(145deg, #2a3b55, #1e293b)",
    padding: "25px", borderRadius: "12px", border: "1px solid #3c4c6e"
  },
  formCard: {
    background: "#1e293b",
    padding: "30px", borderRadius: "12px", border: "1px solid #3c4c6e",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
  },

  // Typography
  cardTitle: { marginTop: 0, color: "white", marginBottom: "15px" },
  text: { lineHeight: "1.6", color: "#cbd5e1" },
  row: { display: "flex", gap: "10px", alignItems: "center", margin: "10px 0", color: "#cbd5e1" },
  divider: { height: "1px", background: "rgba(255,255,255,0.1)", margin: "20px 0" },

  // Inputs
  label: { display: "block", fontSize: "12px", color: "#94a3b8", marginBottom: "5px", marginTop: "15px" },
  input: {
    width: "100%", padding: "12px", borderRadius: "6px", border: "1px solid #475569",
    background: "#0f172a", color: "white", fontSize: "14px"
  },
  textarea: {
    width: "100%", padding: "12px", borderRadius: "6px", border: "1px solid #475569",
    background: "#0f172a", color: "white", fontSize: "14px", minHeight: "100px", fontFamily: "inherit"
  },

  // Buttons
  sendBtn: {
    width: "100%", marginTop: "20px", padding: "12px", background: "#22c55e",
    color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold", fontSize: "16px"
  },
  socialBox: { textAlign: "center", marginTop: "10px" },
  socialButtons: { display: "flex", gap: "10px", justifyContent: "center" },
  socialBtn: {
    padding: "8px 16px", border: "none", borderRadius: "20px", color: "white", 
    cursor: "pointer", fontSize: "13px", fontWeight: "bold"
  }
};

export default Connect;