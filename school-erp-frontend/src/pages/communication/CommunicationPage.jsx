import { useUser } from "../../context/UserContext.jsx";
import TeacherCommunicationPage from "./TeacherCommunicationPage.jsx";
import AdminCommunicationPage from "./AdminCommunication/AdminCommunicationPage.jsx";




export default function CommunicationPage() {

    const { user, loading } = useUser();

    if (loading) return <div>Loading...</div>;
    if (!user) return <div>Please login to view this page.</div>;

    switch (user.role?.toLowerCase()) {
        case "teacher":
            return <TeacherCommunicationPage />;

        case "admin":
            return <AdminCommunicationPage />;

        default:
            return <div>Unauthorized Access</div>;
    }

}