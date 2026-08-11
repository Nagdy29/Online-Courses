import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  BookOpen,
  Tags,
  Users,
  ShoppingCart,
  Settings,
  LogOut,
  Menu,
  X,
  GraduationCap,
} from "lucide-react";

import { logoutUser } from "../firebase/auth";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigate = useNavigate();

  const handleLogout = async () => {
    await logoutUser();
    navigate("/admin/login");
  };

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
      icon: Tags,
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

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-slate-50"
    >
      {/* Mobile Header */}

      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 lg:hidden">
        <button
          onClick={() => setSidebarOpen(true)}
          className="rounded-xl p-2 text-slate-600 hover:bg-slate-100"
        >
          <Menu size={24} />
        </button>

        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500 text-white">
            <GraduationCap size={20} />
          </div>

          <span className="font-black text-slate-800">
            لوحة التحكم
          </span>
        </div>

        <div className="w-10" />
      </header>

      {/* Overlay */}

      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}

      <aside
        className={`
          fixed right-0 top-0 z-50 flex h-screen w-72
          flex-col border-l border-slate-200 bg-white
          transition-transform duration-300
          lg:translate-x-0
          ${
            sidebarOpen
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >
        {/* Logo */}

        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-lg shadow-sky-100">
              <GraduationCap size={24} />
            </div>

            <div>
              <h1 className="font-black text-slate-800">
                منصة التعلم
              </h1>

              <p className="text-xs text-slate-400">
                لوحة التحكم
              </p>
            </div>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 lg:hidden"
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
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `
                  flex items-center gap-3 rounded-2xl px-4 py-3.5
                  text-sm font-bold transition
                  ${
                    isActive
                      ? "bg-sky-50 text-sky-500"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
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

        {/* Bottom */}

        <div className="border-t border-slate-100 p-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-sm font-bold text-red-500 transition hover:bg-red-50"
          >
            <LogOut size={20} />

            تسجيل الخروج
          </button>
        </div>
      </aside>

      {/* Main */}

      <main className="min-h-screen lg:mr-72">
        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;