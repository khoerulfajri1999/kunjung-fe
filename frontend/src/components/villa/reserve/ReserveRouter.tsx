// components/villa/reserve/ReserveRouter.tsx
"use client";

import { useEffect, useState } from "react";
import ReservePage from "@/components/villa/reserve/ReservePage";
import ReservePageShoot from "@/components/villa/reserve/ReservePageShoot";

export default function ReserveRouter() {
  const [reserveType, setReserveType] = useState<string | null>(null);

  useEffect(() => {
    const type = localStorage.getItem("reserveType");
    console.log("ini type : " + type);
    setReserveType(type);
  }, []);

  // optional loading (hindari flicker)
  if (reserveType === null) return null;

  return reserveType === "shoot" ? <ReservePageShoot /> : <ReservePage />;
}
