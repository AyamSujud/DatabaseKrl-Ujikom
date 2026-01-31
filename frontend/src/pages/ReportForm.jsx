import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { apiRequest } from '../api'

export default function ReportForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const token = localStorage.getItem('token')
  const [krl, setKrl] = useState(null)
  const [field_name, setFieldName] = useState('nama')
  const [new_value, setNewValue] = useState('')

  useEffect(() => {
    apiRequest(`/krl/${id}`).then(res => setKrl(res))
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!token) return navigate('/login')
    await apiRequest('/reports', 'POST', { krl_id: id, field_name, new_value }, token)
    alert('Laporan dikirim!')
    navigate('/')
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4">Laporkan Perubahan</h2>
      {krl && (
        <div className="mb-4 p-3 bg-gray-50 border">
          <strong>{krl.kode}</strong> — {krl.nama}
        </div>
      )}
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow">
        <label className="block mb-2">Field</label>
        <select
          value={field_name}
          onChange={(e) => setFieldName(e.target.value)}
          className="w-full border p-2 mb-3"
        >
          <option value="nama">Nama</option>
          <option value="info">Info</option>
        </select>

        <label className="block mb-2">Nilai Baru</label>
        <input
          value={new_value}
          onChange={(e) => setNewValue(e.target.value)}
          placeholder="Masukkan nilai baru"
          className="w-full border p-2 mb-4"
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded">Kirim Laporan</button>
      </form>
    </div>
  )
}
