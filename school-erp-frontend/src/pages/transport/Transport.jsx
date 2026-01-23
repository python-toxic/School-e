import {useUser} from "../../context/UserContext.jsx";
import StudentTransportPage from "./StudentTransportPage.jsx";
import ParentTransportPage from "./ParentTransportPage.jsx";


export default function Transport() {
  const{user,loading}=useUser();

  switch(user.role){
    case "STUDENT":
      return <StudentTransportPage/>;

    case "PARENT":
      return <ParentTransportPage/>
  }
}
