import React from "react";
import ReactDOM from "react-dom/client";

function App() {
  React.useEffect(() => {
    const timer = setTimeout(() => {
      window.location.replace("login.html");
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="splash-page">
      <div className="splash-logo">Hostel<span>Care</span></div>
      <p className="splash-tagline">Hostel Complaint Management System</p>
      <div className="spinner"></div>
    </section>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
