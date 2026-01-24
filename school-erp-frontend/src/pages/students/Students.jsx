import TeacherStudent from "./TeacherStudent.jsx";
import AdminStudents from "./AdminStudent.jsx";
import {useUser} from "../../context/UserContext.jsx";


export default function StudentsPage(){
    const {user,loading}=useUser();

    switch(user.role){
        case "TEACHER":
            return <TeacherStudent/>;

        case "ADMIN":
            return <AdminStudents/>
    }
}