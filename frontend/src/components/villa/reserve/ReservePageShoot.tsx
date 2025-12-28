"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { CreditCard, Banknote, MapPin, Star } from "lucide-react";
import type { villas } from "@/app/data/villas";

// 🟢 Tambahan import
import { DateRange, Range } from "react-date-range";
import DateModal from "./DateModal";
import GuestModal from "./GuestModal";
import { addDays, format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { FiMinus, FiPlus } from "react-icons/fi";

type ShootType = "instacation" | "session-morning" | "session-afternoon" | "session-fullday" | undefined;
type ReserveVilla = {
  id: string;
  name: string;
  address: string;
  descImages?: string;
  weekdayPrice: string;
};
export default function ReservePage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [selectedBank, setSelectedBank] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [payment, setPayment] = useState(false);
  const [villa, setVilla] = useState<ReserveVilla | null>(null);
  const [checkIn, setCheckIn] = useState<Date | undefined>(undefined);
  const [checkOut, setCheckOut] = useState<Date | undefined>(undefined);
  const [showPaymentMethod, setShowPaymentMethod] = useState(false);
  const [formPaymentMethod, setFormPaymentMethod] = useState(false);
  const [openShootSection, setOpenShootSection] = useState<"instacation" | "session">("instacation");
  const [showCrewModal, setShowCrewModal] = useState(false);
  const [showGopay, setShowGopay] = useState(false);
  const [crew, setCrew] = useState<number | undefined>(undefined);
  const [showCard, setShowCard] = useState(false);
  const [showVa, setShowVa] = useState(false);
  const [gopayNumber, setGopayNumber] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTypeModal, setShowTypeModal] = useState(false);

  const [showDateModal, setShowDateModal] = useState(false);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [dateRange, setDateRange] = useState<Range[]>([{ startDate: new Date(), endDate: new Date(), key: "selection" }]);
  const [guests, setGuests] = useState(10);
  const [shootType, setShootType] = useState<ShootType>(undefined);
  const isSessionShoot = shootType === "session-morning" || shootType === "session-afternoon" || shootType === "session-fullday";
  const [mobileStep, setMobileStep] = useState<number>(1);
  const [date, setDate] = useState<Date | undefined>(undefined);

   useEffect(() => {
     const storedDate = localStorage.getItem("reserveDate");

     if (storedDate) {
       setDate(new Date(storedDate));
     }

     const raw = localStorage.getItem("reserveVilla");

     if (!raw) {
       console.log("reserveVilla kosong");
       return;
     }

     try {
       const parsed = JSON.parse(raw);
       setVilla(parsed);
       console.log("ini villa :", villa);
     } catch (e) {
       console.error("Gagal parse reserveVilla", e);
     }

     localStorage.removeItem("reserveVilla");
     localStorage.removeItem("reserveDate");
   }, []);

  // Toggle metode pembayaran
  const handlePaymentSelect = (option: string) => {
    setSelected(selected === option ? null : option);
    if (option !== "va") setSelectedBank(null);
  };

  // Toggle bank
  const handleBankSelect = (bank: string) => {
    setSelectedBank(selectedBank === bank ? null : bank);
  };

  const handleNext = () => {
    if (mobileStep === 1) {
      setMobileStep(2);
    } else if (mobileStep === 2) {
      if (!selected) return;
      setConfirmed(true);
      setMobileStep(3);
    }
  };

  const handleChange = () => {
    setConfirmed(false);
  };

  const handleChangePaymentMethod = () => {
    setMobileStep(2);
    setConfirmed(false);
    setFormPaymentMethod(true);
  };

  const handlePayment = () => {
    if (selected === "card") {
      setShowCard(true);
    } else if (selected === "gopay") {
      setShowGopay(true);
    } else if (selected === "va") {
      setShowVa(true);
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
  };
  const isMobile = useMediaQuery("(max-width: 1023px)");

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

  // Menentukan teks metode yang dipilih
  const getPaymentText = () => {
    if (selected === "gopay") return "GoPay";
    if (selected === "card") return "Credit or debit card";
    if (selected === "va") {
      if (selectedBank === "bca") return "Bank Central Asia (VA)";
      if (selectedBank === "mandiri") return "Bank Mandiri (VA)";
      if (selectedBank === "bni") return "Bank Negara Indonesia (VA)";
      return "Bank transfer (Virtual Account)";
    }
    return "";
  };
  const bankList = [
    { id: "bca", name: "Bank Central Asia", src: "/images/bca.png" },
    { id: "mandiri", name: "Bank Mandiri", src: "/images/mandiri.png" },
    { id: "bni", name: "Bank Negara Indonesia", src: "/images/bni.png" },
  ];

  const selectedBankData = bankList.find((b) => b.id === selectedBank);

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

  const today = new Date();
    const tomorrow = addDays(today, 1);
    const weekendStart = addDays(today, 1);
    const weekendEnd = addDays(today, 2);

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

  const applySingleDate = (d: Date) => {
    setDate(d);
    setShowDatePicker(false);
  };

  return (
    <div className="min-h-screen bg-[#FCFBF7] md:py-16 px-6 pt-4 lg:px-10 mt-2 font-secondary text-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* VERSI DESKTOP */}
        {/* === LEFT SIDE === */}
        <div className="hidden lg:block lg:col-span-3 space-y-6">
          {/* === STEP 1 === */}
          <div className="shadow-md rounded-2xl p-8 border-2 border-gray-200">
            <h2 className="text-[20px] font-semibold mb-6 flex justify-between items-center">
              <div>
                <span className="mr-2">1.</span>Add a payment method
              </div>
              {confirmed && (
                <button onClick={handleChange} className="bg-gray-100 text-gray-700 text-sm font-medium px-4 py-1.5 rounded-md hover:bg-gray-200 transition">
                  change
                </button>
              )}
            </h2>

            {/* === Jika SUDAH klik Next === */}
            {confirmed ? (
              <div className="flex items-center gap-3">
                {selected === "gopay" && <Image src="/images/gopay.png" alt="GoPay" width={26} height={26} className="rounded-full" />}
                {selected === "card" && <CreditCard className="w-5 h-5 text-gray-800" />}
                {selected === "va" && <Banknote className="w-5 h-5 text-gray-800" />}
                <span className="font-medium text-gray-800 text-[15px]">{getPaymentText()}</span>
              </div>
            ) : (
              <>
                {/* === CREDIT / DEBIT CARD === */}
                <div onClick={() => handlePaymentSelect("card")} className="flex justify-between items-center pb-4 cursor-pointer">
                  <div>
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-gray-800" />
                      <span className="text-gray-800 font-medium">Credit or debit card</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1 ml-8">
                      <Image src="/images/mastercard.png" alt="MasterCard" width={28} height={18} />
                      <Image src="/images/visa.png" alt="Visa" width={38} height={12} />
                    </div>
                  </div>
                  <div className={`w-[18px] h-[18px] rounded-full border transition ${selected === "card" ? "bg-black border-black" : "border-gray-400"}`}></div>
                </div>

                {/* FORM CARD */}
                {selected === "card" && (
                  <div className="mb-5 border-2 border-gray-200 rounded-xl p-6">
                    <h3 className="text-sm font-semibold text-gray-700 mb-2">Card information</h3>
                    <div className="space-y-3">
                      <input type="text" placeholder="Card number" className="w-full border border-gray-300 rounded-lg px-3 py-3 text-[15px]" />
                      <div className="flex gap-3">
                        <input type="text" placeholder="Expiration" className="w-1/2 border border-gray-300 rounded-lg px-3 py-3 text-[15px]" />
                        <input type="text" placeholder="CVV" className="w-1/2 border border-gray-300 rounded-lg px-3 py-3 text-[15px]" />
                      </div>
                    </div>

                    <h3 className="text-sm font-semibold text-gray-700 mt-5 mb-2">Billing address</h3>
                    <div className="space-y-3">
                      <input type="text" placeholder="Street address" className="w-full border border-gray-300 rounded-lg px-3 py-3 text-[15px]" />
                      <input type="text" placeholder="Apt or suite number" className="w-full border border-gray-300 rounded-lg px-3 py-3 text-[15px]" />
                      <div className="flex gap-3">
                        <input type="text" placeholder="City" className="w-1/2 border border-gray-300 rounded-lg px-3 py-3 text-[15px]" />
                        <input type="text" placeholder="State" className="w-1/2 border border-gray-300 rounded-lg px-3 py-3 text-[15px]" />
                      </div>
                      <div className="flex gap-3">
                        <input type="text" placeholder="ZIP code" className="w-1/2 border border-gray-300 rounded-lg px-3 py-3 text-[15px]" />
                        <select className="w-1/2 border border-gray-300 rounded-lg px-3 py-3 text-[15px]" defaultValue="Indonesia">
                          <option>Indonesia</option>
                          <option>Malaysia</option>
                          <option>Singapore</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* === GOPAY === */}
                <div onClick={() => handlePaymentSelect("gopay")} className="flex justify-between items-center border-t border-gray-200 pt-5 pb-4 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Image src="/images/gopay.png" alt="GoPay" width={26} height={26} className="rounded-full" />
                    <span className="text-gray-800 font-medium">GoPay</span>
                  </div>
                  <div className={`w-[18px] h-[18px] rounded-full border transition ${selected === "gopay" ? "bg-black border-black" : "border-gray-400"}`}></div>
                </div>

                {/* === BANK TRANSFER === */}
                <div className="border-t border-gray-200">
                  <div onClick={() => handlePaymentSelect("va")} className="flex justify-between items-center pt-5 pb-4 cursor-pointer">
                    <div className="flex items-center gap-3">
                      {/* Ganti ikon agar warnanya coklat seperti di gambar */}
                      <Banknote className="w-5 h-5 text-[#7A3E2C]" />
                      <span className="text-gray-800 font-medium">Bank transfer (Virtual Account)</span>
                    </div>
                    <div className={`w-[18px] h-[18px] rounded-full border transition ${selected === "va" ? "bg-black border-black" : "border-gray-400"}`}></div>
                  </div>

                  {/* === BANK LIST === */}
                  {selected === "va" && (
                    <div className="mt-[6px]">
                      {[
                        { id: "bca", name: "Bank Central Asia", src: "/images/bca.png" },
                        { id: "mandiri", name: "Bank Mandiri", src: "/images/mandiri.png" },
                        { id: "bni", name: "Bank Negara Indonesia", src: "/images/bni.png" },
                      ].map((bank) => (
                        <div
                          key={bank.id}
                          className="pl-[32px]" // sejajarkan logo dengan ikon VA
                        >
                          <div className="border-t border-b border-gray-200 flex justify-between items-center py-5 cursor-pointer hover:bg-gray-50 transition" onClick={() => handleBankSelect(bank.id)}>
                            {/* Logo + Nama Bank */}
                            <div className="flex items-center gap-4">
                              <div className="w-[60px] flex justify-center">
                                <Image src={bank.src} alt={bank.name} width={50} height={22} className="object-contain" />
                              </div>
                              <span className="text-gray-800 font-medium text-[15px] leading-[1.4]">{bank.name}</span>
                            </div>

                            {/* Radio Button */}
                            <div className={`w-[18px] h-[18px] rounded-full border transition ${selectedBank === bank.id ? "bg-black border-black" : "border-gray-400"}`}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* === BUTTON NEXT === */}
                <div className="text-right mt-8">
                  <button
                    onClick={handleNext}
                    disabled={!selected}
                    className={`px-8 py-3 rounded-md text-lg font-medium transition ${selected ? "bg-[#7A3E2C] text-white hover:bg-[#693424]" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
                  >
                    next
                  </button>
                </div>
              </>
            )}
          </div>

          {/* === STEP 2 === */}
          {confirmed ? (
            <div className="rounded-2xl p-8 border-2 border-gray-200 shadow-md">
              <h3 className="text-[18px] font-semibold mb-3">
                <span className="mr-2">2.</span>Review your reservations
              </h3>
              <p className="text-gray-600 text-[15px] leading-relaxed mb-6">
                Our team has 24 hours to approve your request. You will pay now, but will receive a full refund if the reservation is not confirmed. Before proceeding with your reservation, please double-check your information.
              </p>
              <button className="w-full bg-[#7A3E2C] hover:bg-[#693424] text-white py-3 rounded-md font-medium text-[16px] transition">make a reservation</button>
            </div>
          ) : (
            <div className="rounded-2xl p-6 border-2 border-gray-200 shadow-md">
              <p className="text-[18px] font-semibold">
                <span className="mr-2">2.</span>Review your reservations
              </p>
            </div>
          )}
        </div>

        {/* === RIGHT SIDE === */}
        <div className="hidden lg:block lg:col-span-2">
          <div className="shadow-md rounded-2xl border border-gray-300 p-8 font-secondary text-gray-800">
            {/* Header Villa */}
            <div className="flex items-start gap-4 mb-4">
              <div className="w-20 h-20 relative rounded-lg overflow-hidden flex-shrink-0">
                <Image src="/images/villa-1.jpg" alt="Silas House" fill className="object-cover" />
              </div>
              <div>
                <h3 className="text-[22px] font-semibold text-gray-900 leading-tight">Silas House</h3>
                <div className="flex items-center gap-2 text-gray-500 text-[15px]">
                  <MapPin size={14} />
                  <span>Setiabudi, Bandung</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-700 mt-1">
                  <Star className="w-4 h-4 fill-black text-black" />
                  <span className="font-medium">4.9</span>
                  <span className="text-gray-500">(43)</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-[15px] leading-relaxed mb-6">Silas House is a retreat for those who want to feel the warmth in the cool outskirts of Bandung.</p>

            {/* Garis Pembatas */}
            <div className="border-t border-gray-200 my-4"></div>

            {/* Dates Section */}
            {/* Dates Section */}
            <div className="flex justify-between items-center border-gray-200">
              <div>
                <p className="text-[15px] font-semibold text-gray-800 mb-1">Dates</p>
                <p className="text-[15px] text-gray-700">
                  {`${dateRange[0].startDate?.toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                  })} - ${dateRange[0].endDate?.toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}`}
                </p>
              </div>
              <button onClick={() => setShowDateModal(true)} className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-[14px] px-4 py-1.5 rounded-lg font-medium transition">
                change
              </button>
            </div>

            <div className="border-t border-gray-200 my-4"></div>

            {/* Guests Section */}
            <div className="flex justify-between items-center border-gray-200">
              <div>
                <p className="text-[15px] font-semibold text-gray-800 mb-1">Guests</p>
                <p className="text-[15px] text-gray-700">{guests} Guests</p>
              </div>

              {/* 🟢 Tambahkan event untuk buka modal guest */}
              <button onClick={() => setShowGuestModal(true)} className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-[14px] px-4 py-1.5 rounded-lg font-medium transition">
                change
              </button>
            </div>

            <div className="border-t border-gray-200 my-4"></div>

            {/* Price Details */}
            <div className="border-gray-200">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[15px] font-semibold text-gray-800">Price details</p>
                  <p className="text-[14px] text-gray-500 mt-[2px]">2 nights x Rp6.250.000</p>
                </div>

                <div className="self-end">
                  <p className="text-[15px] font-semibold text-gray-900">Rp12.500.000</p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 my-2"></div>

            {/* Total Section */}
            <div className="flex justify-between items-center mt-4 mb-1">
              <span className="text-[16px] font-bold text-gray-900 tracking-tight">TOTAL</span>
              <span className="text-[16px] font-bold text-gray-900 tracking-tight">Rp12.500.000</span>
            </div>

            {/* Price Breakdown */}
            <button className="text-[14px] text-gray-600 underline hover:text-gray-800 transition">Price breakdown</button>
          </div>
        </div>

        {/* VERSI MOBILE */}
        {/* Tampilan TOP */}
        {mobileStep === 1 && (
          <div className="lg:hidden min-h-screen flex flex-col bg-[#FCFBF7]">
            {/* CONTENT */}
            <div className="flex-1 pb-28">
              <h1 className="font-semibold text-lg pb-3">Review and continue</h1>

              <div className="shadow-md rounded-2xl min-h-3/4 border border-gray-300 p-6 font-secondary text-gray-800">
                {/* Header Villa */}
                <div className="flex items-start gap-6 mb-4">
                  <div className="w-30 h-30 relative rounded-2xl overflow-hidden flex-shrink-0">
                    <Image src="/images/villa-1.jpg" alt="Silas House" fill className="object-cover" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-semibold text-gray-900 leading-tight">Silas House</h3>
                    <div className="flex items-center gap-2 text-gray-500 text-xs mt-1">
                      <MapPin size={12} />
                      <span>Setiabudi, Bandung</span>
                    </div>
                    <div className="flex items-center gap-1 text-lg text-gray-700 mt-8">
                      <Star className="w-4 h-4 fill-black text-black" />
                      <span className="font-medium">4.9</span>
                      <span className="text-gray-500">(43)</span>
                    </div>
                  </div>
                </div>
                {/* Description */}
                <p className="text-gray-600 text-md leading-relaxed mb-6">Silas House is a retreat for those who want to feel the warmth in the cool outskirts of Bandung.</p>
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
                </div>
                <div className="border-t border-gray-200 my-4" />
                {/* Price */}
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Price</span>
                  <span className="text-lg font-bold text-gray-900">Rp12.500.000</span>
                </div>
                <div className="border-t border-gray-200 my-4" />
              </div>
            </div>
            <div className="sticky bottom-0 bg-[#FCFBF7] pt-4 pb-4">
              {/* STEP INDICATOR */}
              <div className="flex gap-2 mb-3">
                {[1, 2, 3].map((step) => (
                  <div key={step} className={`h-[4px] flex-1 rounded-full transition-colors duration-300 ${mobileStep >= step ? "bg-[#7A3E2C]" : "bg-gray-300"}`} />
                ))}
              </div>

              <button onClick={() => setMobileStep(2)} className="w-full cursor-pointer bg-[#7A3E2C] text-white py-3 rounded-lg text-lg font-medium">
                next
              </button>
            </div>
          </div>
        )}
        {mobileStep === 2 && (
          <div className={`${showCard || showVa || showGopay ? "hidden" : "block"} lg:hidden min-h-screen flex flex-col`}>
            {/* ===== CONTENT ===== */}
            <div className="flex-1 overflow-y-auto space-y-6 pb-32">
              <div className="space-y-6">
                {/* === STEP 1 === */}
                <div className="shadow-md rounded-2xl p-8 border-2 border-gray-200">
                  <h2 className="text-[20px] font-semibold mb-6 flex justify-between items-center">
                    <div>
                      <span className="mr-2">1.</span>Add a payment method
                    </div>
                    {confirmed && (
                      <button onClick={handleChange} className="bg-gray-100 text-gray-700 text-sm font-medium px-4 py-1.5 rounded-md hover:bg-gray-200 transition">
                        change
                      </button>
                    )}
                  </h2>

                  {/* === CONFIRMED VIEW === */}
                  {confirmed ? (
                    <div className="flex items-center gap-3">
                      {selected === "gopay" && <Image src="/images/gopay.png" alt="GoPay" width={26} height={26} />}
                      {selected === "card" && <CreditCard className="w-5 h-5 text-gray-800" />}
                      {selected === "va" && <Banknote className="w-5 h-5 text-gray-800" />}
                      <span className="font-medium text-gray-800 text-[15px]">{getPaymentText()}</span>
                    </div>
                  ) : (
                    <>
                      {/* === CREDIT / DEBIT CARD === */}
                      <div onClick={() => handlePaymentSelect("card")} className="flex justify-between items-center pb-4 cursor-pointer">
                        <div>
                          <div className="flex items-center gap-3">
                            <CreditCard className="w-5 h-5 text-gray-800" />
                            <span className="text-gray-800 font-medium">Credit or debit card</span>
                          </div>
                          <div className="flex items-center gap-2 mt-1 ml-8">
                            <Image src="/images/mastercard.png" alt="MasterCard" width={28} height={18} />
                            <Image src="/images/visa.png" alt="Visa" width={38} height={12} />
                          </div>
                        </div>
                        <div className={`w-[18px] h-[18px] rounded-full border ${selected === "card" ? "bg-black border-black" : "border-gray-400"}`} />
                      </div>

                      {/* === GOPAY === */}
                      <div onClick={() => handlePaymentSelect("gopay")} className="flex justify-between items-center border-t border-gray-200 py-4 cursor-pointer">
                        <div className="flex items-center gap-3">
                          <Image src="/images/gopay.png" alt="GoPay" width={26} height={26} />
                          <span className="font-medium">GoPay</span>
                        </div>
                        <div className={`w-[18px] h-[18px] rounded-full border ${selected === "gopay" ? "bg-black border-black" : "border-gray-400"}`} />
                      </div>

                      {/* === BANK TRANSFER === */}
                      <div className="border-t border-gray-200">
                        <div onClick={() => handlePaymentSelect("va")} className="flex justify-between items-center py-4 cursor-pointer">
                          <div className="flex items-center gap-3">
                            <Banknote className="w-5 h-5 text-[#7A3E2C]" />
                            <span className="font-medium">Bank transfer (Virtual Account)</span>
                          </div>
                          <div className={`w-[18px] h-[18px] rounded-full border ${selected === "va" ? "bg-black border-black" : "border-gray-400"}`} />
                        </div>

                        {selected === "va" && showVa && (
                          <div className="mt-2 space-y-2 pl-8">
                            {[
                              { id: "bca", name: "Bank Central Asia", src: "/images/bca.png" },
                              { id: "mandiri", name: "Bank Mandiri", src: "/images/mandiri.png" },
                              { id: "bni", name: "Bank Negara Indonesia", src: "/images/bni.png" },
                            ].map((bank) => (
                              <div key={bank.id} onClick={() => handleBankSelect(bank.id)} className="border rounded-lg px-4 py-3 flex justify-between items-center cursor-pointer">
                                <div className="flex items-center gap-4">
                                  <Image src={bank.src} alt={bank.name} width={48} height={22} />
                                  <span className="font-medium">{bank.name}</span>
                                </div>
                                <div className={`w-[18px] h-[18px] rounded-full border ${selectedBank === bank.id ? "bg-black border-black" : "border-gray-400"}`} />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
            {formPaymentMethod ? (
              <div className="sticky bottom-0 bg-[#FCFBF7] pt-4 pb-4">
                {/* ACTION BUTTON */}
                <div className="flex gap-30">
                  {/* BACK */}
                  <button onClick={() => setMobileStep(3)} className="cursor-pointer flex-1 border border-gray-300 py-3 rounded-lg text-lg font-medium text-gray-700">
                    back
                  </button>

                  {/* NEXT */}
                  <button onClick={handlePayment} disabled={!selected} className={`cursor-pointer flex-1 py-3 rounded-lg text-lg font-medium ${selected ? "bg-[#7A3E2C] text-white" : "bg-gray-200 text-gray-400"}`}>
                    next
                  </button>
                </div>
              </div>
            ) : (
              <div className="sticky bottom-0 bg-[#FCFBF7] pt-4 pb-4">
                {/* STEP INDICATOR */}
                <div className="flex gap-2 mb-3">
                  {[1, 2, 3].map((step) => (
                    <div key={step} className={`h-[4px] flex-1 rounded-full transition-colors duration-300 ${mobileStep >= step ? "bg-[#7A3E2C]" : "bg-gray-300"}`} />
                  ))}
                </div>

                {/* ACTION BUTTON */}
                <div className="flex gap-3">
                  {/* BACK */}
                  <button onClick={() => setMobileStep((prev) => Math.max(prev - 1, 1))} className="cursor-pointer flex-1 border border-gray-300 py-3 rounded-lg text-lg font-medium text-gray-700">
                    back
                  </button>

                  {/* NEXT */}
                  <button onClick={handlePayment} disabled={!selected} className={`cursor-pointer flex-1 py-3 rounded-lg text-lg font-medium ${selected ? "bg-[#7A3E2C] text-white" : "bg-gray-200 text-gray-400"}`}>
                    next
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
        {/* === CARD FORM === */}
        {showCard && (
          <div className="lg:hidden min-h-screen flex flex-col bg-[#FCFBF7]">
            <div className="flex-1 ">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Card information</h3>

              <div className="space-y-3">
                <input type="text" placeholder="Card number" className="w-full border border-gray-300 rounded-lg px-4 py-3" />
                <div className="flex gap-3">
                  <input type="text" placeholder="Expiration" className="w-1/2 border border-gray-300 rounded-lg px-4 py-3" />
                  <input type="text" placeholder="CVV" className="w-1/2 border border-gray-300 rounded-lg px-4 py-3" />
                </div>
              </div>

              <h3 className="text-sm font-semibold text-gray-700 mt-6 mb-3">Billing address</h3>

              <div className="space-y-3">
                <input type="text" placeholder="Street address" className="w-full border border-gray-300 rounded-lg px-4 py-3" />
                <input type="text" placeholder="Apt or suite number" className="w-full border border-gray-300 rounded-lg px-4 py-3" />
                <div className="flex gap-3">
                  <input type="text" placeholder="City" className="w-1/2 border border-gray-300 rounded-lg px-4 py-3" />
                  <input type="text" placeholder="State" className="w-1/2 border border-gray-300 rounded-lg px-4 py-3" />
                </div>
                <div className="flex gap-3">
                  <input type="text" placeholder="ZIP code" className="w-1/2 border border-gray-300 rounded-lg px-4 py-3" />
                  <select className="w-1/2 border border-gray-300 rounded-lg px-4 py-3" defaultValue="Indonesia">
                    <option>Indonesia</option>
                    <option>Malaysia</option>
                    <option>Singapore</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="sticky bottom-0 bg-[#FCFBF7] pt-4 pb-4">
              <div className="flex gap-30">
                {/* BACK */}
                <button onClick={() => setShowCard(false)} className="flex-1 cursor-pointer border border-gray-300 py-3 rounded-lg text-lg font-medium text-gray-700">
                  cancel
                </button>

                {/* NEXT */}
                <button
                  onClick={() => {
                    handleNext();
                    setShowCard(false);
                  }}
                  disabled={!selected}
                  className={`cursor-pointer flex-1 py-3 rounded-lg text-lg font-medium ${selected ? "bg-[#7A3E2C] text-white" : "bg-gray-200 text-gray-400"}`}
                >
                  next
                </button>
              </div>
            </div>
          </div>
        )}
        {showGopay && (
          <div className="lg:hidden min-h-screen flex flex-col bg-[#FCFBF7]">
            <div className="flex-1 ">
              <h3 className="text-xl font-semibold text-gray-700 mb-3">Gopay Number</h3>

              <div className="space-y-3">
                <input type="text" placeholder="Input your GoPay number" value={gopayNumber} onChange={(e) => setGopayNumber(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-3" />
              </div>
            </div>
            <div className="sticky bottom-0 bg-[#FCFBF7] pt-4 pb-4">
              <div className="flex gap-30">
                {/* BACK */}
                <button onClick={() => setShowGopay(false)} className="flex-1 cursor-pointer border border-gray-300 py-3 rounded-lg text-lg font-medium text-gray-700">
                  cancel
                </button>

                {/* NEXT */}
                <button
                  onClick={() => {
                    handleNext();
                    setShowGopay(false);
                  }}
                  disabled={!selected}
                  className={`cursor-pointer flex-1 py-3 rounded-lg text-lg font-medium ${selected ? "bg-[#7A3E2C] text-white" : "bg-gray-200 text-gray-400"}`}
                >
                  next
                </button>
              </div>
            </div>
          </div>
        )}
        {showVa && (
          <div className="lg:hidden min-h-screen flex flex-col bg-[#FCFBF7]">
            <div className="flex-1 mt-[6px]">
              {[
                { id: "bca", name: "Bank Central Asia", src: "/images/bca.png" },
                { id: "mandiri", name: "Bank Mandiri", src: "/images/mandiri.png" },
                { id: "bni", name: "Bank Negara Indonesia", src: "/images/bni.png" },
              ].map((bank) => (
                <div key={bank.id} className="border border-gray-300 rounded-xl mb-3">
                  <div className=" flex justify-between items-center p-7 ursor-pointer hover:bg-gray-50 rounded-xl transition" onClick={() => handleBankSelect(bank.id)}>
                    {/* Logo + Nama Bank */}
                    <div className="flex items-center gap-4">
                      <div className="w-[60px] flex justify-center">
                        <Image src={bank.src} alt={bank.name} width={50} height={22} className="object-contain" />
                      </div>
                      <span className="text-gray-800 font-medium text-[15px] leading-[1.4]">{bank.name}</span>
                    </div>

                    {/* Radio Button */}
                    <div className={`w-[18px] h-[18px] rounded-full border transition ${selectedBank === bank.id ? "bg-black border-black" : "border-gray-400"}`}></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="sticky bottom-0 bg-[#FCFBF7] pt-4 pb-4">
              <div className="flex gap-30">
                {/* BACK */}
                <button onClick={() => setShowVa(false)} className="flex-1 cursor-pointer border border-gray-300 py-3 rounded-lg text-lg font-medium text-gray-700">
                  cancel
                </button>

                {/* NEXT */}
                <button
                  onClick={() => {
                    handleNext();
                    setShowVa(false);
                  }}
                  disabled={!selected}
                  className={`cursor-pointer flex-1 py-3 rounded-lg text-lg font-medium ${selected ? "bg-[#7A3E2C] text-white" : "bg-gray-200 text-gray-400"}`}
                >
                  next
                </button>
              </div>
            </div>
          </div>
        )}
        {mobileStep === 3 && (
          <div className={`${showPaymentMethod ? "hidden" : "block"} lg:hidden  flex flex-col`}>
            <div className="flex-1 pb-28">
              <h1 className="font-semibold text-xl pb-3">Confirm and pay</h1>

              <div className="shadow-md rounded-2xl border border-gray-300 p-6 font-secondary text-gray-800">
                {/* Header Villa */}
                <div className="flex items-start gap-6 mb-4">
                  <div className="w-30 h-30 relative rounded-2xl overflow-hidden flex-shrink-0">
                    <Image src="/images/villa-1.jpg" alt="Silas House" fill className="object-cover" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-semibold text-gray-900 leading-tight">Silas House</h3>
                    <div className="flex items-center gap-2 text-gray-500 text-xs mt-1">
                      <MapPin size={12} />
                      <span>Setiabudi, Bandung</span>
                    </div>
                    <div className="flex items-center gap-1 text-lg text-gray-700 mt-8">
                      <Star className="w-4 h-4 fill-black text-black" />
                      <span className="font-medium">4.9</span>
                      <span className="text-gray-500">(43)</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-md leading-relaxed mb-6">Silas House is a retreat for those who want to feel the warmth in the cool outskirts of Bandung.</p>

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
                </div>
                <div className="border-t border-gray-200 my-4" />
                {/* Price */}
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Price</span>
                  <span className="text-lg font-bold text-gray-900">Rp12.500.000</span>
                </div>
                <div className="border-t border-gray-200 my-4" />
              </div>
              <button onClick={handleChangePaymentMethod} className="mt-3 w-full cursor-pointer shadow-md rounded-2xl px-6 py-4 border-2 border-gray-200">
                <div className="cursor-pointer text-[20px] font-semibold mb-2 flex justify-between items-center">
                  <span className="mr-2">Payment method</span>
                </div>

                {selected === "card" && (
                  <>
                    <div className="flex justify-between">
                      {/* Kiri: Ikon + Teks */}
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center">
                          <CreditCard className="w-5 h-5 text-gray-800" />
                        </div>
                        <span className="text-lg font-medium text-gray-700">Credit or debit card</span>
                      </div>

                      {/* Kanan: Panah */}
                      <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <div className="flex items-center gap-2 ml-8">
                      <Image src="/images/mastercard.png" alt="MasterCard" width={22} height={18} />
                      <Image src="/images/visa.png" alt="Visa" width={35} height={12} />
                    </div>
                  </>
                )}

                {selected === "gopay" && (
                  <>
                    <div className="flex justify-between">
                      {/* Kiri: Ikon + Teks */}
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center">
                          <Image src="/images/gopay.png" alt="GoPay" width={26} height={26} />
                        </div>
                        <span className="text-lg font-medium text-gray-700">GoPay</span>
                      </div>
                      {/* Kanan: Panah */}
                      <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <div className="flex items-center gap-2 ml-8">
                      <span className="mx-3">{gopayNumber}</span>
                    </div>
                  </>
                )}

                {selected === "va" && selectedBankData && (
                  <>
                    <div className="flex justify-between">
                      {/* Kiri: Ikon + Teks */}
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center">
                          <CreditCard className="w-5 h-5 text-gray-800" />
                        </div>
                        <span className="text-lg font-medium text-gray-700">Credit or debit card</span>
                      </div>

                      {/* Kanan: Panah */}
                      <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <div className="flex items-center gap-2 ml-8">
                      <Image src={selectedBankData.src} alt={selectedBankData.name} width={26} height={26} />
                      <span className="text-sm text-gray-700">{selectedBankData.name}</span>
                    </div>
                  </>
                )}
              </button>
              <div className="border-t border-gray-200 my-5" />
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-[17px] font-semibold text-gray-800 mb-1">Price details</p>
                  <p className="text-[14px] text-gray-700">2 nights x Rp6.250.000</p>
                </div>
                <span className="text-md font-bold text-gray-900">Rp12.500.000</span>
              </div>

              <div className="border-t border-gray-200 my-2" />

              {/* Price */}
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-gray-900">Rp12.500.000</span>
              </div>
            </div>

            {/* BOTTOM */}
            <div className="sticky bottom-0 bg-[#FCFBF7] pt-4 pb-4">
              {/* STEP INDICATOR */}
              <div className="flex gap-2 mb-3">
                {[1, 2, 3].map((step) => (
                  <div key={step} className={`h-[4px] flex-1 rounded-full transition-colors duration-300 ${mobileStep >= step ? "bg-[#7A3E2C]" : "bg-gray-300"}`} />
                ))}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setMobileStep(2);
                    setConfirmed(false);
                    setFormPaymentMethod(false);
                  }}
                  className="flex-1 text-lg border py-3 rounded-lg"
                >
                  back
                </button>

                <button className="flex-1 bg-[#7A3E2C] text-lg text-white py-3 rounded-lg">make reservation</button>
              </div>
            </div>
          </div>
        )}
      </div>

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

      {/* 🟢 Tambahkan modal di luar grid */}
      <DateModal isOpen={showDateModal} onClose={() => setShowDateModal(false)} dateRange={dateRange} setDateRange={setDateRange} />

      <GuestModal isOpen={showGuestModal} onClose={() => setShowGuestModal(false)} guests={guests} setGuests={setGuests} />
    </div>
  );
}
