import React from "react";
import "font-awesome/css/font-awesome.min.css";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import AboutPage from "./pages/AboutPage";
import Dashboard from "./pages/DashboardPage";
import ApiPage from "./pages/manageApiKeys";
import PrivateRoute from "./PrivateRoute";
import Navbar from "./components/Navbar";

const AppContent = () => {
  const location = useLocation();

  return (
    <>
      {location.pathname !== "/" && <Navbar />}
      <Routes>
        <Route
          path="/"
          element={<AuthPage />}
        />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/api/manage"
          element={
            <PrivateRoute>
              <ApiPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/about"
          element={
            <PrivateRoute>
              <AboutPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
