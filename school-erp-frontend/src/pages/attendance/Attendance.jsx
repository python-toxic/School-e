import { useUser } from "../../context/UserContext.jsx";
import { Navigate } from "react-router-dom";
import StudenAttendance from "./StudentAttendance.jsx";
import ParentAttendance from "./ParentAttendance.jsx";
import TeacherAttendance from "./TeacherAttendance.jsx";
import AdminAttendance from "./AdminAttendance.jsx";
import { ROLES } from "../../constants/roles.js";

export default function Attendance() {
  const { user, loading } = useUser();

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" />;

  switch (user.role?.toUpperCase()) {
    case ROLES.ADMIN:
      return <AdminAttendance />;

    case ROLES.TEACHER:
      return <TeacherAttendance />;

    case ROLES.STUDENT:
      return <StudenAttendance />;

    case ROLES.PARENT:
      return <ParentAttendance />;

    default:
      return <div className="p-10 text-center text-red-600">Unauthorized: Invalid Role ({user.role})</div>;
  }
}
