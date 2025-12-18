"use client";

import { useState, useEffect } from "react";
import { Check } from "lucide-react";

export default function EditProfileComponent() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [showSuccess, setShowSuccess] = useState(false); // ✅ state pesan sukses

    // ✅ Ambil data dari localStorage saat pertama kali render
    useEffect(() => {
        if (typeof window !== "undefined") {
            const savedUser = localStorage.getItem("user");
            if (savedUser) {
                try {
                    const parsed = JSON.parse(savedUser);
                    setFirstName(parsed.firstName || "");
                    setLastName(parsed.lastName || "");
                    setEmail(parsed.email || "");
                    setPhone(parsed.phone || "");

                    // ✅ Jika flag success tersimpan di localStorage, tampilkan pesan
                    if (parsed.successFlag) {
                        setShowSuccess(true);

                        // hapus flag agar tidak muncul terus setiap reload berikutnya
                        const cleanedUser = { ...parsed };
                        delete cleanedUser.successFlag;
                        localStorage.setItem("user", JSON.stringify(cleanedUser));
                    }
                } catch (error) {
                    console.error("Failed to parse user data:", error);
                }
            }
        }
    }, []);

    // ✅ Simpan ke localStorage dan reload untuk menampilkan pesan sukses
    const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const updatedUser = {
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            email: email.trim(),
            phone: phone.trim(),
            successFlag: true, // ✅ tambahkan flag agar pesan muncul setelah reload
        };
        localStorage.setItem("user", JSON.stringify(updatedUser));

        // ✅ reload halaman agar pesan sukses muncul setelah render ulang
        window.location.reload();
    };

    return (
        <div className="flex flex-col items-center w-full">
            {/* ✅ Pesan sukses muncul setelah reload */}
            {showSuccess && (
                <div className="text-center mb-6">
                    <h2 className="text-3xl md:text-2xl font-medium md:font-semibold text-gray-800">Success</h2>
                    <p className="text-gray-700 mt-1">
                        Account updated successfully
                    </p>
                    <div className="flex justify-center mt-3">
                        <Check size={48} className="text-[#7A3E2C]" />

                    </div>
                </div>
            )}

            {/* ✅ Form (tidak diubah) */}
            <form
                onSubmit={handleUpdate}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl"
            >
                {/* First Name */}
                <div className="relative">
                <input
                    type="text"
                    id="first-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder=" "
                    required
                    className="peer w-full h-[56px] rounded-2xl border border-black bg-[#FAF8F3] px-5 text-[16px] outline-none"
                />
                <label
                    htmlFor="first-name"
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-[16px] text-gray-400 bg-[#FAF8F3] px-2 transition-all duration-200
                    peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-black peer-focus:-translate-y-1/2
                    peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-[16px] peer-placeholder-shown:text-gray-400
                    peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[12px] peer-not-placeholder-shown:text-black"
                >
                    First name<span className="">*</span>
                </label>
                </div>

                {/* Last Name */}
                <div className="relative">
                <input
                    type="text"
                    id="last-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder=" "
                    className="peer w-full h-[56px] rounded-2xl border border-black bg-[#FAF8F3] px-5 text-[16px] outline-none"
                />
                <label
                    htmlFor="last-name"
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-[16px] text-gray-400 bg-[#FAF8F3] px-2 transition-all duration-200
                    peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-black peer-focus:-translate-y-1/2
                    peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-[16px] peer-placeholder-shown:text-gray-400
                    peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[12px] peer-not-placeholder-shown:text-black"
                >
                    Last name
                </label>
                </div>

                {/* Email */}
                <div className="relative">
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder=" "
                    required
                    className="peer w-full h-[56px] rounded-2xl border border-black bg-[#FAF8F3] px-5 text-[16px] outline-none"
                />
                <label
                    htmlFor="email"
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-[16px] text-gray-400 bg-[#FAF8F3] px-2 transition-all duration-200
                    peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-black peer-focus:-translate-y-1/2
                    peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-[16px] peer-placeholder-shown:text-gray-400
                    peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[12px] peer-not-placeholder-shown:text-black"
                >
                    Email<span className="">*</span>
                </label>
                </div>

                {/* Phone Number */}
                <div className="relative">
                <input
                    type="tel"
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder=" "
                    className="peer w-full h-[56px] rounded-2xl border border-black bg-[#FAF8F3] px-5 text-[16px] outline-none"
                />
                <label
                    htmlFor="phone"
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-[16px] text-gray-400 bg-[#FAF8F3] px-2 transition-all duration-200
                    peer-focus:top-0 peer-focus:text-[12px] peer-focus:text-black peer-focus:-translate-y-1/2
                    peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-[16px] peer-placeholder-shown:text-gray-400
                    peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[12px] peer-not-placeholder-shown:text-black"
                >
                    Phone Number
                </label>
                </div>

                {/* Update Button */}
                <div className="col-span-1 md:col-span-2 mt-6">
                    <button
                        type="submit"
                        className="w-full md:w-[200px] px-15 py-2 bg-[#7A3E2C] hover:bg-[#6c3827] text-white h-13 rounded-2xl md:rounded-md transition-all"
                    >
                        Update
                    </button>
                </div>
            </form>
        </div>
    );
}
