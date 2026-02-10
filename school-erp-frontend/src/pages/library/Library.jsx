import { useUser } from "../../context/UserContext.jsx";
import StudentLibraryPage from "./StudentLibraryPage.jsx";
// import ParentLibraryPage from "./ParentLibraryPage.jsx";
import TeacherLibraryPage from "./TeacherLibraryPage.jsx";
import AdminLibraryPage from "./AdminLibraryPage.jsx";




export default function Library() {
  const { user, loading } = useUser();

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Please login to view this page.</div>;

  switch (user.role?.toLowerCase()) {
    case "teacher":
      return <TeacherLibraryPage />;

    case "student":
      return <StudentLibraryPage />;

    case "admin":
      return <AdminLibraryPage />;

    // case "parent":
    //   return <ParentLibraryPage/>;

    default:
      return <div>Unauthorized Access</div>;
  }
}
