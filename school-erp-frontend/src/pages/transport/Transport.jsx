import { useUser } from "../../context/UserContext.jsx";
import StudentTransportPage from "./StudentTransportPage.jsx";
import ParentTransportPage from "./ParentTransportPage.jsx";
import AdminTransportPage from "./AdminTransportPage.jsx";


export default function Transport() {
  const { user, loading } = useUser();

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Please login to view this page.</div>;

  switch (user.role?.toLowerCase()) {
    case "student":
      return <StudentTransportPage />;

    case "parent":
      return <ParentTransportPage />;

    case "admin":
      return <AdminTransportPage />;

    default:
      return <div>Unauthorized Access</div>;
  }
}
