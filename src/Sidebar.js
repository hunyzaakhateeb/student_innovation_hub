import React, { useState } from "react";

function Sidebar({ active, setActive }) {
  const [open, setOpen] = useState(true);

  return (
    <div className={`sidebar ${open ? "open" : "closed"}`}>
      <h2 onClick={() => setOpen(!open)}>☰ Atria Hub</h2>

      <ul>
        <li className={active === "dashboard" ? "active" : ""} onClick={() => setActive("dashboard")}>
          ◀ Dashboard
        </li>
        <li className={active === "reviews" ? "active" : ""} onClick={() => setActive("reviews")}>
          ◀ My Reviews
        </li>
        <li className={active === "community" ? "active" : ""} onClick={() => setActive("community")}>
          ◀ Community
        </li>
      </ul>

      <ul className="bottom">
        <li className={active === "profile" ? "active" : ""} onClick={() => setActive("profile")}>
          👤 Profile
        </li>
        <li className={active === "settings" ? "active" : ""} onClick={() => setActive("settings")}>
          ⚙️ Settings
        </li>
        <li className={active === "connect" ? "active" : ""} onClick={() => setActive("connect")}>
          🌐 Connect
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;