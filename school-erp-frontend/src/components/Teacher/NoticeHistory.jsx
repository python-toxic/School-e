import { useState } from "react";
import { Card, CardContent, CardHeader } from "../ui/card.jsx";
import { Button } from "../ui/button.jsx";
import { Input } from "../ui/input.jsx";
import { Textarea } from "../ui/Textarea.jsx";
import { Checkbox } from "../ui/checkbox.jsx";
import { Select, SelectItem } from "../ui/Select.jsx";



const notices = [
  {
    id: 1,
    title: "Unit Test on Monday",
    audience: "Students & Parents",
    class: "10-A",
    priority: "Important",
    date: "24 Jan 2026",
  },
  {
    id: 2,
    title: "Homework Submission",
    audience: "Students",
    class: "9-B",
    priority: "Normal",
    date: "22 Jan 2026",
  },
];

export function NoticeHistory() {
  return (
    <Card className="rounded-2xl shadow-md mt-6">
      <CardHeader className="text-lg font-semibold">
        Sent Notices
      </CardHeader>

      <CardContent className="space-y-3">
        {notices.map((notice) => (
          <div
            key={notice.id}
            className="flex justify-between items-center p-3 border rounded-xl"
          >
            <div>
              <h3 className="font-medium">{notice.title}</h3>
              <p className="text-sm text-muted-foreground">
                {notice.class} • {notice.audience}
              </p>
            </div>

            <div className="text-right">
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  notice.priority === "Important"
                    ? "bg-red-100 text-red-600"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {notice.priority}
              </span>
              <p className="text-xs mt-1">{notice.date}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
