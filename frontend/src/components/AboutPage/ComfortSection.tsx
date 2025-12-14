"use client";

export default function ComfortSection() {
    return (
        <section className="w-full md:flex md:justify-between items-start py-16 md:py-25">
            {/* Left Side */}
            <div className="md:w-1/2">
                <p className="text-gray-400 text-3xl md:text-2xl leading-relaxed font-secondary">
                    Attentive Services
                </p>
            </div>

            {/* Right Side */}
            <div className="md:w-1/2 md:ml-10">
                <p className="mt-6 md:mt-0 text-[30px] md:text-[42px] text-gray-900 font-serif font-primary leading-[1.8] md:leading-normal">
                    We’re here to make your stay comfortable with thoughtful service and genuine care. Whatever you need, we’re ready to assist.
                </p>
            </div>
        </section>
    );
}
