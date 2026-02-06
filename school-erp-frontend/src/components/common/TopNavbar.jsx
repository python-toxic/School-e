import { Bell, Search, ChevronDown } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { useUser } from "../../context/UserContext";
import { ROLES } from "../../constants/roles.js";

export function TopNavbar() {
  const { user } = useUser();

  if (!user) {
    return null;
  }

  const canShowSearch = [
    ROLES.ADMIN,
    ROLES.TEACHER,
    ROLES.SUPER_ADMIN
  ].includes(user.role.toUpperCase());

  const isStudentorParent = [
    ROLES.STUDENT,
    ROLES.PARENT
  ].includes(user.role.toUpperCase());

  return (
    <header className="h-20 bg-white/70 backdrop-blur-md border-b border-gray-100/50 sticky top-0 z-20 flex items-center justify-between px-8 shadow-sm transition-all duration-300">

      <div className="flex items-center gap-6 flex-1 max-w-2xl">
        {canShowSearch && (
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
            <input
              type="text"
              placeholder="Search students, staff, classes..."
              className="w-full pl-12 pr-4 py-2.5 bg-gray-50/50 border border-transparent rounded-2xl
                         focus:bg-white focus:border-blue-100 focus:outline-none focus:ring-4 focus:ring-blue-50/50
                         placeholder:text-gray-400 text-sm transition-all duration-200 shadow-sm"
            />
          </div>
        )}

        {isStudentorParent && (
          <div className="flex items-center gap-2">
            <div className="w-2 h-8 bg-blue-600 rounded-full"></div>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight">
              School ERP
            </h1>
          </div>
        )}
      </div>


      <div className="flex items-center gap-6">
        <button className="relative p-2.5 hover:bg-white hover:shadow-md rounded-xl transition-all duration-200 group border border-transparent hover:border-gray-100">
          <Bell className="w-5 h-5 text-gray-500 group-hover:text-blue-600 transition-colors" />
          <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white animate-pulse"></span>
        </button>

        <div className="h-8 w-px bg-gray-200/50" />

        <button className="flex items-center gap-3 pl-2 pr-4 py-1.5 hover:bg-white hover:shadow-md border border-transparent hover:border-gray-50 rounded-full transition-all duration-200 group">
          <Avatar className="w-9 h-9 ring-2 ring-white shadow-sm group-hover:ring-blue-100 transition-all">
            <AvatarFallback className="bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-medium">
              {user.name?.[0] || "U"}
            </AvatarFallback>
          </Avatar>

          <div className="text-left hidden md:block">
            <p className="text-sm font-semibold text-gray-800 group-hover:text-blue-700 transition-colors">
              {user.name || "User"}
            </p>
            <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wide group-hover:text-blue-400/80 transition-colors">
              {user.role}
            </p>
          </div>

          <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-transform duration-200 group-hover:translate-y-0.5" />
        </button>
      </div>
    </header>
  );
}
