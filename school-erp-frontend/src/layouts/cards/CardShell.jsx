import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/card";
import { cn } from "../../lib/utils"; // Assuming you have a utility for merging classes

export default function CardShell({
  title,
  icon: Icon,
  children,
  className,
  iconColor = "text-blue-600",
  iconBgColor = "bg-blue-100",
  headerColor = "bg-blue-50/50"
}) {
  return (
    <Card className={cn("rounded-3xl shadow-sm border border-gray-100 bg-white overflow-hidden transition-all duration-300 hover:shadow-lg hover:translate-y-[-2px]", className)}>
      <CardHeader className={cn("flex flex-row items-center gap-4 py-5 px-6 border-b border-gray-50", headerColor)}>
        <div className={cn("p-2.5 rounded-xl shadow-sm transition-colors", iconBgColor)}>
          <Icon className={cn("h-6 w-6 stroke-[1.5]", iconColor)} />
        </div>
        <CardTitle className="text-xl font-bold text-gray-800 tracking-tight">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          {children}
        </div>
      </CardContent>
    </Card>
  );
}
