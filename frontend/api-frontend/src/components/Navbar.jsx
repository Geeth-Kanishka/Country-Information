import React from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Navbar.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:3000/logout", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });
      navigate("/");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };
  return (
    <nav className={styles.navbar}>
      <ul>
        <li>
          <Link to="/dashboard">Home</Link>
        </li>
        <li>
          <Link to="/api/manage">Manage API Keys</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li className={styles.logout}>
          <Link onClick={handleLogout}>
            <FontAwesomeIcon icon={faRightFromBracket} />
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
