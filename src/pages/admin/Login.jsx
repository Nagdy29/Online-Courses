import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // مؤقتًا
    navigate("/admin");
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-slate-50"
    >
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Branding */}
        <div className="relative hidden overflow-hidden bg-sky-500 lg:flex">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10" />
          <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-white/10" />

          <div className="relative z-10 flex w-full flex-col justify-center px-12 xl:px-24">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-sky-500 shadow-xl">
              <GraduationCap size={34} />
            </div>

            <h1 className="mt-8 text-5xl font-black leading-tight text-white">
              منصة الكورسات
            </h1>

            <p className="mt-5 max-w-lg text-lg leading-8 text-sky-50">
              لوحة تحكم متكاملة لإدارة الكورسات،
              المستخدمين والطلبات بكل سهولة.
            </p>
          </div>
        </div>

        {/* Login */}
        <div className="flex items-center justify-center p-5 sm:p-8">
          <div className="w-full max-w-md">
            {/* Logo mobile */}
            <div className="mb-8 text-center lg:hidden">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-lg shadow-sky-500/20">
                <GraduationCap size={32} />
              </div>

              <h1 className="mt-4 text-2xl font-black text-slate-800">
                منصة الكورسات
              </h1>
            </div>

            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-800">
                  تسجيل دخول الإدارة
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  أدخل بيانات حساب الإدارة للوصول إلى لوحة التحكم.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    البريد الإلكتروني
                  </label>

                  <div className="relative">
                    <Mail
                      size={19}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="email"
                      placeholder="admin@example.com"
                      required
                      className="
                        w-full rounded-2xl border border-slate-200
                        bg-slate-50 py-3.5 pr-12 pl-4
                        text-sm text-slate-800
                        outline-none transition
                        placeholder:text-slate-400
                        focus:border-sky-500
                        focus:bg-white
                        focus:ring-4
                        focus:ring-sky-500/10
                      "
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    كلمة المرور
                  </label>

                  <div className="relative">
                    <Lock
                      size={19}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      required
                      className="
                        w-full rounded-2xl border border-slate-200
                        bg-slate-50 py-3.5 pr-12 pl-12
                        text-sm text-slate-800
                        outline-none transition
                        placeholder:text-slate-400
                        focus:border-sky-500
                        focus:bg-white
                        focus:ring-4
                        focus:ring-sky-500/10
                      "
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      className="
                        absolute left-4 top-1/2
                        -translate-y-1/2
                        text-slate-400
                        hover:text-slate-600
                      "
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="
                    w-full rounded-2xl bg-sky-500
                    px-5 py-4 font-bold text-white
                    shadow-lg shadow-sky-500/20
                    transition
                    hover:bg-sky-600
                    active:scale-[0.98]
                  "
                >
                  تسجيل الدخول
                </button>
              </form>

              <div className="mt-6 text-center">
                <Link
                  to="/"
                  className="text-sm font-semibold text-slate-400 transition hover:text-sky-500"
                >
                  العودة للموقع الرئيسي
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;