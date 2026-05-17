import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

const ProtectedRoute = ({ children }) => {
  const [authStatus, setAuthStatus] = useState("checking"); // "checking" | "authenticated" | "unauthenticated"

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const response = await axios.post(
          `${process.env.REACT_APP_BACKEND_URL}/verify`,
          {},
          { withCredentials: true }, // sends the cookie automatically
        );

        if (response.data.status) {
          setAuthStatus("authenticated");
        } else {
          setAuthStatus("unauthenticated");
        }
      } catch (error) {
        console.error("Auth verification failed:", error);
        setAuthStatus("unauthenticated");
      }
    };

    verifyUser();
  }, []);

  if (authStatus === "checking") {
    // Show a loading screen while verifying
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          fontSize: "16px",
          color: "#555",
          fontFamily: "sans-serif",
        }}
      >
        Verifying session...
      </div>
    );
  }

  if (authStatus === "unauthenticated") {
    window.location.href = `${process.env.REACT_APP_FRONTEND_URL}/login`;
  }

  return children;
};

export default ProtectedRoute;
