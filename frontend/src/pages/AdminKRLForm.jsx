import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api";

export default function AdminKRLForm() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [form, setForm] = useState({
    sf: "SF8",
    kode: "",
    no_rangkaian: "",
    nama: "",
    car1: "",
    car2: "",
    car3: "",
    car4: "",
    car5: "",
    car6: "",
    car7: "",
    car8: "",
    car9: "",
    car10: "",
    car11: "",
    car12: "",
    depo: "",
    info: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await apiRequest("/krl", "POST", form, token);
      alert("Data berhasil ditambahkan!");
      navigate("/admin");
    } catch (err) {
      console.error(err);
      alert("Gagal menambah data.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient from-gray-50 via-white to-gray-100 flex items-center justify-center py-10 px-4">
      <div className="max-w-5xl w-full bg-white shadow-2xl rounded-2xl p-8 border border-gray-200">
        <h2 className="text-3xl font-bold text-center text-red-600 mb-2">
          Tambah Data KRL
        </h2>
        <p className="text-center text-gray-500 mb-8">
          Isi seluruh data rangkaian KRL dengan lengkap
        </p>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Formasi (SF)
              </label>
              <select
                name="sf"
                value={form.sf}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#FF2929] focus:border-[#FF2929] transition"
                required
              >
                <option value="SF8">SF8</option>
                <option value="SF10">SF10</option>
                <option value="SF12">SF12</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Kode Rangkaian
              </label>
              <input
                name="kode"
                value={form.kode}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#1A2A80] focus:border-[#1A2A80] transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Nomor Rangkaian
              </label>
              <input
                name="no_rangkaian"
                value={form.no_rangkaian}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#1A2A80] focus:border-[#1A2A80] transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Depo
              </label>
              <input
                name="depo"
                value={form.depo}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#1A2A80] focus:border-[#1A2A80] transition"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Status
              </label>
              <input
                name="nama"
                value={form.nama}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#1A2A80] focus:border-[#1A2A80] transition"
              />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#FF2929] mb-3">
              Detail Formasi Rangkaian
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i}>
                  <input
                    name={`car${i + 1}`}
                    value={form[`car${i + 1}`]}
                    onChange={handleChange}
                    placeholder={`kereta ${i + 1}`}
                    className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#FF2929] focus:border-[#FF2929] transition"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Informasi Tambahan
            </label>
            <textarea
              name="info"
              value={form.info}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 h-28 focus:ring-2 focus:ring-[#1A2A80] focus:border-[#1A2A80] transition"
            ></textarea>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate("/admin")}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-5 py-2 rounded-lg transition"
            >
              Batal
            </button>
            <button
              type="submit"
              className="bg-red-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md hover:opacity-90 transition"
            >
            Tambah Data
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
