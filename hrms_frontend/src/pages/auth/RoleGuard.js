import { Navigate } from "react-router-dom";
import { authStorage } from "../../utils/authStorage";

export default function RoleGuard({ allowedRoles, children }) {
  const user = authStorage.getUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const userRole = user.role?.toLowerCase();
  const allowed = allowedRoles.map((r) => r.toLowerCase());

  if (!allowed.includes(userRole)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}
