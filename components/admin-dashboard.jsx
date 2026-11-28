"use client";

import { useEffect, useState } from "react";

import html2canvas from "html2canvas";

import { useRef } from "react";

const statusLabels = {
  new: "جدید",

  reviewing: "در حال بررسی",

  quoted: "قیمت اعلام شده",

  in_progress: "در حال انجام",

  delivered: "تحویل شده",

  canceled: "لغو شده",
};

const statusColors = {
  new: "bg-blue-500/10 text-blue-400",

  reviewing: "bg-amber-500/10 text-amber-400",

  quoted: "bg-purple-500/10 text-purple-400",

  in_progress: "bg-cyan-500/10 text-cyan-400",

  delivered: "bg-emerald-500/10 text-emerald-400",

  canceled: "bg-red-500/10 text-red-400",
};

function SectionHeader({ title, open, onClick, count }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 text-right rounded-2xl border border-purple-500/20 bg-gradient-to-b from-[#201333] to-[#100b19] hover:border-purple-400/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.12)] transition"
    >
      <div className="flex items-center gap-3">
        <span className="text-xl">{open ? "−" : "+"}</span>

        <h2 className="font-bold text-lg">{title}</h2>
      </div>

      <div className="flex items-center gap-3">
        {count !== undefined && <span className="text-xs text-gray-400 bg-purple-500/10 rounded-full px-3 py-1">{count}</span>}

        <span className="text-purple-200/60 text-sm">{open ? "بستن" : "باز کردن"}</span>
      </div>
    </button>
  );
}

function SelectField({ value, onChange, options }) {
  return (
    <div className="relative w-full">
      <select
        value={value}
        onChange={onChange}
        className="w-full appearance-none bg-[#151020] border border-purple-500/20 rounded-xl py-3 pr-4 pl-11 text-sm text-white outline-none focus:border-purple-400/60 transition cursor-pointer"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <span className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">▾</span>
    </div>
  );
}

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);

  const [videos, setVideos] = useState([]);

  const receiptRef = useRef(null);

  const [downloadingReceipt, setDownloadingReceipt] = useState(false);

  const [loadingOrders, setLoadingOrders] = useState(true);

  const [loadingVideos, setLoadingVideos] = useState(true);

  const [savingOrder, setSavingOrder] = useState(null);

  const [savingVideo, setSavingVideo] = useState(null);

  const [savingSort, setSavingSort] = useState(false);

  const [error, setError] = useState("");

  const [notice, setNotice] = useState("");

  const [ordersSectionOpen, setOrdersSectionOpen] = useState(true);

  const [videosSectionOpen, setVideosSectionOpen] = useState(true);

  const [openOrders, setOpenOrders] = useState({});

  const [openVideos, setOpenVideos] = useState({});

  const [receiptOrder, setReceiptOrder] = useState(null);

  async function downloadReceipt() {
    if (!receiptRef.current || downloadingReceipt) return;
    setDownloadingReceipt(true);
    try {
      const canvas = await html2canvas(receiptRef.current, {
        scale: 3,
        backgroundColor: "#111111",
        useCORS: true,
        logging: false,
        windowWidth: receiptRef.current.scrollWidth,
        windowHeight: receiptRef.current.scrollHeight,
      });
      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = `moj-studio-receipt-${receiptOrder?.trackingCode || "order"}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error("Receipt download error:", err);
      setError("دانلود تصویر رسید ناموفق بود.");
    } finally {
      setDownloadingReceipt(false);
    }
  }

  async function loadOrders() {
    setLoadingOrders(true);

    try {
      const response = await fetch("/api/admin/orders");

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "خطا در دریافت سفارش‌ها");
      }

      setOrders(data.orders || []);
    } catch (err) {
      setError(err.message || "خطا در دریافت سفارش‌ها");
    } finally {
      setLoadingOrders(false);
    }
  }

  async function loadVideos() {
    setLoadingVideos(true);

    try {
      const response = await fetch("/api/videos?admin=1");

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "خطا در دریافت ویدیوها");
      }

      const list = Array.isArray(data) ? data : data.videos || [];

      setVideos(list.sort((a, b) => (a.order ?? 0) - (b.order ?? 0)));
    } catch (err) {
      setError(err.message || "خطا در دریافت ویدیوها");
    } finally {
      setLoadingVideos(false);
    }
  }

  useEffect(() => {
    loadOrders();

    loadVideos();
  }, []);

  function toggleOrder(id) {
    setOpenOrders((prev) => ({
      ...prev,

      [id]: !prev[id],
    }));
  }

  function toggleVideo(id) {
    setOpenVideos((prev) => ({
      ...prev,

      [id]: !prev[id],
    }));
  }

  function changeVideo(id, field, value) {
    setVideos((prev) => prev.map((video) => (video._id === id ? { ...video, [field]: value } : video)));
  }

  async function updateOrder(id, changes) {
    setSavingOrder(id);

    setError("");

    setNotice("");

    try {
      const response = await fetch(`/api/admin/orders/${id}`, {
        method: "PATCH",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(changes),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "ذخیره سفارش ناموفق بود");
      }

      const updatedOrder = data.order;

      if (updatedOrder) {
        setOrders((prev) => prev.map((order) => (order._id === id ? updatedOrder : order)));

        if (receiptOrder?._id === id) {
          setReceiptOrder(updatedOrder);
        }
      } else {
        setOrders((prev) => prev.map((order) => (order._id === id ? { ...order, ...changes } : order)));

        if (receiptOrder?._id === id) {
          setReceiptOrder((prev) => ({
            ...prev,

            ...changes,
          }));
        }
      }

      setNotice("تغییرات سفارش ذخیره شد.");
    } catch (err) {
      setError(err.message || "خطا در ذخیره سفارش");
    } finally {
      setSavingOrder(null);
    }
  }

  async function saveContract(order) {
    const price = order.agreedPrice === "" || order.agreedPrice === null || order.agreedPrice === undefined ? null : Number(order.agreedPrice);

    if (price !== null && (!Number.isFinite(price) || price < 0)) {
      setError("قیمت توافق‌شده معتبر نیست.");

      return;
    }

    await updateOrder(order._id, {
      agreedPrice: price,

      contractText: order.contractText || "",

      contractDescription: order.contractDescription || "",
    });
  }

  async function saveVideo(video) {
    setSavingVideo(video._id);

    setError("");

    setNotice("");

    try {
      const response = await fetch(`/api/videos/${video._id}`, {
        method: "PATCH",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          title: video.title,

          description: video.description,

          category: video.category,

          coverUrl: video.coverUrl,

          published: video.published,

          order: video.order,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "ذخیره ویدیو ناموفق بود");
      }

      setNotice("ویدیو ذخیره شد.");
    } catch (err) {
      setError(err.message || "خطا در ذخیره ویدیو");
    } finally {
      setSavingVideo(null);
    }
  }

  function moveVideo(index, direction) {
    const nextIndex = index + direction;

    if (nextIndex < 0 || nextIndex >= videos.length) return;

    setVideos((prev) => {
      const copy = [...prev];

      [copy[index], copy[nextIndex]] = [copy[nextIndex], copy[index]];

      return copy.map((video, i) => ({
        ...video,

        order: i,
      }));
    });
  }

  async function saveOrder() {
    setSavingSort(true);

    setError("");

    setNotice("");

    try {
      const response = await fetch("/api/videos/reorder", {
        method: "PATCH",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          videos: videos.map((video, index) => ({
            _id: video._id,

            order: index,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "ذخیره ترتیب ناموفق بود");
      }

      setNotice("ترتیب ویدیوها ذخیره شد.");
    } catch (err) {
      setError(err.message || "خطا در ذخیره ترتیب");
    } finally {
      setSavingSort(false);
    }
  }

  async function logout() {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
      });
    } finally {
      window.location.href = "/admin/login";
    }
  }

  function formatDate(date) {
    if (!date) return "—";

    return new Date(date).toLocaleString("fa-IR");
  }

  function formatPrice(price) {
    if (price === null || price === undefined || price === "") {
      return "تعیین نشده";
    }

    return Number(price).toLocaleString("fa-IR") + " تومان";
  }

  const inputClass = "w-full bg-[#151020] border border-purple-500/20 rounded-xl p-3 text-sm text-white outline-none focus:border-purple-400/60 transition";

  const textareaClass = "w-full bg-[#151020] border border-purple-500/20 rounded-xl p-3 text-sm text-white outline-none focus:border-purple-400/60 transition resize-y";

  return (
    <main dir="rtl" className="min-h-screen bg-[#070817] text-white px-4 sm:px-6 py-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* HEADER */}

        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">مدیریت موج استودیو</h1>

            <p className="text-purple-200/60 text-sm mt-2">مدیریت ویدیوها، سفارش‌ها و قراردادها</p>
          </div>

          <div className="flex gap-2 flex-wrap">
            <a href="/admin/videos" className="px-4 py-3 rounded-xl bg-purple-500/10 border border-purple-500/20 hover:bg-purple-500/20 transition text-sm">
              مدیریت ویدیوها
            </a>

            <button onClick={logout} className="px-4 py-3 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition text-sm">
              خروج
            </button>
          </div>
        </header>

        {/* ALERTS */}

        {error && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 p-4 text-sm">
            {error}

            <button onClick={() => setError("")} className="mr-3 underline">
              بستن
            </button>
          </div>
        )}

        {notice && (
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 p-4 text-sm">
            {notice}

            <button onClick={() => setNotice("")} className="mr-3 underline">
              بستن
            </button>
          </div>
        )}

        {/* VIDEOS SECTION */}

        <section className="space-y-4">
          <SectionHeader title="ویدیوهای موجود و ترتیب نمایش" open={videosSectionOpen} onClick={() => setVideosSectionOpen((prev) => !prev)} count={videos.length} />

          {videosSectionOpen && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-gray-400">با دکمه‌های بالا و پایین ترتیب ویدیوها را تغییر بده.</p>

                <button
                  onClick={saveOrder}
                  disabled={savingSort}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 text-white font-bold shadow-lg shadow-purple-900/20 text-sm disabled:opacity-50"
                >
                  {savingSort ? "در حال ذخیره..." : "ذخیره ترتیب نمایش"}
                </button>
              </div>

              {loadingVideos ? (
                <div className="text-gray-400 p-5">در حال دریافت ویدیوها...</div>
              ) : videos.length === 0 ? (
                <div className="text-gray-400 p-5 border border-purple-500/20 rounded-2xl">ویدیویی وجود ندارد.</div>
              ) : (
                videos.map((video, index) => (
                  <div key={video._id} className="border border-purple-500/20 rounded-2xl bg-gradient-to-b from-[#201333]/70 to-[#100b19] overflow-hidden">
                    {/* VIDEO CARD HEADER */}

                    <button type="button" onClick={() => toggleVideo(video._id)} className="w-full p-4 flex items-center justify-between gap-4 text-right hover:bg-purple-500/10 transition">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-gray-400">{openVideos[video._id] ? "−" : "+"}</span>

                        <div className="min-w-0">
                          <div className="font-bold truncate">{video.title || "ویدیوی بدون عنوان"}</div>

                          <div className="text-xs text-gray-400 mt-1">
                            ترتیب: {index + 1}
                            {" · "}
                            {video.published ? "منتشر شده" : "پیش‌نویس"}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className={`text-xs px-3 py-1 rounded-full ${video.published ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"}`}>
                          {video.published ? "منتشر" : "پیش‌نویس"}
                        </span>
                      </div>
                    </button>

                    {/* VIDEO CARD BODY */}

                    {openVideos[video._id] && (
                      <div className="border-t border-purple-500/20 p-4 sm:p-5 space-y-4">
                        <div className="flex flex-wrap gap-2">
                          <button onClick={() => moveVideo(index, -1)} disabled={index === 0} className="px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-sm disabled:opacity-30">
                            ↑ بالاتر
                          </button>

                          <button
                            onClick={() => moveVideo(index, 1)}
                            disabled={index === videos.length - 1}
                            className="px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-sm disabled:opacity-30"
                          >
                            ↓ پایین‌تر
                          </button>
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm text-gray-400">عنوان</label>

                          <input className={inputClass} value={video.title || ""} onChange={(e) => changeVideo(video._id, "title", e.target.value)} />
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm text-gray-400">دسته‌بندی</label>

                          <input className={inputClass} value={video.category || ""} onChange={(e) => changeVideo(video._id, "category", e.target.value)} />
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm text-gray-400">لینک تصویر کاور</label>

                          <input dir="ltr" className={inputClass} value={video.coverUrl || ""} onChange={(e) => changeVideo(video._id, "coverUrl", e.target.value)} />
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm text-gray-400">توضیحات</label>

                          <textarea rows={4} className={textareaClass} value={video.description || ""} onChange={(e) => changeVideo(video._id, "description", e.target.value)} />
                        </div>

                        <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl bg-purple-500/[0.06] border border-purple-500/20">
                          <input type="checkbox" checked={!!video.published} onChange={(e) => changeVideo(video._id, "published", e.target.checked)} className="accent-white w-4 h-4" />

                          <span className="text-sm">انتشار ویدیو</span>
                        </label>

                        <button
                          onClick={() => saveVideo(video)}
                          disabled={savingVideo === video._id}
                          className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 text-white font-bold shadow-lg shadow-purple-900/20 text-sm disabled:opacity-50"
                        >
                          {savingVideo === video._id ? "در حال ذخیره..." : "ذخیره ویدیو"}
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </section>

        {/* ORDERS SECTION */}

        <section className="space-y-4">
          <SectionHeader title="سفارش‌ها" open={ordersSectionOpen} onClick={() => setOrdersSectionOpen((prev) => !prev)} count={orders.length} />

          {ordersSectionOpen && (
            <div className="space-y-4">
              {loadingOrders ? (
                <div className="text-gray-400 p-5">در حال دریافت سفارش‌ها...</div>
              ) : orders.length === 0 ? (
                <div className="text-gray-400 p-5 border border-purple-500/20 rounded-2xl">سفارشی ثبت نشده است.</div>
              ) : (
                orders.map((order) => (
                  <div key={order._id} className="border border-purple-500/20 rounded-2xl bg-gradient-to-b from-[#201333]/70 to-[#100b19] overflow-hidden">
                    {/* ORDER HEADER */}

                    <button type="button" onClick={() => toggleOrder(order._id)} className="w-full p-4 flex items-center justify-between gap-4 text-right hover:bg-purple-500/10 transition">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-gray-400">{openOrders[order._id] ? "−" : "+"}</span>

                        <div className="min-w-0">
                          <div className="font-bold truncate">{order.customerName}</div>

                          <div className="text-xs text-gray-400 mt-1">{order.trackingCode || order._id}</div>
                        </div>
                      </div>

                      <span className={`text-xs px-3 py-1 rounded-full shrink-0 ${statusColors[order.status] || "bg-white/10 text-gray-300"}`}>{statusLabels[order.status] || order.status}</span>
                    </button>

                    {/* ORDER BODY */}

                    {openOrders[order._id] && (
                      <div className="border-t border-purple-500/20 p-4 sm:p-5 space-y-5">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-xs text-gray-400">نام مشتری</label>

                            <div className="p-3 rounded-xl bg-purple-500/[0.06] border border-purple-500/20 text-sm">{order.customerName}</div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-xs text-gray-400">شماره تماس</label>

                            <div className="p-3 rounded-xl bg-purple-500/[0.06] border border-purple-500/20 text-sm">{order.phone}</div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-xs text-gray-400">نوع خدمات</label>

                            <div className="p-3 rounded-xl bg-purple-500/[0.06] border border-purple-500/20 text-sm">{order.serviceType}</div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-xs text-gray-400">بودجه اولیه</label>

                            <div className="p-3 rounded-xl bg-purple-500/[0.06] border border-purple-500/20 text-sm">{order.budget || "—"}</div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-xs text-gray-400">تاریخ ثبت</label>

                            <div className="p-3 rounded-xl bg-purple-500/[0.06] border border-purple-500/20 text-sm">{formatDate(order.createdAt)}</div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-xs text-gray-400">کد پیگیری</label>

                            <div className="p-3 rounded-xl bg-purple-500/[0.06] border border-purple-500/20 text-sm break-all">{order.trackingCode || "—"}</div>
                          </div>
                        </div>

                        {/* CUSTOMER DESCRIPTION */}

                        <div className="space-y-2">
                          <label className="text-xs text-gray-400">توضیحات مشتری</label>

                          <div className="p-4 rounded-xl bg-purple-500/[0.06] border border-purple-500/20 text-sm leading-7 whitespace-pre-wrap">{order.description || "توضیحی ثبت نشده است."}</div>
                        </div>

                        {/* STATUS */}

                        <div className="space-y-2">
                          <label className="text-sm text-gray-400">وضعیت سفارش</label>

                          <SelectField
                            value={order.status || "new"}
                            onChange={(e) =>
                              updateOrder(order._id, {
                                status: e.target.value,
                              })
                            }
                            options={Object.entries(statusLabels).map(([value, label]) => ({
                              value,

                              label,
                            }))}
                          />
                        </div>

                        {/* CONTRACT EDITING */}

                        <div className="border border-purple-500/20 rounded-2xl p-4 sm:p-5 bg-gradient-to-b from-[#201333]/70 to-[#100b19] space-y-4">
                          <h3 className="font-bold text-lg">قرارداد و قیمت توافق‌شده</h3>

                          <div className="space-y-2">
                            <label className="text-sm text-gray-400">قیمت توافق‌شده (تومان)</label>

                            <input
                              type="number"
                              min="0"
                              inputMode="numeric"
                              className={inputClass}
                              value={order.agreedPrice ?? ""}
                              placeholder="مثلاً 15000000"
                              onChange={(e) =>
                                setOrders((prev) =>
                                  prev.map((item) =>
                                    item._id === order._id
                                      ? {
                                          ...item,

                                          agreedPrice: e.target.value,
                                        }
                                      : item,
                                  ),
                                )
                              }
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="text-sm text-gray-400">توضیحات قرارداد</label>

                            <textarea
                              rows={3}
                              className={textareaClass}
                              placeholder="شرح توافقات، شرایط خاص، توضیحات تکمیلی..."
                              value={order.contractDescription || ""}
                              onChange={(e) =>
                                setOrders((prev) =>
                                  prev.map((item) =>
                                    item._id === order._id
                                      ? {
                                          ...item,

                                          contractDescription: e.target.value,
                                        }
                                      : item,
                                  ),
                                )
                              }
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="text-sm text-gray-400">متن قرارداد</label>

                            <textarea
                              rows={8}
                              className={textareaClass}
                              placeholder="متن کامل قرارداد..."
                              value={order.contractText || ""}
                              onChange={(e) =>
                                setOrders((prev) =>
                                  prev.map((item) =>
                                    item._id === order._id
                                      ? {
                                          ...item,

                                          contractText: e.target.value,
                                        }
                                      : item,
                                  ),
                                )
                              }
                            />
                          </div>

                          <button
                            onClick={() => saveContract(order)}
                            disabled={savingOrder === order._id}
                            className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 text-white font-bold shadow-lg shadow-purple-900/20 text-sm disabled:opacity-50"
                          >
                            {savingOrder === order._id ? "در حال ذخیره..." : "ذخیره قرارداد و قیمت"}
                          </button>
                        </div>

                        {/* RECEIPT BUTTON */}

                        <button
                          onClick={() => setReceiptOrder(order)}
                          className="w-full py-3 rounded-xl border border-purple-500/20 bg-purple-500/10 hover:bg-white/[0.08] transition font-bold text-sm"
                        >
                          مشاهده رسید و قرارداد
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </section>
      </div>

      {/* RECEIPT MODAL */}

      {receiptOrder && (
        <div
          className="fixed inset-0 z-50 bg-[#070817]/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
          onClick={(e) => {
            if (e.target === e.currentTarget) setReceiptOrder(null);
          }}
        >
          <div className="w-full max-w-5xl max-h-[94vh] overflow-y-auto lg:overflow-visible bg-[#100b19] border border-purple-500/30 rounded-2xl shadow-[0_0_40px_rgba(139,92,246,0.12)]">
            <div className="sticky top-0 bg-[#100b19] border-b border-purple-500/20 px-4 py-3 flex items-center justify-between gap-3 z-10 rounded-t-2xl">
              <h2 className="font-bold">رسید سفارش و قرارداد</h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={downloadReceipt}
                  disabled={downloadingReceipt}
                  className="px-3 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-purple-900/20 disabled:opacity-50"
                >
                  {downloadingReceipt ? "در حال دانلود..." : "دانلود عکس"}
                </button>
                <button onClick={() => setReceiptOrder(null)} className="w-10 h-10 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 text-gray-300">
                  ✕
                </button>
              </div>
            </div>
            <div ref={receiptRef} className="p-4 sm:p-5 space-y-3 bg-[#100b19] text-white text-sm">
              <div className="text-center space-y-1 pb-1">
                <h3 className="text-lg font-bold">موج استودیو</h3>
                <p className="text-purple-200/60 text-xs">رسید ثبت سفارش و توافقات</p>
              </div>
              <div className="border border-purple-500/20 rounded-xl p-3 space-y-2">
                <h3 className="font-bold">مشخصات سفارش</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2 text-xs sm:text-sm">
                  <div>
                    <span className="text-gray-400 block mb-1">مشتری</span>
                    {receiptOrder.customerName}
                  </div>
                  <div>
                    <span className="text-gray-400 block mb-1">شماره تماس</span>
                    {receiptOrder.phone}
                  </div>
                  <div>
                    <span className="text-gray-400 block mb-1">خدمت</span>
                    {receiptOrder.serviceType}
                  </div>
                  <div>
                    <span className="text-gray-400 block mb-1">کد پیگیری</span>
                    <span className="break-all">{receiptOrder.trackingCode || "—"}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block mb-1">تاریخ</span>
                    {formatDate(receiptOrder.createdAt)}
                  </div>
                  <div>
                    <span className="text-gray-400 block mb-1">وضعیت</span>
                    {statusLabels[receiptOrder.status] || receiptOrder.status}
                  </div>
                </div>
              </div>
              <div className="border border-purple-500/20 rounded-xl p-3 text-center space-y-1">
                <p className="text-purple-200/60 text-sm">مبلغ توافق‌شده</p>
                <div className="text-xl sm:text-2xl font-bold">{formatPrice(receiptOrder.agreedPrice)}</div>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="border border-purple-500/20 rounded-xl p-3 space-y-2">
                  <h3 className="font-bold">توضیحات قرارداد</h3>
                  <div className="text-xs sm:text-sm text-gray-300 leading-6 whitespace-pre-wrap break-words">{receiptOrder.contractDescription || "توضیحاتی ثبت نشده است."}</div>
                </div>
                <div className="border border-purple-500/20 rounded-xl p-3 space-y-2">
                  <h3 className="font-bold">توضیحات اولیه مشتری</h3>
                  <div className="text-xs sm:text-sm text-gray-300 leading-6 whitespace-pre-wrap break-words">{receiptOrder.description || "توضیحی ثبت نشده است."}</div>
                </div>
              </div>
              <div className="border border-purple-500/20 rounded-xl p-3 space-y-2">
                <h3 className="font-bold">متن قرارداد</h3>
                <div className="text-xs sm:text-sm text-gray-300 leading-6 whitespace-pre-wrap break-words">{receiptOrder.contractText || "متن قراردادی ثبت نشده است."}</div>
              </div>
              <div className="text-center text-xs text-gray-500 border-t border-purple-500/20 pt-3">موج استودیو</div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
