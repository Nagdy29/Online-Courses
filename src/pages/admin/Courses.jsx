import { useEffect, useState } from "react";

import {
  Plus,
  Search,
  Edit3,
  Trash2,
  X,
  BookOpen,
  Image as ImageIcon,
  Loader2,
  CheckCircle2,
  EyeOff,
} from "lucide-react";

import {
  getCourses,
  getCategories,
  addCourse,
  updateCourse,
  deleteCourse,
} from "../../firebase/services";

const emptyForm = {
  title: "",
  description: "",
  image: "",
  price: "",
  category: "",
  instructor: "",
  duration: "",
  lessons: "",
  courseLink: "",
  featured: false,
  active: true,
};

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);

      const [coursesData, categoriesData] =
        await Promise.all([
          getCourses(),
          getCategories(),
        ]);

      setCourses(coursesData);
      setCategories(categoriesData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCourses = courses.filter((course) =>
    `${course.title} ${course.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEditModal = (course) => {
    setEditingId(course.id);

    setForm({
      title: course.title || "",
      description: course.description || "",
      image: course.image || "",
      price: course.price || "",
      category: course.category || "",
      instructor: course.instructor || "",
      duration: course.duration || "",
      lessons: course.lessons || "",
      courseLink: course.courseLink || "",
      featured: course.featured || false,
      active: course.active !== false,
    });

    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.price) {
      alert("من فضلك اكتب اسم الكورس والسعر.");
      return;
    }

    try {
      setSaving(true);

      const courseData = {
        title: form.title.trim(),
        description: form.description.trim(),
        image: form.image.trim(),
        price: Number(form.price),
        category: form.category,
        instructor: form.instructor.trim(),
        duration: form.duration.trim(),
        lessons: form.lessons.trim(),
        courseLink: form.courseLink.trim(),
        featured: form.featured,
        active: form.active,
      };

      if (editingId) {
        await updateCourse(editingId, courseData);
      } else {
        await addCourse(courseData);
      }

      await loadData();

      setModalOpen(false);
      setForm(emptyForm);
      setEditingId(null);
    } catch (error) {
      console.error(error);
      alert("حصل خطأ أثناء حفظ الكورس.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "هل أنت متأكد من حذف هذا الكورس؟"
    );

    if (!confirmed) return;

    try {
      await deleteCourse(id);

      setCourses((prev) =>
        prev.filter((course) => course.id !== id)
      );
    } catch (error) {
      console.error(error);
      alert("حصل خطأ أثناء الحذف.");
    }
  };

  const toggleActive = async (course) => {
    try {
      await updateCourse(course.id, {
        active: !course.active,
      });

      setCourses((prev) =>
        prev.map((item) =>
          item.id === course.id
            ? {
                ...item,
                active: !course.active,
              }
            : item
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      {/* Header */}

      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold text-sky-500">
            إدارة المحتوى
          </p>

          <h1 className="mt-2 text-3xl font-black text-slate-900">
            الكورسات
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            أضف وعدل واحذف كورسات المنصة.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-2xl bg-sky-500 px-5 py-3.5 text-sm font-black text-white shadow-lg shadow-sky-100 transition hover:bg-sky-600"
        >
          <Plus size={19} />
          إضافة كورس
        </button>
      </div>

      {/* Search */}

      <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-4">
        <div className="relative">
          <Search
            size={20}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="ابحث عن كورس..."
            className="w-full rounded-2xl bg-slate-50 py-3.5 pe-12 ps-4 text-sm font-medium outline-none focus:bg-white focus:ring-4 focus:ring-sky-50"
          />
        </div>
      </div>

      {/* Courses */}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {loading ? (
          <div className="col-span-full flex justify-center py-20">
            <Loader2
              className="animate-spin text-sky-500"
              size={35}
            />
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="col-span-full rounded-3xl border border-slate-200 bg-white py-20 text-center">
            <BookOpen
              size={45}
              className="mx-auto text-slate-200"
            />

            <h3 className="mt-4 font-black text-slate-600">
              لا توجد كورسات
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              أضف أول كورس للمنصة.
            </p>

            <button
              onClick={openAddModal}
              className="mt-5 rounded-2xl bg-sky-500 px-5 py-3 text-sm font-bold text-white"
            >
              إضافة كورس
            </button>
          </div>
        ) : (
          filteredCourses.map((course) => (
            <div
              key={course.id}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
            >
              {/* Image */}

              <div className="relative aspect-video bg-slate-100">
                {course.image ? (
                  <img
                    src={course.image}
                    alt={course.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-slate-300">
                    <ImageIcon size={45} />
                  </div>
                )}

                <div className="absolute right-3 top-3 flex gap-2">
                  <span
                    className={`rounded-full px-3 py-1.5 text-[10px] font-black ${
                      course.active
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-700 text-white"
                    }`}
                  >
                    {course.active
                      ? "نشط"
                      : "متوقف"}
                  </span>

                  {course.featured && (
                    <span className="rounded-full bg-amber-400 px-3 py-1.5 text-[10px] font-black text-white">
                      مميز
                    </span>
                  )}
                </div>
              </div>

              {/* Body */}

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold text-sky-500">
                      {course.category ||
                        "بدون تصنيف"}
                    </span>

                    <h3 className="mt-2 line-clamp-2 text-lg font-black text-slate-800">
                      {course.title}
                    </h3>
                  </div>

                  <p className="shrink-0 text-lg font-black text-sky-500">
                    {course.price} ج
                  </p>
                </div>

                <p className="mt-3 line-clamp-2 text-xs leading-6 text-slate-400">
                  {course.description ||
                    "لا يوجد وصف"}
                </p>

                {/* Actions */}

                <div className="mt-5 grid grid-cols-3 gap-2">
                  <button
                    onClick={() =>
                      openEditModal(course)
                    }
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-sky-50 py-2.5 text-xs font-bold text-sky-500 hover:bg-sky-100"
                  >
                    <Edit3 size={15} />
                    تعديل
                  </button>

                  <button
                    onClick={() =>
                      toggleActive(course)
                    }
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-slate-50 py-2.5 text-xs font-bold text-slate-500 hover:bg-slate-100"
                  >
                    {course.active ? (
                      <>
                        <EyeOff size={15} />
                        إيقاف
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={15} />
                        تفعيل
                      </>
                    )}
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(course.id)
                    }
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-red-50 py-2.5 text-xs font-bold text-red-500 hover:bg-red-100"
                  >
                    <Trash2 size={15} />
                    حذف
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}

      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl">
            {/* Modal Header */}

            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">
              <div>
                <h2 className="text-xl font-black text-slate-800">
                  {editingId
                    ? "تعديل الكورس"
                    : "إضافة كورس جديد"}
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  أدخل بيانات الكورس بشكل صحيح.
                </p>
              </div>

              <button
                onClick={() =>
                  setModalOpen(false)
                }
                className="rounded-xl p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={21} />
              </button>
            </div>

            {/* Form */}

            <form
              onSubmit={handleSubmit}
              className="space-y-5 p-6"
            >
              {/* Title */}

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  اسم الكورس *
                </label>

                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="مثال: React من الصفر للاحتراف"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-50"
                />
              </div>

              {/* Description */}

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  وصف الكورس
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="اكتب وصف مختصر عن الكورس..."
                  className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-50"
                />
              </div>

              {/* Grid */}

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Price */}

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    السعر *
                  </label>

                  <input
                    name="price"
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="399"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-50"
                  />
                </div>

                {/* Category */}

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    التصنيف
                  </label>

                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-50"
                  >
                    <option value="">
                      اختر التصنيف
                    </option>

                    {categories.map(
                      (category) => (
                        <option
                          key={category.id}
                          value={category.title}
                        >
                          {category.title}
                        </option>
                      )
                    )}
                  </select>
                </div>

                {/* Instructor */}

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    المدرب
                  </label>

                  <input
                    name="instructor"
                    value={form.instructor}
                    onChange={handleChange}
                    placeholder="اسم المدرب"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-50"
                  />
                </div>

                {/* Duration */}

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    مدة الكورس
                  </label>

                  <input
                    name="duration"
                    value={form.duration}
                    onChange={handleChange}
                    placeholder="15 ساعة"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-50"
                  />
                </div>
              </div>

              {/* Image */}

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  رابط صورة الكورس
                </label>

                <input
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-50"
                />
              </div>

              {/* Course Link */}

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  رابط الكورس بعد الدفع
                </label>

                <input
                  name="courseLink"
                  value={form.courseLink}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-50"
                />

                <p className="mt-2 text-xs text-slate-400">
                  الرابط ده مش هيظهر للمستخدم إلا بعد
                  تأكيد الدفع.
                </p>
              </div>

              {/* Lessons */}

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  محتوى الكورس
                </label>

                <textarea
                  name="lessons"
                  value={form.lessons}
                  onChange={handleChange}
                  rows="5"
                  placeholder={`مقدمة في الكورس
HTML
CSS
JavaScript
مشروع عملي`}
                  className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-50"
                />

                <p className="mt-2 text-xs text-slate-400">
                  اكتب كل درس في سطر منفصل.
                </p>
              </div>

              {/* Checkboxes */}

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="flex cursor-pointer items-center gap-3 rounded-2xl bg-slate-50 p-4">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={form.featured}
                    onChange={handleChange}
                    className="h-5 w-5 accent-sky-500"
                  />

                  <div>
                    <p className="text-sm font-bold text-slate-700">
                      كورس مميز
                    </p>

                    <p className="text-xs text-slate-400">
                      يظهر في الكورسات المميزة
                    </p>
                  </div>
                </label>

                <label className="flex cursor-pointer items-center gap-3 rounded-2xl bg-slate-50 p-4">
                  <input
                    type="checkbox"
                    name="active"
                    checked={form.active}
                    onChange={handleChange}
                    className="h-5 w-5 accent-sky-500"
                  />

                  <div>
                    <p className="text-sm font-bold text-slate-700">
                      الكورس نشط
                    </p>

                    <p className="text-xs text-slate-400">
                      يظهر للمستخدمين
                    </p>
                  </div>
                </label>
              </div>

              {/* Buttons */}

              <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() =>
                    setModalOpen(false)
                  }
                  className="flex-1 rounded-2xl bg-slate-100 py-4 text-sm font-bold text-slate-600 hover:bg-slate-200"
                >
                  إلغاء
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-sky-500 py-4 text-sm font-black text-white shadow-lg shadow-sky-100 hover:bg-sky-600 disabled:opacity-60"
                >
                  {saving ? (
                    <>
                      <Loader2
                        size={18}
                        className="animate-spin"
                      />

                      جاري الحفظ...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={18} />

                      {editingId
                        ? "حفظ التعديلات"
                        : "إضافة الكورس"}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Courses;