import { useEffect, useState } from "react";

import {
  Search,
  ShoppingCart,
  CheckCircle2,
  Clock,
  XCircle,
  Loader2,
  Eye,
  X,
} from "lucide-react";

import {
  getOrders,
  updateOrder,
} from "../../firebase/services";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [selectedOrder, setSelectedOrder] =
    useState(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);

      const data = await getOrders();

      setOrders(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = orders.filter((order) => {
    const value = `
      ${order.userName || ""}
      ${order.userPhone || ""}
      ${order.courseName || ""}
    `.toLowerCase();

    return value.includes(
      search.toLowerCase()
    );
  });

  const confirmPayment = async (order) => {
    const confirmed = window.confirm(
      "هل أنت متأكد أن الدفع تم بالفعل؟"
    );

    if (!confirmed) return;

    try {
      await updateOrder(order.id, {
        paymentStatus: "paid",
        status: "completed",
        courseAccess: true,
      });

      setOrders((prev) =>
        prev.map((item) =>
          item.id === order.id
            ? {
                ...item,
                paymentStatus: "paid",
                status: "completed",
                courseAccess: true,
              }
            : item
        )
      );
    } catch (error) {
      console.error(error);

      alert("حصل خطأ أثناء تأكيد الدفع.");
    }
  };

  const rejectOrder = async (order) => {
    const confirmed = window.confirm(
      "هل تريد رفض هذا الطلب؟"
    );

    if (!confirmed) return;

    try {
      await updateOrder(order.id, {
        paymentStatus: "rejected",
        status: "rejected",
        courseAccess: false,
      });

      setOrders((prev) =>
        prev.map((item) =>
          item.id === order.id
            ? {
                ...item,
                paymentStatus: "rejected",
                status: "rejected",
                courseAccess: false,
              }
            : item
        )
      );
    } catch (error) {
      console.error(error);

      alert("حصل خطأ أثناء رفض الطلب.");
    }
  };

  const getStatus = (status) => {
    if (status === "paid") {
      return {
        text: "مدفوع",
        className:
          "bg-emerald-50 text-emerald-500",
        icon: CheckCircle2,
      };
    }

    if (status === "rejected") {
      return {
        text: "مرفوض",
        className: "bg-red-50 text-red-500",
        icon: XCircle,
      };
    }

    return {
      text: "في انتظار الدفع",
      className: "bg-amber-50 text-amber-500",
      icon: Clock,
    };
  };

  return (
    <div>
      {/* Header */}

      <div className="mb-7">
        <p className="text-sm font-bold text-sky-500">
          المبيعات
        </p>

        <h1 className="mt-2 text-3xl font-black text-slate-900">
          الطلبات
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          راجع طلبات الطلاب وقم بتأكيد عمليات الدفع.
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
            placeholder="ابحث باسم الطالب أو الكورس أو الهاتف..."
            className="w-full rounded-2xl bg-slate-50 py-3.5 pe-12 ps-4 text-sm outline-none focus:bg-white focus:ring-4 focus:ring-sky-50"
          />
        </div>
      </div>

      {/* Orders */}

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2
              size={35}
              className="animate-spin text-sky-500"
            />
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="py-20 text-center">
            <ShoppingCart
              size={45}
              className="mx-auto text-slate-200"
            />

            <p className="mt-4 font-bold text-slate-500">
              لا توجد طلبات
            </p>
          </div>
        ) : (
          <>
            {/* Desktop */}

            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full text-right">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50">
                    <th className="px-6 py-4 text-xs font-black text-slate-500">
                      الطالب
                    </th>

                    <th className="px-6 py-4 text-xs font-black text-slate-500">
                      الكورس
                    </th>

                    <th className="px-6 py-4 text-xs font-black text-slate-500">
                      السعر
                    </th>

                    <th className="px-6 py-4 text-xs font-black text-slate-500">
                      الدفع
                    </th>

                    <th className="px-6 py-4 text-xs font-black text-slate-500">
                      الإجراءات
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredOrders.map((order) => {
                    const status = getStatus(
                      order.paymentStatus
                    );

                    const StatusIcon =
                      status.icon;

                    return (
                      <tr
                        key={order.id}
                        className="border-b border-slate-100 last:border-0"
                      >
                        <td className="px-6 py-5">
                          <p className="font-black text-slate-700">
                            {order.userName ||
                              "مستخدم"}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            {order.userPhone ||
                              "-"}
                          </p>
                        </td>

                        <td className="px-6 py-5">
                          <p className="max-w-[220px] truncate text-sm font-bold text-slate-600">
                            {order.courseName ||
                              "كورس"}
                          </p>
                        </td>

                        <td className="px-6 py-5">
                          <p className="font-black text-sky-500">
                            {order.price || 0} ج
                          </p>
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${status.className}`}
                          >
                            <StatusIcon size={14} />

                            {status.text}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                setSelectedOrder(
                                  order
                                )
                              }
                              className="rounded-xl bg-slate-50 p-2.5 text-slate-500 hover:bg-slate-100"
                              title="التفاصيل"
                            >
                              <Eye size={17} />
                            </button>

                            {order.paymentStatus !==
                              "paid" &&
                              order.paymentStatus !==
                                "rejected" && (
                                <>
                                  <button
                                    onClick={() =>
                                      confirmPayment(
                                        order
                                      )
                                    }
                                    className="rounded-xl bg-emerald-50 p-2.5 text-emerald-500 hover:bg-emerald-100"
                                    title="تأكيد الدفع"
                                  >
                                    <CheckCircle2
                                      size={17}
                                    />
                                  </button>

                                  <button
                                    onClick={() =>
                                      rejectOrder(
                                        order
                                      )
                                    }
                                    className="rounded-xl bg-red-50 p-2.5 text-red-500 hover:bg-red-100"
                                    title="رفض"
                                  >
                                    <XCircle
                                      size={17}
                                    />
                                  </button>
                                </>
                              )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile */}

            <div className="divide-y divide-slate-100 lg:hidden">
              {filteredOrders.map((order) => {
                const status = getStatus(
                  order.paymentStatus
                );

                const StatusIcon = status.icon;

                return (
                  <div
                    key={order.id}
                    className="p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-black text-slate-700">
                          {order.userName ||
                            "مستخدم"}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          {order.userPhone || "-"}
                        </p>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-bold ${status.className}`}
                      >
                        <StatusIcon size={12} />

                        {status.text}
                      </span>
                    </div>

                    <div className="mt-4 rounded-2xl bg-slate-50 p-4">
                      <p className="text-xs font-bold text-slate-400">
                        الكورس
                      </p>

                      <p className="mt-1 text-sm font-black text-slate-700">
                        {order.courseName ||
                          "كورس"}
                      </p>

                      <p className="mt-2 text-lg font-black text-sky-500">
                        {order.price || 0} ج
                      </p>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-2">
                      <button
                        onClick={() =>
                          setSelectedOrder(
                            order
                          )
                        }
                        className="flex items-center justify-center gap-1 rounded-xl bg-slate-50 py-3 text-xs font-bold text-slate-600"
                      >
                        <Eye size={15} />
                        التفاصيل
                      </button>

                      {order.paymentStatus !==
                        "paid" &&
                        order.paymentStatus !==
                          "rejected" && (
                          <>
                            <button
                              onClick={() =>
                                confirmPayment(
                                  order
                                )
                              }
                              className="flex items-center justify-center gap-1 rounded-xl bg-emerald-50 py-3 text-xs font-bold text-emerald-500"
                            >
                              <CheckCircle2
                                size={15}
                              />
                              تأكيد
                            </button>

                            <button
                              onClick={() =>
                                rejectOrder(order)
                              }
                              className="flex items-center justify-center gap-1 rounded-xl bg-red-50 py-3 text-xs font-bold text-red-500"
                            >
                              <XCircle
                                size={15}
                              />
                              رفض
                            </button>
                          </>
                        )}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Order Modal */}

      {selectedOrder && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg overflow-hidden rounded-[2rem] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <h2 className="font-black text-slate-800">
                تفاصيل الطلب
              </h2>

              <button
                onClick={() =>
                  setSelectedOrder(null)
                }
                className="rounded-xl p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <InfoRow
                label="الطالب"
                value={
                  selectedOrder.userName ||
                  "-"
                }
              />

              <InfoRow
                label="رقم الهاتف"
                value={
                  selectedOrder.userPhone ||
                  "-"
                }
              />

              <InfoRow
                label="الكورس"
                value={
                  selectedOrder.courseName ||
                  "-"
                }
              />

              <InfoRow
                label="السعر"
                value={`${selectedOrder.price || 0} ج`}
              />

              <InfoRow
                label="حالة الدفع"
                value={
                  selectedOrder.paymentStatus ||
                  "pending"
                }
              />

              <InfoRow
                label="الوصول للكورس"
                value={
                  selectedOrder.courseAccess
                    ? "مسموح"
                    : "غير مسموح"
                }
              />
            </div>

            {selectedOrder.paymentStatus !==
              "paid" &&
              selectedOrder.paymentStatus !==
                "rejected" && (
                <div className="grid grid-cols-2 gap-3 border-t border-slate-100 p-5">
                  <button
                    onClick={() => {
                      confirmPayment(
                        selectedOrder
                      );
                      setSelectedOrder(null);
                    }}
                    className="rounded-2xl bg-emerald-500 py-3.5 text-sm font-black text-white"
                  >
                    تأكيد الدفع
                  </button>

                  <button
                    onClick={() => {
                      rejectOrder(
                        selectedOrder
                      );
                      setSelectedOrder(null);
                    }}
                    className="rounded-2xl bg-red-50 py-3.5 text-sm font-black text-red-500"
                  >
                    رفض الطلب
                  </button>
                </div>
              )}
          </div>
        </div>
      )}
    </div>
  );
};

const InfoRow = ({ label, value }) => {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 p-4">
      <span className="text-xs font-bold text-slate-400">
        {label}
      </span>

      <span className="text-sm font-black text-slate-700">
        {value}
      </span>
    </div>
  );
};

export default Orders;