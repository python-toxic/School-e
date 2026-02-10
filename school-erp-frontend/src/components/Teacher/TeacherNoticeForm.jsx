import { useState } from "react";
import { Card, CardContent, CardHeader } from "../ui/card.jsx";
import { Button } from "../ui/button.jsx";
import { Input } from "../ui/input.jsx";
import { Textarea } from "../ui/Textarea.jsx";
import { Checkbox } from "../ui/checkbox.jsx";
import { Select, SelectItem } from "../ui/Select.jsx";
import { createNotice } from "../../services/noticeService.js";

export default function TeacherNoticeForm({ onSuccess }) {
  const [notice, setNotice] = useState({
    title: "",
    message: "",
    toStudents: true,
    toParents: false,
    class: "",
    section: "",
    priority: "normal",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!notice.title || !notice.message || !notice.class || !notice.section) {
      alert("Please fill all required fields");
      return;
    }

    let audience = "all";
    if (notice.toStudents && notice.toParents) audience = "all";
    else if (notice.toStudents) audience = "students";
    else if (notice.toParents) audience = "parents";
    else {
      alert("Please select at least one audience (Students or Parents)");
      return;
    }

    const payload = {
      title: notice.title,
      message: notice.message,
      type: notice.priority === "important" ? "emergency" : "announcement",
      audience: audience,
      targetClass: notice.class,
      targetSection: notice.section
    };

    try {
      setLoading(true);
      await createNotice(payload);
      alert("Notice sent successfully!");
      setNotice({ ...notice, title: "", message: "" });
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Failed to send notice:", error);
      alert("Failed to send notice");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="rounded-2xl shadow-md">
      <CardHeader className="text-lg font-semibold">
        Send Notice
      </CardHeader>

      <CardContent className="space-y-4">
        <Input
          placeholder="Notice Title"
          value={notice.title}
          onChange={(e) =>
            setNotice({ ...notice, title: e.target.value })
          }
        />

        <Textarea
          placeholder="Write your notice here..."
          rows={4}
          value={notice.message}
          onChange={(e) =>
            setNotice({ ...notice, message: e.target.value })
          }
        />

        {/* Audience */}
        <div className="flex gap-6">
          <label className="flex items-center gap-2">
            <Checkbox
              checked={notice.toStudents}
              onCheckedChange={(val) =>
                setNotice({ ...notice, toStudents: val })
              }
            />
            Students
          </label>

          <label className="flex items-center gap-2">
            <Checkbox
              checked={notice.toParents}
              onCheckedChange={(val) =>
                setNotice({ ...notice, toParents: val })
              }
            />
            Parents
          </label>
        </div>

        {/* Class & Section */}
        <div className="flex gap-4">
          <Select
            value={notice.class}
            onValueChange={(val) =>
              setNotice({ ...notice, class: val })
            }
          >
            <SelectItem value="10">Class 10</SelectItem>
            <SelectItem value="9">Class 9</SelectItem>
          </Select>

          <Select
            value={notice.section}
            onValueChange={(val) =>
              setNotice({ ...notice, section: val })
            }
          >
            <SelectItem value="A">Section A</SelectItem>
            <SelectItem value="B">Section B</SelectItem>
          </Select>
        </div>

        {/* Priority */}
        <Select
          value={notice.priority}
          onValueChange={(val) =>
            setNotice({ ...notice, priority: val })
          }
        >
          <SelectItem value="normal">Normal</SelectItem>
          <SelectItem value="important">Important</SelectItem>
        </Select>

        <Button onClick={handleSubmit} disabled={loading} style={{ borderRadius: "5px", border: "1px solid blue", width: "100px" }}>
          {loading ? "Sending..." : "Send Notice"}
        </Button>
      </CardContent>
    </Card>
  );
}
