"use client";

import { useState, useEffect, useRef } from "react";
import { FiSearch } from "react-icons/fi";
import { addDays, format } from "date-fns";
import Calendar from "react-date-range/dist/components/Calendar";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type CategoryKey = "celebration" | "gathering" | "business" | null;

export default function EventSearchBar() {
  const [showRegion, setShowRegion] = useState(false);
  const [showWhere, setShowWhere] = useState(false);
  const [showWhen, setShowWhen] = useState(false);
  const [showDate, setShowDate] = useState(false);
  const [showEvent, setShowEvent] = useState(false);
  const [step, setStep] = useState<"where" | "when" | "event">("where");
  const [showTransition, setShowTransition] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const whereRef = useRef<HTMLDivElement>(null);
  const whenRef = useRef<HTMLDivElement>(null);
  const eventRef = useRef<HTMLDivElement>(null);

  const isSearchOpen = searchParams.get("search") === "open";
  const pathname = usePathname();
  // region kosong dulu → "Select region"
  const [region, setRegion] = useState("");
  const [eventType, setEventType] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const menus = [
    { name: "stays", href: "/" },
    { name: "events", href: "/events" },
    { name: "shoots", href: "/shoots" },
  ];
  const dropdownRef = useRef<HTMLDivElement>(null);
  /* ================= VALIDATION ================= */
  const isWhereFilled = region !== "";
  const isWhenFilled = selectedDate !== null;
  const isEventFilled = eventType !== "";
  const isSearchEnabled = isWhereFilled && isWhenFilled && isEventFilled;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowRegion(false);
        setShowDate(false);
        setShowEvent(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 📅 Quick date options
  const today = new Date();
  const tomorrow = addDays(today, 1);
  const weekendStart = addDays(today, 1);
  const weekendEnd = addDays(today, 2);

  // 📂 Data kategori & item
  const eventCategories: {
    key: CategoryKey;
    label: string;
    items: string[];
  }[] = [
    {
      key: "celebration",
      label: "Celebration",
      items: ["Wedding", "Birthday Party", "Engagement Party", "Anniversary", "Bridal Shower", "Baby Shower"],
    },
    {
      key: "gathering",
      label: "Gathering",
      items: ["Reunion", "Arisan", "Syukuran"],
    },
    {
      key: "business",
      label: "Business",
      items: ["Meeting"],
    },
  ];

  // kategori yang sedang terbuka
  const [openCategory, setOpenCategory] = useState<CategoryKey>(null);

  const toggleCategory = (key: CategoryKey) => {
    setOpenCategory((prev) => (prev === key ? null : key));
  };

  const formatLabelDate = (date: Date | null) => {
    if (!date) return "Select dates";
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

  const handleSelectEvent = (name: string) => {
    setEventType(name);
      if (!isMobile) {
        setShowEvent(false);
      }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-4 relative" ref={dropdownRef}>
      {/* === Search Bar === */}
      <div className="hidden md:flex items-center bg-[#FCFBF7] rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-gray-200 overflow-hidden h-[70px] font-secondary">
        {/* WHERE */}
        <div
          className={`hidden md:block flex-1 px-6 py-3 cursor-pointer transition rounded-xl ${showRegion ? "bg-gray-100" : "hover:bg-gray-100/60"}`}
          onClick={() => {
            setShowRegion(!showRegion);
            setShowDate(false);
            setShowEvent(false);
          }}
        >
          <p className="text-[14px] lg:text-[16px] font-medium text-gray-800">Where</p>
          <p className="text-[13px] lg:text-[15px] text-gray-400">{region || "Select region"}</p>
        </div>

        <div className="w-px h-8 bg-gray-300" />

        {/* WHEN */}
        <div
          className={`hidden md:block flex-1 px-6 py-3 cursor-pointer transition rounded-xl ${showDate ? "bg-gray-100" : "hover:bg-gray-100/60"}`}
          onClick={() => {
            setShowDate(!showDate);
            setShowRegion(false);
            setShowEvent(false);
          }}
        >
          <p className="text-[14px] lg:text-[16px] font-medium text-gray-800">When</p>
          <p className="text-[13px] lg:text-[15px] text-gray-400">{selectedDate ? format(selectedDate, "MMMM dd, yyyy") : "Select dates"}</p>
        </div>

        <div className="w-px h-8 bg-gray-300" />

        {/* TYPE OF EVENT */}
        <div
          className={`hidden md:block flex-1 px-6 py-3 cursor-pointer transition rounded-xl ${showEvent ? "bg-gray-100" : "hover:bg-gray-100/60"}`}
          onClick={() => {
            setShowEvent(!showEvent);
            setShowRegion(false);
            setShowDate(false);
          }}
        >
          <p className="text-[14px] lg:text-[16px] font-medium text-gray-800">Type of event</p>
          <p className="text-[13px] lg:text-[15px] text-gray-400">{eventType || "Add event"}</p>
        </div>

        {/* SEARCH BUTTON */}
        <Link href="/events/searchResult">
          <button className="md:bg-[#7A3E2C] text-gray-500 md:text-white w-screen h-screen md:w-[50px] md:h-[50px] rounded-2xl m-3 flex items-center justify-between px-14 md:px-0 md:justify-center hover:bg-gray-100 md:hover:bg-[#5c2e20] transition">
            <span className=" md:hidden text-[16px] font-medium text-gray-300">Start your search</span>
            <FiSearch size={22} />
          </button>
        </Link>
      </div>

      <div className="md:hidden">
        {/* Button Search */}
        <button
          onClick={() => {
            router.push(`${pathname}?search=open`);
          }}
          className="md:bg-[#7A3E2C] bg-[#FCFBF7] text-gray-500 cursor-pointer md:text-white border border-gray-300  w-full h-15 md:w-[50px] md:h-[50px] rounded-2xl  flex items-center justify-between px-14 md:px-0 md:justify-center hover:bg-gray-100 md:hover:bg-[#5c2e20] transition"
        >
          <span className=" md:hidden text-[16px] font-medium text-gray-300">Start your search</span>
          <FiSearch size={22} />
        </button>

        {isSearchOpen && (
          <div className="fixed inset-0 z-50 flex flex-col bg-[#FCFBF7] min-h-screen">
            {/* Header */}

            <div className="flex items-center justify-between p-4 ">
              <button
                onClick={() => {
                  router.push(pathname);
                  setRegion("");
                  setSelectedDate(null);
                  setEventType("");
                  setShowTransition(false);
                  setShowWhen(false);
                  setShowEvent(false);
                  setShowWhere(false);
                }}
                className="cursor-pointer "
              >
                <svg className="w-7 h-7 text-gray-800 hover:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                onClick={() => {
                  setRegion("");
                  setSelectedDate(null);
                  setEventType("");
                  setShowTransition(false);
                  setShowWhen(false);
                  setShowEvent(false);
                  setShowWhere(false);
                }}
                className="text-[#7A3E2C] font-medium text-base cursor-pointer hover:text-[#ca8d7b]"
              >
                <svg className="w-7 h-7 text-gray-800 hover:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <nav className="mt-7 absolute left-1/2 -translate-x-1/2  lg:hidden">
              <ul className="flex space-x-10 text-[16px]">
                {menus.map((menu) => (
                  <li key={menu.name}>
                    <Link
                      href={`${menu.href}?search=open`}
                      className={`decoration-2 underline-offset-4 ${pathname === menu.href || (pathname.includes(menu.href) && menu.href !== "/") ? "text-black underline" : "text-[#808080] hover:underline"}`}
                    >
                      {menu.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            {/* WHERE */}
            <div
              className={`mt-5 px-6 py-5 mx-5 border border-gray-300 rounded-2xl cursor-pointer transition-all duration-300
                          flex flex-col overflow-hidden ${showWhere ? "h-90" : "h-auto"}
                      `}
              onClick={() => {
                setShowWhere(true);
                setStep("where");
                setShowTransition(true);
                setShowWhen(false);
                setShowDate(false);
                setShowEvent(false);
                // setShowCheckIn(false);
              }}
            >
              {/* HEADER */}
              <div className="flex justify-between items-center shrink-0">
                <p className={`${showWhere ? "text-3xl " : "text-2xl"} font-medium text-gray-700`}>{showWhere ? "Where?" : "Where"}</p>
                <p className="text-lg font-medium text-gray-900">{region || "Add region"}</p>
              </div>

              {/* GARIS */}
              {showWhere && <div className="mt-3 w-full h-px bg-gray-300 shrink-0" />}

              {showWhere && (
                <div className="mt-3 flex-1 bg-[#FCFBF7] rounded-xl  overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                  {[
                    { city: "Bandung", region: "West Java, Indonesia" },
                    { city: "Jakarta", region: "DKI Jakarta, Indonesia" },
                    { city: "Yogyakarta", region: "DI Yogyakarta, Indonesia" },
                    { city: "Bali", region: "Indonesia" },
                    { city: "Surabaya", region: "East Java, Indonesia" },
                    { city: "Malang", region: "East Java, Indonesia" },
                  ].map((item) => (
                    <div
                      key={item.city}
                      onClick={() => {
                        setRegion(item.city);
                        // setShowWhere(false);
                      }}
                      className="flex items-center gap-4 p-4 hover:bg-gray-100 cursor-pointer"
                    >
                      <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-200">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-gray-700">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c0 0 6-6.75 6-11.25A6 6 0 0 0 6 9.75C6 14.25 12 21 12 21z" />
                          <circle cx="12" cy="9.75" r="2.25" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-[16px] font-medium text-gray-800">{item.city}</p>
                        <p className="text-[14px] text-gray-500">{item.region}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* FOOTER */}
              {showWhere && (
                <div className="pt-3 shrink-0">
                  <p className="text-sm text-gray-500 italic">more destination coming soon</p>
                </div>
              )}
            </div>

            {/* When */}
            <div
              className={` mt-3 px-6 py-5 mx-5 border border-gray-300 rounded-2xl cursor-pointer transition-all duration-300 flex flex-col overflow-hidden ${showWhen ? "h-130" : "h-auto"} `}
              onClick={() => {
                setShowWhen(true);
                setStep("when");
                setShowDate(true);
                setShowWhere(false);
                setShowEvent(false);
                setShowTransition(true);
              }}
            >
              {/* HEADER */}
              <div className="flex justify-between items-center shrink-0">
                <p className={`${showWhen ? "text-3xl " : "text-2xl"} font-medium text-gray-700`}>{showWhen ? "When?" : "When"}</p>
                <p className="text-lg font-medium text-gray-900">{selectedDate ? formatLabelDate(selectedDate) : "Add dates"}</p>
              </div>

              {/* GARIS */}
              {showDate && <div className="mt-3 w-full h-px bg-gray-300 shrink-0" />}

              {/* === DROPDOWN DATE (INSIDE CARD) === */}
              {showDate && (
                <div className="mt-3 flex-col bg-[#FCFBF7] rounded-xl border border-gray-200 shadow-inner flex overflow-hidden  " onClick={(e) => e.stopPropagation()}>
                  {/* LEFT QUICK OPTIONS */}
                  <div className="w-full bg-[#F9F8F4] flex flex-row gap-3 p-2 border-r border-gray-200 overflow-y-auto">
                    <div
                      className="p-3 rounded-xl hover:bg-gray-100 cursor-pointer"
                      onClick={() => {
                        setSelectedDate(today);
                      }}
                    >
                      <p className="font-semibold text-gray-800">Today</p>
                      <p className="text-xs text-gray-500">{format(today, "MMMM dd")}</p>
                    </div>

                    <div
                      className="p-3 rounded-xl hover:bg-gray-100 cursor-pointer"
                      onClick={() => {
                        setSelectedDate(tomorrow);
                      }}
                    >
                      <p className="font-semibold text-gray-800">Tomorrow</p>
                      <p className="text-xs text-gray-500">{format(tomorrow, "MMMM dd")}</p>
                    </div>

                    <div
                      className="p-3 rounded-xl hover:bg-gray-100 cursor-pointer"
                      onClick={() => {
                        setSelectedDate(weekendStart);
                      }}
                    >
                      <p className="font-semibold text-gray-800">This weekend</p>
                      <p className="text-xs text-gray-500">{`${format(weekendStart, "MMMM dd")} - ${format(weekendEnd, "dd")}`}</p>
                    </div>
                  </div>

                  {/* TOP CALENDAR */}
                  <div className="w-full bg-white px-4 overflow-y-auto">
                    <Calendar
                      date={selectedDate || new Date()}
                      onChange={(date: Date) => {
                        setSelectedDate(date);
                      }}
                      color="#7A3E2C"
                      monthDisplayFormat="MMMM yyyy"
                    />
                  </div>
                </div>
              )}

              {/* FOOTER */}
              {showDate && (
                <div className="pt-3 shrink-0">
                  <p className="text-sm text-gray-500 italic">select your dates</p>
                </div>
              )}
            </div>
            {/* TYPE OF EVENT */}
            <div
              className={` mt-3 px-6 py-5 mx-5 border border-gray-300 rounded-2xl cursor-pointer transition-all duration-300 flex flex-col overflow-hidden ${showEvent ? "h-130" : "h-auto"} `}
              onClick={() => {
                setShowEvent(true);
                setShowDate(false);
                setStep("event");
                setShowWhere(false);
                setShowWhen(false);
                setShowTransition(false);
              }}
            >
              {/* HEADER */}
              <div className="flex justify-between items-center shrink-0">
                <p className={`${showEvent ? "text-3xl " : "text-2xl"} font-medium text-gray-700`}>{showEvent ? "Type of event?" : "Type of event"}</p>
                <p className="text-lg font-medium text-gray-900">{eventType ? eventType : "Add event"}</p>
              </div>

              {/* GARIS */}
              {showEvent && <div className="mt-3 w-full h-px bg-gray-300 shrink-0" />}
            </div>

            {showTransition && !isSearchEnabled ? (
              <div className="mt-auto flex flex-row justify-between p-4">
                <button
                  onClick={() => {
                    setRegion("");
                    setSelectedDate(null);
                    setEventType("");
                    setShowTransition(false);
                    setShowWhen(false);
                    setShowEvent(false);
                    setShowWhere(false);
                  }}
                  className="cursor-pointer underline w-1/4 px-5 hover:text-[#a55a43] text-[#7A3E2C] py-4 rounded-xl flex items-center justify-center gap-3 text-lg font-medium"
                >
                  Clear All
                </button>
                <button
                  onClick={() => {
                    if (step === "where") {
                      setStep("when");
                      setShowWhere(false);
                      setShowWhen(true);
                      setShowDate(true);
                      setShowTransition(true);
                      setTimeout(() => {
                        whenRef.current?.scrollIntoView({ behavior: "smooth" });
                      }, 100);
                      return;
                    }

                    if (step === "when") {
                      setStep("event");
                      setShowWhen(false);
                      setShowEvent(true);
                      setShowDate(false);
                      setShowTransition(false);

                      setTimeout(() => {
                        eventRef.current?.scrollIntoView({ behavior: "smooth" });
                      }, 100);
                      return;
                    }
                  }}
                  className="cursor-pointer w-1/4 px-5 bg-[#7A3E2C] text-white py-4 rounded-xl text-lg font-medium"
                >
                  Next
                </button>
              </div>
            ) : (
              <div className={` mt-auto p-4`}>
                <Link href="/searchResult">
                  <button
                    disabled={!isSearchEnabled}
                    onClick={() => {
                      if (!isSearchEnabled) return;
                      router.push(pathname);
                    }}
                    className={`
                        cursor-pointer w-full py-4 rounded-xl
                        flex items-center justify-center gap-3 text-lg font-medium
                        transition
                        ${isSearchEnabled ? "bg-[#7A3E2C] hover:bg-[#a55a43] text-white" : "bg-gray-300 text-gray-500 cursor-not-allowed"}
                      `}
                  >
                    <FiSearch size={22} />
                    Search
                  </button>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>

      {/* === DROPDOWN TYPE OF EVENT (accordion per kategori) === */}
      {showEvent && (
        <div className="md:absolute fixed top-80 right-20 md:top-17 md:right-3 mt-2 w-[360px] bg-[#FCFBF7] rounded-2xl md:shadow-[0_6px_25px_rgba(0,0,0,0.08)] md:border md:border-gray-200 py-4 z-50 font-secondary">
          {eventCategories.map((cat, idxCat) => (
            <div key={cat.key}>
              {/* Header kategori */}
              <button type="button" onClick={() => toggleCategory(cat.key)} className="w-full px-1 md:px-5 py-2 flex items-center justify-between">
                <span className="text-[16px] font-semibold text-gray-900">{cat.label}</span>
                <span className="text-[18px] leading-none text-gray-800">{openCategory === cat.key ? "−" : "+"}</span>
              </button>

              {/* List item ketika kategori terbuka */}
              {openCategory === cat.key && (
                <div className="mt-3 mb-3">
                  {cat.items.map((item, idx) => (
                    <div key={item} className="px-5">
                      {/* ROW ITEM */}
                      <div className="flex items-center justify-between pl-3 pr-3 py-2 cursor-pointer" onClick={() => handleSelectEvent(item)}>
                        <span className="text-[14px] text-gray-800">{item}</span>

                        <button type="button" className={`text-[12px] ${eventType === item ? "text-gray-500" : "text-gray-600 underline"}`}>
                          {eventType === item ? "selected" : "select"}
                        </button>
                      </div>

                      {/* BORDER JARAK KIRI–KANAN */}
                      {idx < cat.items.length - 1 && <div className="border-b border-gray-200 mx-3" />}
                    </div>
                  ))}
                </div>
              )}

              {/* Garis pemisah antar kategori */}
              {idxCat < eventCategories.length - 1 && <div className="border-b border-gray-200 mx-5 my-1" />}
            </div>
          ))}
        </div>
      )}

      {/* === DROPDOWN DATE === */}
      {showDate && (
        <div className="hidden  absolute left-1/2 -translate-x-1/2 mt-2 w-[580px] bg-[#FCFBF7] rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.1)] border border-gray-200 p-0 z-50 font-secondary md:flex overflow-hidden">
          {/* LEFT QUICK OPTIONS */}
          <div className="w-[40%] bg-[#F9F8F4] flex flex-col justify-start gap-3 p-5 border-r border-gray-200">
            <div
              className="p-3 rounded-xl hover:bg-gray-100 cursor-pointer"
              onClick={() => {
                setSelectedDate(today);
                setShowDate(false);
              }}
            >
              <p className="font-semibold text-gray-800">Today</p>
              <p className="text-sm text-gray-500">{format(today, "MMMM dd")}</p>
            </div>

            <div
              className="p-3 rounded-xl hover:bg-gray-100 cursor-pointer"
              onClick={() => {
                setSelectedDate(tomorrow);
                setShowDate(false);
              }}
            >
              <p className="font-semibold text-gray-800">Tomorrow</p>
              <p className="text-sm text-gray-500">{format(tomorrow, "MMMM dd")}</p>
            </div>

            <div
              className="p-3 rounded-xl hover:bg-gray-100 cursor-pointer"
              onClick={() => {
                setSelectedDate(weekendStart);
                setShowDate(false);
              }}
            >
              <p className="font-semibold text-gray-800">This weekend</p>
              <p className="text-sm text-gray-500">{`${format(weekendStart, "MMMM dd")} - ${format(weekendEnd, "dd")}`}</p>
            </div>
          </div>

          {/* RIGHT CALENDAR */}
          <div className="flex-1 bg-white p-5">
            <Calendar
              date={selectedDate || new Date()}
              onChange={(date: Date) => {
                setSelectedDate(date);
                setShowDate(false);
              }}
              color="#7A3E2C"
              monthDisplayFormat="MMMM yyyy"
            />
          </div>
        </div>
      )}

      {/* === DROPDOWN REGION === */}
      {showRegion && (
        <div className="absolute left-3 mt-2 w-[380px] bg-[#FCFBF7] rounded-2xl shadow-lg border border-gray-200 p-4 z-50 font-secondary">
          {[{ city: "Bandung", region: "West Java, Indonesia" }].map((loc) => (
            <div
              key={loc.city}
              onClick={() => {
                setRegion(loc.city);
                setShowRegion(false);
              }}
              className="flex items-center gap-4 p-3 hover:bg-gray-100 rounded-xl cursor-pointer"
            >
              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-200">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-gray-700">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c0 0 6-6.75 6-11.25A6 6 0 0 0 6 9.75C6 14.25 12 21 12 21z" />
                  <circle cx="12" cy="9.75" r="2.25" />
                </svg>
              </div>
              <div>
                <p className="text-[16px] font-medium text-gray-800">{loc.city}</p>
                <p className="text-[14px] text-gray-500">{loc.region}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
