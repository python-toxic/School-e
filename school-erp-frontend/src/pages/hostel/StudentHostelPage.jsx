import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card.jsx";
import { Button } from "../../components/ui/button.jsx";
import { Input } from "../../components/ui/input.jsx";

export default function StudentHostelPage() {
  const [complaintType, setComplaintType] = useState("");
  const [description, setDescription] = useState("");

  const hostelData = {
    hostelName: "Aryabhatta Hostel",
    roomNo: "B-204",
    floor: "2nd Floor",
    bedNo: "Bed-2",
    hostelType: "Boys",
    status: "Active",
    warden: {
      name: "Mr. Suresh Patil",
      phone: "9876543210",
    },
    facilities: ["Wi-Fi", "Mess", "Laundry", "24x7 Security", "Water Supply"],
  };

  const complaints = [
    {
      id: 1,
      type: "Water Issue",
      description: "Water supply is irregular",
      date: "05-07-2025",
      status: "Resolved",
    },
    {
      id: 2,
      type: "Electricity",
      description: "Fan not working",
      date: "10-07-2025",
      status: "Pending",
    },
  ];

  const handleSubmit = () => {
    if (!complaintType || !description) {
      alert("Please fill all complaint fields");
      return;
    }
    alert("Complaint submitted successfully!");
    setComplaintType("");
    setDescription("");
  };

  return (
    <div className="space-y-6 p-4">
      {/* Hostel Details */}
      <Card>
        <CardHeader>
          <CardTitle>Hostel Details</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-3 gap-4 text-sm">
          <Info label="Hostel Name" value={hostelData.hostelName} />
          <Info label="Room No" value={hostelData.roomNo} />
          <Info label="Floor" value={hostelData.floor} />
          <Info label="Bed No" value={hostelData.bedNo} />
          <Info label="Hostel Type" value={hostelData.hostelType} />
          <Info label="Status" value={hostelData.status} highlight />
          <Info label="Warden Name" value={hostelData.warden.name} />
          <Info label="Warden Contact" value={hostelData.warden.phone}  />
        </CardContent>
      </Card>

      {/* Facilities */}
      <Card>
        <CardHeader>
          <CardTitle>Hostel Facilities</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          {hostelData.facilities.map((item, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
            >
              {item}
            </span>
          ))}
        </CardContent>
      </Card>

      {/* Raise Complaint */}
      <Card>
        <CardHeader>
          <CardTitle>Raise Hostel Complaint</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <select
              className="border rounded-md p-2 w-full"
              value={complaintType}
              onChange={(e) => setComplaintType(e.target.value)}
            >
              <option value="">Select Complaint Type</option>
              <option>Water Issue</option>
              <option>Electricity</option>
              <option>Cleanliness</option>
              <option>Mess Food</option>
              <option>Security</option>
              <option>Other</option>
            </select>

            <textarea
              className="border rounded-md p-2 w-full"
              rows="4"
              placeholder="Describe your issue..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <Button onClick={handleSubmit} style={{ width: "120px",border:"1px solid blue",borderRadius:"5px" }}>
              Submit
            </Button>
          </div>

          <div className="bg-blue-50 p-4 rounded text-sm text-blue-700">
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
          <table className="w-full text-sm border">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2">Type</th>
                <th className="p-2">Description</th>
                <th className="p-2">Date</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((c) => (
                <tr key={c.id} className="border-t text-center">
                  <td className="p-2">{c.type}</td>
                  <td className="p-2">{c.description}</td>
                  <td className="p-2">{c.date}</td>
                  <td
                    className={`p-2 font-medium ${
                      c.status === "Resolved"
                        ? "text-green-600"
                        : "text-orange-600"
                    }`}
                  >
                    {c.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}

/* Small Info Component */
function Info({ label, value, highlight }) {
  return (
    <div>
      <p className="text-muted-foreground">{label}</p>
      <p className={highlight ? "font-semibold text-green-600" : ""}>
        {value}
      </p>
    </div>
  );
}
