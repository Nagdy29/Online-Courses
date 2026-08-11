import { Link } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Users,
  Award,
} from "lucide-react";

const Home = () => {
  const courses = [
    {
      id: 1,
      title: "تعلم تطوير المواقع من الصفر",
      description: "ابدأ رحلتك في تطوير المواقع وتعلم الأساسيات خطوة بخطوة.",
      category: "Web Development",
      price: 399,
      duration: "15 ساعة",
      rating: "4.9",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
    },
    {
      id: 2,
      title: "أساسيات JavaScript",
      description: "تعلم JavaScript بطريقة عملية وابدأ في بناء مشاريع حقيقية.",
      category: "Programming",
      price: 299,
      duration: "12 ساعة",
      rating: "4.8",
      image:
        "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=900",
    },
    {
      id: 3,
      title: "تعلم UI UX Design",
      description: "تعلم تصميم واجهات المستخدم وتجربة المستخدم باحتراف.",
      category: "Design",
      price: 249,
      duration: "10 ساعات",
      rating: "4.9",
      image:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=900",
    },
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="overflow-hidden bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">

          <div>
            <span className="inline-flex rounded-full bg-sky-50 px-4 py-2 text-sm font-bold text-sky-500">
              🚀 ابدأ رحلة التعلم اليوم
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              اتعلم مهارات جديدة
              <span className="block text-sky-500">
                وابني مستقبلك
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-500 sm:text-lg">
              كورسات عملية ومحتوى تعليمي يساعدك على تطوير
              مهاراتك والوصول إلى أهدافك بطريقة بسيطة وعملية.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">

              <Link
                to="/courses"
                className="flex items-center justify-center gap-2 rounded-2xl bg-sky-500 px-7 py-4 font-bold text-white shadow-xl shadow-sky-100 transition hover:bg-sky-600"
              >
                تصفح الكورسات
                <ArrowLeft size={18} />
              </Link>

              <Link
                to="/about"
                className="rounded-2xl border border-slate-200 bg-white px-7 py-4 text-center font-bold text-slate-700 transition hover:border-sky-200 hover:text-sky-500"
              >
                اعرف أكثر عنا
              </Link>

            </div>

            <div className="mt-10 flex flex-wrap gap-6">

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500">
                  <CheckCircle2 size={20} />
                </div>

                <span className="text-sm font-bold text-slate-600">
                  محتوى عملي
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-500">
                  <Award size={20} />
                </div>

                <span className="text-sm font-bold text-slate-600">
                  تعلم باحتراف
                </span>
              </div>

            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200"
                alt="Learning"
                className="h-[420px] w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 right-5 rounded-2xl bg-white p-5 shadow-xl sm:right-10">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-500">
                  <Users size={23} />
                </div>

                <div>
                  <p className="text-xl font-black text-slate-800">
                    +1,000
                  </p>
                  <p className="text-xs text-slate-400">
                    طالب يتعلم معنا
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">

        <div className="grid gap-4 sm:grid-cols-3">

          <div className="rounded-3xl bg-white p-7 text-center shadow-sm">
            <BookOpen className="mx-auto text-sky-500" size={28} />
            <p className="mt-3 text-3xl font-black text-slate-800">
              +50
            </p>
            <p className="mt-1 text-sm text-slate-400">
              كورس
            </p>
          </div>

          <div className="rounded-3xl bg-white p-7 text-center shadow-sm">
            <Users className="mx-auto text-emerald-500" size={28} />
            <p className="mt-3 text-3xl font-black text-slate-800">
              +1K
            </p>
            <p className="mt-1 text-sm text-slate-400">
              طالب
            </p>
          </div>

          <div className="rounded-3xl bg-white p-7 text-center shadow-sm">
            <Award className="mx-auto text-violet-500" size={28} />
            <p className="mt-3 text-3xl font-black text-slate-800">
              4.9
            </p>
            <p className="mt-1 text-sm text-slate-400">
              تقييم المنصة
            </p>
          </div>

        </div>

      </section>

      {/* Courses */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        <div className="mb-8 flex items-end justify-between">

          <div>
            <span className="text-sm font-bold text-sky-500">
              تعلم معنا
            </span>

            <h2 className="mt-2 text-3xl font-black text-slate-800">
              أحدث الكورسات
            </h2>
          </div>

          <Link
            to="/courses"
            className="hidden items-center gap-2 text-sm font-bold text-sky-500 sm:flex"
          >
            مشاهدة الكل
            <ArrowLeft size={16} />
          </Link>

        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CoursePreview key={course.id} course={course} />
          ))}
        </div>

      </section>

    </div>
  );
};

const CoursePreview = ({ course }) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">

      <img
        src={course.image}
        alt={course.title}
        className="h-52 w-full object-cover"
      />

      <div className="p-5">
        <span className="text-xs font-bold text-sky-500">
          {course.category}
        </span>

        <h3 className="mt-2 text-xl font-black text-slate-800">
          {course.title}
        </h3>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-lg font-black text-sky-500">
            {course.price} جنيه
          </span>

          <Link
            to={`/courses/${course.id}`}
            className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-sky-500 hover:text-white"
          >
            التفاصيل
          </Link>
        </div>
      </div>

    </div>
  );
};

export default Home;