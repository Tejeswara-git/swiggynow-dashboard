import React from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Apipath } from "../helpers/Apipath";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${Apipath}/vendor/addvendor`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, email, password }),
      });
      const data = await response.json();
      console.log(data);
      if (response.ok) {
        navigate("/login");
        alert("Register Successfully");
        setEmail("");
        setPassword("");
        setUsername("");
      } else {
        alert(`Registration Failed: ${data.message || "Please try again."}`);
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert(
        "An error occurred during registration. Please check your connection and try again."
      );
    }
  };

  return (
    <div>
      <div className="register-section">
        <h1>Register</h1>
        <form className="form-section" onSubmit={handleRegister}>
          <label>Name</label>
          <br />
          <input
            type="text"
            placeholder="Name"
            value={username}
            name="username"
            onChange={(e) => setUsername(e.target.value)}
          />
          <br />
          <label>Email</label>
          <br />
          <input
            type="email"
            placeholder="Email"
            value={email}
            name="email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <br />
          <label>Password</label>
          <br />
          <input
            type="password"
            placeholder="Password"
            value={password}
            name="password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <br />
          <button className="btn-submit" type="submit">
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
