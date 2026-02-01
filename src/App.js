import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import ProjectCard from "./ProjectCard";
import Login from "./Login";
import AddProject from "./AddProject";
import Community from "./Community";
import Profile from "./Profile";
import Settings from "./Settings";
import Connect from "./Connect";
import MyReviews from "./MyReviews";
import "./dash.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [projects, setProjects] = useState([]);

  // Fetch Projects on Load
  useEffect(() => {
    fetch("http://localhost:5001/api/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error("Error fetching projects:", err));
  }, []);

  // Handle Add Project
  const handleAddProject = (newProjectData) => {
     fetch("http://localhost:5001/api/projects", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify(newProjectData)
     })
     .then(res => res.json())
     .then(savedProject => {
         setProjects([savedProject, ...projects]);
         setActivePage("dashboard");
     })
     .catch(err => alert("Failed to add project"));
  };

  // --- NEW: Handle Delete Project ---
  const handleDelete = (id) => {
    if(!window.confirm("Are you sure you want to delete this project?")) return;

    fetch(`http://localhost:5001/api/projects/${id}`, { method: "DELETE" })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          // Remove from screen immediately
          setProjects(projects.filter(p => p._id !== id));
        }
      })
      .catch(err => alert("Failed to delete"));
  };

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <Sidebar active={activePage} setActive={setActivePage} />

      <div className="main">
        <Topbar
          onSearch={setSearch}
          onSignOut={() => setIsLoggedIn(false)}
          onAddProject={() => setActivePage("add")}
        />

        {activePage === "dashboard" && (
          <>
            <h1 className="title">Project Dashboard</h1>
            <p className="subtitle">Showcase, Browse & Review projects.</p>
            <div className="card-container">
              {filteredProjects.map((p) => (
                <ProjectCard 
                    key={p._id || Math.random()} 
                    {...p} 
                    id={p._id} 
                    onDelete={handleDelete} // Pass the delete function down
                />
              ))}
            </div>
          </>
        )}

        {activePage === "add" && <AddProject addProject={handleAddProject} />}
        {activePage === "community" && <Community />}
        {activePage === "profile" && <Profile />}
        {activePage === "settings" && <Settings />}
        {activePage === "connect" && <Connect />}
        {activePage === "reviews" && <MyReviews />}
      </div>
    </div>
  );
}

export default App;