import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  FolderOpen,
  Users,
  ShoppingCart,
  Settings,
  LogOut,
  GraduationCap,
  X,
} from "lucide-react";

const menuItems = [
  {
    title: "الرئيسية",
    path: "/admin",
    icon: LayoutDashboard,
    end: true,
  },
  {
    title: "الكورسات",
    path: "/admin/courses",
    icon: BookOpen,
  },
  {
    title: "التصنيفات",
    path: "/admin/categories",
    icon: FolderOpen,
  },
  {
    title: "المستخدمين",
    path: "/admin/users",
    icon: Users,
  },
  {
    title: "الطلبات",
    path: "/admin/orders",
    icon: ShoppingCart,
  },
  {
    title: "الإعدادات",
    path: "/admin/settings",
    icon: Settings,
  },
];

const AdminSidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed right-0 top-0 z-50 h-screen w-72
          border-l border-slate-200 bg-white
          transition-transform duration-300
          lg:translate-x-0
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-lg shadow-sky-500/20">
                <GraduationCap size={24} />
              </div>

              <div>
                <h1 className="font-bold text-slate-800">
                  منصة الكورسات
                </h1>

                <p className="text-xs text-slate-400">
                  لوحة التحكم
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            >
              <X size={21} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2 overflow-y-auto p-4">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                    flex items-center gap-3 rounded-2xl px-4 py-3.5
                    text-sm font-semibold transition-all
                    ${
                      isActive
                        ? "bg-sky-500 text-white shadow-lg shadow-sky-500/20"
                        : "text-slate-600 hover:bg-slate-50 hover:text-sky-600"
                    }
                    `
                  }
                >
                  <Icon size={20} />
                  <span>{item.title}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="border-t border-slate-100 p-4">
            <button
              className="
                flex w-full items-center gap-3 rounded-2xl
                px-4 py-3.5 text-sm font-semibold
                text-red-500 transition
                hover:bg-red-50
              "
            >
              <LogOut size={20} />
              <span>تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;