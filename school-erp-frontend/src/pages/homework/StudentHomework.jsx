import { useState, useEffect } from "react";
import HomeworkCard from "../../components/Students/HomeworkCard.jsx";
import { getStudentHomework, markHomeworkComplete } from "../../services/Students/homework.service.js";
import { toast } from "react-hot-toast";

const role = "student";

export default function StudentHomework() {
  const [homeworkList, setHomeworkList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHomework();
  }, []);

  const fetchHomework = async () => {
    try {
      setLoading(true);
      const data = await getStudentHomework();
      setHomeworkList(data);
    } catch (error) {
      console.error("Error fetching homework:", error);
      toast.error("Failed to load homework");
    } finally {
      setLoading(false);
    }
  };

  const handleMarkComplete = async (homeworkId) => {
    try {
      await markHomeworkComplete(homeworkId);
      toast.success("Homework marked as complete!");
      // Refresh list to update status
      fetchHomework();
    } catch (error) {
      console.error("Error submitting homework:", error);
      toast.error("Failed to submit homework");
    }
  };

  if (loading) return <div className="p-6">Loading homework...</div>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">My Homework 📚</h1>

      {homeworkList.length === 0 ? (
        <p className="text-gray-500">No homework assigned yet.</p>
      ) : (
        <div className="grid gap-4">
          {homeworkList.map((hw) => (
            <HomeworkCard
              key={hw._id}
              homework={hw}
              role={role}
              onMarkComplete={() => handleMarkComplete(hw._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
