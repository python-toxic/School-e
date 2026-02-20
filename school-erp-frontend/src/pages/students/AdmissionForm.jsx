import { useState } from "react";
import { Select, SelectItem } from "../../components/ui/Select.jsx";
import { Textarea } from "../../components/ui/Textarea.jsx";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext.jsx";

export default function AdmissionForm() {
  const navigate = useNavigate();
  const { user } = useUser();

  const [form, setForm] = useState({
    studentName: "",
    dob: "",
    gender: "",
    class: "",
    section: "",
    parentName: "",
    parentPhone: "",
    address: "",
    studentId: "",
    password: "", // New field for user registration
  });

  const [classes, setClasses] = useState([]);
  const [availableSections, setAvailableSections] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // State for success modal
  const [showSuccess, setShowSuccess] = useState(false);
  const [credentials, setCredentials] = useState({ id: "", password: "" });

  // load classes
  useState(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/classes', { credentials: 'include' });
        if (!res.ok) return;
        const data = await res.json();
        const cls = Array.isArray(data) ? data : (data && data.data ? data.data : []);
        setClasses(cls);
      } catch (e) {
        console.error('Failed to load classes', e);
      }
    };
    load();
  }, []);

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = async () => {
    setError("");
    setLoading(true);

    // Generate Credentials
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const generatedStudentId = `STU${new Date().getFullYear()}${randomSuffix}`;
    const generatedPassword = form.parentPhone;

    if (!generatedPassword) {
      setError("Parent Phone is required to generate password");
      setLoading(false);
      return;
    }

    try {
      // 1. Create User (Student) via admin API so admin session is not overwritten
      const createUserUrl = user?.role?.toLowerCase() === "admin" ? "/api/admin/users" : "/api/auth/register";
      const registerResponse = await fetch(createUserUrl, {
        method: "POST",
        credentials: 'include',
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(user?.role?.toLowerCase() === "admin" ? {
          identifier: generatedStudentId,
          password: generatedPassword,
          role: "student",
          name: form.studentName || generatedStudentId
        } : {
          identifier: generatedStudentId,
          password: generatedPassword,
          role: "student"
        })
      });

      const registerData = await registerResponse.json();

      if (!registerResponse.ok) {
        throw new Error(registerData.message || "Failed to register user account");
      }

      const userId = registerData.id || registerData._id || registerData.user?.id || registerData.user?._id;

      // 2. Register Parent User (Auto-Registration)
      try {
        const parentCreateUrl = user?.role?.toLowerCase() === "admin" ? "/api/admin/users" : "/api/auth/register";
        const parentAuthResponse = await fetch(parentCreateUrl, {
          method: "POST",
          credentials: 'include',
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(user?.role?.toLowerCase() === "admin" ? {
            identifier: form.parentPhone,
            password: form.parentPhone,
            role: "parent",
            name: form.parentName || form.parentPhone
          } : {
            identifier: form.parentPhone,
            password: form.parentPhone,
            role: "parent"
          })
        });
        // We ignore errors here (e.g., if parent already exists) logic handles it
      } catch (e) {
        console.log("Parent registration skipped or failed", e);
      }

      // 3. Create Student Profile
      const studentResponse = await fetch("/api/students", {
        method: "POST",
        credentials: 'include',
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user: userId,
          studentId: generatedStudentId,
          name: form.studentName,
          admissionNumber: generatedStudentId,
          class: form.class,
          section: form.section,
          phone: form.parentPhone,
          gender: form.gender,
          address: form.address,
          parentName: form.parentName, // Send for linking
          parentPhone: form.parentPhone
        })
      });

      const studentData = await studentResponse.json();

      if (!studentResponse.ok) {
        throw new Error(studentData.message || "Failed to create student profile");
      }

      // Show Success Modal
      setCredentials({
        id: generatedStudentId,
        password: generatedPassword
      });
      setShowSuccess(true);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto relative">
      <h1 className="text-2xl font-bold mb-6">
        New Student Admission
      </h1>

      {/* SUCCESS MODAL OVERLAY */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl transform transition-all scale-100">
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <h2 className="text-2xl font-bold text-gray-900">Admission Successful!</h2>
              <p className="text-gray-500">The student account has been created.</p>

              <div className="bg-gray-50 rounded-xl p-4 text-left space-y-3 border border-gray-100">
                <div>
                  <label className="text-xs text-gray-500 uppercase font-semibold">Student ID</label>
                  <div className="text-lg font-mono font-medium text-gray-900">{credentials.id}</div>
                </div>
                <div>
                  <label className="text-xs text-gray-500 uppercase font-semibold">Password</label>
                  <div className="text-lg font-mono font-medium text-gray-900">{credentials.password}</div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => navigate("/students")}
                  className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                >
                  Done & Go to List
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
          {error}
        </div>
      )}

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
              onValueChange={(val) => {
                handleChange("class", val);
                // update sections
                const secs = Array.from(new Set(classes.filter(c => c.name === val).map(c => c.section)));
                setAvailableSections(secs);
                // reset section
                handleChange('section', '');
              }}
            >
              <SelectItem value="">Select class</SelectItem>
              {Array.from(new Set(classes.map(c => c.name))).map((cn) => (
                <SelectItem key={cn} value={cn}>{`Class ${cn}`}</SelectItem>
              ))}
            </Select>

            <Select
              value={form.section}
              onValueChange={(val) =>
                handleChange("section", val)
              }
            >
              <SelectItem value="">Select section</SelectItem>
              {availableSections.map((sec) => (
                <SelectItem key={sec} value={sec}>{`Section ${sec}`}</SelectItem>
              ))}
            </Select>

            {/* Display Fee Amount */}
            {form.class && (
              <div className="col-span-2 mt-2 p-3 bg-blue-50 border border-blue-200 rounded-xl text-blue-800 flex items-center gap-3">
                <div className="p-2 bg-white rounded-full">
                  <span className="text-xl">💰</span>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Annual Fee</p>
                  <p className="text-xl font-bold">
                    ₹{form.class === "10" ? "30,000" : form.class ? "25,000" : "-"}
                  </p>
                </div>
              </div>
            )}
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
            disabled={loading}
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:bg-blue-300"
          >
            {loading ? "Processing..." : "Submit Admission"}
          </button>
        </div>
      </div>
    </div>
  );
}
