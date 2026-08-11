import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

const Footer = () => {
  return (
    <footer
      dir="rtl"
      className="mt-20 border-t border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        <div className="grid gap-10 md:grid-cols-3">

          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500 text-white">
                <BookOpen size={22} />
              </div>

              <h2 className="text-xl font-black text-slate-800">
                أكاديميتنا
              </h2>
            </div>

            <p className="mt-4 max-w-sm leading-7 text-slate-500">
              منصة تعليمية تساعدك على تعلم المهارات المطلوبة
              وتطوير نفسك من خلال كورسات عملية ومميزة.
            </p>
          </div>

          <div>
            <h3 className="font-black text-slate-800">
              روابط مهمة
            </h3>

            <div className="mt-4 flex flex-col gap-3">
              <Link
                to="/"
                className="text-sm text-slate-500 hover:text-sky-500"
              >
                الرئيسية
              </Link>

              <Link
                to="/courses"
                className="text-sm text-slate-500 hover:text-sky-500"
              >
                الكورسات
              </Link>

              <Link
                to="/about"
                className="text-sm text-slate-500 hover:text-sky-500"
              >
                من نحن
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-black text-slate-800">
              ابدأ رحلتك
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              سجل حساب جديد وابدأ في تعلم مهارات جديدة.
            </p>

            <Link
              to="/register"
              className="mt-5 inline-flex rounded-xl bg-sky-500 px-5 py-3 text-sm font-bold text-white hover:bg-sky-600"
            >
              إنشاء حساب
            </Link>
          </div>

        </div>

        <div className="mt-10 border-t border-slate-100 pt-6 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} أكاديميتنا — جميع الحقوق محفوظة
        </div>

      </div>
    </footer>
  );
};

export default Footer;