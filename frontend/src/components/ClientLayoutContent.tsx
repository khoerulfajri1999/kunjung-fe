"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ClientLayoutContent({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const isVillaDetailPage = pathname?.startsWith("/houses/villa/");
    const isAboutPage = pathname?.startsWith("/about");
    const isTncPage = pathname?.startsWith("/tnc");
    const isVillaReservePage = pathname?.startsWith("/houses/villa/") && pathname?.includes("/reserve");
    const hideFooterMobile = isVillaReservePage;

    // Cek apakah halaman khusus tanpa layout
    const isPhotosPage = pathname?.includes("/photos");
    const isReservePage = pathname?.includes("/reserve");

    // Tentukan apakah layout perlu ditampilkan
    const hideLayout = isPhotosPage || isReservePage;
    const mainPaddingClass = !hideLayout ? (isVillaDetailPage || isAboutPage || isTncPage ? "pt-0 md:pt-20" : "pt-20") : "";

    return (
      <>
        {!hideLayout && <Navbar />}
        <main className={mainPaddingClass}>{children}</main>
        {!hideLayout && <Footer />}
      </>
    );
}
