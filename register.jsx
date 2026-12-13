import React from "react";
import ReactDOM from "react-dom/client";
import { checkLogin, getComplaints, saveComplaints } from "./script.js";
import { Navbar, PageHeader, Footer } from "./common.jsx";

const emptyForm = {
  studentName: "",
  roomNumber: "",
  hostelBlock: "",
  category: "",
  description: "",
  priority: "",
  date: ""
};

const blocks = ["A", "B", "C", "D"];
const categories = ["Plumbing", "Electricity", "Fan", "AC", "Cooler", "Food", "Cleanliness", "Water", "Other"];
const priorities = ["Low", "Medium", "High"];

function App() {
  const [form, setForm] = React.useState(emptyForm);
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  React.useEffect(() => {
    checkLogin();
  }, []);

  // ek hi function saare inputs ke liye (input ka name = state ki key)
  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleReset(event) {
    event.preventDefault();
    setForm(emptyForm);
  }

  function submitComplaint(event) {
    event.preventDefault();

    const complaints = getComplaints();
    const newComplaint = {
      id: "HC-" + (101 + complaints.length),
      ...form,
      status: "Pending"
    };

    saveComplaints([...complaints, newComplaint]);
    setIsSubmitted(true);
    setForm(emptyForm);
  }

  return (
    <div>
      <Navbar active="register.html" />
      <PageHeader title="Register a Complaint" text="Fill in the details below and submit your complaint" />

      <section className="section">
        <div className="container">
          <div className="form-box">
            <div className="success-message" style={{ display: isSubmitted ? "block" : "none" }}>
              ✅ Your complaint has been submitted successfully! The warden will review it soon.
            </div>

            <form id="complaintForm" onSubmit={submitComplaint} onReset={handleReset}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="studentName">Student Name</label>
                  <input type="text" id="studentName" name="studentName" placeholder="Enter your full name" value={form.studentName} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label htmlFor="roomNumber">Room Number</label>
                  <input type="text" id="roomNumber" name="roomNumber" placeholder="e.g. 204" value={form.roomNumber} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="hostelBlock">Hostel Block</label>
                  <select id="hostelBlock" name="hostelBlock" value={form.hostelBlock} onChange={handleChange} required>
                    <option value="">Select Block</option>
                    {blocks.map((block) => <option key={block} value={block}>Block {block}</option>)}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="category">Complaint Category</label>
                  <select id="category" name="category" value={form.category} onChange={handleChange} required>
                    <option value="">Select Category</option>
                    {categories.map((category) => <option key={category} value={category}>{category}</option>)}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="description">Complaint Description</label>
                <textarea id="description" name="description" rows="4" minLength="10" placeholder="Describe your problem in detail..." value={form.description} onChange={handleChange} required></textarea>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="priority">Priority</label>
                  <select id="priority" name="priority" value={form.priority} onChange={handleChange} required>
                    <option value="">Select Priority</option>
                    {priorities.map((priority) => <option key={priority} value={priority}>{priority}</option>)}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="date">Date</label>
                  <input type="date" id="date" name="date" value={form.date} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-buttons">
                <button type="submit" className="btn btn-view">Submit Complaint</button>
                <button type="reset" className="btn btn-secondary" style={{ color: "var(--navy)", borderColor: "var(--navy)" }}>Reset</button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
