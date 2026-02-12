// components/dashboard/cards/SocialConnectCard.jsx
import { Users } from "lucide-react";
import CardShell from "./CardShell.jsx";
import { Avatar, AvatarFallback } from "../../components/ui/avatar.jsx";
import { cn } from "../../lib/utils";

export default function SocialConnectCard({ people = [] }) {
  return (
    <CardShell
      title="Social Connect"
      icon={Users}
      iconColor="text-emerald-600"
      iconBgColor="bg-emerald-100"
      headerColor="bg-emerald-50/50"
    >
      {people.length === 0 ? (
        <p className="text-gray-500">No updates</p>
      ) : (
        people.slice(0, 3).map((p, i) => (
          <div key={i} className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback>
                {p.name[0]}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-gray-900">{p.name}</p>
              <p className={cn("text-xs font-medium",
                p.date.includes("Today") ? "text-pink-600" : "text-emerald-600"
              )}>
                🎉 {p.date.startsWith("Birthday") ? p.date : `Birthday ${p.date}`}
              </p>
            </div>
          </div>
        ))
      )}
    </CardShell>
  );
}
