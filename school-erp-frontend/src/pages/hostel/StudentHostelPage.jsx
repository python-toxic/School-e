import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card.jsx";
import { Button } from "../../components/ui/button.jsx";

export default function StudentHostelPage() {
  const [complaintType, setComplaintType] = useState("");
  const [description, setDescription] = useState("");
  const [hostelData, setHostelData] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchHostelData();
  }, []);

  const fetchHostelData = async () => {
    try {
      const userStr = localStorage.getItem("user");
      const token = userStr ? JSON.parse(userStr).token : null;
      const config = { headers: { Authorization: `Bearer ${token}` } };

      const [hostelRes, complaintsRes] = await Promise.all([
        axios.get("http://localhost:5000/api/hostel/my-hostel", config),
        axios.get("http://localhost:5000/api/hostel/complaints", config)
      ]);

      setHostelData(hostelRes.data);
      setComplaints(complaintsRes.data);

    } catch (err) {
      console.error("Error fetching hostel data:", err);
      if (err.response?.status === 404) {
        setError("No hostel assigned");
      } else {
        setError("Failed to load hostel details");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!complaintType || !description) {
      toast.error("Please fill all complaint fields");
      return;
    }
    try {
      const userStr = localStorage.getItem("user");
      const token = userStr ? JSON.parse(userStr).token : null;

      await axios.post("http://localhost:5000/api/hostel/complaints",
        { type: complaintType, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Complaint submitted successfully!");
      setComplaintType("");
      setDescription("");
      fetchHostelData(); // Refresh complaints

    } catch (error) {
      toast.error("Failed to submit complaint");
    }
  };

  if (loading) return <div className="p-6">Loading Hostel Details...</div>;

  if (error) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[300px] text-gray-500">
        <p className="text-xl">{error}</p>
      </div>
    );
  }

  if (!hostelData) return null;

  return (
    <div className="space-y-6 p-6">
      {/* Hostel Details */}
      <Card>
        <CardHeader>
          <CardTitle>Hostel Details</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-3 gap-6 text-sm">
          <Info label="Hostel Name" value={hostelData.name} />
          <Info label="Room No" value={hostelData.assignedRoom || "N/A"} />
          <Info label="Type" value={hostelData.type} />
          <Info label="Warden Name" value={hostelData.wardenName} />
          <Info label="Warden Contact" value={hostelData.wardenPhone} />
        </CardContent>
      </Card>

      {/* Facilities - Assuming static facilities for now as they are not in schema */}
      {/* 
      <Card>
        <CardHeader>
          <CardTitle>Hostel Facilities</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Wi-Fi</span>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Mess</span>
             <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">24x7 Security</span>
        </CardContent>
      </Card>
      */}

      {/* Raise Complaint */}
      <Card>
        <CardHeader>
          <CardTitle>Raise Hostel Complaint</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <select
              className="border rounded-md p-2 w-full text-sm"
              value={complaintType}
              onChange={(e) => setComplaintType(e.target.value)}
            >
              <option value="">Select Complaint Type</option>
              <option>Water</option>
              <option>Electricity</option>
              <option>Cleanliness</option>
              <option>Food</option>
              <option>Other</option>
            </select>

            <textarea
              className="border rounded-md p-2 w-full text-sm"
              rows="4"
              placeholder="Describe your issue..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <Button onClick={handleSubmit} className="w-32 bg-blue-600 hover:bg-blue-700 text-white">
              Submit
            </Button>
          </div>

          <div className="bg-blue-50 p-4 rounded text-sm text-blue-700 h-fit">
            <p className="font-semibold mb-2">Complaint Guidelines</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>Complaints are reviewed within 24 hours.</li>
              <li>Resolved status will be updated by hostel admin.</li>
              <li>Contact warden for emergency issues.</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Complaint History */}
      <Card>
        <CardHeader>
          <CardTitle>Complaint History</CardTitle>
        </CardHeader>
        <CardContent>
          {complaints.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No past complaints.</p>
          ) : (
            <table className="w-full text-sm border-collapse">
              <thead className="bg-gray-50 text-gray-600 border-b">
                <tr>
                  <th className="p-3 text-left font-medium">Type</th>
                  <th className="p-3 text-left font-medium">Description</th>
                  <th className="p-3 text-left font-medium">Date</th>
                  <th className="p-3 text-left font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {complaints.map((c) => (
                  <tr key={c._id} className="hover:bg-gray-50/50">
                    <td className="p-3 text-gray-900">{c.type}</td>
                    <td className="p-3 text-gray-600">{c.description}</td>
                    <td className="p-3 text-gray-500">{new Date(c.createdAt).toLocaleDateString()}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${c.status === "Resolved" ? "bg-green-100 text-green-700" :
                          c.status === "Pending" ? "bg-amber-100 text-amber-700" :
                            "bg-gray-100 text-gray-700"
                        }`}>
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Info({ label, value, highlight }) {
  return (
    <div>
      <p className="text-muted-foreground text-xs uppercase tracking-wide mb-1">{label}</p>
      <p className={`font-medium text-base ${highlight ? "text-blue-600" : "text-gray-900"}`}>
        {value}
      </p>
    </div>
  );
}
