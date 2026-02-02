import {useUser} from "../../context/UserContext.jsx";
import TeacherCommunicationPage from "./TeacherCommunicationPage.jsx";
import AdminCommunicationPage from "./AdminCommunication/AdminCommunicationPage.jsx";




export default function CommunicationPage(){

    const{user,loading}=useUser();


    switch(user.role){
        case "TEACHER":
            return <TeacherCommunicationPage/>;

        case "ADMIN":
            return<AdminCommunicationPage/>;
    }

}