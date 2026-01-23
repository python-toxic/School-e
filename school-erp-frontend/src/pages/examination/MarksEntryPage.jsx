import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card.jsx";
import { Button } from "../../components/ui/button.jsx";
import { Input } from "../../components/ui/input.jsx";

export default function MarksEntryPage() {
  const exam = {
    name: "Unit Test 1",
    class: "10",
    section: "A",
    subject: "Mathematics",
    maxMarks: 50,
    passingMarks: 20,
    status: "Draft", // Draft | Submitted
  };

  const [submitted, setSubmitted] = useState(false);

  const [students, setStudents] = useState([
    { id: 1, roll: 1, name: "Aarav Sharma", marks: "" },
    { id: 2, roll: 2, name: "Neha Verma", marks: "" },
    { id: 3, roll: 3, name: "Rohan Patel", marks: "" },
    { id: 4, roll: 4, name: "Simran Kaur", marks: "" },
  ]);

  const handleMarksChange = (id, value) => {
    if (value > exam.maxMarks) return;

    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, marks: value } : s
      )
    );
  };

  const getStatus = (marks) => {
    if (marks === "") return "-";
    return marks >= exam.passingMarks ? "Pass" : "Fail";
  };

  const saveDraft = () => {
    alert("Marks saved as draft");
  };

  const finalSubmit = () => {
    if (students.some((s) => s.marks === "")) {
      alert("Please enter marks for all students");
      return;
    }
    setSubmitted(true);
    alert("Marks submitted successfully");
  };

  return (
    <div className="space-y-6 p-4">
      {/* Exam Info */}
      <Card>
        <CardHeader>
          <CardTitle>Marks Entry</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-4 gap-4 text-sm">
          <Info label="Exam" value={exam.name} />
          <Info label="Class" value={`${exam.class}-${exam.section}`} />
          <Info label="Subject" value={exam.subject} />
          <Info label="Max Marks" value={exam.maxMarks} />
          <Info label="Passing Marks" value={exam.passingMarks} />
          <Info
            label="Status"
            value={submitted ? "Submitted" : "Draft"}
            highlight
          />
        </CardContent>
      </Card>

      {/* Marks Table */}
      <Card>
        <CardHeader>
          <CardTitle>Student Marks</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm border">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2">Roll No</th>
                <th className="p-2">Student Name</th>
                <th className="p-2">Marks</th>
                <th className="p-2">Result</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="border-t text-center">
                  <td className="p-2">{student.roll}</td>
                  <td className="p-2 text-left">{student.name}</td>
                  <td className="p-2">
                    <Input
                      type="number"
                      value={student.marks}
                      disabled={submitted}
                      min={0}
                      max={exam.maxMarks}
                      onChange={(e) =>
                        handleMarksChange(
                          student.id,
                          e.target.value === ""
                            ? ""
                            : Number(e.target.value)
                        )
                      }
                      className="w-20 mx-auto"
                    />
                  </td>
                  <td
                    className={`p-2 font-medium ${
                      getStatus(student.marks) === "Pass"
                        ? "text-green-600"
                        : getStatus(student.marks) === "Fail"
                        ? "text-red-600"
                        : ""
                    }`}
                  >
                    {getStatus(student.marks)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex gap-4">
        <Button
          variant="outline"
          disabled={submitted}
          onClick={saveDraft}
        >
          Save Draft
        </Button>

        <Button
          disabled={submitted}
          onClick={finalSubmit}
        >
          Final Submit
        </Button>
      </div>

      {/* Warning */}
      {!submitted && (
        <p className="text-sm text-orange-600">
          ⚠️ Once final submitted, marks cannot be edited.
        </p>
      )}
    </div>
  );
}

/* Reusable Info Component */
function Info({ label, value, highlight }) {
  return (
    <div>
      <p className="text-muted-foreground">{label}</p>
      <p className={highlight ? "font-semibold text-blue-600" : ""}>
        {value}
      </p>
    </div>
  );
}
