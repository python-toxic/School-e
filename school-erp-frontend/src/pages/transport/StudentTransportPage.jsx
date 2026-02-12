import { useState, useEffect } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card.jsx";
import { Bus, User, MapPin, Clock, AlertCircle } from "lucide-react";

export default function StudentTransportPage() {
  const [transportData, setTransportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTransport();
  }, []);

  const fetchTransport = async () => {
    try {
      const userStr = localStorage.getItem("user");
      const token = userStr ? JSON.parse(userStr).token : null;
      const config = { headers: { Authorization: `Bearer ${token}` } };

      const response = await axios.get("http://localhost:5000/api/transport/my-transport", config);
      setTransportData(response.data);
    } catch (err) {
      console.error("Error fetching transport:", err);
      if (err.response?.status === 404) {
        setError("No transport assigned");
      } else {
        setError("Failed to load transport details");
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-6">Loading Transport Details...</div>;

  if (error) {
    return (
      <div className="p-6 flex flex-col items-center justify-center text-gray-500 min-h-[300px]">
        <Bus className="w-12 h-12 mb-2 opacity-50" />
        <p className="text-lg">{error}</p>
      </div>
    );
  }

  if (!transportData) return null;

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
        <Bus className="w-6 h-6 text-blue-600" /> My Transport
      </h1>

      {/* Bus Details */}
      <Card>
        <CardHeader>
          <CardTitle>Bus Details</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-6 text-sm">
          <Info label="Bus Number" value={transportData.busNumber} icon={<Bus className="w-4 h-4" />} />
          <Info label="Vehicle No" value={transportData.vehicleNumber} />
          <Info label="Route Name" value={transportData.routeName} />
          <Info label="Details" value={`${transportData.routeStarts} ➔ ${transportData.routeEnds}`} />
          <Info label="My Pickup Point" value={transportData.studentStop || "N/A"} highlight />
        </CardContent>
      </Card>

      {/* Driver & Conductor */}
      <Card>
        <CardHeader>
          <CardTitle>Staff Details</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-blue-50 rounded-full"><User className="w-5 h-5 text-blue-600" /></div>
            <div>
              <p className="font-medium text-gray-900 text-base">{transportData.driverName}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Driver</p>
              <div className="text-blue-600 font-medium">📞 {transportData.driverPhone}</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-green-50 rounded-full"><User className="w-5 h-5 text-green-600" /></div>
            <div>
              <p className="font-medium text-gray-900 text-base">{transportData.conductorName}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Conductor</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Route Stops */}
      <Card>
        <CardHeader>
          <CardTitle>Route Stops</CardTitle>
        </CardHeader>
        <CardContent>
          {transportData.stops && transportData.stops.length > 0 ? (
            <ul className="space-y-3 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200">
              {transportData.stops.map((stop, index) => {
                const isMyStop = stop === transportData.studentStop;
                return (
                  <li key={index} className="flex items-center gap-4 relative">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10 ${isMyStop ? 'bg-blue-100 ring-4 ring-blue-50' : 'bg-gray-100'}`}>
                      <MapPin className={`w-5 h-5 ${isMyStop ? 'text-blue-600' : 'text-gray-400'}`} />
                    </div>
                    <div className={`flex-1 p-3 rounded-lg ${isMyStop ? 'bg-blue-50 border border-blue-100' : 'bg-gray-50'}`}>
                      <span className={`font-medium ${isMyStop ? 'text-blue-700' : 'text-gray-700'}`}>{stop}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-gray-500">No stops defined.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Info({ label, value, highlight, icon }) {
  return (
    <div>
      <p className="text-muted-foreground mb-1 flex items-center gap-1.5">{icon} {label}</p>
      <p className={`font-medium ${highlight ? "text-blue-600" : "text-gray-900"}`}>
        {value}
      </p>
    </div>
  );
}
