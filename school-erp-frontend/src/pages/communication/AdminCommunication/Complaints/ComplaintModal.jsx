export default function ComplaintModal({ complaint, onClose }) {
  if (!complaint) return null;

  return (
    <div className="fixed inset-0 bg-black/30 flex justify-center items-center">
      <div className="bg-white p-6 w-[400px] rounded">
        <h3 className="text-lg font-semibold">{complaint.title}</h3>
        <p className="my-2">{complaint.description}</p>

        <select className="border w-full p-2 mb-3">
          <option>Pending</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>

        <textarea
          placeholder="Reply to complaint..."
          className="border w-full p-2 mb-3"
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose}>Cancel</button>
          <button className="bg-blue-600 text-white px-4 py-1 rounded">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
