import { Link, NavLink } from "react-router-dom";
import {
  BookOpen,
  Menu,
  X,
  User,
} from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "الرئيسية", path: "/" },
    { name: "الكورسات", path: "/courses" },
    { name: "من نحن", path: "/about" },
  ];

  return (
    <header
      dir="rtl"
      className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-lg shadow-sky-100">
            <BookOpen size={22} />
          </div>

          <div>
            <h1 className="text-lg font-black text-slate-800">
              أكاديميتنا
            </h1>

            <p className="text-xs text-slate-400">
              اتعلم • طور • انجح
            </p>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-bold transition ${
                  isActive
                    ? "text-sky-500"
                    : "text-slate-500 hover:text-sky-500"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/login"
            className="rounded-xl px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-slate-100"
          >
            تسجيل الدخول
          </Link>

          <Link
            to="/register"
            className="flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-sky-100 transition hover:bg-sky-600"
          >
            <User size={17} />
            إنشاء حساب
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 md:hidden"
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-slate-100 bg-white px-4 py-5 md:hidden">
          <div className="flex flex-col gap-2">

            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 font-bold ${
                    isActive
                      ? "bg-sky-50 text-sky-500"
                      : "text-slate-600 hover:bg-slate-50"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-xl bg-slate-100 px-4 py-3 text-center font-bold text-slate-700"
            >
              تسجيل الدخول
            </Link>

            <Link
              to="/register"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-sky-500 px-4 py-3 text-center font-bold text-white"
            >
              إنشاء حساب
            </Link>

          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;