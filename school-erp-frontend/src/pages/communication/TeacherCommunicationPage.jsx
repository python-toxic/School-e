import { useState } from "react";
import TeacherNoticeForm from "../../components/Teacher/TeacherNoticeForm";
import { NoticeHistory } from "../../components/Teacher/NoticeHistory";


export default function TeacherCommunicationPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <TeacherNoticeForm onSuccess={() => setRefreshKey(prev => prev + 1)} />
      <NoticeHistory key={refreshKey} />
    </div>
  );
}
