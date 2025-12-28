"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    BadgePercent,
    Bath,
    Bed,
    Check,
    ChevronDown,
    Star,
    User,
} from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import Link from "next/link";
import type { villas } from "@/app/data/villas";

import { DateRange, Range } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { FiMinus, FiPlus } from "react-icons/fi";
import { useRouter } from "next/navigation";

type Villa = (typeof villas)[number];

interface DetailProps {
    villa: Villa;
    date: Date | undefined;
    setDate: (date: Date | undefined) => void;
}

export default function StaysDetail({ villa, date, setDate }: DetailProps) {
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [openSheet, setOpenSheet] = useState(false);

    // state check-in & check-out
    const [checkIn, setCheckIn] = useState<Date | undefined>(undefined);
    const [checkOut, setCheckOut] = useState<Date | undefined>(undefined);
    const router = useRouter();

    // state visual kalender
    const [dateRange, setDateRange] = useState<Range[]>([
        {
            startDate: undefined,
            endDate: undefined,
            key: "selection",
        },
    ]);

    // state untuk Who
    const [showGuestModal, setShowGuestModal] = useState(false);
    const [guests, setGuests] = useState<number>(0);

    const formatDate = (d?: Date) => {
        if (!d) return "Add Dates";
        return d.toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    const getCheckInText = () => formatDate(checkIn);
    const getCheckOutText = () => formatDate(checkOut);

    const handleDateChange = (item: any) => {
        const sel = item.selection as Range;

        // 1) belum ada apa-apa → klik pertama = check-in
        if (!checkIn && !checkOut) {
            if (sel.startDate) {
                setCheckIn(sel.startDate);
                setDate(sel.startDate); // sync ke parent
                setDateRange([
                    {
                        ...sel,
                        endDate: sel.startDate, // highlight 1 hari saja
                    },
                ]);
            }
            return;
        }

        // 2) sudah ada check-in, belum ada check-out → klik kedua = check-out
        if (checkIn && !checkOut) {
            const start = sel.startDate ?? checkIn;
            const end = sel.endDate ?? sel.startDate ?? checkIn;

            const startDate =
                start && end && start > end ? end : start;
            const endDate =
                start && end && start > end ? start : end;

            setCheckIn(startDate || undefined);
            setCheckOut(endDate || undefined);

            setDateRange([
                {
                    ...sel,
                    startDate: startDate || undefined,
                    endDate: endDate || undefined,
                },
            ]);

            setDate(startDate || undefined);

            if (startDate && endDate) {
                setShowDatePicker(false); // auto close setelah pilih checkout
            }
            return;
        }

        // 3) sudah ada check-in & check-out → klik lagi = mulai range baru
        if (checkIn && checkOut) {
            if (sel.startDate) {
                setCheckIn(sel.startDate);
                setCheckOut(undefined);
                setDate(sel.startDate);
                setDateRange([
                    {
                        ...sel,
                        endDate: sel.startDate,
                    },
                ]);
            }
        }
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
    }
    const handleNext = () => {
      localStorage.setItem("reserveType", "stay");
      router.push(`/houses/villa/${villa.id}/reserve?tab=stay`);
    };
    const formatLabelDate = (date: Date | null) => {
      if (!date) return "Select dates";
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
    };
    const isMobile = useMediaQuery("(max-width: 767px)");

    return (
      <>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-10">
          {/* LEFT SIDE */}
          <div className="lg:col-span-2 md:space-y-6">
            <p className="md:hidden font-primary text-[40px] font-semibold">{villa.name}</p>

            <p className="font-primary text-[20px] md:text-[40px] md:font-semibold mb-4">A tranquil stay in the city</p>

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

                    /* MOBILE FULLSCREEN */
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

          {/* RIGHT SIDE */}
          <div className="lg:col-span-1 mt-5">
            <Card className="hidden md:block fixed md:sticky bottom-0 z-99 md:z-0 md:top-2/12 py-10 px-10 lg:py-5 lg:px-5 xl:py-10 xl:px-10 rounded-xl shadow-xl bg-[#fcfbf7] border-[#E7E6E2]">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[16px] lg:text-[13px] xl:text-[16px] font-primary font-bold text-[#2D2A29]">Weekdays</p>
                  <p className="font-secondary text-[18px] lg:text-[14px] xl:text-[18px] text-[#959290]">
                    From <span className="font-bold text-black">{villa.weekdayPrice}</span>
                  </p>
                </div>
                <div>
                  <p className="text-[16px] lg:text-[13px] xl:text-[16px] font-primary font-bold text-[#2D2A29]">Weekends</p>
                  <p className="font-secondary text-[18px] lg:text-[14px] xl:text-[18px] text-[#959290]">
                    From <span className="font-bold text-black">{villa.weekdayPrice}</span>
                  </p>
                </div>
              </div>

              <p className="text-[18px] lg:text-[14px] xl:text-[18px] font-secondary text-gray-500 italic flex items-center justify-center gap-1">
                <BadgePercent className="w-5 h-5" />
                Prices include all fees
              </p>

              {/* CARD RESERVATION */}
              <div className="rounded-lg overflow-hidden border border-gray-200 text-sm text-gray-500">
                {/* Dates */}
                <div className="grid grid-cols-2 divide-x divide-gray-200 border-b border-gray-200">
                  <div className="flex flex-col p-4 bg-[#F8F7F2] border-[#E7E6E2]">
                    <span className="text-sm lg:text-xs xl:text-sm font-medium font-secondary">
                      Check in <span className="text-gray-400">(Optional)</span>
                    </span>
                    <span className="text-gray-400 text-sm lg:text-xs xl:text-sm font-secondary cursor-pointer" onClick={() => setShowDatePicker(true)}>
                      {getCheckInText()}
                    </span>
                  </div>

                  <div className="flex flex-col p-4 bg-[#F8F7F2] border-[#E7E6E2]">
                    <span className="text-sm lg:text-xs xl:text-sm font-medium font-secondary">
                      Check out <span className="text-gray-400">(Optional)</span>
                    </span>
                    <span className="text-sm lg:text-xs xl:text-sm text-gray-400 font-secondary cursor-pointer" onClick={() => setShowDatePicker(true)}>
                      {getCheckOutText()}
                    </span>
                  </div>
                </div>

                {/* Who */}
                <div className="flex justify-between items-center p-4 bg-[#F8F7F2] border-[#E7E6E2] cursor-pointer" onClick={() => setShowGuestModal(true)}>
                  <div className="flex flex-col">
                    <span className="text-sm lg:text-xs xl:text-sm font-medium font-secondary">
                      Who <span className="text-gray-400">(Optional)</span>
                    </span>
                    <span className="text-sm lg:text-xs xl:text-sm text-gray-400 font-secondary">{guests > 0 ? `${guests} Guests` : "Add Guests"}</span>
                  </div>
                </div>

                <div className="bg-[#eee9df] px-4 py-4 font-secondary flex justify-between items-center">
                  <p className="lg:text-[12px] font-medium">Three Nights Weekdays</p>
                  <p className="font-bold text-lg lg:text-xs xl:text-lg">{villa.totalPrice}</p>
                </div>
              </div>

              <Link href={`/houses/villa/${villa.id}/reserve`} className="block">
                <Button className="w-full bg-[#7A3E2C] hover:bg-[#693424] text-white rounded-lg py-8">
                  <span className="text-xl xl:text-3xl font-secondary">Reserve</span>
                </Button>
              </Link>

              <p className="text-sm text-center font-secondary font-bold text-black italic">You won’t be charged yet</p>
            </Card>

            {/* mobile */}
            <Card
              className={`
                fixed bottom-0 left-0 right-0
                z-2222
                bg-[#fcfbf7]
                border-t border-[#E7E6E2]
                shadow-[0_-8px_30px_rgba(0,0,0,0.12)]
                md:hidden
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
                      <p className="text-xs text-gray-400 italic ">{checkIn && checkOut ? `${formatLabelDate(checkIn)} – ${formatLabelDate(checkOut)}` : ""}</p>
                    </div>

                    <Button onClick={() => setOpenSheet(true)} className="bg-[#7A3E2C] hover:bg-[#693424] text-white px-8 py-7 rounded-xl">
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
                          <p className="text-lg text-gray-400">{checkIn && checkOut ? `${formatLabelDate(checkIn)} – ${formatLabelDate(checkOut)}` : ""}</p>
                        </div>
                        <button onClick={() => setShowDatePicker(true)} className="cursor-pointer rounded-full bg-[#EDEBE6] px-4 py-1 text-lg">
                          change
                        </button>
                      </div>
                      <hr className="text-gray-300" />
                      <div className="flex justify-between items-center">
                        <div className="flex flex-col">
                          <span className="text-gray-500 text-lg">Guests</span>
                          <span className="text-lg text-gray-400 font-secondary">{guests > 0 ? `${guests} Guests` : ""}</span>
                        </div>
                        <button onClick={() => setShowGuestModal(true)} className="cursor-pointer rounded-full bg-[#EDEBE6] px-4 py-1 text-lg">
                          change
                        </button>
                      </div>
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

        {/* MODAL KALENDER RANGE */}
        {showDatePicker && (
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

        {/* MODAL WHO (GUESTS) – DESIGN SEPERTI CONTOH */}
        {showGuestModal && (
          <div
            className="fixed inset-0 z-3333 flex items-center justify-center bg-black/30"
            onClick={() => setShowGuestModal(false)} // klik luar → tutup
          >
            <div
              className="bg-[#FDFBF6] rounded-3xl shadow-2xl border border-[#E5E2DD] px-8 py-6 w-[420px]"
              onClick={(e) => e.stopPropagation()} // blok klik di dalam
            >
              <div className="flex items-center justify-between font-secondary">
                <span className="text-[15px] font-medium text-[#2D2A29]">Add Guests</span>

                <div className="flex items-center gap-3 text-[13px] text-[#7A7A75]">
                  <button onClick={() => setGuests(Math.max(0, guests - 1))} disabled={guests === 0} className="text-[15px] hover:text-gray-800 disabled:opacity-40 transition">
                    <FiMinus size={14} />
                  </button>
                  <span className="text-[15px] w-3 text-center">{guests}</span>
                  <button onClick={() => setGuests(guests + 1)} className="text-[15px] hover:text-gray-800 transition">
                    <FiPlus size={14} />
                  </button>
                </div>
              </div>

              <div className="mt-3 border-b border-[#CFCBC5]" />
            </div>
          </div>
        )}
      </>
    );
}
