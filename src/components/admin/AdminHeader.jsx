import { Menu, Bell } from "lucide-react";

const AdminHeader = ({ onMenuClick }) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Mobile Menu */}
        <button
          onClick={onMenuClick}
          className="
            rounded-2xl border border-slate-200
            bg-white p-2.5 text-slate-600
            shadow-sm transition
            hover:bg-slate-50
            lg:hidden
          "
        >
          <Menu size={22} />
        </button>

        {/* Welcome */}
        <div className="mr-3 lg:mr-0">
          <h2 className="text-lg font-bold text-slate-800">
            لوحة التحكم 👋
          </h2>

          <p className="hidden text-sm text-slate-400 sm:block">
            أهلاً بك، يمكنك إدارة منصتك من هنا
          </p>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <button
            className="
              relative rounded-2xl border border-slate-200
              bg-white p-3 text-slate-500
              transition hover:bg-slate-50
            "
          >
            <Bell size={20} />

            <span
              className="
                absolute right-2 top-2 h-2 w-2
                rounded-full bg-red-500
              "
            />
          </button>

          <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-sky-100 font-bold text-sky-600 sm:flex">
            A
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;