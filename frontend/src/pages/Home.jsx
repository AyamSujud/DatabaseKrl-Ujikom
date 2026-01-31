import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* HEADER */}
      <header className="animate-fadeIn relative bg-[#f31616] text-white py-4 shadow-md mb-9 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="whitespace-nowrap animate-marquee inline-block font-bold text-lg sm:text-xl md:text-2xl tracking-wide">
            Selamat Datang di Litbang KRL Jabodetabek — Web ini Berisi Daftar Formasi
            Rangkaian Sarana KRL Jabodetabek 
          </div>
        </div>
      </header>
      {/* IMAGE */}
      <section className="animate-fadeIn relative max-w-5xl mx-auto my-10 px-4">
        <img
          src="/bg-krl.jpg"
          alt="KRL Eks Jepang"
          className="w-full max-w-4xl mx-auto h-auto rounded-lg shadow-md object-cover"
        />
      </section>

      {/* DESKRIPSI */}
      <section className="animate-fadeIn relative max-w-5xl mx-auto px-4 pb-12 leading-relaxed text-justify text-sm sm:text-base">
        <p className="mb-4">
          <strong>Litbang KRL Jabodetabek</strong> menampilkan data-data
          formasi Sarana KRL Jabodetabek yang masih aktif berdinas di Jalur
            di Jabodetabek. Data disortir berdasarkan jenis formasi
          rangkaian KRL. Terdapat tiga jenis formasi yaitu 8 kereta, 10 kereta,
          dan 12 kereta.
        </p>

        <p className="animate-fadeIn relative mb-4">
          KRL eks Jepang pertama kali didatangkan pada tahun 2000–2001 sebanyak
          72 unit. Lalu KRL-KRL eks Jepang secara rutin didatangkan: tahun 2004
          sebanyak 16 unit, 2005 sebanyak 16 unit, 2006 sebanyak 16 unit, 2007
          sebanyak 84 unit, 2008 sebanyak 16 unit, 2010 sebanyak 40 unit,
          2011–2013 sebanyak 280 unit, 2014 sebanyak 336 unit, 2015 sebanyak
          120 unit, dan 2016–2017 sebanyak 120 unit. Namun, sebagian unit yang
          datang pada periode 2000–2004 kini sudah tidak lagi beroperasi.
        </p>

        <p>
          Website ini bertujuan untuk mempermudah pelacakan dan pelaporan
          perubahan data formasi KRL oleh pengguna dan admin. Admin dapat
          memverifikasi laporan perubahan, memastikan keakuratan informasi KRL
          yang aktif beroperasi hingga saat ini.
        </p>
      </section>

      {/* SF8 */}
      <div className="text-center my-10">
        <h2 className="text-xl sm:text-2xl font-mono text-[#FF2929] hover:text-[#1A2A80] hover:font-semibold transition duration-300">
          <Link to="/sf/SF8">KRL Dengan Formasi Rangkaian 8 SF</Link>
        </h2>
      </div>

      <section className="max-w-5xl mx-auto my-6 px-4">
        <img
          src="/bg-krl4.jpg"
          alt="KRL SF8"
          className="w-full max-w-3xl mx-auto h-auto rounded-lg shadow-md object-cover"
        />
      </section>

      <section className="max-w-5xl mx-auto px-4 pb-12 leading-relaxed text-justify text-sm sm:text-base">
        <p className="mb-4">
          <strong>KRL dengan Formasi Rangkaian 8 SF</strong> merupakan rangkaian
          KRL yang terdiri dari delapan unit kereta yang dirangkai menjadi satu
          kesatuan operasional. Setiap kereta dilengkapi dengan sistem
          kelistrikan terintegrasi, pintu otomatis, serta fasilitas keselamatan
          yang memenuhi standar transportasi modern.
        </p>
        <p>
          Rangkaian ini dirancang untuk melayani kebutuhan penumpang dalam
          jumlah besar, terutama pada jam sibuk di lintas-lintas utama. Dengan
          panjang total sekitar 160 meter, SF8 mampu menampung ribuan penumpang
          dalam sekali perjalanan dengan tetap menjaga kenyamanan dan efisiensi
          waktu tempuh.
        </p>
      </section>

      {/* SF10 */}
      <div className="text-center my-10">
        <h2 className="text-xl sm:text-2xl font-mono text-[#FF2929] hover:text-[#1A2A80] hover:font-semibold transition duration-300">
          <Link to="/sf/SF10">KRL Dengan Formasi Rangkaian 10 SF</Link>
        </h2>
      </div>

      <section className="max-w-5xl mx-auto my-6 px-4">
        <img
          src="/bg-krl5.jpg"
          alt="KRL SF10"
          className="w-full max-w-3xl mx-auto h-auto rounded-lg shadow-md object-cover"
        />
      </section>

      <section className="max-w-5xl mx-auto px-4 pb-12 leading-relaxed text-justify text-sm sm:text-base">
        <p className="mb-4">
          <strong>KRL dengan Formasi Rangkaian 10 SF</strong> terdiri dari sepuluh
          unit kereta yang dirangkai menjadi satu kesatuan operasional. Setiap
          kereta dilengkapi dengan sistem kelistrikan terintegrasi, pintu otomatis,
          serta fasilitas keselamatan modern.
        </p>
        <p>
          Dengan panjang total sekitar 200 meter, SF10 mampu menampung lebih banyak
          penumpang dibanding SF8. Didesain untuk efisiensi, formasi ini cocok untuk
          lintasan padat seperti Bogor–Jakarta dan Bekasi–Tanah Abang.
        </p>
      </section>

      {/* SF12 */}
      <div className="text-center my-10">
        <h2 className="text-xl sm:text-2xl font-mono text-[#FF2929] hover:text-[#1A2A80] hover:font-semibold transition duration-300">
          <Link to="/sf/SF12">KRL Dengan Formasi Rangkaian 12 SF</Link>
        </h2>
      </div>

      <section className="max-w-5xl mx-auto my-6 px-4"> 
        <img
          src="/bg-krl6.jpg"
          alt="KRL SF12"
          className="w-full max-w-3xl mx-auto h-auto rounded-lg shadow-md object-cover"
        />
      </section>

      <section className="max-w-5xl mx-auto px-4 pb-16 leading-relaxed text-justify text-sm sm:text-base">
        <p className="mb-4">
          <strong>KRL dengan Formasi Rangkaian 12 SF</strong> terdiri dari dua belas
          unit kereta yang membentuk rangkaian terpanjang di Jabodetabek. Panjang total
          mencapai 240 meter dan dirancang untuk mengangkut ribuan penumpang pada jam sibuk.
        </p>
        <p>
          Dengan sistem kontrol kecepatan otomatis dan pengereman regeneratif,
          SF12 menjadi pilihan utama di lintasan padat seperti Bogor dan Rangkasbitung.
        </p>
      </section>
    </div>
  );
}
