import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card.jsx";
import { Button } from "../../components/ui/button.jsx";

export default function ParentHostelPage() {
  const [concernType, setConcernType] = useState("");
  const [message, setMessage] = useState("");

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
    lastInspection: "20-06-2025",
    attendance: "Regular",
  };

  const complaints = [
    {
      id: 1,
      type: "Water Issue",
      date: "05-07-2025",
      status: "Resolved",
    },
    {
      id: 2,
      type: "Electricity",
      date: "10-07-2025",
      status: "Pending",
    },
  ];

  const submitConcern = () => {
    if (!concernType || !message) {
      alert("Please fill all fields");
      return;
    }
    alert("Parent concern submitted successfully");
    setConcernType("");
    setMessage("");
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
          <Info label="Warden Contact" value={hostelData.warden.phone} />
        </CardContent>
      </Card>

      {/* Student Well-Being */}
      <Card>
        <CardHeader>
          <CardTitle>Student Well-Being Summary</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-4 text-sm">
          <Info label="Last Room Inspection" value={hostelData.lastInspection} />
          <Info label="Hostel Attendance" value={hostelData.attendance} />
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

      {/* Parent Concern */}
      <Card>
        <CardHeader>
          <CardTitle>Raise Parent Concern</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <select
              className="border rounded-md p-2 w-full"
              value={concernType}
              onChange={(e) => setConcernType(e.target.value)}
            >
              <option value="">Select Concern Category</option>
              <option>Safety</option>
              <option>Hygiene</option>
              <option>Food Quality</option>
              <option>Health</option>
              <option>Discipline</option>
              <option>Other</option>
            </select>

            <textarea
              className="border rounded-md p-2 w-full"
              rows="4"
              maxLength={300}
              placeholder="Describe your concern (max 300 characters)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <Button
              onClick={submitConcern}
              style={{ width: "160px" }}
            >
              Submit Concern
            </Button>
          </div>

          <div className="bg-blue-50 p-4 rounded text-sm text-blue-700">
            <p className="font-semibold mb-2">Important Notes</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>Concerns are reviewed by hostel administration.</li>
              <li>Emergency issues should be reported directly to the warden.</li>
              <li>Updates will be reflected in complaint history.</li>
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
                <th className="p-2">Issue Type</th>
                <th className="p-2">Date</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((c) => (
                <tr key={c.id} className="border-t text-center">
                  <td className="p-2">{c.type}</td>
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

/* Reusable Info Component */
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
