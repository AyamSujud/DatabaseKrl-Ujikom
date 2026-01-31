import { Link } from "react-router-dom";

export default function Welcome() {
  return (
    <div
      className="relative h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: "url('/bg-krl1.jpg')",
      }}
    >
      {/* Overlay hitam transparan */}
      <div className="absolute inset-0 bg-black/50 z-0"></div>

      {/* Konten tengah */}
      <div className="animate-fadeIn relative z-10 text-center text-white px-6">
        <h1 className="text-4xl md:text-5xl font-jnrfont mb-6 drop-shadow-xl">
          Selamat Datang di Litbang Sarana KRL Jabodetabek
        </h1>
        <p className="font-jnr text-2xl mb-5">Menyediakan informasi untuk mencari data formasi Sarana KRL Jabodetabek</p>

        <div className="flex justify-center gap-6">
          <Link
            to="/login"
            className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold shadow-lg transition"
          >
            Masuk
          </Link>
        </div>
      </div>
    </div>
  );
}
