"use client";

import Image from "next/image";
import Link from "next/link";
import { villas } from "../../app/data/villas";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ProductSection() {
  return (
    <section className="max-w-9xl mx-auto px-6 md:px-10 pb-12 lg:pt-12">
      <h2 className="text-center text-[33px] md:text-[40px] font-semibold mb-12 font-primary">
        You may also like
      </h2>

      {/* Swiper Carousel */}
      <div className="relative">
        <Swiper
          modules={[Navigation]}
          spaceBetween={24}
          slidesPerView={1.2} // Mobile: tampilkan 1 card + sedikit peek
          navigation={{
            nextEl: ".custom-next-product",
            prevEl: ".custom-prev-product",
          }}
          breakpoints={{
            768: {
              slidesPerView: 2,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 24,
            },
          }}
          className="pb-8"
        >
          {villas.slice(0, 8).map((villa) => ( // saya naikkan jadi 8 biar carousel lebih panjang
            <SwiperSlide key={villa.id}>
              <Link
                href={`/houses/villa/${villa.id}`}
                className=" flex-col cursor-pointer hover:scale-[1.02] transition-transform duration-300 block"
              >
                {/* Image */}
                <div className="w-full h-64 relative mb-4">
                  <Image
                    src={villa.image}
                    alt={villa.name}
                    fill
                    className="object-cover rounded-sm"
                  />
                </div>

                {/* Location */}
                <p className="text-sm text-gray-500 mb-1">({villa.location})</p>

                {/* Details */}
                <div className="flex space-x-4 text-sm text-gray-800 font-bold mb-2">
                  <span>{villa.guests} Guests</span>
                  <span>{villa.bedrooms} Bedrooms</span>
                  <span>{villa.bathrooms} Bathrooms</span>
                </div>

                {/* Title */}
                <h3 className="text-3xl lg:font-semibold text-gray-900 mb-2">
                  {villa.name}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-base line-clamp-3 mb-4">
                  {villa.description}
                </p>

                {/* Price */}
                <div className="flex justify-between text-base text-gray-800">
                  <div>
                    <p className="font-medium">Weekends</p>
                    <p>
                      From <span className="font-bold">{villa.weekendPrice}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">Weekdays</p>
                    <p>
                      From <span className="font-bold">{villa.weekdayPrice}</span>
                    </p>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Arrows - hanya muncul di lg (1024px ke atas) */}
        <div className="hidden lg:flex justify-center gap-6 mt-8">
          <button className="custom-prev-product w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-100 transition">
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>
          <button className="custom-next-product w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-100 transition">
            <ChevronRight className="w-6 h-6 text-gray-800" />
          </button>
        </div>
      </div>
    </section>
  );
}