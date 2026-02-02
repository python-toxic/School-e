export default function CreateNoticeModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black/30 flex justify-center items-center">
      <div className="bg-white p-6 w-[450px] rounded">
        <h3 className="text-lg font-semibold mb-3">Create Notice</h3>

        <input
          className="border w-full p-2 mb-3"
          placeholder="Title"
        />

        <textarea
          className="border w-full p-2 mb-3"
          placeholder="Message"
        />

        <select className="border w-full p-2 mb-3">
          <option>All</option>
          <option>Teachers</option>
          <option>Parents</option>
          <option>Students</option>
        </select>

        <div className="flex justify-end gap-2">
          <button onClick={onClose}>Cancel</button>
          <button className="bg-green-600 text-white px-4 py-1 rounded">
            Publish
          </button>
        </div>
      </div>
    </div>
  );
}
