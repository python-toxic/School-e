import { useState } from "react";
import { complaints as complaintData } from "../../../../data/Admin/complaints.data.js";
import ComplaintCard from "./ComplainCard.jsx";
import ComplaintModal from "./ComplaintModal.jsx";

export default function ComplaintList() {
  const [complaints, setComplaints] = useState(complaintData);
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const openComplaint = (complaint) => {
    setSelectedComplaint(complaint);
  };

  const closeModal = () => {
    setSelectedComplaint(null);
  };

  return (
    <>
      {/* Complaint List */}
      <div className="space-y-3">
        {complaints.length === 0 ? (
          <p className="text-gray-500">No complaints yet 🎉</p>
        ) : (
          complaints.map((complaint) => (
            <ComplaintCard
              key={complaint.id}
              complaint={complaint}
              onOpen={openComplaint}
            />
          ))
        )}
      </div>

      {/* Complaint Modal */}
      <ComplaintModal
        complaint={selectedComplaint}
        onClose={closeModal}
      />
    </>
  );
}
