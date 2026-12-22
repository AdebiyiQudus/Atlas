// useNavigate() is a React Router Hook that allows you to navigate from one page to another programmatically without clicking a normal link.
// Wasted renders are renders that didn't produce any visible changes to the UI. 

import { useAuth } from "../contexts/FakeAuthContexts";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]
);
  return isAuthenticated ? children : null;
}

export default ProtectedRoute;