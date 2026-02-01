import React, { useState, useEffect } from "react";

function Community() {
  const [msg, setMsg] = useState("");
  const [posts, setPosts] = useState([]);

  // 1. Fetch messages from the server when the page loads
  useEffect(() => {
    fetch("http://localhost:5001/api/community")
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.log("Error fetching community posts"));
  }, []);

  // 2. Send a new message to the server
  const post = () => {
    if (!msg.trim()) return; // Don't send empty messages

    fetch("http://localhost:5001/api/community", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg })
    })
    .then(res => res.json())
    .then(newPost => {
        // Add the new post to the top of the list immediately
        setPosts([newPost, ...posts]); 
        setMsg(""); // Clear the input box
    })
    .catch(err => alert("Failed to post message"));
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>📢 Community Hub</h2>
      <p style={styles.subHeader}>Share ideas, ask for teammates, or discuss campus news.</p>

      {/* Input Section */}
      <div style={styles.inputBox}>
        <input 
          value={msg} 
          onChange={e => setMsg(e.target.value)} 
          placeholder="What's on your mind?"
          style={styles.input}
          onKeyPress={(e) => e.key === 'Enter' && post()} // Allow pressing Enter to send
        />
        <button onClick={post} style={styles.button}>Send</button>
      </div>

      {/* Message Feed */}
      <div style={styles.feed}>
        {posts.length === 0 && <p style={{color: "#888"}}>No messages yet. Be the first!</p>}
        
        {posts.map((p, i) => (
          <div key={i} style={styles.card}>
            <div style={styles.avatar}>👤</div>
            <div style={styles.content}>
              <p style={styles.message}>{p.message}</p>
              <span style={styles.date}>
                {new Date(p.date).toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Inline Styles for a Dark Theme ---
const styles = {
  container: {
    color: "white",
    maxWidth: "800px",
    margin: "0 auto"
  },
  header: {
    borderBottom: "2px solid #3c4c6e",
    paddingBottom: "10px",
    marginBottom: "5px"
  },
  subHeader: {
    color: "#a0aec0",
    marginBottom: "20px"
  },
  inputBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "30px",
    background: "#1e293b",
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #3c4c6e"
  },
  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    background: "#0f172a",
    color: "white",
    fontSize: "16px"
  },
  button: {
    padding: "10px 25px",
    borderRadius: "6px",
    border: "none",
    background: "#2563eb", // Blue color
    color: "white",
    cursor: "pointer",
    fontWeight: "bold"
  },
  feed: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  card: {
    display: "flex",
    gap: "15px",
    background: "linear-gradient(145deg, #2a3b55, #1e293b)",
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #3c4c6e",
    alignItems: "center"
  },
  avatar: {
    fontSize: "24px",
    background: "rgba(255,255,255,0.1)",
    padding: "10px",
    borderRadius: "50%"
  },
  content: {
    flex: 1
  },
  message: {
    margin: "0 0 5px 0",
    fontSize: "15px",
    lineHeight: "1.4"
  },
  date: {
    fontSize: "12px",
    color: "#94a3b8"
  }
};

export default Community;