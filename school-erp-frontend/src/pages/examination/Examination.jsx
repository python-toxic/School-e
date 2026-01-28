import {useUser} from "../../context/UserContext.jsx";
import TeacherExaminationPage from "./TeacherExaminationPage.jsx";
import AdminExamination from "./AdminExamination.jsx";


export default function Examination() {
  const{user}=useUser();

  switch(user.role){
    case "TEACHER":
      return <TeacherExaminationPage/>;

    case "ADMIN":
      return <AdminExamination/>;
  }
}
