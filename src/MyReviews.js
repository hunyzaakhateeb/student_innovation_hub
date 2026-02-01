import React, { useState, useEffect } from "react";

function MyReviews() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5001/api/my-activity")
      .then(res => res.json())
      .then(data => setActivities(data))
      .catch(err => console.log("Error fetching activity"));
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>📋 My Activity Log</h2>
      <p style={{color: "#94a3b8"}}>Projects you have Liked, Rated, or Reviewed.</p>

      {activities.length === 0 && (
          <div style={{textAlign: "center", marginTop: "50px", color: "#666"}}>
              <h3>No activity yet!</h3>
              <p>Go to the dashboard and like some projects.</p>
          </div>
      )}

      <div style={styles.grid}>
        {activities.map((item, i) => (
          <div key={i} style={styles.card}>
            <div style={styles.cardHeader}>
                <img src={item.image} alt="thumb" style={styles.thumb} />
                <div>
                    <h3 style={{margin: 0, color: "white"}}>{item.title}</h3>
                    <span style={{fontSize: "12px", color: "#94a3b8"}}>{item.author}</span>
                </div>
            </div>

            <div style={styles.badges}>
                {item.likedBy.includes("1AT24CS-USER") && <span style={styles.badgeHeart}>❤️ Liked</span>}
                {item.starredBy.includes("1AT24CS-USER") && <span style={styles.badgeStar}>⭐ Rated</span>}
            </div>

            {item.myComments && item.myComments.length > 0 && (
                <div style={styles.commentSection}>
                    <p style={{margin: "0 0 5px 0", fontSize: "12px", color: "#ccc"}}>Your Comments:</p>
                    {item.myComments.map((c, j) => (
                        <div key={j} style={styles.commentBubble}>"{c.text}"</div>
                    ))}
                </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "20px", maxWidth: "800px", margin: "0 auto" },
  header: { color: "white", borderBottom: "2px solid #3c4c6e", paddingBottom: "10px" },
  grid: { display: "grid", gap: "15px", marginTop: "20px" },
  card: {
    background: "#1e293b", padding: "15px", borderRadius: "10px",
    border: "1px solid #3c4c6e", display: "flex", flexDirection: "column", gap: "10px"
  },
  cardHeader: { display: "flex", gap: "15px", alignItems: "center" },
  thumb: { width: "60px", height: "60px", borderRadius: "8px", objectFit: "cover" },
  badges: { display: "flex", gap: "10px" },
  badgeHeart: { background: "rgba(239, 68, 68, 0.2)", color: "#ef4444", padding: "4px 8px", borderRadius: "4px", fontSize: "12px" },
  badgeStar: { background: "rgba(234, 179, 8, 0.2)", color: "#eab308", padding: "4px 8px", borderRadius: "4px", fontSize: "12px" },
  commentSection: { background: "rgba(0,0,0,0.2)", padding: "10px", borderRadius: "6px" },
  commentBubble: { fontSize: "14px", color: "white", fontStyle: "italic" }
};

export default MyReviews;