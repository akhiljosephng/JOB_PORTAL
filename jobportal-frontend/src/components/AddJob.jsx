import React, { useState } from "react";
import { loginUser } from "../services/api";

function Login({ onLogin }) {
  const [data, setData] = useState({ username: "", password: "" });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    const res = await loginUser(data);
    if (res.access) {
      localStorage.setItem("token", res.access);
      alert("Login Successful");
      onLogin();
    } else {
      alert("Login Failed");
    }
  };

  return (
    <form onSubmit={submit} style={{ marginBottom: "20px" }}>
      <h2>Login</h2>
      <input
        name="username"
        placeholder="Username"
        value={data.username}
        onChange={handleChange}
      />
      <br /><br />
      <input
        name="password"
        type="password"
        placeholder="Password"
        value={data.password}
        onChange={handleChange}
      />
      <br /><br />
      <button>Login</button>
    </form>
  );
}

export default Login;
