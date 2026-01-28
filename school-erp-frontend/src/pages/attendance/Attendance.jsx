import { useUser } from "../../context/UserContext.jsx";
import StudenAttendance from "./StudentAttendance.jsx";
import ParentAttendance from "./ParentAttendance.jsx";
import TeacherAttendance from "./TeacherAttendance.jsx";
import AdminAttendance from "./AdminAttendance.jsx";
import { ROLES } from "../../constants/roles.js";




export default function Students() {

  const {user}=useUser();

  switch(user.role){
    case "ADMIN":
      return <AdminAttendance/>;

    case "TEACHER":
      return <TeacherAttendance/>;

    case "STUDENT":
      return<StudenAttendance/>;

    case "PARENT":
      return<ParentAttendance/>;
  }
  
}
