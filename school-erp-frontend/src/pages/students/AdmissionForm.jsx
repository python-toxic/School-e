import { useState } from "react";
import { Select, SelectItem} from "../../components/ui/Select.jsx";
import { Textarea } from "../../components/ui/Textarea.jsx";
import { useNavigate } from "react-router-dom";

export default function AdmissionForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    studentName: "",
    dob: "",
    gender: "",
    class: "",
    section: "",
    parentName: "",
    parentPhone: "",
    address: "",
  });

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = () => {
    console.log("New Admission:", form);
    alert("Admission completed successfully!");
    navigate("/admin/students");
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        New Student Admission
      </h1>

      <div className="bg-white rounded-2xl shadow p-6 space-y-6">

        {/* Student Details */}
        <section>
          <h2 className="text-lg font-semibold mb-3">
            Student Details
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <input
              className="border rounded-xl p-3"
              placeholder="Student Full Name"
              value={form.studentName}
              onChange={(e) =>
                handleChange("studentName", e.target.value)
              }
            />

            <input
              type="date"
              className="border rounded-xl p-3"
              value={form.dob}
              onChange={(e) =>
                handleChange("dob", e.target.value)
              }
            />

            <Select
              value={form.gender}
              onValueChange={(val) =>
                handleChange("gender", val)
              }
            >
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </Select>
          </div>
        </section>

        {/* Academic Details */}
        <section>
          <h2 className="text-lg font-semibold mb-3">
            Academic Details
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <Select
              value={form.class}
              onValueChange={(val) =>
                handleChange("class", val)
              }
            >
              <SelectItem value="9">Class 9</SelectItem>
              <SelectItem value="10">Class 10</SelectItem>
            </Select>

            <Select
              value={form.section}
              onValueChange={(val) =>
                handleChange("section", val)
              }
            >
              <SelectItem value="A">Section A</SelectItem>
              <SelectItem value="B">Section B</SelectItem>
            </Select>
          </div>
        </section>

        {/* Parent Details */}
        <section>
          <h2 className="text-lg font-semibold mb-3">
            Parent / Guardian Details
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <input
              className="border rounded-xl p-3"
              placeholder="Parent Name"
              value={form.parentName}
              onChange={(e) =>
                handleChange("parentName", e.target.value)
              }
            />

            <input
              className="border rounded-xl p-3"
              placeholder="Parent Contact Number"
              value={form.parentPhone}
              onChange={(e) =>
                handleChange("parentPhone", e.target.value)
              }
            />
          </div>
        </section>

        {/* Address */}
        <section>
          <h2 className="text-lg font-semibold mb-3">
            Address
          </h2>

          <Textarea
            placeholder="Residential Address"
            rows={3}
            value={form.address}
            onChange={(e) =>
              handleChange("address", e.target.value)
            }
          />
        </section>

        {/* Actions */}
        <div className="flex justify-end gap-4 pt-4">
          <button
            onClick={() => navigate(-1)}
            className="px-5 py-2 border rounded-xl"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
          >
            Submit Admission
          </button>
        </div>
      </div>
    </div>
  );
}
