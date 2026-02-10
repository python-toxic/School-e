import { useUser } from "../../context/UserContext.jsx";
import StudentHostelPage from "./StudentHostelPage.jsx";
import ParentHostelPage from "./ParentHostelPage.jsx";
import AdminHostelPage from "./AdminHostelPage.jsx";



export default function Hostel() {
  const { user, loading } = useUser();

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Please login to view this page.</div>;

  switch (user.role?.toLowerCase()) {
    case "student":
      return <StudentHostelPage />;

    case "parent":
      return <ParentHostelPage />;

    case "admin":
      return <AdminHostelPage />;

    default:
      return <div>Unauthorized Access</div>;
  }
}
