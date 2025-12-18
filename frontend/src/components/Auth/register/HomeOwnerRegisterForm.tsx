"use client";

import { useState } from "react";

export default function HomeOwnerRegisterForm() {
    const [form, setForm] = useState({
        houseName: "",
        name: "",
        website: "",
        email: "",
        phone: "",
        message: "",
    });

    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Validasi sederhana
        if (!form.houseName || !form.name || !form.email || !form.phone || !form.message) {
            setError("Please fill in all required fields.");
            return;
        }

        setError("");
        setSubmitted(true);

        setTimeout(() => {
            alert(`Your listing for "${form.houseName}" has been submitted!`);
        }, 400);
    };

    return (
        <div className="w-full max-w-2xl text-center mx-auto">
            {/* Title */}
            <h2 className="text-[25px] md:text-[32px] font-secondary text-gray-800">List your house</h2>
            <h1 className="text-[50px] md:text-[64px] font-serif text-gray-900 mb-10 -mt-5">
                Register now
            </h1>

            {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5 text-left font-secondary">
                    {/* Row 1: House Name + Your Name */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* House name */}
                    <div className="relative">
                        <input
                        type="text"
                        id="houseName"
                        name="houseName"
                        placeholder=" "
                        value={form.houseName}
                        onChange={handleChange}
                        required
                        className="peer w-full h-[56px] rounded-2xl border border-black bg-[#FAF8F3] px-5 text-[16px] outline-none"
                        />
                        <label
                        htmlFor="houseName"
                        className="absolute left-5 top-1/2 -translate-y-1/2 text-[16px] text-gray-400 bg-[#FAF8F3] px-2 transition-all duration-200
                            peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-black peer-focus:-translate-y-1/2
                            peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[12px] peer-not-placeholder-shown:text-black peer-not-placeholder-shown:-translate-y-1/2"
                        >
                        House name*
                        </label>
                    </div>

                    {/* Your name */}
                    <div className="relative">
                        <input
                        type="text"
                        id="yourName"
                        name="name"
                        placeholder=" "
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="peer w-full h-[56px] rounded-2xl border border-black bg-[#FAF8F3] px-5 text-[16px] outline-none"
                        />
                        <label
                        htmlFor="yourName"
                        className="absolute left-5 top-1/2 -translate-y-1/2 text-[16px] text-gray-400 bg-[#FAF8F3] px-2 transition-all duration-200
                            peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-black peer-focus:-translate-y-1/2
                            peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[12px] peer-not-placeholder-shown:text-black peer-not-placeholder-shown:-translate-y-1/2"
                        >
                        Your name*
                        </label>
                    </div>
                    </div>

                    {/* Row 2: Website Link */}
                    <div className="relative">
                    <input
                        type="text"
                        id="website"
                        name="website"
                        placeholder=" "
                        value={form.website}
                        onChange={handleChange}
                        className="peer w-full h-[56px] rounded-2xl border border-black bg-[#FAF8F3] px-5 text-[16px] outline-none"
                    />
                    <label
                        htmlFor="website"
                        className="absolute left-5 top-1/2 -translate-y-1/2 text-[16px] text-gray-400 bg-[#FAF8F3] px-2 transition-all duration-200
                        peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-black peer-focus:-translate-y-1/2
                        peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[12px] peer-not-placeholder-shown:text-black peer-not-placeholder-shown:-translate-y-1/2"
                    >
                        Website link
                    </label>
                    </div>

                    {/* Row 3: Email + Phone */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Email */}
                    <div className="relative">
                        <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder=" "
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="peer w-full h-[56px] rounded-2xl border border-black bg-[#FAF8F3] px-5 text-[16px] outline-none"
                        />
                        <label
                        htmlFor="email"
                        className="absolute left-5 top-1/2 -translate-y-1/2 text-[16px] text-gray-400 bg-[#FAF8F3] px-2 transition-all duration-200
                            peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-black peer-focus:-translate-y-1/2
                            peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[12px] peer-not-placeholder-shown:text-black peer-not-placeholder-shown:-translate-y-1/2"
                        >
                        Email address*
                        </label>
                    </div>

                    {/* Phone */}
                    <div className="relative">
                        <input
                        type="text"
                        id="phone"
                        name="phone"
                        placeholder=" "
                        value={form.phone}
                        onChange={handleChange}
                        required
                        className="peer w-full h-[56px] rounded-2xl border border-black bg-[#FAF8F3] px-5 text-[16px] outline-none"
                        />
                        <label
                        htmlFor="phone"
                        className="absolute left-5 top-1/2 -translate-y-1/2 text-[16px] text-gray-400 bg-[#FAF8F3] px-2 transition-all duration-200
                            peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-black peer-focus:-translate-y-1/2
                            peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[12px] peer-not-placeholder-shown:text-black peer-not-placeholder-shown:-translate-y-1/2"
                        >
                        Phone number*
                        </label>
                    </div>
                    </div>

                    {/* Row 4: Message */}
                    <div className="relative">
                    <textarea
                        id="message"
                        name="message"
                        placeholder=" "
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        required
                        className="peer w-full min-h-[160px] rounded-2xl border border-black bg-[#FAF8F3] px-5 pt-6 text-[16px] outline-none resize-none"
                    />
                    <label
                        htmlFor="message"
                        className="absolute left-5 top-6 text-[16px] text-gray-400 bg-[#FAF8F3] px-2 transition-all duration-200
                        peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-black peer-focus:-translate-y-1/2
                        peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[12px] peer-not-placeholder-shown:text-black peer-not-placeholder-shown:-translate-y-1/2"
                    >
                        Messages*
                    </label>
                    </div>


                    {error && <p className="text-red-600 text-sm">{error}</p>}

                    {/* Button kiri */}
                    <div className="flex justify-start">
                        <button
                            type="submit"
                            className="bg-[#7A3E2C] w-full md:w-[15vw] hover:bg-[#6c3827] text-white px-15 py-2.5 h-13 rounded-2xl md:rounded-md transition-all text-[15px] font-medium"
                        >
                            submit listing
                        </button>
                    </div>
                </form>
            ) : (
                <div className="text-green-700 font-medium mt-10">
                    ✅ Your house has been successfully submitted!
                </div>
            )}
        </div>
    );
}
