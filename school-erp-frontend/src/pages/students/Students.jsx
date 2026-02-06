import TeacherStudent from "./TeacherStudent.jsx";
import AdminStudents from "./AdminStudent.jsx";
import { useUser } from "../../context/UserContext.jsx";
import { Navigate } from "react-router-dom";

export default function StudentsPage() {
    const { user, loading } = useUser();

    if (loading) return <div>Loading...</div>;
    if (!user) return <Navigate to="/login" />;

    switch (user.role?.toUpperCase()) {
        case "TEACHER":
            return <TeacherStudent />;

        case "ADMIN":
            return <AdminStudents />;

        default:
            return <div className="p-4 text-center text-red-500">Unauthorized: Role not recognized for this page.</div>;
    }
}