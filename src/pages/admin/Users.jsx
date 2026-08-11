import { useEffect, useState } from "react";

import {
  Search,
  Users as UsersIcon,
  Mail,
  Phone,
  Loader2,
  User,
} from "lucide-react";

import { getUsers } from "../../firebase/services";

const Users = () => {
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);

      const data = await getUsers();

      setUsers(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter((user) => {
    const value = `${user.name || ""} ${
      user.email || ""
    } ${user.phone || ""}`.toLowerCase();

    return value.includes(
      search.toLowerCase()
    );
  });

  return (
    <div>
      {/* Header */}

      <div className="mb-7">
        <p className="text-sm font-bold text-sky-500">
          إدارة الحسابات
        </p>

        <h1 className="mt-2 text-3xl font-black text-slate-900">
          المستخدمين
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          جميع الطلاب المسجلين في المنصة.
        </p>
      </div>

      {/* Search */}

      <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-4">
        <div className="relative">
          <Search
            size={20}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="ابحث بالاسم أو البريد أو الهاتف..."
            className="w-full rounded-2xl bg-slate-50 py-3.5 pe-12 ps-4 text-sm outline-none focus:bg-white focus:ring-4 focus:ring-sky-50"
          />
        </div>
      </div>

      {/* Users */}

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2
              size={35}
              className="animate-spin text-sky-500"
            />
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="py-20 text-center">
            <UsersIcon
              size={45}
              className="mx-auto text-slate-200"
            />

            <p className="mt-4 font-bold text-slate-500">
              لا يوجد مستخدمين
            </p>
          </div>
        ) : (
          <>
            {/* Desktop */}

            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-right">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50">
                    <th className="px-6 py-4 text-xs font-black text-slate-500">
                      المستخدم
                    </th>

                    <th className="px-6 py-4 text-xs font-black text-slate-500">
                      البريد الإلكتروني
                    </th>

                    <th className="px-6 py-4 text-xs font-black text-slate-500">
                      الهاتف
                    </th>

                    <th className="px-6 py-4 text-xs font-black text-slate-500">
                      الحالة
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b border-slate-100 last:border-0"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-sky-500">
                            <User size={20} />
                          </div>

                          <div>
                            <p className="text-sm font-black text-slate-700">
                              {user.name ||
                                "مستخدم"}
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              ID: {user.id.slice(0, 8)}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-5 text-sm text-slate-500">
                        {user.email || "-"}
                      </td>

                      <td className="px-6 py-5 text-sm text-slate-500">
                        {user.phone || "-"}
                      </td>

                      <td className="px-6 py-5">
                        <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-500">
                          نشط
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile */}

            <div className="divide-y divide-slate-100 md:hidden">
              {filteredUsers.map((user) => (
                <div
                  key={user.id}
                  className="p-5"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-sky-500">
                      <User size={21} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate font-black text-slate-700">
                        {user.name ||
                          "مستخدم"}
                      </p>

                      <p className="mt-1 truncate text-xs text-slate-400">
                        {user.email || "-"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <div className="rounded-2xl bg-slate-50 p-3">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Mail size={15} />

                        <span className="text-[10px] font-bold">
                          البريد
                        </span>
                      </div>

                      <p className="mt-1 truncate text-xs font-bold text-slate-600">
                        {user.email || "-"}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-slate-50 p-3">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Phone size={15} />

                        <span className="text-[10px] font-bold">
                          الهاتف
                        </span>
                      </div>

                      <p className="mt-1 truncate text-xs font-bold text-slate-600">
                        {user.phone || "-"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Users;