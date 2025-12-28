"use client";

import { useState, useEffect, useRef } from "react";
import { FiSearch, FiMinus, FiPlus } from "react-icons/fi";
import { DateRange, Range } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function SearchBar() {
    const [showWhere, setShowWhere] = useState(false);
    const [showTransition, setShowTransition] = useState(false);
    const [step, setStep] = useState<"where" | "when" | "who">("where");
    const [showWhen, setShowWhen] = useState(false);
    const [showCheckIn, setShowCheckIn] = useState(false);
    const [showCheckOut, setShowCheckOut] = useState(false);
    const [showGuests, setShowGuests] = useState(false);
    const pathname = usePathname();
    const router = useRouter();
    const searchParams = useSearchParams();
    const whenRef = useRef<HTMLDivElement>(null);
    const whoRef = useRef<HTMLDivElement>(null);

    const isSearchOpen = searchParams.get("search") === "open";

    const [destination, setDestination] = useState("");
    const menus = [
        { name: "stays", href: "/" },
        { name: "events", href: "/events" },
        { name: "shoots", href: "/shoots" },
    ];

    // guests detail
    const [adults, setAdults] = useState(0);
    const [children, setChildren] = useState(0);
    const [infants, setInfants] = useState(0);

    const totalGuests = adults + children + infants;

    // date state
    const [dateRange, setDateRange] = useState<Range[]>([
        {
            startDate: new Date(),
            endDate: new Date(),
            key: "selection",
        },
    ]);

    const [checkInDate, setCheckInDate] = useState<Date | null>(null);
    const [checkOutDate, setCheckOutDate] = useState<Date | null>(null);

    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setShowWhere(false);
                setShowCheckIn(false);
                setShowCheckOut(false);
                setShowGuests(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // text Who
    const getGuestText = () => {
        const guestCount = adults + children;
        const infantCount = infants;

        if (guestCount === 0 && infantCount === 0) return "Add guests";
        if (infantCount === 0)
            return `${guestCount} guest${guestCount > 1 ? "s" : ""}`;
        if (guestCount === 0)
            return `${infantCount} infant${infantCount > 1 ? "s" : ""}`;

        return `${guestCount} guest${guestCount > 1 ? "s" : ""}, ${infantCount} infant${infantCount > 1 ? "s" : ""
            }`;
    };

    const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

    // label tanggal
    const formatLabelDate = (date: Date | null) => {
        if (!date) return "Select dates";
        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
        });
    };

    // perubahan tanggal
    const handleDateChange = (item: any) => {
        const sel = item.selection as Range;
        setDateRange([sel]);

        const start = sel.startDate ?? null;
        const end = sel.endDate ?? null;

        if (showCheckIn) {
            setCheckInDate(start);
            setCheckOutDate(null);
            setShowCheckIn(false);
            setShowCheckOut(true);
            return;
        }

        if (showCheckOut) {
            setCheckOutDate(end);
            if (!isMobile) {
              setShowCheckOut(false);
              setShowWhen(false);
            }
            
            return;
        }
    };

    // row guest
    const GuestRow = ({
        title,
        subtitle,
        value,
        onChange,
    }: {
        title: string;
        subtitle: string;
        value: number;
        onChange: (val: number) => void;
    }) => (
        <div className="flex items-center justify-between py-4 border-b border-gray-200 last:border-b-0">
            <div>
                <p className="text-[15px] font-medium text-gray-800">{title}</p>
                <p className="text-[13px] text-gray-500">{subtitle}</p>
            </div>
            <div className="flex items-center gap-4">
                <button
                    onClick={() => onChange(Math.max(0, value - 1))}
                    className="w-7 h-7 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                    disabled={value === 0}
                >
                    <FiMinus size={14} />
                </button>
                <span className="w-6 text-center text-gray-800">{value}</span>
                <button
                    onClick={() => onChange(value + 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100"
                >
                    <FiPlus size={14} />
                </button>
            </div>
        </div>
    );

    const isWhereFilled = destination.trim() !== "";
    const isWhenFilled = checkInDate !== null && checkOutDate !== null;
    const isWhoFilled = totalGuests > 0;

    const isSearchEnabled = isWhereFilled && isWhenFilled && isWhoFilled;

    return (
      <div className="max-w-5xl mx-auto px-6 md:px-10 lg:px-4 relative" ref={dropdownRef}>
        <div className="hidden md:flex items-center justify-center bg-[#FCFBF7] rounded-2xl shadow-lg border border-gray-200 overflow-hidden h-[70px] font-secondary">
          {/* versi desktop */}
          {/* Where */}
          <div
            className={`hidden md:block flex-1 px-6 py-3 cursor-pointer transition rounded-xl ${showWhere ? "bg-gray-200" : "hover:bg-gray-200/60"}`}
            onClick={() => {
              setShowWhere(!showWhere);
              setShowCheckIn(false);
              setShowCheckOut(false);
              setShowGuests(false);
            }}
          >
            <p className="text-[13px] md:text-[14px] lg:text-[16px] font-medium text-gray-800">Where</p>
            <p className="text-[13px] md:text-[14px] lg:text-[16px] text-gray-400">{destination ? destination : "Select region"}</p>
          </div>

          <div className="hidden md:block w-px h-8 bg-gray-300" />

          {/* Check in */}
          <div
            className={`hidden md:block flex-1 px-6 py-3 cursor-pointer transition rounded-xl ${showCheckIn ? "bg-gray-200" : "hover:bg-gray-200/60"}`}
            onClick={() => {
              setShowCheckIn(!showCheckIn);
              setShowWhere(false);
              setShowCheckOut(false);
              setShowGuests(false);
            }}
          >
            <p className="text-[13px] md:text-[14px] lg:text-[16px] font-medium text-gray-800">Check in</p>
            <p className="text-[13px] md:text-[14px] lg:text-[16px] text-gray-400">{formatLabelDate(checkInDate)}</p>
          </div>

          <div className="hidden md:block w-px h-8 bg-gray-300" />

          {/* Check out */}
          <div
            className={`hidden md:block flex-1 px-6 py-3 cursor-pointer transition rounded-xl ${showCheckOut ? "bg-gray-200" : "hover:bg-gray-200/60"}`}
            onClick={() => {
              setShowCheckOut(!showCheckOut);
              setShowWhere(false);
              setShowCheckIn(false);
              setShowGuests(false);
            }}
          >
            <p className="text-[13px] md:text-[14px] lg:text-[16px] font-medium text-gray-800">Check out</p>
            <p className="text-[13px] md:text-[14px] lg:text-[16px] text-gray-400">{formatLabelDate(checkOutDate)}</p>
          </div>

          <div className="hidden md:block w-px h-8 bg-gray-300" />

          {/* Who */}
          <div
            className={`hidden md:block flex-1 px-6 py-3 cursor-pointer transition rounded-xl ${showGuests ? "bg-gray-200" : "hover:bg-gray-200/60"}`}
            onClick={() => {
              setShowGuests(!showGuests);
              setShowWhere(false);
              setShowCheckIn(false);
              setShowCheckOut(false);
            }}
          >
            <p className="text-[13px] md:text-[14px] lg:text-[16px] font-medium text-gray-800">Who</p>
            <p className="text-[13px] md:text-[14px] lg:text-[16px] text-gray-400">{getGuestText()}</p>
          </div>

          {/* Button Search */}
          <Link href="/searchResult">
            <button className="md:bg-[#7A3E2C] text-gray-500 md:text-white w-screen h-screen md:w-[50px] md:h-[50px] rounded-2xl m-3 flex items-center justify-between px-14 md:px-0 md:justify-center hover:bg-gray-100 md:hover:bg-[#5c2e20] transition">
              <span className=" md:hidden text-[16px] font-medium text-gray-300">Start your search</span>
              <FiSearch size={22} />
            </button>
          </Link>
        </div>

        {/* mobile */}
        <div className="md:hidden ">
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
                    setDestination("");
                    setCheckInDate(null);
                    setCheckOutDate(null);
                    setAdults(0);
                    setChildren(0);
                    setInfants(0);
                    setShowWhere(false);
                    setShowWhen(false);
                    setShowGuests(false);
                    setShowCheckIn(false);
                    setShowTransition(false);
                    setShowCheckIn(false);
                    setShowCheckOut(false);
                  }}
                  className="cursor-pointer "
                >
                  <svg className="w-7 h-7 text-gray-800 hover:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <button
                  onClick={() => {
                    setDestination("");
                    setCheckInDate(null);
                    setCheckOutDate(null);
                    setAdults(0);
                    setChildren(0);
                    setInfants(0);
                    setShowWhere(false);
                    setShowWhen(false);
                    setShowGuests(false);
                    setShowCheckIn(false);
                    setShowTransition(false);
                    setShowCheckIn(false);
                    setShowCheckOut(false);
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
                className={`
                        mt-5 px-6 py-5 mx-5
                        border border-gray-300 rounded-2xl
                        cursor-pointer transition-all duration-300
                        flex flex-col
                        overflow-hidden
                        ${showWhere ? "h-90" : "h-auto"}
                    `}
                onClick={() => {
                  setShowWhere(true);
                  setStep("where");
                  setShowTransition(true);
                  setShowWhen(false);
                  setShowGuests(false);
                  setShowCheckIn(false);
                  setShowCheckOut(false);
                }}
              >
                {/* HEADER */}
                <div className="flex justify-between items-center shrink-0">
                  <p className={`${showWhere ? "text-3xl " : "text-2xl"} font-medium text-gray-700`}>{showWhere ? "Where?" : "Where"}</p>
                  <p className="text-lg font-medium text-gray-900">{destination || "Add destination"}</p>
                </div>

                {/* GARIS */}
                {showWhere && <div className="mt-3 w-full h-px bg-gray-300 shrink-0" />}

                {/* DROPDOWN (INSIDE CARD) */}
                {showWhere && (
                  <div
                    className="
                            mt-3 flex-1
                            bg-[#FCFBF7]
                            rounded-xl 
                            overflow-y-auto
                        "
                    onClick={(e) => e.stopPropagation()}
                  >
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
                          setDestination(item.city);
                        }}
                        className="flex items-center gap-4 p-4
                                hover:bg-gray-100 cursor-pointer
                            "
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
                ref={whenRef}
                className={`mt-3 px-6 py-5 border border-gray-300  rounded-2xl mx-5
                            cursor-pointer transition-all duration-300
                            ${showWhen ? "h-130" : "h-auto"}
                            overflow-hidden flex flex-col
                        `}
                onClick={() => {
                  setShowWhen(true);
                  setShowCheckIn(true);
                  setShowCheckOut(false);
                  setStep("when");
                  setShowWhere(false);
                  setShowGuests(false);
                  setShowTransition(true);
                }}
              >
                {/* Header */}
                <div className="flex justify-between">
                  <p className={`${showWhen ? "text-3xl " : "text-2xl"} font-medium text-gray-700`}>{showWhen ? "When?" : "When"}</p>
                  <p className="text-lg font-medium text-gray-900">{checkInDate && checkOutDate ? `${formatLabelDate(checkInDate)} – ${formatLabelDate(checkOutDate)}` : "Add dates"}</p>
                </div>

                {/* Garis */}
                {showCheckIn && <div className="mt-3 w-full h-px bg-gray-300" />}

                {/* Konten bawah */}
                {showCheckIn && (
                  <div className="mt-auto pt-3">
                    <p className="text-sm text-gray-500 italic">select your dates</p>
                    {/* nanti bisa ganti DatePicker */}
                  </div>
                )}
              </div>

              {/* Who */}
              <div
                ref={whoRef}
                className={`mt-3 px-6 py-5 border  border-gray-300 rounded-2xl mx-5 
                        cursor-pointer
                        ${showGuests ? "h-110" : "h-auto"}
                        overflow-hidden flex flex-col
                    `}
                onClick={() => {
                  setShowGuests(true);
                  setStep("who");
                  setShowWhere(false);
                  setShowWhen(false);
                  setShowCheckIn(false);
                  setShowCheckOut(false);
                  setShowTransition(false);
                }}
              >
                {/* Header */}
                <div className="flex justify-between">
                  <p className={`${showGuests ? "text-3xl " : "text-2xl"} font-medium text-gray-700`}>{showGuests ? "Who?" : "Who"}</p>
                  <p className="text-lg font-medium text-gray-900">{getGuestText()}</p>
                </div>

                {/* Garis */}
                {showGuests && <div className="mt-3 w-full h-px bg-gray-300" />}

                {/* Konten bawah */}
                {showGuests && (
                  <div className="mt-auto pt-3">
                    <p className="text-sm text-gray-500 italic">select number of guests</p>
                  </div>
                )}
              </div>

              {showTransition && !isSearchEnabled ? (
                <div className="mt-auto flex flex-row justify-between p-4">
                  <button
                    onClick={() => {
                      setDestination("");
                      setCheckInDate(null);
                      setCheckOutDate(null);
                      setAdults(0);
                      setChildren(0);
                      setInfants(0);
                      setShowWhere(false);
                      setShowWhen(false);
                      setShowGuests(false);
                      setShowCheckIn(false);
                      setShowTransition(false);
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
                        setShowCheckIn(true);
                        setShowTransition(true);
                        setTimeout(() => {
                          whenRef.current?.scrollIntoView({ behavior: "smooth" });
                        }, 100);
                        return;
                      }

                      if (step === "when") {
                        setStep("who");
                        setShowWhen(false);
                        setShowCheckIn(false);
                        setShowCheckOut(false);
                        setShowGuests(true);
                        setShowTransition(false);

                        setTimeout(() => {
                          whoRef.current?.scrollIntoView({ behavior: "smooth" });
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
        {/* Dropdown Where */}
        {showWhere && (
          <div className="hidden md:block md:absolute fixed m-4 mt-9 md:m-0 md:left-3 md:mt-2 w-[400px] top-32 md:top-18 bg-[#FCFBF7] rounded-2xl shadow-lg border border-gray-200 p-0 md:p-4 z-50 font-secondary">
            <div
              onClick={() => {
                setDestination("Bandung");
                setShowWhere(false);
              }}
              className="flex items-center gap-4 p-1 md:p-3 hover:bg-gray-100 rounded-xl cursor-pointer"
            >
              <div className="w-10 h-10 flex items-center justify-center rounded-lg md:bg-gray-200">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-gray-700">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c0 0 6-6.75 6-11.25A6 6 0 0 0 6 9.75C6 14.25 12 21 12 21z" />
                  <circle cx="12" cy="9.75" r="2.25" />
                </svg>
              </div>
              <div>
                <p className="text-[16px] font-medium text-gray-800">Bandung</p>
                <p className="text-[14px] text-gray-500">West Java, Indonesia</p>
              </div>
            </div>
          </div>
        )}

        {/* Dropdown Date (check in & check out) */}
        {(showCheckIn || showCheckOut) && (
          <div
            className="md:absolute top-59 md:top-18 fixed left-1/2 -translate-x-1/2 mt-2
                bg-[#FCFBF7] rounded-2xl shadow-lg border border-gray-200
                p-4 z-50 font-secondary"
          >
            <DateRange ranges={dateRange} onChange={handleDateChange} rangeColors={["#7A3E2C"]} months={isMobile ? 1 : 2} direction={isMobile ? "vertical" : "horizontal"} moveRangeOnFirstSelection={false} editableDateInputs={true} />
          </div>
        )}

        {/* Dropdown Guests */}
        {showGuests && (
          <div className="md:absolute fixed top-80 right-14 md:top-18 md:right-3 mt-2 w-[380px] md:bg-[#FCFBF7] rounded-2xl md:shadow-lg md:border border-gray-200 px-1 md:px-7 py-5 z-50 font-secondary">
            <GuestRow title="Adults" subtitle="Age 13 or above" value={adults} onChange={setAdults} />
            <GuestRow title="Children" subtitle="Age 2–12" value={children} onChange={setChildren} />
            <GuestRow title="Infants" subtitle="Under 2" value={infants} onChange={setInfants} />
          </div>
        )}
      </div>
    );
}