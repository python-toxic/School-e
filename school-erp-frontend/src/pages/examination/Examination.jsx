import { useUser } from "../../context/UserContext.jsx";
import { Navigate } from "react-router-dom";
import TeacherExaminationPage from "./TeacherExaminationPage.jsx";
import AdminExamination from "./AdminExamination.jsx";


export default function Examination() {
  const { user, loading } = useUser();

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;

  switch (user.role?.toUpperCase()) {
    case "TEACHER":
      return <TeacherExaminationPage />;

    case "ADMIN":
      return <AdminExamination />;

    default:
      return <div>Unauthorized</div>;
  }
}
