import {useUser} from "../../context/UserContext.jsx";
import TeacherCommunicationPage from "./TeacherCommunicationPage.jsx";




export default function CommunicationPage(){

    const{user,loading}=useUser();


    switch(user.role){
        case "TEACHER":
            return <TeacherCommunicationPage/>
    }

}