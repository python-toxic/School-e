import HomeworkUpload from "./HomeworkUpload.jsx";
import { Card, CardContent } from "../ui/card.jsx";
import { Badge } from "../ui/badge.jsx";

export default function HomeworkCard({ homework, role }) {
  function handleSubmission(file) {
    console.log("Submitted file:", file);
    alert("Homework submitted (fake)");
  }

  return (
    <Card>
      <CardContent className="p-5 space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">
            {homework.subject} — {homework.title}
          </h3>
          <Badge variant={homework.submitted ? "success" : "secondary"}>
            {homework.submitted ? "Submitted" : "Pending"}
          </Badge>
        </div>

        <p className="text-sm text-muted-foreground">
          {homework.description}
        </p>

        <p className="text-sm">
          <span className="font-medium">Due:</span> {homework.dueDate}
        </p>

        <a
          href={homework.fileUrl}
          className="text-blue-600 text-sm underline"
        >
          Download Homework File
        </a>

        {/* Student-only upload */}
        {role === "student" && !homework.submitted && (
          <HomeworkUpload onSubmit={handleSubmission} />
        )}
      </CardContent>
    </Card>
  );
}
