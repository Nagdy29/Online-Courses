import { useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  BookOpen,
  Star,
  Clock,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";

const allCourses = [
  {
    id: 1,
    title: "تعلم تطوير المواقع من الصفر",
    description:
      "تعلم HTML و CSS و JavaScript وابني أول مشاريعك خطوة بخطوة.",
    category: "برمجة",
    price: 399,
    duration: "15 ساعة",
    rating: 4.9,
    students: 320,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000",
  },
  {
    id: 2,
    title: "JavaScript للمبتدئين",
    description:
      "ابدأ تعلم JavaScript بطريقة عملية مع مشاريع وتطبيقات حقيقية.",
    category: "برمجة",
    price: 299,
    duration: "12 ساعة",
    rating: 4.8,
    students: 245,
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=1000",
  },
  {
    id: 3,
    title: "React من البداية للاحتراف",
    description:
      "تعلم React وبناء تطبيقات حديثة باستخدام Components و Hooks.",
    category: "برمجة",
    price: 499,
    duration: "20 ساعة",
    rating: 4.9,
    students: 410,
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1000",
  },
  {
    id: 4,
    title: "UI UX Design",
    description:
      "تعلم تصميم واجهات المستخدم وتجربة المستخدم بطريقة عملية.",
    category: "تصميم",
    price: 249,
    duration: "10 ساعات",
    rating: 4.8,
    students: 180,
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1000",
  },
  {
    id: 5,
    title: "Figma للمصممين",
    description:
      "تعلم Figma وصمم واجهات احترافية لمواقع وتطبيقات.",
    category: "تصميم",
    price: 199,
    duration: "8 ساعات",
    rating: 4.7,
    students: 140,
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1000",
  },
  {
    id: 6,
    title: "التسويق الرقمي",
    description:
      "تعلم أساسيات التسويق الرقمي وإدارة الحملات الإعلانية.",
    category: "تسويق",
    price: 299,
    duration: "11 ساعة",
    rating: 4.8,
    students: 210,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000",
  },
];

const categories = ["الكل", "برمجة", "تصميم", "تسويق"];

const Courses = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("الكل");

  const filteredCourses = useMemo(() => {
    return allCourses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "الكل" || course.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <span className="text-sm font-bold text-sky-500">
            مكتبة التعلم
          </span>

          <h1 className="mt-3 text-4xl font-black text-slate-900">
            اكتشف الكورسات المناسبة لك
          </h1>

          <p className="mt-4 max-w-2xl leading-8 text-slate-500">
            اختار المجال اللي يناسبك وابدأ رحلة التعلم من خلال
            كورسات عملية ومحتوى مرتب.
          </p>

          {/* Search */}
          <div className="relative mt-8 max-w-3xl">
            <Search
              size={21}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث عن كورس..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pe-14 ps-5 text-sm font-medium outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-50"
            />
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <div className="ml-2 flex items-center gap-2 text-sm font-bold text-slate-500">
            <SlidersHorizontal size={18} />
            التصنيف:
          </div>

          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-xl px-5 py-2.5 text-sm font-bold transition ${
                category === item
                  ? "bg-sky-500 text-white shadow-lg shadow-sky-100"
                  : "bg-white text-slate-500 hover:bg-sky-50 hover:text-sky-500"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {/* Courses */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mb-7 flex items-center justify-between">
          <h2 className="text-2xl font-black text-slate-800">
            {category === "الكل" ? "كل الكورسات" : category}
          </h2>

          <span className="text-sm font-bold text-slate-400">
            {filteredCourses.length} كورس
          </span>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-sky-500 shadow-sm">
                    {course.category}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm font-bold text-amber-500">
                      <Star size={15} fill="currentColor" />
                      {course.rating}
                    </div>

                    <span className="text-xs text-slate-400">
                      {course.students} طالب
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-black text-slate-800">
                    {course.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
                    {course.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-xs text-slate-400">
                      <Clock size={15} />
                      {course.duration}
                    </div>

                    <span className="text-xl font-black text-sky-500">
                      {course.price} جنيه
                    </span>
                  </div>

                  <Link
                    to={`/courses/${course.id}`}
                    className="mt-5 flex items-center justify-center gap-2 rounded-2xl bg-slate-900 py-3.5 text-sm font-bold text-white transition hover:bg-sky-500"
                  >
                    مشاهدة التفاصيل
                    <ArrowLeft size={17} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-white py-20 text-center">
            <BookOpen
              size={45}
              className="mx-auto text-slate-300"
            />

            <h3 className="mt-5 text-xl font-black text-slate-700">
              مش لاقيين كورسات
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              جرب تغير كلمة البحث أو التصنيف.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Courses;