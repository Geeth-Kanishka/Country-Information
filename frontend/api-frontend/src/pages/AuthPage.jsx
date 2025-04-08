import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./AuthPage.module.css";

const AuthPage = () => {
  const navigate = useNavigate();
  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [registerMessage, setRegisterMessage] = useState("");
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });
  const [loginMessage, setLoginMessage] = useState("");

  const handleRegisterChange = (e) => {
    setRegisterForm({ ...registerForm, [e.target.name]: e.target.value });
  };

  const handleLoginChange = (e) => {
    setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/register", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerForm),
      });
      const data = await response.json();
      if (response.ok) {
        setRegisterMessage("Registration successful!");
        setRegisterForm({
          name: "",
          email: "",
          password: "",
        });
      } else {
        setRegisterForm({
          name: "",
          email: "",
          password: "",
        });
        setRegisterMessage(data.error || "Registration failed");
      }
    } catch (err) {
      setRegisterForm({
        name: "",
        email: "",
        password: "",
      });
      console.error("Error:::", err);
      setRegisterMessage("An error occurred");
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginForm),
      });
      const data = await response.json();
      if (response.ok) {
        setLoginMessage("Login successful!");
        navigate("/dashboard");
      } else {
        setLoginMessage(data.error || "Login failed");
      }
    } catch (err) {
      console.error("Login error:::", err);
      setLoginMessage("An error occurred");
    }
  };

  return (
    <div className={styles.container}>
      <h2>Register</h2>
      <form onSubmit={handleRegisterSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={registerForm.name}
          onChange={handleRegisterChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={registerForm.email}
          onChange={handleRegisterChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={registerForm.password}
          onChange={handleRegisterChange}
          required
        />
        <button type="submit">Register</button>
      </form>
      <div className={styles.message}>{registerMessage}</div>

      <h2>Login</h2>
      <form onSubmit={handleLoginSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={loginForm.email}
          onChange={handleLoginChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={loginForm.password}
          onChange={handleLoginChange}
          required
        />
        <button type="submit">Login</button>
      </form>
      <div className={styles.message}>{loginMessage}</div>
    </div>
  );
};

export default AuthPage;
