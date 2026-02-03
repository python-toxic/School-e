import { SettingSidebar } from "../../components/common/SettingsSidebar";
import { useUser } from "../../context/UserContext";

export default function Settings() {
  const { user } = useUser();

  if (!user) return null;

  switch (user.role) {
    case "ADMIN":
      return (
        <div className="flex h-screen">
          {/* MAIN CONTENT (LEFT) */}
          <div className="flex-1">
            {/* settings content goes here */}
          </div>

          {/* RIGHT SIDEBAR */}
          <SettingSidebar />
        </div>
      );

    default:
      return null;
  }
}
