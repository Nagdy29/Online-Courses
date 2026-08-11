import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  LogOut,
  BookOpen,
  Clock,
  ArrowLeft,
  Loader2,
  ShoppingBag,
} from "lucide-react";

import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/config";
import { logoutUser } from "../firebase/auth";

const Profile = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const handleLogout = async () => {
    await logoutUser();
    navigate("/");
  };

  if (loading) {
    return (
      <div
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-slate-50"
      >
        <Loader2
          className="animate-spin text-sky-500"
          size={35}
        />
      </div>
    );
  }

  if (!user) {
    return (
      <div
        dir="rtl"
        className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4"
      >
        <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 text-sky-500">
            <User size={30} />
          </div>

          <h1 className="mt-5 text-2xl font-black text-slate-800">
            سجل دخولك الأول
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            لازم تسجل دخول علشان تقدر تشوف حسابك والكورسات
            الخاصة بيك.
          </p>

          <Link
            to="/login"
            className="mt-6 flex items-center justify-center gap-2 rounded-2xl bg-sky-500 py-4 font-bold text-white hover:bg-sky-600"
          >
            تسجيل الدخول
            <ArrowLeft size={18} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50">
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <span className="text-sm font-bold text-sky-500">
            حسابي
          </span>

          <h1 className="mt-2 text-3xl font-black text-slate-800">
            أهلاً {user.displayName || "بيك"} 👋
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-7 lg:grid-cols-[0.7fr_1.3fr]">
          {/* Profile Card */}
          <div className="h-fit rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-sky-50 text-sky-500">
              <User size={42} />
            </div>

            <h2 className="mt-5 text-center text-xl font-black text-slate-800">
              {user.displayName || "مستخدم"}
            </h2>

            <div className="mt-7 space-y-4">
              <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                <Mail
                  size={19}
                  className="text-sky-500"
                />

                <div>
                  <p className="text-xs text-slate-400">
                    البريد الإلكتروني
                  </p>

                  <p className="mt-1 break-all text-sm font-bold text-slate-700">
                    {user.email}
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl border border-red-100 bg-red-50 py-3.5 font-bold text-red-500 transition hover:bg-red-100"
            >
              <LogOut size={18} />
              تسجيل الخروج
            </button>
          </div>

          {/* Courses */}
          <div>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-slate-800">
                  كورساتي
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  الكورسات اللي اشتريتـها.
                </p>
              </div>

              <ShoppingBag
                size={25}
                className="text-sky-500"
              />
            </div>

            {/* مؤقتًا */}
            <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 text-slate-400">
                <BookOpen size={30} />
              </div>

              <h3 className="mt-5 text-xl font-black text-slate-700">
                لسه مفيش كورسات
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-400">
                لما تشتري أول كورس ويتم تأكيد الدفع، الكورس
                هيظهر هنا تلقائيًا.
              </p>

              <Link
                to="/courses"
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-sky-500 px-6 py-3.5 font-bold text-white hover:bg-sky-600"
              >
                تصفح الكورسات
                <ArrowLeft size={17} />
              </Link>
            </div>

            {/* لما نربط Firestore هنستبدل الجزء ده بالكورسات */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profile;