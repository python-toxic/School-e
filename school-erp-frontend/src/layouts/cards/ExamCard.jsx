// components/dashboard/cards/ExamCard.jsx
import { FileText } from "lucide-react";
import CardShell from "./CardShell";

export default function ExamCard({ exams = [] }) {
  return (
    <CardShell
      title="Examinations"
      icon={FileText}
      iconColor="text-amber-600"
      iconBgColor="bg-amber-100"
      headerColor="bg-amber-50/50"
    >
      {exams.length === 0 ? (
        <p className="text-gray-500">No upcoming exams</p>
      ) : (
        exams.slice(0, 3).map((e, i) => (
          <div key={i} className="flex justify-between">
            <span>{e.subject}</span>
            <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-1 rounded-md">
              {e.date}
            </span>
          </div>
        ))
      )}
    </CardShell>
  );
}
