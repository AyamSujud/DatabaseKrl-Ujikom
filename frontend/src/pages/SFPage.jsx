//// Tampilan di FE dari data No Rangkaian berubah menjadi Sarana
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { apiRequest } from "../api";

export default function SFPage() {
  const { sf } = useParams(); // SF8 / SF10 / SF12 dari URL API
  const [data, setData] = useState([]);
  const [selectedKRL, setSelectedKRL] = useState(null);
  const [fieldName, setFieldName] = useState("");
  const [newValue, setNewValue] = useState("");
  const [showModal, setShowModal] = useState(false);
  const token = localStorage.getItem("token");

  const carCount = sf === "SF8" ? 8 : sf === "SF10" ? 10 : 12;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await apiRequest(`/krl?sf=${sf}`, "GET");
        setData(result);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [sf]);

  const handleSubmitReport = async (e) => {
    e.preventDefault();
    try {
      await apiRequest(
        "/reports",
        "POST",
        { krl_id: selectedKRL.id, field_name: fieldName, new_value: newValue },
        token
      );
      alert("Laporan berhasil dikirim!");
      setShowModal(false);
      setFieldName("");
      setNewValue("");
    } catch (err) {
      console.error(err);
      alert("Gagal mengirim laporan.");
    }
  };

  return (
    <div className="animate-fadeIn relative min-h-screen bg-linear-to-br from-gray-100 via-white to-gray-100 text-gray-800 py-10 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="animate-fadeIn relative text-center mb-10">
          <h1 className="text-3xl font-semibold text-[#FF2929] drop-shadow-md mb-2">
            Daftar Formasi KRL {sf}
          </h1>
          <p className="text-gray-600 text-sm">
            Menampilkan data KRL berdasarkan formasi rangkaian {sf}.
          </p>
        </div>

        {/* Table Sarana */}
        {data.length === 0 ? (
          <p className="text-center text-gray-500 italic">
            Tidak ada data KRL untuk formasi ini.
          </p>
        ) : (
          <div className="animate-fadeIn relative overflow-x-auto shadow-xl rounded-2xl bg-white">
            <table className="min-w-full border-collapse">
              <thead className="bg-[#FF2929] text-white text-sm uppercase">
                <tr>
                  <th className="px-3 py-3 text-left">No</th>
                  <th className="px-3 py-3 text-left">Sarana</th>
                  <th className="px-3 py-3 text-center">Jumlah SF</th>
                  {[...Array(carCount)].map((_, i) => (
                    <th key={i} className="px-2 py-3 text-center">
                      Car {i + 1}
                    </th>
                  ))}
                  <th className="px-3 py-3 text-center">Depo</th>
                  <th className="px-3 py-3 text-center">Status</th>
                  <th className="px-3 py-3 text-center">Info</th> 
                  <th className="px-3 py-3 text-center">Last Updated</th>
                  <th className="px-3 py-3 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {data.map((k, i) => (
                  <tr
                    key={k.id}
                    className={`transition hover:bg-blue-100 ${
                      i % 2 === 0 ? "bg-gray-50" : "bg-white"
                    }`}
                  >
                    <td className="px-3 py-2 text-center font-medium">{i + 1}</td>
                    <td className="px-3 py-2 font-semibold text-[#1A2A80]">
                      {k.kode}
                    </td>
                    <td className="px-3 py-2 text-center">{k.no_rangkaian}</td>

                    {[...Array(carCount)].map((_, j) => (
                      <td key={j} className="px-2 py-2 text-center">
                        {k[`car${j + 1}`] || "-"}
                      </td>
                    ))}

                    <td className="px-3 py-2 text-center">{k.depo}</td>
                    <td className="px-3 py-2 text-center">{k.nama}</td>
                    <td className="px-3 py-2 text-center">{k.info}</td>
                    <td className="px-3 py-2 text-center text-xs text-gray-500">
                      {new Date(k.last_updated).toLocaleString()}
                    </td>
                    <td className="px-3 py-2 text-center">
                      <button
                        onClick={() => {
                          setSelectedKRL(k);
                          setShowModal(true);
                        }}
                        className="bg-[#1A2A80] hover:bg-[#0f1a5a] text-white px-4 py-1.5 rounded-md text-sm font-semibold shadow transition"
                      >
                        Lapor
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Lapor */}
        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md animate-fadeIn relative">
              <button
                className="absolute top-3 right-4 text-gray-500 hover:text-red-600"
                onClick={() => setShowModal(false)}
              >
                ✖
              </button>
              <h2 className="text-xl font-bold mb-4 text-center text-[#FF2929]">
                Lapor Perubahan Data
              </h2>
              <p className="text-sm text-center text-gray-600 mb-4">
                {selectedKRL?.kode} — {selectedKRL?.no_rangkaian}
              </p>

              <form onSubmit={handleSubmitReport} className="space-y-4">
                <div>
                  <label className="block mb-1 font-semibold text-gray-700">
                    Pilih Bagian yang Berubah
                  </label>
                  <select
                    value={fieldName}
                    onChange={(e) => setFieldName(e.target.value)}
                    required
                    className="w-full border border-gray-300 p-2 rounded-md focus:ring-2 focus:ring-[#FF2929]"
                  >
                    <option value="">Pilih Laporan...</option>
                    <option value="depo">Depo</option>
                    <option value="nama">Status</option>
                    <option value="info">Info</option>
                    {[...Array(carCount)].map((_, i) => (
                      <option key={i} value={`car${i + 1}`}>
                        Car {i + 1}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block mb-1 font-semibold text-gray-700">
                    Informasi Perubahan
                  </label>
                  <input
                    type="text"
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    required
                    className="w-full border border-gray-300 p-2 rounded-md focus:ring-2 focus:ring-[#FF2929]"
                    placeholder="Masukkan informasi perubahan..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#FF2929] hover:bg-[#d32020] text-white font-semibold py-2 rounded-md shadow-md transition"
                >
                  Kirim Laporan
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
