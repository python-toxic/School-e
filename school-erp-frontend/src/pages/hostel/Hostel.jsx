import {useUser} from "../../context/UserContext.jsx";
import StudentHostelPage from "./StudentHostelPage.jsx";
import ParentHostelPage from "./ParentHostelPage.jsx";
import AdminHostelPage from "./AdminHostelPage.jsx";



export default function Hostel() {

  const {user,loading}=useUser();
  
  switch(user.role){

    case "STUDENT":
      return <StudentHostelPage/>;

    case "PARENT":
      return <ParentHostelPage/>;

    case "ADMIN":
      return <AdminHostelPage/>
  }
}
