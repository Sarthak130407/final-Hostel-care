import React from "react";
import { logout } from "./script.js";

// Components jo ek se zyada pages par use hote hain

export function Navbar(props) {
  const links = [
    { href: "dashboard.html", text: "Home" },
    { href: "register.html", text: "Register Complaint" },
    { href: "complaints.html", text: "Complaints List" }
  ];

  if (props.showAdmin) {
    links.push({ href: "admin.html", text: "Admin" });
  }
  links.push({ href: "warden.html", text: "Warden Overview" });

  function handleLogout(event) {
    event.preventDefault();
    logout();
  }

  return (
    <nav className="navbar">
      <div className="container">
        <div className="logo">Hostel<span>Care</span></div>
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={props.active === link.href ? "active" : undefined}>{link.text}</a>
            </li>
          ))}
          <li><a href="#" onClick={handleLogout}>Logout</a></li>
        </ul>
      </div>
    </nav>
  );
}

export function PageHeader(props) {
  return (
    <section className="hero" style={{ padding: "40px 0" }}>
      <div className="container">
        <h1 style={{ fontSize: "26px" }}>{props.title}</h1>
        <p>{props.text}</p>
      </div>
    </section>
  );
}

export function Footer(props) {
  return (
    <footer>
      <p>Hostel Complaint Management System &copy; 2026 {props.extra}</p>
    </footer>
  );
}

export function StatCard(props) {
  return (
    <div className="stat-card">
      <div className="icon">{props.icon}</div>
      <div className="number">{props.number}</div>
      <div className="label">{props.label}</div>
    </div>
  );
}

export function StatusBadge(props) {
  let statusClass = "status-pending";

  if (props.status === "In Progress") {
    statusClass = "status-progress";
  } else if (props.status === "Resolved") {
    statusClass = "status-resolved";
  }

  return <span className={"status " + statusClass}>{props.status}</span>;
}

export function countByStatus(complaints, status) {
  return complaints.filter((complaint) => complaint.status === status).length;
}
