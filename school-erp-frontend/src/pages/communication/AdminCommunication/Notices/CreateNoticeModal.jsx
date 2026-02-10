import { useState } from "react";
import { createNotice } from "../../../../services/noticeService.js";

export default function CreateNoticeModal({ onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    title: "",
    message: "",
    audience: "all",
    type: "announcement",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.message) {
      setError("Title and Message are required");
      return;
    }

    try {
      setLoading(true);
      setError("");
      await createNotice(formData);
      onSuccess();
    } catch (err) {
      setError(err.message || "Failed to create notice");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white p-6 w-[500px] rounded-lg shadow-lg">
        <h3 className="text-xl font-bold mb-4">Create Notice</h3>

        {error && (
          <div className="mb-4 bg-red-100 text-red-700 p-3 rounded text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="border w-full p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Enter notice title"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="border w-full p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Enter notice content"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium mb-1">Audience</label>
              <select
                name="audience"
                value={formData.audience}
                onChange={handleChange}
                className="border w-full p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="all">All</option>
                <option value="students">Students</option>
                <option value="teachers">Teachers</option>
                <option value="parents">Parents</option>
                <option value="staff">Staff</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="border w-full p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="announcement">Announcement</option>
                <option value="event">Event</option>
                <option value="holiday">Holiday</option>
                <option value="emergency">Emergency</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded font-medium disabled:bg-blue-300"
              disabled={loading}
            >
              {loading ? "Publishing..." : "Publish Notice"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
