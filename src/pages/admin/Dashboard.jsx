import { useEffect, useState } from "react";

import {
  BookOpen,
  Users,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  Clock,
  ArrowLeft,
} from "lucide-react";

import { Link } from "react-router-dom";

import {
  getCourses,
  getUsers,
  getOrders,
} from "../../firebase/services";

const Dashboard = () => {
  const [courses, setCourses] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const [
        coursesData,
        usersData,
        ordersData,
      ] = await Promise.all([
        getCourses(),
        getUsers(),
        getOrders(),
      ]);

      setCourses(coursesData);
      setUsers(usersData);
      setOrders(ordersData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const paidOrders = orders.filter(
    (order) =>
      order.paymentStatus === "paid" ||
      order.status === "paid"
  );

  const totalSales = paidOrders.reduce(
    (total, order) =>
      total + Number(order.price || 0),
    0
  );

  const stats = [
    {
      title: "إجمالي الكورسات",
      value: courses.length,
      icon: BookOpen,
      href: "/admin/courses",
    },
    {
      title: "إجمالي المستخدمين",
      value: users.length,
      icon: Users,
      href: "/admin/users",
    },
    {
      title: "إجمالي الطلبات",
      value: orders.length,
      icon: ShoppingCart,
      href: "/admin/orders",
    },
    {
      title: "إجمالي المبيعات",
      value: `${totalSales} ج`,
      icon: DollarSign,
      href: "/admin/orders",
    },
  ];

  return (
    <div>
      {/* Header */}

      <div className="mb-8">
        <p className="text-sm font-bold text-sky-500">
          لوحة التحكم
        </p>

        <h1 className="mt-2 text-3xl font-black text-slate-900">
          أهلاً بيك في لوحة التحكم 👋
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          تابع أداء المنصة وإدارة المحتوى والطلبات.
        </p>
      </div>

      {/* Stats */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Link
              key={stat.title}
              to={stat.href}
              className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-500">
                  <Icon size={23} />
                </div>

                <ArrowLeft
                  size={18}
                  className="text-slate-300 transition group-hover:-translate-x-1 group-hover:text-sky-500"
                />
              </div>

              <p className="mt-5 text-sm font-bold text-slate-400">
                {stat.title}
              </p>

              <p className="mt-1 text-2xl font-black text-slate-800">
                {loading ? "..." : stat.value}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Content */}

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        {/* Recent Orders */}

        <div className="rounded-3xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <div>
              <h2 className="font-black text-slate-800">
                آخر الطلبات
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                أحدث عمليات الشراء
              </p>
            </div>

            <ShoppingCart
              size={21}
              className="text-sky-500"
            />
          </div>

          <div className="divide-y divide-slate-100">
            {orders.slice(0, 5).map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between gap-4 p-5"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-slate-700">
                    {order.courseName || "كورس"}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {order.userName || "مستخدم"}
                  </p>
                </div>

                <div className="shrink-0 text-left">
                  <p className="font-black text-slate-700">
                    {order.price || 0} ج
                  </p>

                  <span
                    className={`
                      mt-1 inline-block rounded-full px-2.5 py-1
                      text-[10px] font-bold
                      ${
                        order.paymentStatus === "paid"
                          ? "bg-emerald-50 text-emerald-500"
                          : "bg-amber-50 text-amber-500"
                      }
                    `}
                  >
                    {order.paymentStatus === "paid"
                      ? "مدفوع"
                      : "في الانتظار"}
                  </span>
                </div>
              </div>
            ))}

            {orders.length === 0 && (
              <div className="p-10 text-center">
                <ShoppingCart
                  size={35}
                  className="mx-auto text-slate-200"
                />

                <p className="mt-3 text-sm font-bold text-slate-400">
                  لا توجد طلبات حتى الآن
                </p>
              </div>
            )}
          </div>

          {orders.length > 0 && (
            <div className="border-t border-slate-100 p-4">
              <Link
                to="/admin/orders"
                className="flex items-center justify-center gap-2 text-sm font-bold text-sky-500"
              >
                مشاهدة كل الطلبات
                <ArrowLeft size={16} />
              </Link>
            </div>
          )}
        </div>

        {/* Quick Actions */}

        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="font-black text-slate-800">
            اختصارات سريعة
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            إدارة المنصة بسرعة
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link
              to="/admin/courses"
              className="rounded-2xl bg-sky-50 p-5 transition hover:bg-sky-100"
            >
              <BookOpen
                size={24}
                className="text-sky-500"
              />

              <h3 className="mt-4 font-black text-slate-700">
                إضافة كورس
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                أضف كورس جديد للمنصة
              </p>
            </Link>

            <Link
              to="/admin/categories"
              className="rounded-2xl bg-violet-50 p-5 transition hover:bg-violet-100"
            >
              <TrendingUp
                size={24}
                className="text-violet-500"
              />

              <h3 className="mt-4 font-black text-slate-700">
                التصنيفات
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                إدارة تصنيفات الكورسات
              </p>
            </Link>

            <Link
              to="/admin/orders"
              className="rounded-2xl bg-amber-50 p-5 transition hover:bg-amber-100"
            >
              <Clock
                size={24}
                className="text-amber-500"
              />

              <h3 className="mt-4 font-black text-slate-700">
                الطلبات المعلقة
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                راجع طلبات الدفع
              </p>
            </Link>

            <Link
              to="/admin/users"
              className="rounded-2xl bg-emerald-50 p-5 transition hover:bg-emerald-100"
            >
              <Users
                size={24}
                className="text-emerald-500"
              />

              <h3 className="mt-4 font-black text-slate-700">
                المستخدمين
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                مشاهدة الطلاب
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;