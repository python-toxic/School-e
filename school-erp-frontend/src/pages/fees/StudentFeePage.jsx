import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { CreditCard, Download, CheckCircle, AlertTriangle, Clock } from "lucide-react";
import { Badge } from "../../components/ui/badge";

export default function StudentFeesPage() {
    const [fees, setFees] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFees();
    }, []);

    const fetchFees = async () => {
        try {
            const userStr = localStorage.getItem("user");
            const token = userStr ? JSON.parse(userStr).token : null;

            const response = await axios.get("http://localhost:5000/api/fees/my-fees", {
                headers: { Authorization: `Bearer ${token}` }
            });
            setFees(response.data);
        } catch (error) {
            console.error("Error fetching fees:", error);
            toast.error("Failed to load fee details");
        } finally {
            setLoading(false);
        }
    };

    const getStatusBadge = (status) => {
        switch (status.toLowerCase()) {
            case "paid":
                return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200"><CheckCircle className="w-3 h-3 mr-1" /> Paid</Badge>;
            case "pending":
                return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-200"><Clock className="w-3 h-3 mr-1" /> Pending</Badge>;
            case "overdue":
                return <Badge className="bg-red-100 text-red-700 hover:bg-red-200"><AlertTriangle className="w-3 h-3 mr-1" /> Overdue</Badge>;
            default:
                return <Badge variant="secondary">{status}</Badge>;
        }
    };

    if (loading) return <div className="p-8 text-center">Loading fees...</div>;

    return (
        <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                    <CreditCard className="w-6 h-6 text-blue-600" /> My Fees
                </h1>
                {/* Placeholder for total due summary if needed */}
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50/50 text-gray-600 text-sm uppercase tracking-wider">
                            <tr>
                                <th className="p-4 font-medium">Title</th>
                                <th className="p-4 font-medium">Due Date</th>
                                <th className="p-4 font-medium">Amount</th>
                                <th className="p-4 font-medium">Status</th>
                                <th className="p-4 font-medium">Payment Date</th>
                                <th className="p-4 font-medium">Remarks</th>
                                <th className="p-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {fees.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="p-8 text-center text-gray-500">
                                        No fee records found.
                                    </td>
                                </tr>
                            ) : (
                                fees.map((fee) => (
                                    <tr key={fee._id} className="hover:bg-gray-50/30 transition">
                                        <td className="p-4 font-medium text-gray-900">{fee.title}</td>
                                        <td className="p-4 text-gray-500">
                                            {new Date(fee.dueDate).toLocaleDateString()}
                                        </td>
                                        <td className="p-4 font-bold text-gray-900">
                                            ₹{fee.amount.toLocaleString()}
                                        </td>
                                        <td className="p-4">
                                            {getStatusBadge(fee.status)}
                                        </td>
                                        <td className="p-4 text-gray-500">
                                            {fee.paymentDate ? new Date(fee.paymentDate).toLocaleDateString() : "-"}
                                        </td>
                                        <td className="p-4 text-sm text-gray-500 max-w-xs truncate">
                                            {fee.remarks || "-"}
                                        </td>
                                        <td className="p-4 text-right">
                                            {fee.status === "paid" && (
                                                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1 ml-auto">
                                                    <Download className="w-4 h-4" /> Receipt
                                                </button>
                                            )}
                                            {fee.status !== "paid" && (
                                                <button
                                                    className="px-3 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 transition shadow-sm ml-auto disabled:opacity-50 disabled:cursor-not-allowed"
                                                    disabled // Disabled for now as payment gateway isn't integrated
                                                    title="Online payment coming soon"
                                                >
                                                    Pay Now
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
