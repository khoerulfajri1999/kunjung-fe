"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BadgePercent, Bath, Bed, Check, Star, User } from "lucide-react";
// Calendar untuk section Availability
import { Calendar as AvailabilityCalendar } from "@/components/ui/calendar";
import type { villas } from "@/app/data/villas";
import Link from "next/link";

import { DateRange, Range } from "react-date-range";
import { Calendar } from "@/components/ui/calendar";
// import Calendar from "react-date-range/dist/components/Calendar";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { FiMinus, FiPlus } from "react-icons/fi";
import { addDays, format } from "date-fns";
import { useRouter } from "next/navigation";

type Villa = (typeof villas)[number];

type ShootType = "instacation" | "session-morning" | "session-afternoon" | "session-fullday" | undefined;

interface DetailProps {
  villa: Villa;
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
}

export default function ShootDetail({ villa, date, setDate }: DetailProps) {
  // date range (untuk instacation)
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [checkIn, setCheckIn] = useState<Date | undefined>(undefined);
  const [checkOut, setCheckOut] = useState<Date | undefined>(undefined);
  const [dateRange, setDateRange] = useState<Range[]>([{ startDate: undefined, endDate: undefined, key: "selection" }]);

  // crew
  const [showCrewModal, setShowCrewModal] = useState(false);
  const [openSheet, setOpenSheet] = useState(false);
  // const [crew, setCrew] = useState<number>(12);
  const [crew, setCrew] = useState<number | undefined>(undefined);

  // type of shoot
  const [showTypeModal, setShowTypeModal] = useState(false);
  // const [shootType, setShootType] = useState<ShootType>("instacation");
  const [shootType, setShootType] = useState<ShootType>(undefined);
  const [openShootSection, setOpenShootSection] = useState<"instacation" | "session">("instacation");

  const isSessionShoot = shootType === "session-morning" || shootType === "session-afternoon" || shootType === "session-fullday";

  // quick options untuk popup single date (WHEN-style)
  const today = new Date();
  const tomorrow = addDays(today, 1);
  const weekendStart = addDays(today, 1);
  const weekendEnd = addDays(today, 2);
  const router = useRouter();

  const handleDateChange = (item: any) => {
    const sel = item.selection as Range;

    if (!checkIn && !checkOut) {
      if (sel.startDate) {
        setCheckIn(sel.startDate);
        setDate(sel.startDate);
        setDateRange([{ ...sel, endDate: sel.startDate }]);
      }
      return;
    }

    if (checkIn && !checkOut) {
      const start = sel.startDate ?? checkIn;
      const end = sel.endDate ?? sel.startDate ?? checkIn;

      const startDate = start && end && start > end ? end : start;
      const endDate = start && end && start > end ? start : end;

      setCheckIn(startDate || undefined);
      setCheckOut(endDate || undefined);
      setDateRange([{ ...sel, startDate, endDate }]);
      setDate(startDate || undefined);

      if (startDate && endDate) setShowDatePicker(false);
      return;
    }

    if (checkIn && checkOut && sel.startDate) {
      setCheckIn(sel.startDate);
      setCheckOut(undefined);
      setDate(sel.startDate);
      setDateRange([{ ...sel, endDate: sel.startDate }]);
    }
  };

  const getShootTypeLabel = () => {
    // 📱 MOBILE → kosong kalau belum pilih
    if (isMobile && !shootType) return "";

    switch (shootType) {
      case "instacation":
        return "Instacation";
      case "session-morning":
        return "Session shoot – Morning";
      case "session-afternoon":
        return "Session shoot – Afternoon";
      case "session-fullday":
        return "Session shoot – Full day";
      default:
        // 🖥️ DESKTOP fallback
        return isMobile ? "" : "Instacation";
    }
  };

  const handleNext = () => {
    localStorage.setItem("reserveType", "shoot");

    if (date) {
      localStorage.setItem("reserveDate", date.toISOString());
    }

    localStorage.setItem(
      "reserveVilla",
      JSON.stringify({
        id: villa.id,
        name: villa.name,
        address: villa.address,
        descImages: villa.descImages?.[0],
        weekdayPrice: villa.weekdayPrice,
      })
    );

    router.push(`/houses/villa/${villa.id}/reserve?tab=shoot`);
  };

  // handler pilih single date (SESSION SHOOT) – sama konsep dengan WHEN
  const applySingleDate = (d: Date) => {
    setDate(d);
    setShowDatePicker(false);
  };

  const useMediaQuery = (query: string) => {
    const [matches, setMatches] = useState(false);

    useEffect(() => {
      const media = window.matchMedia(query);
      setMatches(media.matches);

      const listener = () => setMatches(media.matches);
      media.addEventListener("change", listener);

      return () => media.removeEventListener("change", listener);
    }, [query]);

    return matches;
  };
  const isMobile = useMediaQuery("(max-width: 767px)");

  const formatDateRangeText = () => {
    // 🔹 Kalau SESSION SHOOT → pakai single date text (mirip When)
    if (isSessionShoot) {
      if (!date) return isMobile ? "" : "Select dates";
      return format(date, "dd MMM yyyy");
    }

    // 🔹 INSTACATION
    if (!checkIn || !checkOut) {
      return isMobile ? "" : "Add Dates";
    }

    const startStr = checkIn.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
    });
    const endStr = checkOut.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    return `${startStr} - ${endStr}`;
  };

  const getCrewLabel = () => {
    if (isMobile && !crew) return "";

    if (!crew) return "Add crew";

    return `${crew} person`;
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-10">
        {/* LEFT SIDE */}
        <div className="lg:col-span-2 md:space-y-6">
          <p className="md:hidden font-primary text-[40px] font-semibold">{villa.name}</p>

          <p className="font-primary text-[20px] md:text-[40px] md:font-semibold mb-4">A tranquil stay in the city</p>

          {/* Maximum crew capacity */}
          <div className="md:hidden font-secondary flex justify-between items-center border rounded-xl px-6 py-5 text-[18px] mb-4">
            <span>Maximum crew capacity</span>
            <span className="font-bold">16 crews</span>
          </div>
          <div
            className="
                font-secondary
                border 
                rounded-xl
                md:rounded-lg
                px-6 py-5
                text-xl

                /* MOBILE */
                flex flex-wrap gap-x-8 gap-y-4

                /* DESKTOP */
                md:flex-nowrap md:justify-between md:items-center
                md:gap-0
            "
          >
            {/* Guest */}
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-gray-700" />
              <span className="font-medium">{villa.guests}</span>
              <span>Guest</span>
            </div>

            {/* Divider Desktop */}
            <span className="hidden md:block h-6 w-px bg-gray-500"></span>

            {/* Bedrooms */}
            <div className="flex items-center gap-3">
              <Bed className="w-5 h-5 text-gray-700" />
              <span className="font-medium">{villa.bedrooms}</span>
              <span>Bedrooms</span>
            </div>

            {/* Divider Desktop */}
            <span className="hidden md:block h-6 w-px bg-gray-500"></span>

            {/* Bathrooms */}
            <div className="flex items-center gap-3">
              <Bath className="w-5 h-5 text-gray-700" />
              <span className="font-medium">{villa.bathrooms}</span>
              <span>Bathrooms</span>
            </div>
          </div>

          {/* Maximum crew capacity */}
          <div className="hidden font-secondary md:flex justify-between items-center border rounded-md px-6 py-5 text-[18px]">
            <span>Maximum crew capacity</span>
            <span className="font-bold">16 crews</span>
          </div>

          <p className="text-gray-600 max-w-5xl text-[20px] md:text-[25px] font-secondary mt-10">
            Feel both the 90’s weather and the taste of a metropolitan Bandung city during your staycation, without needing to move from one house to another.
          </p>

          <div className="mt-5 flex items-center border rounded-xl md:rounded-md px-5 py-3 w-fit gap-4 text-sm text-gray-700">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 fill-black text-black" />
              <span className="font-semibold text-lg md:text-md">{villa.rating}</span>
            </div>

            <span className="h-5 w-px bg-gray-500"></span>

            <span className="text-black text-lg md:text-md">{villa.reviews} reviews</span>
          </div>

          <hr className="my-6 border-gray-300 mt-10" />

          <div className="mt-10 ">
            {villa.description.split("\n\n").map((p, i) => (
              <p key={i} className="text-gray-700 mb-4 text-[20px] md:text-[25px] font-secondary">
                {p}
              </p>
            ))}
          </div>

          <div>
            <h2 className="text-[35px] md:text-[40px] font-primary font-semibold mt-10">Things To-Do</h2>
            <p className="text-gray-700 mt-3 text-[20px] md:text-[25px]">{villa.thingsToDo}</p>
          </div>

          <hr className="my-6 border-gray-300 mt-10" />

          <div>
            <h2 className="text-[35px] md:text-[40px] font-primary font-semibold mt-10">Amenities</h2>

            <div className="grid grid-cols-2 md:grid-cols-3 text-gray-700">
              {villa.amenities.map((a, i) => (
                <div key={i} className="flex items-center gap-2 mt-5">
                  <Check className="w-5 h-5" />
                  <span className="font-secondary text-[18px] md:text-[23px]">{a}</span>
                </div>
              ))}
            </div>
          </div>

          <hr className="my-6 border-gray-300 mt-10" />

          <div>
            <h2 className="text-[35px] md:text-[40px] font-primary font-semibold mt-10">Availability</h2>

            <div
              className="
                    mt-5
                    md:rounded-md md:border md:inline-block md:p-4
                    inset-0 z-40
                    md:static md:inset-auto md:z-auto md:bg-transparent
                "
            >
              {/* HEADER MOBILE */}
              <div className="md:hidden flex items-center justify-between mb-4">
                <span className="font-medium text-lg">Select date</span>
              </div>
              <Calendar mode="single" selected={date} onSelect={setDate} numberOfMonths={isMobile ? 1 : 2} pagedNavigation className="w-full md:border-0 border border-gray-300 rounded-xl" />
            </div>
          </div>

          <hr className="my-6 border-gray-300 mt-10" />

          <div>
            <h2 className="text-[35px] md:text-[40px]  font-primary font-semibold mt-10">Location</h2>
            <p className="text-gray-700 mt-5 text-[20px] md:text-[25px] font-secondary">{villa.address}</p>

            <iframe src={villa.mapUrl} width="100%" height="500" className="rounded-sm mt-5" loading="lazy"></iframe>
          </div>
        </div>

        {/* RIGHT SIDE – SHOOT BOOKING CARD */}
        <div className="lg:col-span-1 mt-5">
          <Card className="hidden sticky top-2/12 py-10 px-10 rounded-xl shadow-xl bg-[#fcfbf7] border-[#E7E6E2] md:flex flex-col gap-6">
            <div className="rounded-lg border border-gray-200 bg-[#F8F7F2] text-sm text-gray-700 overflow-hidden">
              {/* Dates */}
              <div className="flex justify-between items-center px-4 py-4 border-b border-gray-200">
                <div className="flex flex-col">
                  <span className="text-[11px] font-secondary text-gray-500 uppercase tracking-wide">Dates</span>
                  <span className="text-[14px] font-secondary text-[#2D2A29]">{formatDateRangeText()}</span>
                </div>
                <button className="text-[12px] font-secondary text-[#7A3E2C] bg-[#EDE5DD] rounded-md px-3 py-1" onClick={() => setShowDatePicker(true)}>
                  change
                </button>
              </div>

              {/* Type of shoot */}
              <div className="flex justify-between items-center px-4 py-4 border-b border-gray-200">
                <div className="flex flex-col">
                  <span className="text-[11px] font-secondary text-gray-500 uppercase tracking-wide">Type of shoot</span>
                  <span className="text-[14px] font-secondary text-[#2D2A29]">{getShootTypeLabel()}</span>
                </div>
                <button className="text-[12px] font-secondary text-[#7A3E2C] bg-[#EDE5DD] rounded-md px-3 py-1" onClick={() => setShowTypeModal(true)}>
                  change
                </button>
              </div>

              {/* Crew */}
              <div className="flex justify-between items-center px-4 py-4 border-b border-gray-200">
                <div className="flex flex-col">
                  <span className="text-[11px] font-secondary text-gray-500 uppercase tracking-wide">Crew</span>
                  <span className="text-[14px] font-secondary text-[#2D2A29]">{getCrewLabel()}</span>
                </div>
                <button className="text-[12px] font-secondary text-[#7A3E2C] bg-[#EDE5DD] rounded-md px-3 py-1" onClick={() => setShowCrewModal(true)}>
                  change
                </button>
              </div>

              {/* Price row */}
              <div className="flex justify-between items-center px-4 py-4">
                <p className="text-[11px] font-secondary text-gray-500">One Nights Instacation</p>
                <p className="text-[16px] font-secondary font-semibold text-[#2D2A29]">Rp4.500.000</p>
              </div>
            </div>

            <p className="text-[14px] font-secondary text-gray-500 italic flex items-center gap-2">
              <BadgePercent className="w-4 h-4" />
              Prices include all fees
            </p>

            <Link href={`/houses/villa/${villa.id}/reserve`} className="block">
              <Button className="w-full bg-[#7A3E2C] hover:bg-[#693424] text-white rounded-lg py-8">
                <span className="text-3xl font-secondary">Reserve</span>
              </Button>
            </Link>

            <p className="text-[12px] text-center font-secondary text-black italic mt-2">You won’t be charged yet</p>
          </Card>
          {/* mobile */}
          <Card
            className={`
                fixed bottom-0 left-0 right-0
                z-2222
                bg-[#fcfbf7]
                border-t border-[#E7E6E2]
                shadow-[0_-8px_30px_rgba(0,0,0,0.12)]
                
                lg:hidden
                overflow-hidden
                    ${openSheet ? "h-[92vh] rounded-t-3xl" : "h-[96px] rounded-t-2xl"}
                `}
          >
            {/* HANDLE BAR */}
            <div className={`${openSheet ? "block" : "hidden"} w-full cursor-pointer`} onClick={() => setOpenSheet(!openSheet)}>
              <div className={`${openSheet ? "block  h-1.5" : "hidden"} w-12 justify-center items-center mx-auto rounded-full bg-gray-300`} />
            </div>
            {/* COLLAPSED */}
            <div className="justify-center items-center ">
              {!openSheet && (
                <div className="flex items-center justify-between px-6 pb-4" onClick={() => setOpenSheet(true)}>
                  <div>
                    <p className="text-xl font-primary font-semibold text-black">{villa.weekdayPrice}</p>
                    <p className="text-xs text-gray-400 italic">{formatDateRangeText()}</p>
                  </div>

                  <Button className="bg-[#7A3E2C] hover:bg-[#693424] text-white px-8 py-7 rounded-xl">
                    <span className="text-lg font-secondary">Reserve</span>
                  </Button>
                </div>
              )}
            </div>

            {/* EXPANDED */}
            {openSheet && (
              <div className="px-6 pb-8 overflow-y-auto h-full font-secondary">
                {/* HEADER */}
                <div className="border border-gray-400 rounded-2xl p-5">
                  <div className="flex gap-4 mt-4">
                    <img src={villa.descImages[0]} alt={villa.name} className="w-28 h-28 rounded-xl object-cover" />

                    <div>
                      <h3 className="text-xl font-primary font-semibold">{villa.name}</h3>
                      <p className="text-sm text-gray-500">{villa.address}</p>
                      <p className="text-sm mt-1">
                        ⭐ {villa.rating} <span className="text-gray-400">({villa.reviews})</span>
                      </p>
                    </div>
                  </div>
                  <p className="text-sm mt-4 text-gray-500">{villa.description}</p>

                  {/* INFO */}
                  <div className="mt-6 space-y-4 text-sm">
                    <hr className="text-gray-300" />
                    <div className="flex justify-between items-center">
                      <div className="flex flex-col">
                        <span className="text-gray-500 text-lg">Dates</span>
                        {/* <p className="text-lg text-gray-400">{checkIn && checkOut ? `${formatLabelDate(checkIn)} – ${formatLabelDate(checkOut)}` : ""}</p> */}
                        <span className="text-[14px] font-secondary text-[#2D2A29]">{formatDateRangeText()}</span>
                      </div>
                      <button onClick={() => setShowDatePicker(true)} className="cursor-pointer rounded-full bg-[#EDEBE6] px-4 py-1 text-lg">
                        change
                      </button>
                    </div>
                    <hr className="text-gray-300" />
                    <div className="flex justify-between items-center">
                      <div className="flex flex-col">
                        <span className="text-gray-500 text-lg">Type Of Shoot</span>
                        <span className="text-[14px] font-secondary text-[#2D2A29]">{getShootTypeLabel()}</span>
                      </div>
                      <button onClick={() => setShowTypeModal(true)} className="cursor-pointer rounded-full bg-[#EDEBE6] px-4 py-1 text-lg">
                        change
                      </button>
                    </div>
                    <hr className="text-gray-300" />
                    <div className="flex justify-between items-center">
                      <div className="flex flex-col">
                        <span className="text-gray-500 text-lg">Crew</span>
                        <span className="text-[14px] font-secondary text-[#2D2A29]">{crew ? crew + " person" : ""}</span>
                        {/* <p className="text-lg text-gray-400">{checkIn && checkOut ? `${formatLabelDate(checkIn)} – ${formatLabelDate(checkOut)}` : ""}</p> */}
                      </div>
                      <button className="cursor-pointer rounded-full bg-[#EDEBE6] px-4 py-1 text-lg" onClick={() => setShowCrewModal(true)}>
                        change
                      </button>
                    </div>
                    <hr className="text-gray-300" />
                    <hr className="text-gray-300" />
                    <div className="flex justify-between">
                      <span className="text-gray-500 text-lg">Price</span>
                      <span className="font-medium text-lg">{villa.weekdayPrice}</span>
                    </div>
                  </div>
                </div>
                <hr className="mt-5 mb-5 text-gray-300" />
                <div className="border-gray-200">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-lg font-semibold text-gray-800">Price details</p>
                      <p className="text-lg text-gray-500 mt-[2px]">2 nights x Rp6.250.000</p>
                    </div>

                    <div className="self-end">
                      <p className="text-lg font-semibold text-gray-900">Rp12.500.000</p>
                    </div>
                  </div>
                </div>
                <hr className="mt-5 mb-5 text-gray-300" />
                <div className="flex justify-between font-semibold text-base">
                  <span className="text-xl">TOTAL</span>
                  <span className="text-xl">{villa.weekdayPrice}</span>
                </div>

                {/* FOOTER */}
                <div className="mt-8  flex justify-between items-end">
                  <button onClick={() => setOpenSheet(false)} className="cursor-pointer text-lg text-gray-500">
                    cancel
                  </button>

                  <Button onClick={handleNext} className="bg-[#7A3E2C] hover:bg-[#693424] text-lg text-white px-10 py-5 rounded-xl">
                    next
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* === DATE MODALS === */}

      {/* 1) INSTACATION → RANGE (seperti sebelumnya) */}
      {showDatePicker && !isSessionShoot && (
        <div className="fixed inset-0 z-3333 flex items-center justify-center bg-black/30" onClick={() => setShowDatePicker(false)}>
          <div className="bg-[#FCFBF7] rounded-2xl shadow-xl border border-gray-200 p-6" onClick={(e) => e.stopPropagation()}>
            <DateRange
              ranges={[
                {
                  startDate: checkIn || new Date(),
                  endDate: checkOut || checkIn || new Date(),
                  key: "selection",
                },
              ]}
              onChange={handleDateChange}
              rangeColors={[checkIn ? "#7A3E2C" : "transparent"]}
              months={isMobile ? 1 : 2}
              direction="horizontal"
              moveRangeOnFirstSelection={false}
              editableDateInputs={false}
            />
          </div>
        </div>
      )}

      {/* 2) SESSION SHOOT → SINGLE DATE POPUP (layout seperti WHEN) */}
      {showDatePicker && isSessionShoot && (
        <div className="fixed inset-0 z-3333 flex items-center justify-center bg-black/30" onClick={() => setShowDatePicker(false)}>
          <div className="bg-[#FCFBF7] rounded-2xl shadow-xl border border-gray-200 p-0" onClick={(e) => e.stopPropagation()}>
            <div
              className="
                bg-[#FCFBF7] rounded-2xl font-secondary overflow-hidden
                flex flex-col
                w-full max-w-full
                md:flex-row
                md:w-[580px]
                "
            >
              {/* LEFT QUICK OPTIONS */}
              <div
                className="
                    bg-[#F9F8F4]
                    flex flex-row gap-3 p-4
                    overflow-x-auto
                    border-b border-gray-200

                    md:w-[40%]
                    md:flex-col
                    md:border-b-0
                    md:border-r
                "
              >
                <div className="p-3 rounded-xl hover:bg-gray-100 cursor-pointer" onClick={() => applySingleDate(today)}>
                  <p className="font-semibold text-gray-800">Today</p>
                  <p className="text-sm text-gray-500">{format(today, "MMMM dd")}</p>
                </div>

                <div className="p-3 rounded-xl hover:bg-gray-100 cursor-pointer" onClick={() => applySingleDate(tomorrow)}>
                  <p className="font-semibold text-gray-800">Tomorrow</p>
                  <p className="text-sm text-gray-500">{format(tomorrow, "MMMM dd")}</p>
                </div>

                <div className="p-3 rounded-xl hover:bg-gray-100 cursor-pointer" onClick={() => applySingleDate(weekendStart)}>
                  <p className="font-semibold text-gray-800">This weekend</p>
                  <p className="text-sm text-gray-500">{`${format(weekendStart, "MMMM dd")} - ${format(weekendEnd, "dd")}`}</p>
                </div>
              </div>

              {/* RIGHT CALENDAR (single date) */}
              <div className="flex-1 bg-white p-5">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(n) => {
                    if (!n) return;
                    applySingleDate(n);
                  }}
                  className="rounded-md border w-full"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CREW MODAL – sama dengan GuestModal style */}
      {showCrewModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-3333" onClick={() => setShowCrewModal(false)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-[#FCFBF7] rounded-3xl shadow-md border border-gray-200 px-8 py-6 w-[340px] sm:w-[380px] font-secondary text-gray-800">
            <div className="flex justify-between items-center mb-2">
              <p className="text-[15px] font-medium text-gray-800">Add Crew</p>
              <div className="flex items-center gap-4 text-gray-600">
                <button onClick={() => setCrew((prev) => Math.max(0, (prev ?? 0) - 1))} disabled={crew === 0} className="text-[15px] hover:text-gray-800 disabled:opacity-40 transition">
                  <FiMinus size={14} />
                </button>
                <span className="text-[15px] w-3 text-center">{crew}</span>
                <button onClick={() => setCrew((prev) => (prev ?? 0) + 1)} className="text-[15px] hover:text-gray-800 transition">
                  <FiPlus size={14} />
                </button>
              </div>
            </div>
            <div className="border-b border-gray-400 mt-3" />
          </div>
        </div>
      )}

      {/* TYPE OF SHOOT MODAL – dengan dropdown Session shoot & tombol select */}
      {showTypeModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-3333" onClick={() => setShowTypeModal(false)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-[#FCFBF7] rounded-3xl shadow-md border border-gray-200 px-8 py-6 w-[340px] sm:w-[380px] font-secondary text-gray-800">
            {/* Instacation row */}
            <button type="button" onClick={() => setOpenShootSection("instacation")} className="w-full text-left">
              <div className="flex justify-between items-center">
                <p className="text-[17px] font-medium text-gray-900">Instacation</p>
                {openShootSection === "instacation" ? <FiMinus size={16} className="text-gray-800" /> : <FiPlus size={16} className="text-gray-800" />}
              </div>
            </button>

            {/* Instacation content + SELECT button */}
            {openShootSection === "instacation" && (
              <div className="mt-2 flex justify-between items-start">
                <p className="text-[13px] text-gray-600 leading-snug">
                  This package include
                  <br />
                  stay &amp; shooting session
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setShootType("instacation");
                    setShowTypeModal(false);
                  }}
                  className={`text-[12px] ${shootType === "instacation" ? "text-gray-500" : "text-gray-700 underline"}`}
                >
                  {shootType === "instacation" ? "selected" : "select"}
                </button>
              </div>
            )}

            <div className="border-b border-gray-300 my-4" />

            {/* Session shoot row */}
            <button type="button" onClick={() => setOpenShootSection("session")} className="w-full text-left">
              <div className="flex justify-between items-center">
                <p className="text-[17px] font-medium text-gray-900">Session shoot</p>
                {openShootSection === "session" ? <FiMinus size={16} className="text-gray-800" /> : <FiPlus size={16} className="text-gray-800" />}
              </div>
            </button>

            {/* Session shoot dropdown */}
            {openShootSection === "session" && (
              <div className="mt-3 space-y-3 text-[13px]">
                {/* Morning */}
                <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                  <div>
                    <p className="text-gray-700">Morning session (5hr)</p>
                    <p className="font-semibold text-gray-900">07am—12pm</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShootType("session-morning");
                      setShowTypeModal(false);
                    }}
                    className={`text-[12px] ${shootType === "session-morning" ? "text-gray-500" : "text-gray-700 underline"}`}
                  >
                    {shootType === "session-morning" ? "selected" : "select"}
                  </button>
                </div>

                {/* Afternoon */}
                <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                  <div>
                    <p className="text-gray-700">Afternoon session (5hr)</p>
                    <p className="font-semibold text-gray-900">01pm—06pm</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShootType("session-afternoon");
                      setShowTypeModal(false);
                    }}
                    className={`text-[12px] ${shootType === "session-afternoon" ? "text-gray-500" : "text-gray-700 underline"}`}
                  >
                    {shootType === "session-afternoon" ? "selected" : "select"}
                  </button>
                </div>

                {/* Full day */}
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-gray-700">Full day session (11hr)</p>
                    <p className="font-semibold text-gray-900">07am—06pm</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShootType("session-fullday");
                      setShowTypeModal(false);
                    }}
                    className={`text-[12px] ${shootType === "session-fullday" ? "text-gray-500" : "text-gray-700 underline"}`}
                  >
                    {shootType === "session-fullday" ? "selected" : "select"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
