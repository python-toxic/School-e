import { useState, useEffect } from "react";
import { Select, SelectItem } from "../../components/ui/Select.jsx";
import { useUser } from "../../context/UserContext.jsx";
import { DollarSign, AlertCircle, CheckCircle, Clock } from "lucide-react";

export default function AdminFees() {
    const { user } = useUser();
    const [selectedClass, setSelectedClass] = useState("");
    const [selectedSection, setSelectedSection] = useState("");
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const showStudents = selectedClass && selectedSection;

    useEffect(() => {
        if (selectedClass && selectedSection) {
            fetchFeeStatus();
        } else {
            setStudents([]);
        }
    }, [selectedClass, selectedSection]);

    const fetchFeeStatus = async () => {
        try {
            setLoading(true);
            setError("");
            const response = await fetch(
                `http://localhost:5000/api/fees/class/${selectedClass}/section/${selectedSection}`,
                {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                }
            );
            if (!response.ok) {
                throw new Error("Failed to fetch fee status");
            }
            const data = await response.json();
            setStudents(data);
        } catch (err) {
            setError(err.message);
            setStudents([]);
        } finally {
            setLoading(false);
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case "Paid":
                return (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3 mr-1" /> Paid
                    </span>
                );
            case "Pending":
                return (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        <Clock className="w-3 h-3 mr-1" /> Pending
                    </span>
                );
            case "Overdue":
                return (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        <AlertCircle className="w-3 h-3 mr-1" /> Overdue
                    </span>
                );
            default:
                return (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        No Fees
                    </span>
                );
        }
    };

    return (
        <div className="p-8 max-w-7xl mx-auto min-h-screen">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
                        <DollarSign className="w-8 h-8 text-blue-600" />
                        Fee Collection
                    </h1>
                    <p className="text-gray-500 mt-1 ml-11">
                        Manage and track student fee payments
                    </p>
                </div>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-8">
                <div className="flex gap-4 items-end">
                    <div className="w-48">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block ml-1">
                            Class
                        </label>
                        <Select value={selectedClass} onValueChange={setSelectedClass}>
                            <SelectItem value="9">Class 9</SelectItem>
                            <SelectItem value="10">Class 10</SelectItem>
                        </Select>
                    </div>

                    <div className="w-48">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block ml-1">
                            Section
                        </label>
                        <Select value={selectedSection} onValueChange={setSelectedSection}>
                            <SelectItem value="A">Section A</SelectItem>
                            <SelectItem value="B">Section B</SelectItem>
                        </Select>
                    </div>
                </div>
            </div>

            {showStudents && (
                <div className="mb-4 flex items-center gap-2">
                    <div className="h-4 w-1 bg-blue-500 rounded-full"></div>
                    <h2 className="text-lg font-semibold text-gray-800">
                        Class {selectedClass} • Section {selectedSection} Fee Status
                    </h2>
                </div>
            )}

            {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 mb-6 flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    {error}
                </div>
            )}

            <div className="bg-white rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden min-h-[400px]">
                {!showStudents ? (
                    <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                            <DollarSign className="w-8 h-8 text-gray-300" />
                        </div>
                        <p className="text-lg font-medium">Select a Class and Section</p>
                        <p className="text-sm">
                            To view fee status, please make a selection above.
                        </p>
                    </div>
                ) : loading ? (
                    <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                        <p className="font-medium animate-pulse">Loading fee status...</p>
                    </div>
                ) : students.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-50/80 border-b border-gray-100">
                                    <th className="py-4 px-6 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                        Roll No
                                    </th>
                                    <th className="py-4 px-6 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                        Student Name
                                    </th>
                                    <th className="py-4 px-6 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                        ID Number
                                    </th>
                                    <th className="py-4 px-6 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                        Total Due
                                    </th>
                                    <th className="py-4 px-6 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="py-4 px-6 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {students.map((student) => (
                                    <tr
                                        key={student._id}
                                        className="group hover:bg-blue-50/40 transition-colors duration-150"
                                    >
                                        <td className="py-4 px-6 text-sm text-gray-900 font-bold font-mono">
                                            {student.rollNumber || "-"}
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-700 flex items-center justify-center font-bold text-xs ring-2 ring-white shadow-sm">
                                                    {(student.name || "S")[0]}
                                                </div>
                                                <span className="font-semibold text-gray-900">
                                                    {student.name || student.studentId}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-sm text-gray-500 font-mono">
                                            {student.studentId}
                                        </td>
                                        <td className="py-4 px-6 text-sm font-medium text-gray-900">
                                            ₹{student.dueAmount.toLocaleString()}
                                        </td>
                                        <td className="py-4 px-6">
                                            {getStatusBadge(student.feeStatus)}
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <button className="text-blue-600 hover:text-blue-800 font-medium text-sm hover:underline opacity-0 group-hover:opacity-100 transition-opacity">
                                                View Details
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                            <DollarSign className="w-8 h-8 text-gray-300" />
                        </div>
                        <p className="font-medium text-gray-900">No students found</p>
                        <p className="text-sm mt-1">
                            There are no students registered in this class/section yet.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
