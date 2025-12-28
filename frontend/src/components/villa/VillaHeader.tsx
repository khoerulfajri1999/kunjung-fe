"use client";

import Image from "next/image";
import { villas } from "@/app/data/villas";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";

export default function VillaHeader() {
  const params = useParams();
  const id = Number(params?.id);
  const villa = villas.find((v) => v.id === id);

  if (!villa) return notFound();

  return (
    <section>
      {/* TITLE */}
      <h1 className="hidden md:block font-primary text-[36px] md:text-[80px] text-center mb-6 md:mb-8">{villa.name}</h1>

      {/* ===== MOBILE VIEW ===== */}
      <div className="relative w-full h-[420px] md:hidden">
        <Image src={villa.descImages[0]} alt={villa.name} fill className="object-cover" priority />

        {/* PHOTO COUNTER */}
        <Link href={`/houses/villa/${id}/photos`}>
          <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur text-sm px-3 py-1.5 rounded-full flex items-center gap-2 shadow">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
            1/{villa.descImages.length}
          </div>
        </Link>
      </div>

      {/* ===== DESKTOP VIEW ===== */}
      <div className="hidden md:grid grid-cols-3 gap-4">
        {/* MAIN IMAGE */}
        <div className="relative col-span-2 h-[600px] lg:h-[800px]">
          <Image src={villa.descImages[0]} alt={`${villa.name} main`} fill className="object-cover" />

          <Link href={`/houses/villa/${id}/photos`}>
            <button className="absolute bottom-6 left-6 flex items-center gap-2 bg-black/50 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-black/70 transition">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16" className="w-4 h-4">
                <circle cx="2" cy="2" r="1.5" />
                <circle cx="8" cy="2" r="1.5" />
                <circle cx="14" cy="2" r="1.5" />
                <circle cx="2" cy="8" r="1.5" />
                <circle cx="8" cy="8" r="1.5" />
                <circle cx="14" cy="8" r="1.5" />
                <circle cx="2" cy="14" r="1.5" />
                <circle cx="8" cy="14" r="1.5" />
                <circle cx="14" cy="14" r="1.5" />
              </svg>
              See all photos
            </button>
          </Link>
        </div>

        {/* SIDE IMAGES */}
        <div className="flex flex-col gap-4 h-[600px] lg:h-[800px]">
          {villa.descImages.slice(1, 3).map((img, idx) => (
            <div key={idx} className="relative flex-1">
              <Image src={img} alt={`${villa.name} side ${idx}`} fill className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
