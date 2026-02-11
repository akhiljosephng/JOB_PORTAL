import React, { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {
  const [data, setData] = useState({
    username: "",
    password: "",
  });

  const submit = (e) => {
    e.preventDefault();

    if (data.username && data.password) {
      localStorage.setItem("token", "demo-token");
      localStorage.setItem("username", data.username);

      alert("Login successful ");
      onLogin();
    } else {
      alert("Enter username & password ");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="company-title">ABC COMPANY</h1>
        <h3 className="portal-text">JOB PORTAL</h3>
        <h4 className="login-text">Login</h4>

        <form onSubmit={submit}>
          <input
            type="text"
            placeholder="Username"
            value={data.username}
            onChange={(e) =>
              setData({ ...data, username: e.target.value })
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={data.password}
            onChange={(e) =>
              setData({ ...data, password: e.target.value })
            }
            required
          />

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;

