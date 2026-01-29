import { useUser } from "../../context/UserContext.jsx";
import StudentLibraryPage from "./StudentLibraryPage.jsx";
// import ParentLibraryPage from "./ParentLibraryPage.jsx";
import TeacherLibraryPage from "./TeacherLibraryPage.jsx";
import AdminLibraryPage from "./AdminLibraryPage.jsx";




export default function Library() {

  const {user,loading}=useUser();

  switch(user.role){
  
      case "TEACHER":
        return <TeacherLibraryPage/>;
  
      case "STUDENT":
        return <StudentLibraryPage/>;

      case "ADMIN":
        return <AdminLibraryPage/>;
  
      // case "PARENT":
      //   return <ParentLibraryPage/>;


  
}
}
