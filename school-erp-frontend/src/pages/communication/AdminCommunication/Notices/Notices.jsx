import { useState, useEffect } from "react";
import CreateNoticeModal from "./CreateNoticeModal.jsx";
import { Button } from "../../../../components/ui/button.jsx";
import { getNotices, deleteNotice } from "../../../../services/noticeService.js";
import { Trash2 } from "lucide-react";
import { format } from "date-fns";

export default function Notices() {
  const [open, setOpen] = useState(false);
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchNotices = async () => {
    try {
      setLoading(true);
      const data = await getNotices();
      setNotices(data);
    } catch (err) {
      setError("Failed to fetch notices");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this notice?")) {
      try {
        await deleteNotice(id);
        setNotices(notices.filter((n) => n._id !== id));
      } catch (err) {
        alert("Failed to delete notice");
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Notices</h2>
        <Button onClick={() => setOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
          + Create Notice
        </Button>
      </div>

      {loading ? (
        <p>Loading notices...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : notices.length === 0 ? (
        <p className="text-gray-500">No notices found.</p>
      ) : (
        <div className="space-y-4">
          {notices.map((notice) => (
            <div key={notice._id} className="border p-4 rounded-lg bg-white shadow-sm flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg">{notice.title}</h3>
                <p className="text-gray-700 mt-1 whitespace-pre-wrap">{notice.message}</p>
                <div className="text-sm text-gray-500 mt-2 flex gap-4">
                  <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-xs uppercase font-medium">
                    {notice.type}
                  </span>
                  <span className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded text-xs uppercase font-medium">
                    To: {notice.audience}
                  </span>
                  <span>{format(new Date(notice.date), "PPP")}</span>
                  <span className="text-xs">
                    By: {notice.postedBy?.name || notice.postedBy?.email || "Admin"}
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleDelete(notice._id)}
                className="text-red-500 hover:text-red-700 p-1"
                title="Delete Notice"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      )}

      {open && (
        <CreateNoticeModal
          onClose={() => setOpen(false)}
          onSuccess={() => {
            fetchNotices();
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}
