"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function RegisterForm() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <form className="w-full max-w-3xl space-y-6">
            {/* Grid 2 kolom */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* First Name */}
                <div className="relative">
                    <input
                    type="text"
                    id="first-name"
                    placeholder=" "
                    required
                    className="peer w-full h-[56px] rounded-2xl border border-black bg-[#FAF8F3] px-5 text-[16px] outline-none"
                    />
                    <label
                    htmlFor="first-name"
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-[16px] text-gray-400 bg-[#FAF8F3] px-2 transition-all duration-200
                        peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-black peer-focus:-translate-y-1/2
                        peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[12px] peer-not-placeholder-shown:text-black peer-not-placeholder-shown:-translate-y-1/2"
                    >
                    First name*
                    </label>
                </div>

                {/* Last Name */}
                <div className="relative">
                    <input
                    type="text"
                    id="last-name"
                    placeholder=" "
                    className="peer w-full h-[56px] rounded-2xl border border-black bg-[#FAF8F3] px-5 text-[16px] outline-none"
                    />
                    <label
                    htmlFor="last-name"
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-[16px] text-gray-400 bg-[#FAF8F3] px-2 transition-all duration-200
                        peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-black peer-focus:-translate-y-1/2
                        peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[12px] peer-not-placeholder-shown:text-black peer-not-placeholder-shown:-translate-y-1/2"
                    >
                    Last name
                    </label>
                </div>

                {/* Email */}
                <div className="relative">
                    <input
                    type="email"
                    id="email"
                    placeholder=" "
                    required
                    className="peer w-full h-[56px] rounded-2xl border border-black bg-[#FAF8F3] px-5 text-[16px] outline-none"
                    />
                    <label
                    htmlFor="email"
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-[16px] text-gray-400 bg-[#FAF8F3] px-2 transition-all duration-200
                        peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-black peer-focus:-translate-y-1/2
                        peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[12px] peer-not-placeholder-shown:text-black peer-not-placeholder-shown:-translate-y-1/2"
                    >
                    Email*
                    </label>
                </div>

                {/* Confirm Email */}
                <div className="relative">
                    <input
                    type="email"
                    id="confirm-email"
                    placeholder=" "
                    required
                    className="peer w-full h-[56px] rounded-2xl border border-black bg-[#FAF8F3] px-5 text-[16px] outline-none"
                    />
                    <label
                    htmlFor="confirm-email"
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-[16px] text-gray-400 bg-[#FAF8F3] px-2 transition-all duration-200
                        peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-black peer-focus:-translate-y-1/2
                        peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[12px] peer-not-placeholder-shown:text-black peer-not-placeholder-shown:-translate-y-1/2"
                    >
                    Confirm email*
                    </label>
                </div>

                {/* Password */}
                <div className="relative">
                    <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    placeholder=" "
                    required
                    className="peer w-full h-[56px] rounded-2xl border border-black bg-[#FAF8F3] px-5 pr-12 text-[16px] outline-none"
                    />
                    <label
                    htmlFor="password"
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-[16px] text-gray-400 bg-[#FAF8F3] px-2 transition-all duration-200
                        peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-black peer-focus:-translate-y-1/2
                        peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[12px] peer-not-placeholder-shown:text-black peer-not-placeholder-shown:-translate-y-1/2"
                    >
                    Password*
                    </label>

                    <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                </div>

                {/* Confirm Password */}
                <div className="relative">
                    <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirm-password"
                    placeholder=" "
                    required
                    className="peer w-full h-[56px] rounded-2xl border border-black bg-[#FAF8F3] px-5 pr-12 text-[16px] outline-none"
                    />
                    <label
                    htmlFor="confirm-password"
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-[16px] text-gray-400 bg-[#FAF8F3] px-2 transition-all duration-200
                        peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-black peer-focus:-translate-y-1/2
                        peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[12px] peer-not-placeholder-shown:text-black peer-not-placeholder-shown:-translate-y-1/2"
                    >
                    Confirm password*
                    </label>

                    <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                </div>
            </div>


            {/* Newsletter */}
            <div className="flex items-center pt-2">
                <input
                    type="checkbox"
                    id="newsletter"
                    className="w-4 h-4 border-gray-300 text-brown-600 focus:ring-gray-400"
                />
                <label
                    htmlFor="newsletter"
                    className="ml-2 text-[16px] text-gray-700 select-none"
                >
                    Subscribe to newsletter
                </label>
            </div>

            {/* Button */}
            <div className="flex justify-start">
                <button
                    type="submit"
                    className="w-full md:w-[200px] bg-[#7A3E2C] hover:bg-[#6c3827] text-white py-2.5 h-13 rounded-2xl md:rounded-md transition-all"
                >
                    Register
                </button>
            </div>
        </form>
    );
}
