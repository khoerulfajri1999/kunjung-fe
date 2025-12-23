"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

type Villa = {
    name: string;
    description: string;
    image: string;
};

const villas: Villa[] = [
    {
        name: "Silas House",
        description: "A Tranquil Stay In The Heart of Bandung",
        image: "/images/villa-1.jpg",
    },
    {
        name: "Aurora Villa",
        description: "Modern Comfort Surrounded by Nature",
        image: "/images/villa-2.jpg",
    },
    {
        name: "Elysium Retreat",
        description: "Luxury Living in The Hills of Bandung",
        image: "/images/villa-3.jpg",
    },
    {
        name: "Luna Cottage",
        description: "Cozy Escape with Scenic Views",
        image: "/images/villa-4.jpg",
    },
];

export default function HeroSection() {
    return (
        <section className="max-w-9xl mx-auto -mt-16 px-6 md:mt-8 flex flex-col md:px-10 md:h-[842px] md:grid md:grid-cols-3 md:gap-5">
            {/* SLIDER */}
            <div className="relative w-full h-[400px] font-primary md:h-full md:col-span-2">
                <Swiper
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                    loop={true}
                    modules={[Pagination, Autoplay]}
                    className="w-full h-full"
                >
                    {villas.map((villa, idx) => (
                        <SwiperSlide key={idx}>
                            <div className="relative w-full h-full">
                                <img
                                    src={villa.image}
                                    alt={villa.name}
                                    className="w-full h-full object-cover"
                                />

                                {/* TEXT OVERLAY */}
                                <div className="absolute bottom-4 left-4 text-white">
                                    <h2 className="text-[16px] md:text-xl font-semibold">
                                        {villa.name}
                                    </h2>

                                    <p className="mt-2 w-3/4 md:w-full text-[10px] md:text-base leading-tight opacity-90">
                                        {villa.description}
                                    </p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <style jsx global>{`
        /* Desktop */
        .swiper-pagination {
            text-align: right !important;
            padding-right: 1.5rem;
            bottom: 1.5rem !important;
        }
        .swiper-pagination-bullet {
            width: 24px;
            height: 3px;
            border-radius: 2px;
            background: white;
            opacity: 0.4;
            transition: all 0.3s ease;
            margin: 0 3px !important;
        }
        .swiper-pagination-bullet-active {
            opacity: 1;
            background: white;
            width: 48px;
        }

        /* Mobile Optimized Pagination */
        @media (max-width: 768px) {
            .swiper-pagination {
                padding-right: 1rem !important;
                bottom: 0.8rem !important;
            }
            .swiper-pagination-bullet {
                width: 14px;
                height: 2px;
                margin: 0 2px !important;
                opacity: 0.4;
            }
            .swiper-pagination-bullet-active {
                width: 28px;
                height: 2px;
                opacity: 1;
            }
        }
    `}</style>
            </div>


            {/* PANEL COKLAT */}
            <div className="bg-[#7A3E2C] text-white flex flex-col justify-between p-4 font-primary w-full md:p-9 md:col-start-3 md:col-span-1">
                <div>
                    <h1 className="text-[24px] md:text-[40px] font-bold leading-snug">
                        Discover Your Most Comfortable Curated Villas
                    </h1>
                    <p className="max-w-sm mt-2 md:mt-6 text-[10px] md:text-[18px] md:max-w-xl">
                        Your insider guides of curated boutique villas in Bandung, Indonesia.
                    </p>
                </div>

                <span className="mt-30 text-[12px] md:text-xl font-medium tracking-wide">
                    KUNJUNG Family
                </span>
            </div>
        </section>
    );
}
