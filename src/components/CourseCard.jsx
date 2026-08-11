import { Link } from "react-router-dom";
import { Clock, ArrowLeft, Star } from "lucide-react";

const CourseCard = ({ course }) => {
  return (
    <div
      dir="rtl"
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-video overflow-hidden bg-slate-100">
        <img
          src={
            course.image ||
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900"
          }
          alt={course.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {course.price === 0 && (
          <span className="absolute right-4 top-4 rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white">
            مجاني
          </span>
        )}
      </div>

      <div className="p-5">

        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-sky-500">
            {course.category || "تطوير مهارات"}
          </span>

          <div className="flex items-center gap-1 text-sm font-bold text-amber-500">
            <Star size={15} fill="currentColor" />
            {course.rating || "4.9"}
          </div>
        </div>

        <h3 className="mt-3 line-clamp-2 text-xl font-black text-slate-800">
          {course.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
          {course.description ||
            "كورس عملي يساعدك على تطوير مهاراتك والبدء في مجال جديد."}
        </p>

        <div className="mt-5 flex items-center justify-between">

          <div className="flex items-center gap-1 text-xs text-slate-400">
            <Clock size={15} />
            {course.duration || "10 ساعات"}
          </div>

          <span className="text-lg font-black text-sky-500">
            {course.price === 0
              ? "مجاني"
              : `${course.price || 299} جنيه`}
          </span>

        </div>

        <Link
          to={`/courses/${course.id}`}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 py-3.5 font-bold text-white transition hover:bg-sky-500"
        >
          عرض التفاصيل
          <ArrowLeft size={17} />
        </Link>

      </div>
    </div>
  );
};

export default CourseCard;