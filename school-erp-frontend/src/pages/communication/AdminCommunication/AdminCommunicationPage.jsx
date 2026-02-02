// Communication.jsx
import { useState } from "react";
import Complaints from "./Complaints/Complaints.jsx";
import Notices from "./Notices/Notices.jsx";

export default function AdminCommunicationPage() {
  const [tab, setTab] = useState("complaints");

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Communication</h1>

      <div className="flex gap-4 mb-6">
        <button onClick={() => setTab("complaints")}>
          Complaints
        </button>
        <button onClick={() => setTab("notices")}>
          Notices
        </button>
      </div>

      {tab === "complaints" ? <Complaints /> : <Notices />}
    </div>
  );
}
