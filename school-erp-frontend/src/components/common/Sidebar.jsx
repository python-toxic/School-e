import { GraduationCap, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { menuItems } from "../../config/menuItems.js";
import { useUser } from "../../context/UserContext.jsx";
import { cn } from "../../lib/utils.js";

export function Sidebar({ activeItem = "dashboard", onItemClick }) {
  const { user } = useUser();
  const [openMenu, setOpenMenu] = useState(null);

  /* FILTERING MENU ITEMS (Parent) */
  const filteredMenu = user
    ? menuItems.filter((item) => item.roles.includes(user.role.toUpperCase()))
    : [];

  useEffect(() => {
    const parent = filteredMenu.find(
      (item) =>
        item.children &&
        activeItem.startsWith(item.id + "/")
    );

    if (parent) {
      setOpenMenu(parent.id);
    }
  }, [activeItem, filteredMenu]);

  if (!user) return null;

  return (
    <aside className="w-72 bg-white/80 backdrop-blur-xl border-r border-gray-100 h-screen flex flex-col shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-30 transition-all duration-300">

      <div className="p-8 pb-6 flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <GraduationCap className="text-white w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-gray-900 text-lg tracking-tight">School ERP</h2>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                {user.role && user.role.toLowerCase() === 'teacher' ? (user.name || 'Teacher') : (user.role && user.role.toLowerCase().includes('admin') ? 'Admin' : (user.role || '').toUpperCase())}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* NAV */}
      <nav className="flex-1 overflow-y-auto px-4 py-2 custom-scrollbar">
        <ul className="space-y-1.5">
          {filteredMenu.map((item) => {
            const Icon = item.icon;
            const hasChildren = item.children?.length > 0;
            const isOpen = openMenu === item.id;

            const isParentActive =
              activeItem === item.id ||
              activeItem.startsWith(item.id + "/");

            // Filter children by role (important for security)
            const visibleChildren = item.children?.filter((child) =>
              child.roles.includes(user.role.toUpperCase())
            );

            return (
              <li key={item.id}>
                {/* PARENT ITEM */}
                <button
                  onClick={() => {
                    if (hasChildren) {
                      setOpenMenu(isOpen ? null : item.id);
                    } else {
                      onItemClick(item.id);
                    }
                  }}
                  className={cn(
                    "relative w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-200 group",
                    isParentActive
                      ? "bg-blue-50/80 text-blue-600 shadow-sm font-semibold"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium"
                  )}
                >
                  {isParentActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-blue-600 rounded-r-full" />
                  )}

                  <div className="flex items-center gap-3.5">
                    <Icon className={cn("w-5 h-5 transition-colors", isParentActive ? "text-blue-600" : "text-gray-400 group-hover:text-blue-500")} />
                    <span>{item.label}</span>
                  </div>

                  {hasChildren && (
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-gray-400 transition-transform duration-200",
                        isOpen && "rotate-180 text-blue-500"
                      )}
                    />
                  )}
                </button>

                {/* CHILD ITEMS */}
                {hasChildren && isOpen && (
                  <div className="overflow-hidden animate-in slide-in-from-top-2 duration-200">
                    <ul className="ml-5 mt-1 pl-4 border-l-2 border-gray-100 space-y-1 py-1">
                      {visibleChildren.map((child) => {
                        const isChildActive =
                          activeItem === `${item.id}/${child.id}`;

                        return (
                          <li key={child.id}>
                            <button
                              onClick={() =>
                                onItemClick(`${item.id}/${child.id}`)
                              }
                              className={cn(
                                "w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all duration-200 relative",
                                isChildActive
                                  ? "text-blue-600 font-semibold bg-blue-50/50"
                                  : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                              )}
                            >
                              {child.label}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer/Pro Tip Area could go here */}
    </aside>
  );
}
