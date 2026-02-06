import { useState, useEffect } from "react";
import { useUser } from "../../context/UserContext.jsx";
import { Navigate } from "react-router-dom";
import StudentAcademics from "./StudentAcademics.jsx";
import TeacherAcademics from "./TeacherAcademics.jsx";
import AdminAcademics from "./AdminAcademics.jsx";
import ParentAcademics from "./ParentAcademics.jsx";

export default function Academics() {

  const { user, loading } = useUser();

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;

  switch (user.role?.toUpperCase()) {
    case "ADMIN":
      return <AdminAcademics />;

    case "TEACHER":
      return <TeacherAcademics />;

    case "STUDENT":
      return <StudentAcademics />;

    case "PARENT":
      return <ParentAcademics />;

    default:
      return <div>Unauthorized</div>;
  }
}
