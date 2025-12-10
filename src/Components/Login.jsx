import React, { useState } from "react";
import { Apipath } from "../helpers/Apipath";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handlelogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${Apipath}/vendor/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      console.log(data);
      if (response.ok) {
        navigate("/welcome");
        alert("Login Successfully");
        setEmail("");
        setPassword("");
        localStorage.setItem("token", data.token);
        window.location.reload();
      } else {
        alert(
          `Login Failed: ${data.message || "Please check your credentials"}`
        );
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("An error occurred during login.");
    }
  };
  return (
    <div className="login-section">
      <h1>Login</h1>
      <form className="form-section" onSubmit={handlelogin}>
        <label>Email</label>
        <br />
        <input
          type="email"
          placeholder="Email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <label>Password</label>
        <br />
        <input
          type="password"
          placeholder="Password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <button className="btn-submit" type="submit">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
