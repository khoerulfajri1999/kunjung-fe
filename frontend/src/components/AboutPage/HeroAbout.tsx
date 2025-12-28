"use client";

import Image from "next/image";

export default function HeroAbout() {
    return (
        <div className="w-full md:mt-5">
            <section className="relative w-full h-150 md:h-[800px]">
                <Image
                    src="/images/hotel.jpg"
                    alt="About Kunjung"
                    fill
                    priority
                    className="object-cover"
                />

                <div className="absolute inset-0 bg-black/30"></div>

                <div className="absolute inset-0 flex items-end justify-end px-7 md:px-[100px] pb-5 md:pb-[200px]">
                    <div className="max-w-2xl text-white font-primary">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">
                            Kunjung’s story
                        </h2>
                        <p className="md:text-[28px] md:leading-tight">
                            Begins with a simple idea: the belief that a stay can be more
                            than just a temporary escape—it can be a journey of discovery,
                            connection, and inspiration.
                        </p>
                    </div>
                </div>
            </section>

            <p className="mt-4 md:mt-10 text-xl font-medium font-secondary">
                KUNJUNG Family
            </p>
        </div>
    );
}
