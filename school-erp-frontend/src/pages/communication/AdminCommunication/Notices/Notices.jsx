import { useState } from "react";
import CreateNoticeModal from "./CreateNoticeModal.jsx";
import { Button } from "../../../../components/ui/button.jsx";

export default function Notices() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-xl">Notices</h2>
        <Button onClick={() => setOpen(true)}  className="bg-blue-600 hover:bg-blue-700 text-white">+ Create Notice</Button>
      </div>

      {open && <CreateNoticeModal onClose={() => setOpen(false)} />}
    </div>
  );
}
