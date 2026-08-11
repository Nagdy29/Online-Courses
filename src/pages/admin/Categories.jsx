import { useEffect, useState } from "react";

import {
  Plus,
  Search,
  Edit3,
  Trash2,
  X,
  Tags,
  Loader2,
  CheckCircle2,
} from "lucide-react";

import {
  getCategories,
  addCategory,
  updateCategory,
  deleteCategory,
} from "../../firebase/services";

const Categories = () => {
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");

  const [modalOpen, setModalOpen] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [title, setTitle] = useState("");

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);

      const data = await getCategories();

      setCategories(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCategories = categories.filter((category) =>
    category.title
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  const openAddModal = () => {
    setEditingId(null);
    setTitle("");
    setModalOpen(true);
  };

  const openEditModal = (category) => {
    setEditingId(category.id);
    setTitle(category.title || "");
    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;

    setModalOpen(false);
    setEditingId(null);
    setTitle("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("اكتب اسم التصنيف.");
      return;
    }

    try {
      setSaving(true);

      if (editingId) {
        await updateCategory(
          editingId,
          title.trim()
        );
      } else {
        await addCategory(title.trim());
      }

      await loadCategories();

      closeModal();
    } catch (error) {
      console.error(error);

      alert("حصل خطأ أثناء حفظ التصنيف.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "هل أنت متأكد من حذف التصنيف؟"
    );

    if (!confirmed) return;

    try {
      await deleteCategory(id);

      setCategories((prev) =>
        prev.filter(
          (category) => category.id !== id
        )
      );
    } catch (error) {
      console.error(error);

      alert("حصل خطأ أثناء الحذف.");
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
            التصنيفات
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            نظم الكورسات داخل تصنيفات سهلة للطلاب.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-2xl bg-sky-500 px-5 py-3.5 text-sm font-black text-white shadow-lg shadow-sky-100 transition hover:bg-sky-600"
        >
          <Plus size={19} />

          إضافة تصنيف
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
            placeholder="ابحث عن تصنيف..."
            className="w-full rounded-2xl bg-slate-50 py-3.5 pe-12 ps-4 text-sm font-medium outline-none transition focus:bg-white focus:ring-4 focus:ring-sky-50"
          />
        </div>
      </div>

      {/* Categories */}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {loading ? (
          <div className="col-span-full flex justify-center py-20">
            <Loader2
              size={35}
              className="animate-spin text-sky-500"
            />
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="col-span-full rounded-3xl border border-slate-200 bg-white py-20 text-center">
            <Tags
              size={45}
              className="mx-auto text-slate-200"
            />

            <h3 className="mt-4 font-black text-slate-600">
              لا توجد تصنيفات
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              أضف أول تصنيف للمنصة.
            </p>
          </div>
        ) : (
          filteredCategories.map((category) => (
            <div
              key={category.id}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-500">
                  <Tags size={22} />
                </div>

                <span className="rounded-full bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-400">
                  تصنيف
                </span>
              </div>

              <h3 className="mt-5 text-lg font-black text-slate-800">
                {category.title}
              </h3>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <button
                  onClick={() =>
                    openEditModal(category)
                  }
                  className="flex items-center justify-center gap-2 rounded-xl bg-sky-50 py-3 text-xs font-bold text-sky-500 hover:bg-sky-100"
                >
                  <Edit3 size={15} />
                  تعديل
                </button>

                <button
                  onClick={() =>
                    handleDelete(category.id)
                  }
                  className="flex items-center justify-center gap-2 rounded-xl bg-red-50 py-3 text-xs font-bold text-red-500 hover:bg-red-100"
                >
                  <Trash2 size={15} />
                  حذف
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}

      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md overflow-hidden rounded-[2rem] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-6">
              <div>
                <h2 className="text-xl font-black text-slate-800">
                  {editingId
                    ? "تعديل التصنيف"
                    : "إضافة تصنيف"}
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  اكتب اسم التصنيف.
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-xl p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-6"
            >
              <label className="mb-2 block text-sm font-bold text-slate-700">
                اسم التصنيف
              </label>

              <input
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
                autoFocus
                placeholder="مثال: برمجة"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-50"
              />

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 rounded-2xl bg-slate-100 py-3.5 text-sm font-bold text-slate-600"
                >
                  إلغاء
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-sky-500 py-3.5 text-sm font-black text-white disabled:opacity-60"
                >
                  {saving ? (
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />
                  ) : (
                    <CheckCircle2 size={18} />
                  )}

                  {editingId
                    ? "حفظ"
                    : "إضافة"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;