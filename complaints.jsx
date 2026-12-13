import React from "react";
import ReactDOM from "react-dom/client";
import { checkLogin, getComplaints } from "./script.js";
import { Navbar, PageHeader, Footer, StatusBadge } from "./common.jsx";

function App() {
  const [complaints] = React.useState(getComplaints);

  const [search, setSearch] = React.useState("");
  const [status, setStatus] = React.useState("All");
  const [order, setOrder] = React.useState("oldest");

  // search + filter + sort (original data change nahi hota)
  const shownComplaints = React.useMemo(() => {
    const text = search.trim().toLowerCase();

    const result = complaints.filter((complaint) => {
      const details = [complaint.id, complaint.studentName, complaint.category, complaint.description]
        .join(" ")
        .toLowerCase();
      return details.includes(text) && (status === "All" || complaint.status === status);
    });

    return order === "newest" ? result.reverse() : result;
  }, [complaints, search, status, order]);

  React.useEffect(() => {
    checkLogin();
  }, []);

  return (
    <div>
      <Navbar active="complaints.html" />
      <PageHeader title="My Complaints" text="Below is the list of all complaints submitted so far" />

      <section className="section">
        <div className="container">
          {complaints.length > 0 && (
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="search">Search</label>
                <input type="text" id="search" placeholder="ID, name, category or description" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              <div className="form-group">
                <label htmlFor="statusFilter">Status</label>
                <select id="statusFilter" value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="All">All</option>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="order">Sort</label>
                <select id="order" value={order} onChange={(e) => setOrder(e.target.value)}>
                  <option value="oldest">Oldest first</option>
                  <option value="newest">Newest first</option>
                </select>
              </div>
            </div>
          )}

          <div className="table-wrapper">
            {complaints.length === 0 ? (
              <div className="empty-state">No complaints submitted yet.</div>
            ) : shownComplaints.length === 0 ? (
              <div className="empty-state">No matching complaints.</div>
            ) : (
              <table id="complaintsTable">
                <thead>
                  <tr>
                    <th>Complaint ID</th>
                    <th>Student Name</th>
                    <th>Room</th>
                    <th>Category</th>
                    <th>Description</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {shownComplaints.map((complaint) => (
                    <tr key={complaint.id}>
                      <td>{complaint.id}</td>
                      <td>{complaint.studentName}</td>
                      <td>{complaint.hostelBlock}-{complaint.roomNumber}</td>
                      <td>{complaint.category}</td>
                      <td>{complaint.description}</td>
                      <td>{complaint.priority}</td>
                      <td><StatusBadge status={complaint.status} /></td>
                      <td>{complaint.date}</td>
                      <td><a href={"details.html?id=" + complaint.id} className="btn btn-small btn-view">View</a></td>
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
