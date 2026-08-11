import { useState } from "react";

import {
  Settings as SettingsIcon,
  Save,
  Store,
  MessageCircle,
  Phone,
  Mail,
  Link as LinkIcon,
  CheckCircle2,
} from "lucide-react";

const Settings = () => {
  const [saved, setSaved] = useState(false);

  const [settings, setSettings] = useState({
    platformName: "منصة التعلم",
    description:
      "منصة تعليمية عربية لبيع الكورسات أونلاين.",
    whatsapp: "",
    phone: "",
    email: "",
    facebook: "",
    telegram: "",
  });

  const handleChange = (e) => {
    setSettings((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    /*
      هنربط الإعدادات بـ Firebase
      في الخطوة القادمة.
    */

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  return (
    <div>
      {/* Header */}

      <div className="mb-7">
        <p className="text-sm font-bold text-sky-500">
          إعدادات المنصة
        </p>

        <h1 className="mt-2 text-3xl font-black text-slate-900">
          الإعدادات
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          تحكم في بيانات المنصة وطرق التواصل.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid gap-6 xl:grid-cols-2"
      >
        {/* Platform */}

        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-sky-500">
              <Store size={21} />
            </div>

            <div>
              <h2 className="font-black text-slate-800">
                بيانات المنصة
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                المعلومات الأساسية
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            <Field
              label="اسم المنصة"
              name="platformName"
              value={settings.platformName}
              onChange={handleChange}
              placeholder="اسم المنصة"
            />

            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                وصف المنصة
              </label>

              <textarea
                name="description"
                value={settings.description}
                onChange={handleChange}
                rows="4"
                className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-50"
              />
            </div>
          </div>
        </section>

        {/* Contact */}

        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-500">
              <MessageCircle size={21} />
            </div>

            <div>
              <h2 className="font-black text-slate-800">
                التواصل
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                بيانات التواصل مع الطلاب
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            <Field
              label="WhatsApp"
              name="whatsapp"
              value={settings.whatsapp}
              onChange={handleChange}
              placeholder="201xxxxxxxxx"
              icon={MessageCircle}
            />

            <Field
              label="رقم الهاتف"
              name="phone"
              value={settings.phone}
              onChange={handleChange}
              placeholder="01xxxxxxxxx"
              icon={Phone}
            />

            <Field
              label="البريد الإلكتروني"
              name="email"
              value={settings.email}
              onChange={handleChange}
              placeholder="info@example.com"
              icon={Mail}
            />
          </div>
        </section>

        {/* Social */}

        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-50 text-violet-500">
              <LinkIcon size={21} />
            </div>

            <div>
              <h2 className="font-black text-slate-800">
                روابط التواصل الاجتماعي
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                روابط حسابات المنصة
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            <Field
              label="Facebook"
              name="facebook"
              value={settings.facebook}
              onChange={handleChange}
              placeholder="https://facebook.com/..."
            />

            <Field
              label="Telegram"
              name="telegram"
              value={settings.telegram}
              onChange={handleChange}
              placeholder="https://t.me/..."
            />
          </div>
        </section>

        {/* Save */}

        <section className="flex items-end rounded-3xl border border-slate-200 bg-white p-6">
          <div className="w-full">
            {saved && (
              <div className="mb-4 flex items-center gap-2 rounded-2xl bg-emerald-50 p-4 text-sm font-bold text-emerald-500">
                <CheckCircle2 size={19} />

                تم حفظ الإعدادات بنجاح
              </div>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-sky-500 py-4 text-sm font-black text-white shadow-lg shadow-sky-100 transition hover:bg-sky-600"
            >
              <Save size={19} />

              حفظ الإعدادات
            </button>
          </div>
        </section>
      </form>
    </div>
  );
};

const Field = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  icon: Icon,
}) => {
  return (
    <div>
      <label className="mb-2 block text-sm font-bold text-slate-700">
        {label}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={18}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
        )}

        <input
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full rounded-2xl border border-slate-200 bg-slate-50 py-3.5 text-sm outline-none focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-50 ${
            Icon
              ? "pe-12 ps-4"
              : "px-4"
          }`}
        />
      </div>
    </div>
  );
};

export default Settings;