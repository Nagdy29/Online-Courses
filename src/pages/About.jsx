import { useEffect, useState } from "react";

import {
  Award,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  PlayCircle,
  Rocket,
  ShieldCheck,
  Star,
  Users,
  ArrowLeft,
  Quote,
} from "lucide-react";

/* =========================
   Animated Counter
========================= */

const Counter = ({ end, suffix = "", label, icon: Icon }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;

    const duration = 1800;
    const increment = end / (duration / 20);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        start = end;
        clearInterval(timer);
      }

      setCount(Math.floor(start));
    }, 20);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <div className="group rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-sky-500 transition group-hover:bg-sky-500 group-hover:text-white">
        <Icon size={25} />
      </div>

      <div className="mt-5 text-center">
        <div className="text-3xl font-black text-slate-800">
          {count}
          {suffix}
        </div>

        <p className="mt-2 text-sm font-bold text-slate-400">
          {label}
        </p>
      </div>
    </div>
  );
};

/* =========================
   Teachers
========================= */

const teachers = [
  {
    name: "أحمد محمد",
    role: "مدرس برمجة وتطوير ويب",
    description:
      "متخصص في تطوير تطبيقات الويب وتبسيط البرمجة للطلاب بطريقة عملية.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600",
    rating: "4.9",
  },
  {
    name: "محمد علي",
    role: "مدرس Front-End",
    description:
      "يساعد الطلاب على بناء مشاريع حقيقية باستخدام React وأحدث تقنيات الويب.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
    rating: "4.8",
  },
  {
    name: "سارة أحمد",
    role: "مدرسة تصميم UI/UX",
    description:
      "متخصصة في تصميم واجهات المستخدم وتجربة المستخدم وبناء تصميمات عصرية.",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600",
    rating: "4.9",
  },
];

/* =========================
   Features
========================= */

const features = [
  {
    icon: GraduationCap,
    title: "تعلم على إيد مدرسين محترفين",
    text: "مدرسين بخبرة عملية هدفهم إنك تفهم وتطبق، مش تحفظ وخلاص.",
  },
  {
    icon: Rocket,
    title: "تطبيق عملي",
    text: "كل كورس معمول بحيث تخرج منه بمعلومات ومهارات تقدر تستخدمها.",
  },
  {
    icon: BookOpen,
    title: "محتوى مرتب",
    text: "الدروس منظمة من الأساسيات لحد المستوى المتقدم بشكل بسيط.",
  },
  {
    icon: ShieldCheck,
    title: "تجربة آمنة",
    text: "حسابك وكورساتك محفوظين وتقدر ترجع لهم في أي وقت.",
  },
  {
    icon: Award,
    title: "شهادة إتمام",
    text: "بعد إنهاء الكورس تقدر تحصل على شهادة إتمام تساعدك في رحلتك.",
  },
  {
    icon: Users,
    title: "مجتمع من الطلاب",
    text: "اتعلم مع ناس عندها نفس هدفك وشارك تجربتك وأسئلتك.",
  },
];

/* =========================
   Reviews
========================= */

const reviews = [
  {
    name: "محمود حسن",
    role: "طالب",
    text: "المحتوى منظم جدًا والشرح بسيط، وأكتر حاجة عجبتني إن كل حاجة عملية.",
  },
  {
    name: "نور أحمد",
    role: "طالبة",
    text: "المنصة مريحة جدًا في الاستخدام والكورسات مفيدة فعلًا.",
  },
  {
    name: "عمر خالد",
    role: "طالب",
    text: "بدأت من الصفر وقدرت أعمل أول مشروع ليا بعد الكورس.",
  },
];

const About = () => {
  return (
    <main
      dir="rtl"
      className="min-h-screen overflow-hidden bg-slate-50 text-slate-800"
    >
      {/* =========================================
          HERO
      ========================================= */}

      <section className="relative overflow-hidden bg-white">
        {/* Background decorations */}

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-sky-100 blur-3xl" />

        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            {/* Text */}

            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-4 py-2 text-sm font-black text-sky-500">
                <span className="h-2 w-2 animate-pulse rounded-full bg-sky-500" />

                منصتك للتعلم والتطور
              </div>

              <h1 className="max-w-3xl text-4xl font-black leading-[1.2] text-slate-900 sm:text-5xl lg:text-6xl">
                اتعلم مهارة جديدة
                <span className="block text-sky-500">
                  وابني مستقبلك بنفسك.
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-base font-medium leading-8 text-slate-500 sm:text-lg">
                إحنا بنبني تجربة تعليمية بسيطة وعملية تساعدك
                تتعلم المهارات اللي السوق محتاجها، من خلال
                كورسات مرتبة ومدرسين عندهم خبرة حقيقية.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="/courses"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-500 px-7 py-4 text-sm font-black text-white shadow-xl shadow-sky-100 transition hover:-translate-y-1 hover:bg-sky-600"
                >
                  <PlayCircle size={19} />

                  استكشف الكورسات
                </a>

                <a
                  href="#why-us"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-7 py-4 text-sm font-black text-slate-600 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-500"
                >
                  اعرف أكتر عنا

                  <ArrowLeft size={18} />
                </a>
              </div>

              {/* Small trust */}

              <div className="mt-8 flex flex-wrap items-center gap-5 text-sm font-bold text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    size={17}
                    className="text-emerald-500"
                  />

                  محتوى عملي
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2
                    size={17}
                    className="text-emerald-500"
                  />

                  مدرسين محترفين
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2
                    size={17}
                    className="text-emerald-500"
                  />

                  تعلم في أي وقت
                </div>
              </div>
            </div>

            {/* Hero Visual */}

            <div className="relative">
              <div className="relative mx-auto max-w-xl">
                {/* Main card */}

                <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-100 bg-white p-4 shadow-2xl shadow-slate-200/70">
                  <div className="relative overflow-hidden rounded-[2rem]">
                    <img
                      src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200"
                      alt="طلاب يتعلمون"
                      className="h-[360px] w-full object-cover sm:h-[430px]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />

                    <div className="absolute bottom-6 right-6 left-6">
                      <div className="rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur-xl">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs font-bold text-white/70">
                              رحلتك التعليمية
                            </p>

                            <p className="mt-1 text-lg font-black text-white">
                              ابدأ من هنا 🚀
                            </p>
                          </div>

                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-sky-500">
                            <Rocket size={22} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating card */}

                <div className="absolute -bottom-6 -left-3 rounded-3xl border border-slate-100 bg-white p-4 shadow-xl sm:-left-8">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-500">
                      <Star
                        size={21}
                        fill="currentColor"
                      />
                    </div>

                    <div>
                      <p className="text-sm font-black text-slate-700">
                        4.9 / 5
                      </p>

                      <p className="text-[11px] font-bold text-slate-400">
                        تقييم الطلاب
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating students */}

                <div className="absolute -right-3 top-8 rounded-3xl border border-slate-100 bg-white p-4 shadow-xl sm:-right-8">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-3 space-x-reverse">
                      {[
                        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
                        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
                        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
                      ].map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt=""
                          className="h-9 w-9 rounded-full border-2 border-white object-cover"
                        />
                      ))}
                    </div>

                    <div>
                      <p className="text-sm font-black text-slate-700">
                        +5K
                      </p>

                      <p className="text-[11px] font-bold text-slate-400">
                        طالب
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          MOVING STRIP
      ========================================= */}

      <section className="overflow-hidden border-y border-slate-100 bg-white py-5">
        <div className="animate-marquee flex min-w-max items-center gap-10 whitespace-nowrap">
          {[
            "تعلم",
            "طور مهاراتك",
            "ابني مستقبلك",
            "تعلم من الخبراء",
            "مشاريع حقيقية",
            "ابدأ الآن",
            "تعلم",
            "طور مهاراتك",
            "ابني مستقبلك",
            "تعلم من الخبراء",
            "مشاريع حقيقية",
            "ابدأ الآن",
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-10"
            >
              <span className="text-sm font-black text-slate-400">
                {item}
              </span>

              <span className="h-2 w-2 rounded-full bg-sky-400" />
            </div>
          ))}
        </div>
      </section>

      {/* =========================================
          STATS
      ========================================= */}

      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 text-center">
            <span className="text-sm font-black text-sky-500">
              أرقام بتتكلم عننا
            </span>

            <h2 className="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">
              بنكبر مع كل طالب جديد
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm font-medium leading-7 text-slate-400">
              هدفنا مش مجرد إننا نقدم كورسات، هدفنا نبني
              مجتمع تعليمي يساعد كل شخص يوصل لهدفه.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Counter
              end={5000}
              suffix="+"
              label="طالب مسجل"
              icon={Users}
            />

            <Counter
              end={50}
              suffix="+"
              label="كورس تعليمي"
              icon={BookOpen}
            />

            <Counter
              end={20}
              suffix="+"
              label="مدرس محترف"
              icon={GraduationCap}
            />

            <Counter
              end={98}
              suffix="%"
              label="رضا الطلاب"
              icon={Award}
            />
          </div>
        </div>
      </section>

      {/* =========================================
          WHY US
      ========================================= */}

      <section
        id="why-us"
        className="bg-white py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            {/* Title */}

            <div>
              <span className="text-sm font-black text-sky-500">
                ليه إحنا؟
              </span>

              <h2 className="mt-3 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                مش بنبيعلك كورس...
                <span className="block text-sky-500">
                  إحنا بنساعدك تتعلم.
                </span>
              </h2>

              <p className="mt-6 text-sm font-medium leading-8 text-slate-500">
                صممنا المنصة علشان تكون بسيطة وسهلة، وفي نفس
                الوقت تقدم محتوى قوي يخليك تقدر تطبق اللي
                بتتعلمه على أرض الواقع.
              </p>

              <div className="mt-7 rounded-3xl bg-sky-50 p-5">
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-500 text-white">
                    <Rocket size={20} />
                  </div>

                  <div>
                    <h3 className="font-black text-slate-800">
                      ابدأ رحلتك النهارده
                    </h3>

                    <p className="mt-1 text-xs font-medium leading-6 text-slate-500">
                      اختار الكورس المناسب ليك وابدأ خطوة
                      جديدة في مستقبلك.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Features */}

            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={index}
                    className="group rounded-3xl border border-slate-100 bg-slate-50 p-5 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-sky-500 shadow-sm transition group-hover:bg-sky-500 group-hover:text-white">
                      <Icon size={22} />
                    </div>

                    <h3 className="mt-5 text-base font-black text-slate-800">
                      {feature.title}
                    </h3>

                    <p className="mt-2 text-xs font-medium leading-6 text-slate-400">
                      {feature.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          TEACHERS
      ========================================= */}

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 text-center">
            <span className="text-sm font-black text-sky-500">
              مدرسينا
            </span>

            <h2 className="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">
              اتعلم من ناس فاهمة
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm font-medium leading-7 text-slate-400">
              اخترنا مدرسين عندهم خبرة عملية، علشان المعلومة
              توصلك بطريقة سهلة وقابلة للتطبيق.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {teachers.map((teacher, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={teacher.image}
                    alt={teacher.name}
                    className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />

                  <div className="absolute bottom-4 right-4 left-4 flex items-end justify-between">
                    <div>
                      <p className="text-lg font-black text-white">
                        {teacher.name}
                      </p>

                      <p className="mt-1 text-xs font-bold text-white/70">
                        {teacher.role}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 rounded-xl bg-white px-2.5 py-2 text-xs font-black text-slate-700">
                      <Star
                        size={14}
                        className="text-amber-400"
                        fill="currentColor"
                      />

                      {teacher.rating}
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-sm font-medium leading-7 text-slate-400">
                    {teacher.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs font-bold text-emerald-500">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />

                      مدرس موثوق
                    </span>

                    <span className="text-xs font-black text-sky-500">
                      مدرس محترف
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          REVIEWS
      ========================================= */}

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 text-center">
            <span className="text-sm font-black text-sky-500">
              آراء الطلاب
            </span>

            <h2 className="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">
              الطلاب بيقولوا إيه؟
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="relative rounded-[2rem] border border-slate-100 bg-slate-50 p-6"
              >
                <div className="absolute right-6 top-5 text-sky-100">
                  <Quote
                    size={42}
                    fill="currentColor"
                  />
                </div>

                <div className="relative">
                  <div className="flex gap-1 text-amber-400">
                    {[1, 2, 3, 4, 5].map(
                      (star) => (
                        <Star
                          key={star}
                          size={15}
                          fill="currentColor"
                        />
                      )
                    )}
                  </div>

                  <p className="mt-5 text-sm font-medium leading-8 text-slate-500">
                    "{review.text}"
                  </p>

                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500 text-sm font-black text-white">
                      {review.name.charAt(0)}
                    </div>

                    <div>
                      <p className="text-sm font-black text-slate-700">
                        {review.name}
                      </p>

                      <p className="mt-1 text-xs font-bold text-slate-400">
                        {review.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          CTA
      ========================================= */}

      <section className="px-5 py-16 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-sky-500 px-6 py-14 text-center shadow-2xl shadow-sky-100 sm:px-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />

          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-white/10" />

          <div className="relative">
            <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-xs font-black text-white">
              مستعد تبدأ؟
            </span>

            <h2 className="mt-5 text-3xl font-black text-white sm:text-4xl">
              مستقبلك بيبدأ بخطوة.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm font-medium leading-7 text-white/80">
              اختار الكورس المناسب ليك وابدأ رحلة التعلم
              والتطوير من النهارده.
            </p>

            <a
              href="/courses"
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-black text-sky-500 shadow-xl transition hover:-translate-y-1"
            >
              شوف الكورسات

              <ArrowLeft size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* =========================================
          CSS Animation
      ========================================= */}

      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </main>
  );
};

export default About;