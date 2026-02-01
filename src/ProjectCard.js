import React, { useState } from "react";

function ProjectCard(props) {
  const { 
    id, title, description, image, author, document, 
    comments: initialComments = [], 
    likes: initialLikes = 0, 
    isLiked: initialIsLiked = false, // New Prop from Backend
    stars: initialStars = 0,
    isStarred: initialIsStarred = false,
    onDelete 
  } = props;

  // Local state to show changes instantly
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(initialIsLiked);
  
  const [stars, setStars] = useState(initialStars);
  const [isStarred, setIsStarred] = useState(initialIsStarred);

  const [comment, setComment] = useState("");
  // Handle backward compatibility if comments are strings vs objects
  const [commentsList, setCommentsList] = useState(initialComments);

  const handleLike = () => {
    fetch(`http://localhost:5001/api/projects/${id}/like`, { method: "PUT" })
      .then(res => res.json())
      .then(data => {
        setLikes(data.likes);
        setIsLiked(data.isLiked); // Toggle heart color
      });
  };

  const handleStar = () => {
    fetch(`http://localhost:5001/api/projects/${id}/star`, { method: "PUT" })
      .then(res => res.json())
      .then(data => {
        setStars(data.stars);
        setIsStarred(data.isStarred);
      });
  };

  const handlePostComment = () => {
    if (!comment.trim()) return;
    fetch(`http://localhost:5001/api/projects/${id}/comment`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ comment })
    })
    .then(res => res.json())
    .then(updatedProject => {
       setCommentsList(updatedProject.comments);
       setComment("");
    });
  };

  return (
    <div className="card">
      <button className="delete-btn" onClick={() => onDelete(id)}>✕</button>
      <img src={image} alt={title} onError={(e) => e.target.src = "https://via.placeholder.com/300"} />

      <div className="card-content">
        <h3>{title}</h3>
        <p className="desc">{description}</p>
        <div className="author"><span>👤 {author}</span></div>

        {document && <a href={document} target="_blank" rel="noreferrer" className="doc-btn">📄 View Document</a>}

        <div className="card-actions">
          {/* Like Button with Color Toggle */}
          <button 
            className="like" 
            onClick={handleLike}
            style={{ 
                background: isLiked ? "#ef4444" : "rgba(255,255,255,0.1)", // Red if liked
                color: "white" 
            }}
          >
            {isLiked ? "❤️" : "🤍"} {likes}
          </button>

          {/* Star Button with Color Toggle */}
          <button 
            className="star" 
            onClick={handleStar}
            style={{ 
                background: isStarred ? "#eab308" : "rgba(255,255,255,0.1)", // Gold if starred
                color: "white" 
            }}
          >
            {isStarred ? "⭐" : "☆"} {stars}
          </button>
        </div>

        {/* Comments */}
        <div className="comments-section">
           {commentsList.map((c, i) => (
               // Handle both old string comments and new object comments
               <div key={i} className="comment-item">
                   💬 {typeof c === 'string' ? c : c.text}
               </div>
           ))}
        </div>

        <div className="comment-box">
          <input value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Write a comment..." />
          <button onClick={handlePostComment}>Post</button>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;