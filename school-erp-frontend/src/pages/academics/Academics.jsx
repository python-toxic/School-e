
import { useState, useEffect } from "react";
import { useUser } from "../../context/UserContext.jsx";
import { useAcademicsService } from "../../hooks/useRoleServices.js";
import WeeklyTimetable from "../../components/Academics/WeeklyTimetable.jsx";
import AdminAcademicsControls from "../../components/Academics/AdminAcademicsControls.jsx";
import AdminTimetableEditor from "../../components/Academics/AdminTimetableEditor.jsx";
import StudentAcademics from "./StudentAcademics.jsx";
import TeacherAcademics from "./TeacherAcademics.jsx";
import AdminAcademics from "./AdminAcademics.jsx";
import ParentAcademics from "./ParentAcademics.jsx";

export default function Academics() {

  const {user,loading}=useUser();

  switch(user.role){
    case "ADMIN":
      return <AdminAcademics/>;

    case "TEACHER":
      return <TeacherAcademics/>;

    case "STUDENT":
      return <StudentAcademics/>;

    case "PARENT":
      return<ParentAcademics/>;  }


  
  
}
