import { useState } from "react";
import RoutesTab from "../../components/Transport/RoutesTab.jsx";
import { Button } from "../../components/ui/button.jsx";

export default function AdminTransportPage() {
  const [activeTab, setActiveTab] = useState("ROUTES");

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Transport Management</h1>

      {/* Tabs */}
      <div className="flex gap-4">
        <Button
        className="bg-blue-600 hover:bg-blue-700 text-white"

          variant={activeTab === "ROUTES" ? "default" : "outline"}
          onClick={() => setActiveTab("ROUTES")}
        >
          Routes
        </Button>

        <Button
          className="bg-blue-600 hover:bg-blue-700 text-white"
          variant={activeTab === "VEHICLES" ? "default" : "outline"}
          disabled
        >
          Vehicles (Coming Soon)
        </Button>
      </div>

      {/* Content */}
      {activeTab === "ROUTES" && <RoutesTab />}
    </div>
  );
}
