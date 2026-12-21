// useNavigate() is a React Router Hook that allows you to navigate from one page to another programmatically without clicking a normal link.

import { useAuth } from "../contexts/FakeAuthContexts";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);
  return children
}

export default ProtectedRoute