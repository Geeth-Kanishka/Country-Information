import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const navigate = useNavigate();
  const [authChecked, setAuthChecked] = useState(false);
  const [auth, setAuth] = useState(false);
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch("http://localhost:3000/auth/check", {
          credentials: "include",
        });
        const data = await response.json();
        if (!response.ok) {
          if (data.redirectTo) {
            navigate("/");
          }
          throw new Error("Unauthorized");
        }
        setAuth(true);
      } catch (error) {
        setAuth(false);
      } finally {
        setAuthChecked(true);
      }
    };

    checkAuth();
  }, [navigate]);

  if (!authChecked) return null;

  return auth ? children : <Navigate to="/" />;
};

export default PrivateRoute;
