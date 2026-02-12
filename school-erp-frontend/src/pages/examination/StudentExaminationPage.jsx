import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { Calendar, Award, FileText, Clock } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";

export default function StudentExaminationPage() {
    const [schedule, setSchedule] = useState([]);
    const [marks, setMarks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const userStr = localStorage.getItem("user");
            const token = userStr ? JSON.parse(userStr).token : null;
            const config = { headers: { Authorization: `Bearer ${token}` } };

            const [scheduleRes, marksRes] = await Promise.all([
                axios.get("http://localhost:5000/api/exams/my-schedule", config),
                axios.get("http://localhost:5000/api/marks/student", config)
            ]);

            setSchedule(scheduleRes.data);
            setMarks(marksRes.data);

        } catch (error) {
            console.error("Error fetching exam data:", error);
            // toast.error("Failed to load examination data"); 
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="p-8 text-center">Loading examination details...</div>;

    return (
        <div className="p-6 space-y-6">
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <FileText className="w-6 h-6 text-blue-600" /> Examination
            </h1>

            <Tabs defaultValue="schedule" className="w-full">
                <TabsList className="mb-4">
                    <TabsTrigger value="schedule" className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" /> Date Sheet
                    </TabsTrigger>
                    <TabsTrigger value="results" className="flex items-center gap-2">
                        <Award className="w-4 h-4" /> Results
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="schedule">
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {schedule.length === 0 ? (
                            <div className="col-span-full text-center text-gray-500 py-10 bg-white rounded-xl border border-dashed border-gray-300">
                                No upcoming exams scheduled.
                            </div>
                        ) : (
                            schedule.map((exam) => (
                                <Card key={exam._id} className="border-l-4 border-l-blue-500">
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-lg flex justify-between">
                                            {exam.subject}
                                            <span className="text-sm font-normal text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                                {new Date(exam.date).toLocaleDateString()}
                                            </span>
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex items-center gap-2 text-gray-600 mb-2">
                                            <Clock className="w-4 h-4" />
                                            {exam.startTime} - {exam.endTime}
                                        </div>
                                        <div className="text-sm text-gray-500">
                                            Class: {exam.class} - {exam.section}
                                        </div>
                                    </CardContent>
                                </Card>
                            ))
                        )}
                    </div>
                </TabsContent>

                <TabsContent value="results">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 text-gray-600 text-sm uppercase">
                                <tr>
                                    <th className="p-4">Exam Name</th>
                                    <th className="p-4">Subject</th>
                                    <th className="p-4">Marks</th>
                                    <th className="p-4">Total</th>
                                    <th className="p-4">Percentage</th>
                                    <th className="p-4">Remarks</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {marks.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="p-8 text-center text-gray-500">
                                            No results declared yet.
                                        </td>
                                    </tr>
                                ) : (
                                    marks.map((mark) => {
                                        const percentage = ((mark.marksObtained / mark.totalMarks) * 100).toFixed(1);
                                        return (
                                            <tr key={mark._id} className="hover:bg-gray-50/50">
                                                <td className="p-4 font-medium">{mark.exam?.name || "N/A"}</td>
                                                <td className="p-4">{mark.subject}</td>
                                                <td className="p-4 font-bold text-gray-900">{mark.marksObtained}</td>
                                                <td className="p-4 text-gray-500">{mark.totalMarks}</td>
                                                <td className="p-4">
                                                    <span className={`px-2 py-1 rounded text-xs font-bold ${percentage >= 40 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                                        }`}>
                                                        {percentage}%
                                                    </span>
                                                </td>
                                                <td className="p-4 text-sm text-gray-500">{mark.remarks || "-"}</td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
