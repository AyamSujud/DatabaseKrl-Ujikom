// Tampilan di FE dari data No Rangkaian berubah menjadi Sarana
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api";

export default function AdminDashboard() {
  const token = localStorage.getItem("token");
  const [reports, setReports] = useState([]);
  const [krlList, setKrlList] = useState([]);
  const [selectedSF, setSelectedSF] = useState("SF8");

  // Ambil data KRL dan laporan
  useEffect(() => {
    fetchData();
  }, [selectedSF]);

  const fetchData = async () => {
    const krlData = await apiRequest(`/krl?sf=${selectedSF}`, "GET", null, token);
    setKrlList(Array.isArray(krlData) ? krlData : []);
    const reportsData = await apiRequest("/reports", "GET", null, token);
    setReports(Array.isArray(reportsData) ? reportsData : []);
  };

  const approve = async (id) => {
    await apiRequest(`/reports/${id}/approve`, "POST", {}, token);
    alert("Laporan disetujui");
    fetchData();
  };

  const reject = async (id) => {
    await apiRequest(`/reports/${id}/reject`, "POST", {}, token);
    alert("Laporan ditolak");
    fetchData();
  };

  const deleteKRL = async (id) => {
    if (!confirm("Yakin ingin menghapus data ini?")) return;
    await apiRequest(`/krl/${id}`, "DELETE", null, token);
    alert("Data KRL dihapus");
    fetchData();
  };

  return (
    <div className="p-6 space-y-10">
      {/* DATA KRL */}
      <section>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-3">
          <h2 className="text-2xl font-semibold"> Data KRL ({selectedSF})</h2>

          <div className="flex gap-3 items-center">
            <select
              value={selectedSF}
              onChange={(e) => setSelectedSF(e.target.value)}
              className="border p-2 rounded"
            >
              <option value="SF8">SF8</option>
              <option value="SF10">SF10</option>
              <option value="SF12">SF12</option>
            </select>
            <Link
              to="/admin/krl/new"
              className="bg-[#FF2929] hover:bg-[#fc1414] transition-300 text-white hover:font-semibold transition-300 w-45 px-4 py-2 rounded-2xl text-center"
            >
              + Tambah Data KRL
            </Link>
          </div>
        </div>

        <div className="border-collapse overflow-x-auto rounded-2xl shadow-xl">
          <table className="table-auto w-full border-collapse text-xs md:text-sm rounded-2xl">
            <thead className="bg-red-600 text-white">
              <tr>
                <th className="border-collapse px-2 py-1">Stamformasi</th>
                <th className="px-3 py-3 text-left">Sarana</th>
                {[...Array(12)].map((_, i) => (
                  <th key={i} className="border-collapse px-2 py-1">
                    {i + 1}
                  </th>
                ))}
                <th className="border-collapse px-2 py-1">Depo</th>
                <th className="border-collapse px-2 py-1">Status</th>
                <th className="border-collapse px-2 py-1">Info</th>
                <th className="border-collapse px-2 py-1">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {krlList.map((k) => (
                <tr key={k.id}>
                  <td className="border-collapse px-2 py-1 font-medium text-center">{k.no_rangkaian}</td>
                  <td className="border-collapse px-2 py-1">{k.kode}</td>
                  {[...Array(12)].map((_, i) => (
                    <td key={i} className="border-collapse px-2 py-1">
                      {k[`car${i + 1}`]}
                    </td>
                    
                  ))}
                  <td className="border-collapse px-2 py-1">{k.depo}</td>
                  <td className="border-collapse px-2 py-1">{k.nama}</td>
                  <td className="border-collapse px-2 py-1">{k.info}</td>
                  <td className="border-collapse px-2 py-1 space-x-2 whitespace-nowrap">
                    <Link
                      to={`/admin/krl/edit/${k.id}`}
                      className="bg-yellow-500 text-white px-2 py-1 rounded border-collapse text-xs font-medium hover:bg-yellow-600 transition"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => deleteKRL(k.id)}
                      className="bg-red-600 text-white px-2 py-1 rounded border-collapse"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
              {krlList.length === 0 && (
                <tr>
                  <td colSpan="16" className="text-center py-4 text-gray-500 border-collapse">
                    Tidak ada data untuk {selectedSF}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/*list Laporan Perubahan */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">
          Laporan Perubahan Data
        </h2>
        
        <div className="overflow-x-auto rounded-2xl shadow-xl">
            <table className="min-w-full text-sm border-collapse">
              <thead className="bg-red-600 text-white uppercase text-xs border-collapse">
                <tr>
                  <th className="px-3 border-collapse py-2 text-center">User</th>
                  <th className="px-3 border-collapse py-2 text-center">Kode KRL</th>
                  <th className="px-3 border-collapse py-2 text-center">Field</th>
                  <th className="px-3 border-collapse py-2 text-center">Perubahan</th>
                  <th className="px-3 border-collapse py-2 text-center">Status</th>
                  <th className="px-3 border-collapse py-2 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((r, index) => (
                  <tr
                    key={r.id}
                    className={`hover:bg-gray-50 transition ${
                      index % 2 === 0 ? "bg-gray-50" : "bg-white"
                    }`}
                  >
                    <td className="border-collapse px-2 py-2 text-center">{r.username}</td>
                    <td className="border-collapse px-2 py-2 text-center font-semibold">
                      {r.kode}
                    </td>
                    <td className="border-collapse px-2 py-2 text-center">{r.field_name}</td>
                    <td className="border-collapse px-2 py-2 text-center">
                      <span className="">
                        {r.old_value || "-"}
                      </span>{" "}
                      →
                      <span className="font-semibold">
                        {" "}
                        {r.new_value}
                      </span>
                    </td>
                    <td className="border-collapse px-2 py-2 text-center">
                      {r.status === "pending" && (
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">
                          Pending
                        </span>
                      )}
                      {r.status === "approved" && (
                        <span className="px-2 py-1 text-green-800 rounded-full text-xs font-bold">
                          Approved
                        </span>
                      )}
                      {r.status === "rejected" && (
                        <span className="px-2 py-1  text-red-800 rounded-full text-xs font-bold">
                          Rejected
                        </span>
                      )}
                    </td>
                    <td className="border-collapse px-2 py-2 text-center space-x-2">
                      {r.status === "pending" && (
                        <>
                          <button
                            onClick={() => approve(r.id)}
                            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-xs font-medium transition"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => reject(r.id)}
                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-xs font-medium transition"
                          >
                            Reject
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
                {reports.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center py-6 text-gray-500 italic"
                    >
                      Belum ada laporan perubahan
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
      </section>
    </div>
  );
}
