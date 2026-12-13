import React from "react";
import ReactDOM from "react-dom/client";
import { checkLogin, getComplaints, saveComplaints } from "./script.js";
import { Navbar, PageHeader, Footer, StatCard, StatusBadge, countByStatus } from "./common.jsx";

function App() {
  const [complaints, setComplaints] = React.useState(getComplaints);

  React.useEffect(() => {
    checkLogin();
  }, []);

  function markResolved(complaintIndex) {
    const updated = complaints.map((complaint, index) =>
      index === complaintIndex ? { ...complaint, status: "Resolved" } : complaint
    );

    saveComplaints(updated);
    setComplaints(updated);
  }

  return (
    <div>
      <Navbar active="admin.html" showAdmin={true} />
      <PageHeader title="Admin Dashboard" text="Warden view: monitor and manage all hostel complaints" />

      <section className="section">
        <div className="container">
          <div className="stats-row">
            <StatCard icon="📋" number={complaints.length} label="Total Complaints" />
            <StatCard icon="⏳" number={countByStatus(complaints, "Pending")} label="Pending" />
            <StatCard icon="🔧" number={countByStatus(complaints, "In Progress")} label="In Progress" />
            <StatCard icon="✅" number={countByStatus(complaints, "Resolved")} label="Resolved" />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="table-wrapper">
            {complaints.length === 0 ? (
              <div className="empty-state">No complaints found.</div>
            ) : (
              <table id="adminTable">
                <thead>
                  <tr>
                    <th>Complaint ID</th>
                    <th>Student Name</th>
                    <th>Room</th>
                    <th>Category</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {complaints.map((complaint, index) => (
                    <tr key={complaint.id}>
                      <td>{complaint.id}</td>
                      <td>{complaint.studentName}</td>
                      <td>{complaint.hostelBlock}-{complaint.roomNumber}</td>
                      <td>{complaint.category}</td>
                      <td>{complaint.priority}</td>
                      <td><StatusBadge status={complaint.status} /></td>
                      <td>{complaint.date}</td>
                      <td>
                        <a href={"details.html?id=" + complaint.id} className="btn btn-small btn-view">View</a>{" "}
                        <button className="btn btn-small btn-resolve" onClick={() => markResolved(index)}>Mark Resolved</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </section>

      <Footer extra="| College Front End Project" />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
