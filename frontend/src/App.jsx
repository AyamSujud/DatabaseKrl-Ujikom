//router utama web
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import SFPage from './pages/SFPage'
// import ReportForm from './pages/ReportForm'
import AdminDashboard from './pages/AdminDashboard'
import AdminKRLForm from './pages/AdminKRLForm'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import AdminKRLEdit from './pages/AdminKRLEdit'
import Welcome from './pages/Welcome'

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/sf/:sf" element={<SFPage />} />
          {/* <Route path="/report/:id" element={<ReportForm />} /> */}
          <Route path="/admin" element={<ProtectedRoute requiredRole={'admin'}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/krl/new" element={<ProtectedRoute requiredRole={'admin'}><AdminKRLForm /></ProtectedRoute>} />
          <Route path="/admin/krl/edit/:id" element={<ProtectedRoute requiredRole={'admin'}><AdminKRLEdit /></ProtectedRoute>} />
        </Routes>
      </div>
    </Router>
  )
}
