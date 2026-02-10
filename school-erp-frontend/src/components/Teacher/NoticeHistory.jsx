import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "../ui/card.jsx";
import { getNotices } from "../../services/noticeService.js";
import { format } from "date-fns";
import { useUser } from "../../context/UserContext.jsx";

export function NoticeHistory() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useUser();

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        setLoading(true);
        const data = await getNotices();
        // Filter to show only notices sent by this teacher? Or all relative notices?
        // "Notice History" usually implies "My Sent Notices" or "Inbox". 
        // Based on context of "TeacherCommunicationPage" having a form above it, it likely means "Sent History".
        // The backend getNotices now returns notices where user is author OR part of audience.
        // Let's filter client side for "Sent by me" if that's the intention, or just show all.
        // Given the name "Notice History" and it being below a send form, showing "Sent by me" is most logical.

        const myNotices = data.filter(n => n.postedBy?._id === user?.identifier || n.postedBy?.email === user?.email || (n.postedBy && typeof n.postedBy === 'object'));
        // Note: postedBy might be populated. User identifier in context might differ.
        // Let's start by just showing what backend returns, which is "relevant notices".
        setNotices(data);
      } catch (error) {
        console.error("Failed to fetch notices", error);
      } finally {
        setLoading(false);
      }
    }

    if (user) fetchNotices();
  }, [user]);

  return (
    <Card className="rounded-2xl shadow-md mt-6">
      <CardHeader className="text-lg font-semibold">
        Notice History
      </CardHeader>

      <CardContent className="space-y-3">
        {loading ? <p>Loading...</p> : notices.length === 0 ? <p>No notices found.</p> : notices.map((notice) => (
          <div
            key={notice._id}
            className="flex justify-between items-center p-3 border rounded-xl"
          >
            <div>
              <h3 className="font-medium">{notice.title}</h3>
              <p className="text-sm text-muted-foreground">
                {notice.targetClass ? `Class ${notice.targetClass}-${notice.targetSection} • ` : ""}{notice.audience}
              </p>
            </div>

            <div className="text-right">
              <span
                className={`text-xs px-2 py-1 rounded-full ${notice.type === "emergency" || notice.type === "holiday"
                    ? "bg-red-100 text-red-600"
                    : "bg-gray-100 text-gray-600"
                  }`}
              >
                {notice.type}
              </span>
              <p className="text-xs mt-1">{format(new Date(notice.date), "dd MMM yyyy")}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
