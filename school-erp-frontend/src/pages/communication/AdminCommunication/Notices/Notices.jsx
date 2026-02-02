import { useState } from "react";
import CreateNoticeModal from "./CreateNoticeModal.jsx";

export default function Notices() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-xl">Notices</h2>
        <button onClick={() => setOpen(true)}>+ Create Notice</button>
      </div>

      {open && <CreateNoticeModal onClose={() => setOpen(false)} />}
    </div>
  );
}
