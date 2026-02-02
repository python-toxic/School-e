// Communication.jsx
import { useState } from "react";
import Complaints from "./Complaints/Complaints.jsx";
import Notices from "./Notices/Notices.jsx";
import { Button } from "../../../components/ui/button.jsx";

export default function AdminCommunicationPage() {
  const [tab, setTab] = useState("complaints");

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Communication</h1>

      <div className="flex gap-4 mb-6">
        <Button onClick={() => setTab("complaints")}  className="bg-red-600 hover:bg-red-700 text-white" style={{width:"100px",borderRadius:"5px"}}>
          Complaints
        </Button>
        <Button onClick={() => setTab("notices")}   className="bg-blue-600 hover:bg-blue-700  text-white" style={{width:"100px",borderRadius:"5px"}}>
          Notices
        </Button>
      </div>

      {tab === "complaints" ? <Complaints /> : <Notices />}
    </div>
  );
}
