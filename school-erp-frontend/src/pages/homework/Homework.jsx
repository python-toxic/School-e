import TeacherHomework from "./TeacherHomeWork";
import { useUser } from "../../context/UserContext.jsx";



export default function Homework() {
  const {user,loading}=useUser();


  switch(user.role){

    case "TEACHER":
      return <TeacherHomework/>;
  }
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Homework</h1>
      <p className="text-gray-500">Manage Homework records here.</p>
    </div>
  );
}
