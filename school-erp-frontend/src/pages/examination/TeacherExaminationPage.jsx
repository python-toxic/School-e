import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card.jsx";
import { Button } from "../../components/ui/button.jsx";
import { Input } from "../../components/ui/input.jsx";
import { useNavigate } from "react-router-dom";


export default function TeacherExaminationPage() {
    const navigate=useNavigate();
  const [exams, setExams] = useState([
    {
      id: 1,
      name: "Unit Test 1",
      class: "10",
      section: "A",
      subject: "Mathematics",
      date: "12-08-2025",
      maxMarks: 50,
      status: "Upcoming",
    },
    {
      id: 2,
      name: "Mid Term",
      class: "9",
      section: "B",
      subject: "Science",
      date: "20-09-2025",
      maxMarks: 80,
      status: "Completed",
    },
  ]);

  const [form, setForm] = useState({
    name: "",
    class: "",
    section: "",
    subject: "",
    date: "",
    maxMarks: "",
    passingMarks: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createExam = () => {
    if (
      !form.name ||
      !form.class ||
      !form.section ||
      !form.subject ||
      !form.date ||
      !form.maxMarks
    ) {
      alert("Please fill all required fields");
      return;
    }

    const newExam = {
      id: exams.length + 1,
      ...form,
      status: "Upcoming",
    };

    setExams([...exams, newExam]);
    setForm({
      name: "",
      class: "",
      section: "",
      subject: "",
      date: "",
      maxMarks: "",
      passingMarks: "",
    });
  };

  return (
    <div className="space-y-6 p-4">
      {/* Page Title */}
      <h1 className="text-xl font-semibold">Examination Management</h1>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <StatCard title="Total Exams" value={exams.length} />
        <StatCard
          title="Upcoming Exams"
          value={exams.filter(e => e.status === "Upcoming").length}
        />
        <StatCard
          title="Completed Exams"
          value={exams.filter(e => e.status === "Completed").length}
        />
      </div>

      {/* Create Exam */}
      <Card>
        <CardHeader>
          <CardTitle>Create New Exam</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-3 gap-4">
          <Input
            name="name"
            placeholder="Exam Name"
            value={form.name}
            onChange={handleChange}
          />
          <Input
            name="class"
            placeholder="Class"
            value={form.class}
            onChange={handleChange}
          />
          <Input
            name="section"
            placeholder="Section"
            value={form.section}
            onChange={handleChange}
          />
          <Input
            name="subject"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
          />
          <Input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />
          <Input
            type="number"
            name="maxMarks"
            placeholder="Max Marks"
            value={form.maxMarks}
            onChange={handleChange}
          />
          <Input
            type="number"
            name="passingMarks"
            placeholder="Passing Marks"
            value={form.passingMarks}
            onChange={handleChange}
          />

          <Button
            onClick={createExam}
            style={{ width: "150px" ,borderRadius:"5px" ,border:"1px solid blue"}}
          >
            Create Exam
          </Button>
        </CardContent>
      </Card>

      {/* Exam List */}
      <Card>
        <CardHeader>
          <CardTitle>Exam List</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm border">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2">Exam Name</th>
                <th className="p-2">Class</th>
                <th className="p-2">Subject</th>
                <th className="p-2">Date</th>
                <th className="p-2">Max Marks</th>
                <th className="p-2">Status</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {exams.map((exam) => (
                <tr key={exam.id} className="border-t text-center">
                  <td className="p-2">{exam.name}</td>
                  <td className="p-2">
                    {exam.class}-{exam.section}
                  </td>
                  <td className="p-2">{exam.subject}</td>
                  <td className="p-2">{exam.date}</td>
                  <td className="p-2">{exam.maxMarks}</td>
                  <td
                    className={`p-2 font-medium ${
                      exam.status === "Completed"
                        ? "text-green-600"
                        : "text-blue-600"
                    }`}
                  >
                    {exam.status}
                  </td>
                  <td className="p-2">
                    <Button
                      size="sm"
                      disabled={exam.status === "Completed"}
                       onClick={() =>
                    navigate(`/teacher/examinations/${exam.id}/marks`, {
                   state: { exam },
                    })
                }
                    >
                      Manage
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}

/* Small Components */

function StatCard({ title, value }) {
  return (
    <Card>
      <CardContent className="p-4">
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="text-xl font-semibold">{value}</p>
      </CardContent>
    </Card>
  );
}
