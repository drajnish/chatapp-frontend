import { Route, Routes } from "react-router-dom";
import { useAuth } from "./context/auth/AuthContext";
import PublicRoute from "./components/PublicRoute";
import Register from "./pages/register";

function App() {
  const { token, user } = useAuth();

  return (
    <Routes>
      {/* Public register route: Accessible by everyone */}
      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />

      {/* Wildcard route for undefined paths. Shows a 404 error */}
      <Route path="*" element={<p>404 Not found</p>} />
    </Routes>
  );
}

export default App;
