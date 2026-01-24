import TeacherNoticeForm from "../../components/Teacher/TeacherNoticeForm";
import { NoticeHistory } from "../../components/Teacher/NoticeHistory";


export default function TeacherCommunicationPage() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <TeacherNoticeForm />
      <NoticeHistory />
    </div>
  );
}
