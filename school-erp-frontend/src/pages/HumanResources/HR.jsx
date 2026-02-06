import { useUser } from "../../context/UserContext.jsx";
import AdminHR from "./AdminHR.jsx";

export default function HR() {
    const { user } = useUser();

    if (!user) return null;

    switch (user.role.toUpperCase()) {
        case "ADMIN":
        case "SUPER_ADMIN": // Generally Super Admin can also see HR
            return <AdminHR />;
        default:
            return <div className="p-8 text-center text-red-500">Access Denied: You do not have permission to view this page.</div>;
    }
}