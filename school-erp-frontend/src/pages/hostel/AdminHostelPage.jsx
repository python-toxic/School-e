import { useState } from "react";
import RoomsTab from "../../components/Hostel/RoomsTab.jsx";
import { Button } from "../../components/ui/button.jsx";

export default function AdminHostelPage() {
  const [activeTab, setActiveTab] = useState("ROOMS");

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Hostel Management</h1>

      {/* Tabs */}
      <div className="flex gap-4">
        <Button
          className="bg-blue-600 hover:bg-blue-700 text-white"
          variant={activeTab === "ROOMS" ? "default" : "outline"}
          onClick={() => setActiveTab("ROOMS")}
        >
          Rooms
        </Button>

        <Button 
         className="bg-blue-600 hover:bg-blue-700 text-white"

        variant="outline" disabled>

          Students (Coming Soon)
        </Button>

        <Button 
        className="bg-blue-600 hover:bg-blue-700 text-white"

        variant="outline" disabled>

          Fees (Coming Soon)
        </Button>
      </div>

      {/* Content */}
      {activeTab === "ROOMS" && <RoomsTab />}
    </div>
  );
}
