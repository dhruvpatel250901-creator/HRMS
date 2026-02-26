import { Navigate } from "react-router-dom";
import { authStorage } from "../utils/authStorage";

export default function ProtectedRoute({ allowedRoles, children }) {
  const user = authStorage.getUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!Array.isArray(allowedRoles)) {
    return <Navigate to="/unauthorized" replace />;
  }

  const userRole =
    user.role?.toLowerCase() ||
    user[
      "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
    ]?.toLowerCase();
    console.log("USER OBJECT:", user);
  const allowed = allowedRoles.map((r) => r.toLowerCase());

  if (!allowed.includes(userRole)) {
    return <Navigate to="/unauthorized" replace />;
  }
  return children;
}
