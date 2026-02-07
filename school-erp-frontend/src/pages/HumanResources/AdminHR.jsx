import { useState, useEffect } from "react";
import { Button } from "../../components/ui/button.jsx";
import { Input } from "../../components/ui/input.jsx";
import { Select, SelectItem } from "../../components/ui/Select.jsx";
import { Card } from "../../components/ui/card.jsx";
import { useUser } from "../../context/UserContext.jsx";
import { UserCog, Users, Plus, Phone, Mail, Briefcase, Calendar as CalendarIcon } from "lucide-react";

export default function AdminHR() {
  const { user } = useUser();
  //...

  const [activeTab, setActiveTab] = useState("teachers"); // 'teachers' | 'staff'
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    designation: "", // Teachers
    department: "", // Teachers
    role: "", // Staff
    address: "",
    salary: "",
    dateOfJoining: ""
  });

  // Fetch Data
  useEffect(() => {
    fetchEmployees();
  }, [activeTab]);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const endpoint = activeTab === "teachers" ? "/api/teachers" : "/api/staff";
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      const data = await res.json();
      setEmployees(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (activeTab === "teachers") {

        const generatedEmployeeId = `TCH-${Date.now().toString().slice(-4)}`;

        // 1. Register User for Teacher
        // Using Employee ID as Identifier & Phone as Password
        const authRes = await fetch("http://localhost:5000/api/auth/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user.token}`
          },
          body: JSON.stringify({
            identifier: generatedEmployeeId,
            password: formData.phone,
            role: "teacher"
          })
        });

        if (!authRes.ok) {
          const err = await authRes.json();
          throw new Error(err.message || "Failed to create login account");
        }

        const authData = await authRes.json();

        // 2. Create Teacher Profile
        const profileRes = await fetch("http://localhost:5000/api/teachers", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user.token}`
          },
          body: JSON.stringify({
            user: authData._id,
            name: formData.name,
            phone: formData.phone,
            email: formData.email,
            designation: formData.designation,
            department: formData.department,
            employeeId: generatedEmployeeId,
            address: formData.address,
            dateOfJoining: formData.dateOfJoining || new Date()
          })
        });

        if (!profileRes.ok) throw new Error("Failed to create teacher profile");

      } else {
        // Staff - No User Account
        const res = await fetch("http://localhost:5000/api/staff", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user.token}`
          },
          body: JSON.stringify({
            ...formData,
            employeeId: `STF-${Date.now().toString().slice(-4)}`
          })
        });

        if (!res.ok) throw new Error("Failed to create staff profile");
      }

      setShowModal(false);
      fetchEmployees();
      // Reset Form
      setFormData({
        name: "", phone: "", email: "", designation: "",
        department: "", role: "", address: "", salary: "", dateOfJoining: ""
      });

    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen">

      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
            <UserCog className="w-8 h-8 text-blue-600" />
            Human Resources
          </h1>
          <p className="text-gray-500 mt-1 ml-11">Manage staff, teachers, and payroll details</p>
        </div>

        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-200">
          <button
            onClick={() => setActiveTab("teachers")}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === "teachers"
              ? "bg-blue-600 text-white shadow-md"
              : "text-gray-600 hover:bg-gray-50"
              }`}
          >
            Teaching Staff
          </button>
          <button
            onClick={() => setActiveTab("staff")}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === "staff"
              ? "bg-blue-600 text-white shadow-md"
              : "text-gray-600 hover:bg-gray-50"
              }`}
          >
            Support Staff
          </button>
        </div>
      </div>

      {/* Main Content */}
      <Card className="border-none shadow-xl shadow-blue-900/5 bg-white overflow-hidden">
        {/* Toolbar */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/30">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            {activeTab === "teachers" ? <Briefcase className="w-5 h-5 text-blue-500" /> : <Users className="w-5 h-5 text-orange-500" />}
            {activeTab === "teachers" ? "Teachers List" : "Non-Teaching Staff List"}
            <span className="ml-2 px-2.5 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">{employees.length} Members</span>
          </h2>
          <Button onClick={() => setShowModal(true)} className="rounded-xl">
            <Plus className="w-4 h-4 mr-2" />
            Add {activeTab === "teachers" ? "Teacher" : "Staff"}
          </Button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50/50">
              <tr>
                <th className="py-4 px-6 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Employee</th>
                <th className="py-4 px-6 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Role & Dept</th>
                <th className="py-4 px-6 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Contact</th>
                <th className="py-4 px-6 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="py-4 px-6 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan="5" className="p-8 text-center text-gray-500">Loading...</td></tr>
              ) : employees.length === 0 ? (
                <tr><td colSpan="5" className="p-8 text-center text-gray-500">No records found.</td></tr>
              ) : (
                employees.map((emp) => (
                  <tr key={emp._id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                          {emp.name?.[0]}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{emp.name}</div>
                          <div className="text-xs text-gray-500">{emp.employeeId || "N/A"}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-sm font-medium text-gray-900">{activeTab === 'teachers' ? emp.designation : emp.role}</div>
                      <div className="text-xs text-gray-500">{activeTab === 'teachers' ? emp.department : 'Support'}</div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Phone className="w-3 h-3" /> {emp.phone}
                        </div>
                        {emp.email && (
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Mail className="w-3 h-3" /> {emp.email}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Active
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">View</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in slide-in-from-bottom-4">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-xl font-bold text-gray-800">
                Add New {activeTab === "teachers" ? "Teacher" : "Staff Member"}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">&times;</button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 md:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <Input required value={formData.name} onChange={(e) => handleChange("name", e.target.value)} placeholder="e.g. John Doe" />
                </div>
                <div className="col-span-2 md:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone (Login ID)</label>
                  <Input required value={formData.phone} onChange={(e) => handleChange("phone", e.target.value)} placeholder="e.g. 9876543210" />
                  {activeTab === "teachers" && <p className="text-xs text-blue-600 mt-1">Default Password will be same as Phone Number.</p>}
                </div>

                {activeTab === "teachers" ? (
                  <>
                    <div className="col-span-2 md:col-span-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                      <Select value={formData.department} onValueChange={(val) => handleChange("department", val)}>
                        <SelectItem value="Science">Science</SelectItem>
                        <SelectItem value="Maths">Mathematics</SelectItem>
                        <SelectItem value="English">English</SelectItem>
                        <SelectItem value="Social">Social Studies</SelectItem>
                        <SelectItem value="Arts">Arts</SelectItem>
                      </Select>
                    </div>
                    <div className="col-span-2 md:col-span-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Designation</label>
                      <Input required value={formData.designation} onChange={(e) => handleChange("designation", e.target.value)} placeholder="e.g. Senior Teacher" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email (Optional)</label>
                      <Input type="email" value={formData.email} onChange={(e) => handleChange("email", e.target.value)} placeholder="teacher@school.com" />
                    </div>
                  </>
                ) : (
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                    <Select value={formData.role} onValueChange={(val) => handleChange("role", val)}>
                      <SelectItem value="Accountant">Accountant</SelectItem>
                      <SelectItem value="Driver">Driver</SelectItem>
                      <SelectItem value="Cleaner">Housekeeping</SelectItem>
                      <SelectItem value="Security">Security Guard</SelectItem>
                      <SelectItem value="Receptionist">Receptionist</SelectItem>
                      <SelectItem value="Librarian">Librarian</SelectItem>
                    </Select>
                  </div>
                )}

                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <Input value={formData.address} onChange={(e) => handleChange("address", e.target.value)} placeholder="Residential Address" />
                </div>

                <div className="col-span-2 md:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Joining Date</label>
                  <Input type="date" value={formData.dateOfJoining} onChange={(e) => handleChange("dateOfJoining", e.target.value)} />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 mt-6">
                <Button type="button" variant="ghost" onClick={() => setShowModal(false)}>Cancel</Button>
                <Button type="submit" disabled={loading}>
                  {loading ? "Saving..." : activeTab === "teachers" ? "Create Account & Profile" : "Add Staff Member"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
