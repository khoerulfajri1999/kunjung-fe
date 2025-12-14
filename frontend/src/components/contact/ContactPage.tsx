export default function ContactPage() {
    return (
        <main className="min-h-screen bg-[#FAF8F3] text-[#1E1E1E] font-primary">
            <section className="max-w-9xl mx-auto px-6 md:px-10 lg:px-16 pt-24 pb-32">
                {/* TITLE */}
                <div className="text-center mb-24">
                    <p className="text-[20px] mb-3">Get in touch</p>
                    <h1 className="font-serif text-[64px] leading-none md:text-[90px]">
                        Contact Us
                    </h1>
                </div>

                {/* CONTENT */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-20 lg:gap-32 items-start">
                    {/* LEFT SIDE TEXT */}
                    <div className="max-w-[650px]">
                        <h2 className="text-[25px] md:text-[30px] leading-snug mb-4">
                            We’d love to hear from you! If you have any questions
                            about stays, events, or content production needs
                        </h2>
                        <p className="text-[16px] md:text-[20px] text-[#4A4A4A] leading-relaxed">
                            Reach out anytime, we’re here to make your experience seamless 
                            and unforgettable.
                        </p>
                    </div>

                    {/* FORM */}
                    <form className="w-full space-y-5 font-secondary">
                        <div className="relative w-full">
                        <input
                            type="text"
                            id="name"
                            placeholder=" "
                            className="
                            peer
                            w-full
                            h-[56px]
                            rounded-2xl
                            border border-black
                            bg-[#FAF8F3]
                            px-5 pt-5
                            text-[16px]
                            outline-none
                            "
                        />

                        <label
                            htmlFor="name"
                            className="
                            pointer-events-none
                            absolute
                            left-4
                            top-1/2
                            -translate-y-1/2
                            text-[16px]
                            text-gray-400
                            transition-all
                            duration-200
                            bg-[#FAF8F3]
                            px-2

                            peer-focus:top-0
                            peer-focus:text-[12px]
                            peer-focus:text-black
                            peer-focus:-translate-y-1/2

                            peer-not-placeholder-shown:top-0
                            peer-not-placeholder-shown:text-[12px]
                            peer-not-placeholder-shown:text-black
                            peer-not-placeholder-shown:-translate-y-1/2
                            "
                        >
                            Name*
                        </label>
                        </div>

                        {/* Email */}
                        <div className="relative w-full">
                        <input
                            type="email"
                            id="email"
                            placeholder=" "
                            className="
                            peer
                            w-full
                            h-[56px]
                            rounded-2xl
                            border border-black
                            bg-[#FAF8F3]
                            px-5 pt-5
                            text-[16px]
                            outline-none
                            "
                        />

                        <label
                            htmlFor="email"
                            className="
                            pointer-events-none
                            absolute
                            left-5
                            top-1/2
                            -translate-y-1/2
                            text-[16px]
                            text-gray-400
                            transition-all
                            duration-200
                            bg-[#FAF8F3]
                            px-2

                            peer-focus:top-0
                            peer-focus:text-[12px]
                            peer-focus:text-black
                            peer-focus:-translate-y-1/2

                            peer-not-placeholder-shown:top-0
                            peer-not-placeholder-shown:text-[12px]
                            peer-not-placeholder-shown:text-black
                            peer-not-placeholder-shown:-translate-y-1/2
                            "
                        >
                            E-mail*
                        </label>
                        </div>


                        {/* Phone */}
                        <div className="relative w-full">
                        <input
                            type="tel"
                            id="phone"
                            placeholder=" "
                            className="
                            peer
                            w-full
                            h-[56px]
                            rounded-2xl
                            border border-black
                            bg-[#FAF8F3]
                            px-5 pt-5
                            text-[16px]
                            outline-none
                            "
                        />

                        <label
                            htmlFor="phone"
                            className="
                            pointer-events-none
                            absolute
                            left-5
                            top-1/2
                            -translate-y-1/2
                            text-[16px]
                            text-gray-400
                            transition-all
                            duration-200
                            bg-[#FAF8F3]
                            px-2

                            peer-focus:top-0
                            peer-focus:text-[12px]
                            peer-focus:text-black
                            peer-focus:-translate-y-1/2

                            peer-not-placeholder-shown:top-0
                            peer-not-placeholder-shown:text-[12px]
                            peer-not-placeholder-shown:text-black
                            peer-not-placeholder-shown:-translate-y-1/2
                            "
                        >
                            Phone number*
                        </label>
                        </div>


                        {/* Message */}
                        <div className="relative w-full">
                        <textarea
                            id="message"
                            placeholder=" "
                            className="
                            peer
                            w-full
                            min-h-[200px]
                            rounded-2xl
                            border border-black
                            bg-[#FAF8F3]
                            px-5 pt-6
                            text-[16px]
                            outline-none
                            resize-none
                            "
                        />

                        <label
                            htmlFor="message"
                            className="
                            pointer-events-none
                            absolute
                            left-5
                            top-6
                            text-[16px]
                            text-gray-400
                            transition-all
                            duration-200
                            bg-[#FAF8F3]
                            px-2

                            peer-focus:top-0
                            peer-focus:text-[12px]
                            peer-focus:text-black
                            peer-focus:-translate-y-1/2

                            peer-not-placeholder-shown:top-0
                            peer-not-placeholder-shown:text-[12px]
                            peer-not-placeholder-shown:text-black
                            peer-not-placeholder-shown:-translate-y-1/2
                            "
                        >
                            Messages*
                        </label>
                        </div>


                        {/* BUTTON */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                className="w-full md:w-[15vw] block bg-[#7A3E2C] text-white rounded-xl px-16 py-3 text-[18px]
                                hover:bg-[#693424] transition font-secondary"
                            >
                                send messages
                            </button>
                        </div>
                    </form>
                </div>
            </section>
        </main>
    );
}
