import type { ReactNode } from "react";
import type React from "react";
import { useAuth } from "../context/auth/AuthContext";
import { Navigate } from "react-router-dom";

const PrivateRoute: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { token, user } = useAuth();

  if (!token || !user?._id) return <Navigate to="/login" replace />;

  return children;
};

export default PrivateRoute;
