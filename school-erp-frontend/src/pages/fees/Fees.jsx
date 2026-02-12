import { useUser } from "../../context/UserContext.jsx";
import { Navigate } from "react-router-dom";
import ParentFeePaymentPage from "./ParentFeePage.jsx";
import AdminFees from "./AdminFees.jsx";
import StudentFeePage from "./StudentFeePage.jsx";

export default function Fees() {
  const { user, loading } = useUser();

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;

  switch (user.role?.toUpperCase()) {
    case "PARENT":
      return <ParentFeePaymentPage />;

    case "ADMIN":
      return <AdminFees />;

    case "STUDENT":
      return <StudentFeePage />;

    default:
      return <div className="p-8 text-center text-gray-500">Access Denied: Role not authorized (User: {user.role})</div>;
  }
}
