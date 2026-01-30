import { useState } from "react";
import hrData from "../../data/Admin/hr.data.js";
import {
  STAFF_TYPES,
  STAFF_ROLES,
  STAFF_STATUS
} from "../../data/Admin/hr.constants.js";

export default function AdminHR() {
  const [staff] = useState(hrData);
  const [staffType, setStaffType] = useState("all");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");

  const filteredStaff = staff.filter(person => {
    const matchSearch = person.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchType =
      staffType === "all" || person.staffType === staffType;

    const matchRole =
      role === "all" || person.role === role;

    const matchStatus =
      status === "all" || person.status === status;

    return matchSearch && matchType && matchRole && matchStatus;
  });

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Human Resources</h1>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
          + Add Staff
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-4">
        <select
          value={staffType}
          onChange={(e) => setStaffType(e.target.value)}
          className="border p-2 rounded"
        >
          {STAFF_TYPES.map(t => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border p-2 rounded"
        >
          {STAFF_ROLES.map(r => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border p-2 rounded"
        >
          {STAFF_STATUS.map(s => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Search staff..."
          className="border p-2 flex-1 rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Staff Type</th>
            <th className="border p-2">Role</th>
            <th className="border p-2">Assignment</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStaff.map(person => (
            <tr key={person.id}  style={{textAlign:"center"}}>
              <td className="border p-2">{person.name}</td>
              <td className="border p-2 capitalize">
                {person.staffType.replace("-", " ")}
              </td>
              <td className="border p-2 capitalize">{person.role}</td>
              <td className="border p-2">{person.assignment}</td>
              <td className="border p-2">
                {person.status === "active"
                  ? "🟢 Active"
                  : "🔴 Inactive"}
              </td>
              <td className="border p-2">
                <button className="text-blue-600 mr-3">
                  Edit
                </button>
              </td>
            </tr>
          ))}

          {filteredStaff.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center p-4 text-gray-500">
                No staff found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
