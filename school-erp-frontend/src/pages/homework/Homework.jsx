import TeacherHomework from "./TeacherHomeWork";
import StudentHomework from "./StudentHomework";
import ParentHomework from "./ParentHomework";
import { useUser } from "../../context/UserContext.jsx";



export default function Homework() {
  const { user, loading } = useUser();


  if (loading) return <div>Loading...</div>;

  switch (user?.role?.toUpperCase()) {

    case "TEACHER":
      return <TeacherHomework />;

    case "STUDENT":
      return <StudentHomework />;

    case "PARENT":
      return <ParentHomework />;

    default:
      return <div>Unauthorized: {user?.role}</div>;
  }

}
