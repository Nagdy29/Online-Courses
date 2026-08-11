import { useParams, Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  PlayCircle,
  Star,
  Users,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

const courses = [
  {
    id: "1",
    title: "تعلم تطوير المواقع من الصفر",
    description:
      "كورس شامل لتعلم تطوير المواقع من البداية حتى بناء مشاريع حقيقية. هتتعلم HTML و CSS و JavaScript بطريقة عملية وبسيطة.",
    category: "برمجة",
    price: 399,
    duration: "15 ساعة",
    rating: 4.9,
    students: 320,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200",
    lessons: [
      "مقدمة في تطوير المواقع",
      "HTML وبناء صفحات الويب",
      "CSS وتنسيق المواقع",
      "Responsive Design",
      "أساسيات JavaScript",
      "DOM والتعامل مع العناصر",
      "بناء مشروع كامل",
    ],
  },
  {
    id: "2",
    title: "JavaScript للمبتدئين",
    description:
      "تعلم JavaScript من الصفر وبطريقة عملية مع تطبيقات ومشاريع حقيقية.",
    category: "برمجة",
    price: 299,
    duration: "12 ساعة",
    rating: 4.8,
    students: 245,
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=1200",
    lessons: [
      "مقدمة JavaScript",
      "Variables",
      "Functions",
      "Arrays",
      "Objects",
      "DOM",
      "مشروع عملي",
    ],
  },
];

const WHATSAPP_NUMBER = "201000000000";

const CourseDetails = () => {
  const { id } = useParams();

  const course =
    courses.find((item) => item.id === id) || courses[0];

  const whatsappMessage = encodeURIComponent(
    `السلام عليكم، أريد الاشتراك في كورس: ${course.title}\nالسعر: ${course.price} جنيه`
  );

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50">
      {/* Top */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-sky-500"
          >
            <ArrowRight size={17} />
            العودة للكورسات
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Image */}
            <div className="overflow-hidden rounded-[2rem] shadow-xl">
              <img
                src={course.image}
                alt={course.title}
                className="h-full min-h-[320px] w-full object-cover"
              />
            </div>

            {/* Info */}
            <div className="flex flex-col justify-center">
              <span className="w-fit rounded-full bg-sky-50 px-4 py-2 text-xs font-bold text-sky-500">
                {course.category}
              </span>

              <h1 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                {course.title}
              </h1>

              <p className="mt-5 leading-8 text-slate-500">
                {course.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-600">
                  <Star
                    size={18}
                    fill="currentColor"
                    className="text-amber-500"
                  />
                  {course.rating}
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Users size={18} />
                  {course.students} طالب
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Clock size={18} />
                  {course.duration}
                </div>
              </div>

              <div className="mt-8 flex items-end justify-between rounded-2xl bg-slate-50 p-5">
                <div>
                  <p className="text-sm text-slate-400">
                    سعر الكورس
                  </p>

                  <p className="mt-1 text-3xl font-black text-sky-500">
                    {course.price} جنيه
                  </p>
                </div>

                <ShieldCheck
                  size={32}
                  className="text-emerald-500"
                />
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 flex items-center justify-center gap-3 rounded-2xl bg-emerald-500 py-4 font-black text-white shadow-lg shadow-emerald-100 transition hover:bg-emerald-600"
              >
                <MessageCircle size={21} />
                اطلب الكورس عبر WhatsApp
              </a>

              <p className="mt-3 text-center text-xs text-slate-400">
                بعد التواصل سيتم تأكيد الدفع وإرسال رابط الكورس.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_0.7fr]">
          <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-black text-slate-800">
              محتوى الكورس
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              المنهج اللي هتمشي عليه خطوة بخطوة.
            </p>

            <div className="mt-7 space-y-3">
              {course.lessons.map((lesson, index) => (
                <div
                  key={lesson}
                  className="flex items-center gap-4 rounded-2xl border border-slate-100 p-4 transition hover:border-sky-100 hover:bg-sky-50/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sm font-black text-sky-500">
                    {index + 1}
                  </div>

                  <span className="flex-1 text-sm font-bold text-slate-700">
                    {lesson}
                  </span>

                  <PlayCircle
                    size={20}
                    className="text-slate-300"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="h-fit rounded-3xl bg-slate-900 p-7 text-white">
            <h3 className="text-xl font-black">
              ماذا ستحصل عليه؟
            </h3>

            <div className="mt-6 space-y-5">
              {[
                "محتوى عملي ومنظم",
                "مشاريع تطبيقية",
                "الوصول للكورس بعد الدفع",
                "التعلم في أي وقت",
                "دعم ومساعدة",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-emerald-400"
                  />

                  <span className="text-sm text-slate-200">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetails;