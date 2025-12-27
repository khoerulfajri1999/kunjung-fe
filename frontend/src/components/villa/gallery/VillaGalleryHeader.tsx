export default function VillaGalleryHeader({ villa }: { villa: any }) {
    return (
      <section className="bg-[#FCFBF7] text-gray-800 border-b border-gray-200">
        {/* 🔹 Ubah grid-cols-2 → grid-cols-6 agar bisa proporsi 2/6 */}
        <div className="max-w-9xl mx-auto px-6 md:px-10 py-10 md:py-24 md:grid grid-cols-6 gap-12 items-start">
          {/* Kiri: Nama Villa (2/6) */}
          <div className="col-span-2">
            <h1 className="text-4xl md:text-6xl leading-tight font-primary text-[#3A3A3A]">{villa.name}</h1>
          </div>

          {/* Kanan: Deskripsi dan Alamat (4/6) */}
          <div className="col-span-4 space-y-12">
            {/* Deskripsi utama */}
            <p className="text-xl mt-4 md:mt-0 md:text-3xl leading-relaxed text-[#3A3A3A] font-secondary ">{villa.detailHeader}</p>

            {/* Alamat */}
            <div className="text-[14px] md:text-[16px] text-gray-600 leading-relaxed mb-10 w-1/2 md:w-full">
              <p className="font-medium font-secondary mb-4 md:mb-0">{villa.address.split(",")[0]},</p>
              <p className="font-secondary">{villa.address.split(",").slice(1).join(",")}</p>
            </div>
          </div>
        </div>
      </section>
    );
}
