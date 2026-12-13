import React from "react";
import ReactDOM from "react-dom/client";
import { checkLogin, getComplaints } from "./script.js";
import { Navbar, PageHeader, Footer, StatusBadge } from "./common.jsx";

// Jab complaint nahi milti tab yahi sample data dikhta hai (pehle HTML mein likha tha)
const sampleComplaint = {
  studentName: "Rahul Sharma",
  hostelBlock: "A",
  roomNumber: "204",
  category: "Plumbing",
  description: "Tap in the washroom is leaking continuously.",
  priority: "High",
  date: "10-09-2026",
  status: "Pending"
};

function DetailsRow(props) {
  return (
    <div className="details-row" style={props.last ? { borderBottom: "none" } : undefined}>
      <span>{props.label}</span>
      <span>{props.children}</span>
    </div>
  );
}

function ProgressStep(props) {
  return (
    <div className={props.completed ? "progress-step completed" : "progress-step"}>
      <div className="circle">{props.number}</div>
      <p>{props.label}</p>
    </div>
  );
}

function App() {
  const wantedId = new URLSearchParams(window.location.search).get("id");
  const found = getComplaints().find((item) => item.id === wantedId);
  const complaint = found || sampleComplaint;
  const title = found ? "Complaint " + found.id : "Complaint not found";

  React.useEffect(() => {
    checkLogin();
  }, []);

  return (
    <div>
      <Navbar active="complaints.html" />
      <PageHeader title="Complaint Details" text="Complete information about the selected complaint" />

      <section className="section">
        <div className="container">
          <div className="details-card">
            <h2>{title}</h2>
            <DetailsRow label="Student Name">{complaint.studentName}</DetailsRow>
            <DetailsRow label="Room Number">{complaint.hostelBlock}-{complaint.roomNumber}</DetailsRow>
            <DetailsRow label="Category">{complaint.category}</DetailsRow>
            <DetailsRow label="Description">{complaint.description}</DetailsRow>
            <DetailsRow label="Priority">{complaint.priority}</DetailsRow>
            <DetailsRow label="Date Submitted">{complaint.date}</DetailsRow>
            <DetailsRow label="Current Status" last={true}>
              <StatusBadge status={complaint.status} />
            </DetailsRow>
          </div>

          <div className="progress-track">
            <ProgressStep number="1" label="Submitted" completed={true} />
            <ProgressStep number="2" label="In Progress" completed={complaint.status === "In Progress" || complaint.status === "Resolved"} />
            <ProgressStep number="3" label="Resolved" completed={complaint.status === "Resolved"} />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
