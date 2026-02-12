import { Card, CardContent } from "../../components/ui/card.jsx";
import { Badge } from "../../components/ui/badge.jsx";
import { CheckCircle, Clock, BookOpen, Calendar } from "lucide-react";

export default function HomeworkCard({ homework, role, onMarkComplete }) {
  const isSubmitted = homework.status === "Submitted" || homework.status === "Graded";

  return (
    <Card className="border-l-4 border-l-blue-500 shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-5 space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <BookOpen className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">{homework.subject}</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900">
              {homework.title}
            </h3>
          </div>
          <Badge className={isSubmitted ? "bg-green-100 text-green-700 hover:bg-green-200" : "bg-amber-100 text-amber-700 hover:bg-amber-200"}>
            {isSubmitted ? (
              <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Completed</span>
            ) : (
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Pending</span>
            )}
          </Badge>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed">
          {homework.description || "No description provided."}
        </p>

        <div className="flex items-center justify-between pt-2 border-t border-gray-100 mt-2">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar className="w-4 h-4" />
            <span className="font-medium">Due:</span>
            {new Date(homework.dueDate).toLocaleDateString("en-GB", { day: 'numeric', month: 'short', year: 'numeric' })}
          </div>

          {role === "student" && !isSubmitted && (
            <button
              onClick={onMarkComplete}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
            >
              <CheckCircle className="w-4 h-4" />
              Mark as Done
            </button>
          )}

          {isSubmitted && (
            <div className="text-sm text-emerald-600 font-medium flex items-center gap-1">
              Done on {new Date(homework.submittedAt).toLocaleDateString()}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
