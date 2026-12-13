import React from "react";
import ReactDOM from "react-dom/client";
import { getUsers, saveUsers } from "./script.js";

function LoginForm(props) {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [hasError, setHasError] = React.useState(false);

  function handleLogin(event) {
    event.preventDefault();

    const matchedUser = getUsers().find(
      (user) => user.email === email && user.password === password
    );

    if (email === "" || password === "" || !matchedUser) {
      setHasError(true);
      return;
    }

    setHasError(false);
    localStorage.setItem("loggedInUser", email);
    window.location.href = "dashboard.html";
  }

  return (
    <form id="loginForm" className={props.hidden ? "hidden" : undefined} onSubmit={handleLogin}>
      <p className="error-message" style={{ display: hasError ? "block" : "none" }}>
        Invalid Email/Student ID or Password
      </p>

      <div className="form-group">
        <label htmlFor="loginEmail">Email / Student ID</label>
        <input type="text" id="loginEmail" name="loginEmail" placeholder="Enter your email or student ID" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>

      <div className="form-group">
        <label htmlFor="loginPassword">Password</label>
        <input type="password" id="loginPassword" name="loginPassword" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </div>

      <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Login</button>
    </form>
  );
}

function SignupForm(props) {
  const emptyUser = { name: "", email: "", password: "" };
  const [user, setUser] = React.useState(emptyUser);
  const [isCreated, setIsCreated] = React.useState(false);

  function handleSignup(event) {
    event.preventDefault();

    saveUsers([...getUsers(), user]);
    setIsCreated(true);
    setUser(emptyUser);
  }

  return (
    <form id="signupForm" className={props.hidden ? "hidden" : undefined} onSubmit={handleSignup}>
      <div className="success-message" style={{ display: isCreated ? "block" : "none" }}>
        Account created successfully! Please login now.
      </div>

      <div className="form-group">
        <label htmlFor="signupName">Full Name</label>
        <input type="text" id="signupName" name="signupName" placeholder="Enter your full name" value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} required />
      </div>

      <div className="form-group">
        <label htmlFor="signupEmail">Email / Student ID</label>
        <input type="text" id="signupEmail" name="signupEmail" placeholder="Enter your email or student ID" value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })} required />
      </div>

      <div className="form-group">
        <label htmlFor="signupPassword">Password</label>
        <input type="password" id="signupPassword" name="signupPassword" placeholder="Create a password" minLength="6" value={user.password} onChange={(e) => setUser({ ...user, password: e.target.value })} required />
      </div>

      <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Sign Up</button>
    </form>
  );
}

function App() {
  const [activeTab, setActiveTab] = React.useState("login");

  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">Hostel<span>Care</span></div>
        <p className="auth-subtitle">Hostel Complaint Management System</p>

        <div className="auth-tabs">
          <button type="button" id="loginTab" className={activeTab === "login" ? "auth-tab active" : "auth-tab"} onClick={() => setActiveTab("login")}>Login</button>
          <button type="button" id="signupTab" className={activeTab === "signup" ? "auth-tab active" : "auth-tab"} onClick={() => setActiveTab("signup")}>Sign Up</button>
        </div>

        <LoginForm hidden={activeTab !== "login"} />
        <SignupForm hidden={activeTab !== "signup"} />

        <p className="auth-note">
          This is a frontend-only academic project. Accounts are saved in
          your browser's localStorage, not a real server database.
        </p>
      </div>
    </section>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
