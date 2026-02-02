export default function ComplaintCard({ complaint, onOpen }) {
  return (
    <div
      className="border p-4 rounded cursor-pointer hover:bg-gray-50"
      onClick={() => onOpen(complaint)}
    >
      <h3 className="font-semibold">{complaint.title}</h3>
      <p className="text-sm text-gray-500">
        {complaint.senderRole} • {complaint.status}
      </p>
    </div>
  );
}
