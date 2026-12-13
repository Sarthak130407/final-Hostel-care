import React from "react";
import ReactDOM from "react-dom/client";
import { checkLogin, getComplaints } from "./script.js";
import { Navbar, PageHeader, Footer, StatCard, StatusBadge, countByStatus } from "./common.jsx";

const categories = ["Plumbing", "Electricity", "Fan", "AC", "Cooler", "Food", "Cleanliness", "Water", "Other"];
const blocks = ["A", "B", "C", "D"];

function CountTable(props) {
  return (
    <div className="table-wrapper" style={{ flex: 1 }}>
      <table style={{ minWidth: 0 }}>
        <thead>
          <tr>
            <th>{props.heading}</th>
            <th>Complaints</th>
          </tr>
        </thead>
        <tbody>
          {props.rows.map((row) => (
            <tr key={row.name}>
              <td>{row.name}</td>
              <td>{row.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function App() {
  const [complaints] = React.useState(getComplaints);

  React.useEffect(() => {
    checkLogin();
  }, []);

  const highCount = complaints.filter((c) => c.priority === "High" && c.status !== "Resolved").length;

  const categoryRows = categories.map((category) => ({
    name: category,
    count: complaints.filter((c) => c.category === category).length
  }));

  const blockRows = blocks.map((block) => ({
    name: "Block " + block,
    count: complaints.filter((c) => c.hostelBlock === block).length
  }));

  // last 5 complaints, sabse nayi upar
  const recent = complaints.slice(-5).reverse();

  return (
    <div>
      <Navbar active="warden.html" showAdmin={true} />
      <PageHeader title="Warden Overview" text="A complete summary of all hostel complaints at a glance" />

      <section className="section">
        <div className="container">
          <div className="stats-row">
            <StatCard icon="📋" number={complaints.length} label="Total Complaints" />
            <StatCard icon="⏳" number={countByStatus(complaints, "Pending")} label="Pending" />
            <StatCard icon="🔧" number={countByStatus(complaints, "In Progress")} label="In Progress" />
            <StatCard icon="✅" number={countByStatus(complaints, "Resolved")} label="Resolved" />
            <StatCard icon="🚨" number={highCount} label="High Priority (Open)" />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-title">
            <h2>Complaints Breakdown</h2>
            <p>Where most complaints are coming from</p>
          </div>

          <div className="form-row" style={{ alignItems: "flex-start" }}>
            <CountTable heading="Category" rows={categoryRows} />
            <CountTable heading="Hostel Block" rows={blockRows} />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-title">
            <h2>Recent Complaints</h2>
            <p>The 5 most recently submitted complaints</p>
          </div>

          <div className="table-wrapper">
            {complaints.length === 0 ? (
              <div className="empty-state">No complaints submitted yet.</div>
            ) : (
              <table id="recentTable">
                <thead>
                  <tr>
                    <th>Complaint ID</th>
                    <th>Student Name</th>
                    <th>Room</th>
                    <th>Category</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.studentName}</td>
                      <td>{item.hostelBlock}-{item.roomNumber}</td>
                      <td>{item.category}</td>
                      <td>{item.priority}</td>
                      <td><StatusBadge status={item.status} /></td>
                      <td>{item.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
