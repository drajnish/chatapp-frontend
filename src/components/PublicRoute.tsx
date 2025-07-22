import type { ReactNode } from "react";
import type React from "react";
import { useAuth } from "../context/auth/AuthContext";
import { Navigate } from "react-router-dom";

const PublicRoute: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { token, user } = useAuth();

  if (token && user?._id) return <Navigate to="/chat" replace />;

  return children;
};

export default PublicRoute;
