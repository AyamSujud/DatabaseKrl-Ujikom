import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  // menyembunyikan navbar di page welcome, login, register
  if (location.pathname === "/") return null;
  if (location.pathname === "/login") return null;
  if (location.pathname === "/register") return null;

  // Get data user dari localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  // logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
    window.location.reload();
  };

  return (
    <nav className={`animate-fadeIn relative text-white font-light shadow-lg ${user?.role === "admin" ? "bg-[#1A2A80]" : "bg-[#FF2929]"}`}>
      <div className="max-w-8xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link
          to="/home"
          className="text-lg md:text-xl font-medium items-center flex tracking-wide hover:text-gray-200 transition delay-100"
        >
          Daftar Sarana KCI
        </Link>

          {/* Tombol menu HP */}
        <button
          className="md:hidden text-white text-2xl focus:outline-none"
          onClick={() => setOpen(!open)}
        >
          {open ? "✖" : "☰"}
        </button>

        {/* Menu di layar PC */}
        <div className="hidden md:flex space-x-6 items-center">
          <Link to="/sf/SF8" className={`font-bold hover:font-sans transition-300 ${user?.role === "admin" ? " hover:text-[#FF2929]" : " hover:text-[#1A2A80]" }`}>
            SF8
          </Link>
          <Link to="/sf/SF10" className={`font-bold hover:font-sans transition-300 ${user?.role === "admin" ? " hover:text-[#FF2929]" : " hover:text-[#1A2A80]" }`}>
            SF10
          </Link>
          <Link to="/sf/SF12" className={`font-bold hover:font-sans transition-300 ${user?.role === "admin" ? " hover:text-[#FF2929]" : " hover:text-[#1A2A80]" }`}>
            SF12
          </Link>

          {user && (
            <div className="flex items-center space-x-6">
              <span className="text-medium font-medium mb-1">
                {user.username}{" "}
                {user.role === "admin" ? (
                  //jika userRole admin, tampilkan Role yang berfungsi sebagai link ke dashboard admin
              <Link
                to="/admin"
                className="text-xs opacity-80 hover:font-semibold hover:text-red-500 transition"
              >
                (Admin)
              </Link>
            ) : (
              <span className="text-xl opacity-80"></span>
            )}

              </span>
              <button
                onClick={handleLogout}
                className={`text-white w-20 px-3 py-1 rounded text-sm hover:font-semibold transition duration-300 ${user?.role === "admin" ? " bg-[#FF2929] hover:bg-[#eb0a0a]" : " bg-[#1A2A80] hover:bg-[#071463]" }`}
              > 
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* menu Hamburget untuk HP */}
      {open && (
        <div className={`md:hidden ${user?.role === "admin" ? "bg-[#1A2A80]" : "bg-[#FF2929]"}`}>
          <div className="flex flex-col items-center space-y-3 py-3">
            <Link
              to="/sf/SF8"
              onClick={() => setOpen(false)}
              className="font-bold hover:text-[#1A2A80]"
            >
              SF8
            </Link>
            <Link
              to="/sf/SF10"
              onClick={() => setOpen(false)}
              className="font-bold hover:text-[#1A2A80]"
            >
              SF10
            </Link>
            <Link
              to="/sf/SF12"
              onClick={() => setOpen(false)}
              className="font-bold hover:text-[#1A2A80]"
            >
              SF12
            </Link>

              <>
                <span className="text-medium font-medium ">
                  {user.username}{" "}
                  {user.role === "admin" ? (
                    <Link
                      to="/admin"
                      className="text-xs opacity-80 hover:underline hover:text-red-500 transition"
                    >
                      (Admin)
                    </Link>
                  ) : (
                    <span className="text-xs opacity-80">({user.role})</span>
                  )}
                </span>
                <button
                  onClick={handleLogout}
                  className={`text-white w-20 px-3 py-1 rounded text-sm hover:font-semibold transition duration-300 ${user?.role === "admin" ? " bg-[#FF2929] hover:bg-[#eb0a0a]" : " bg-[#1A2A80] hover:bg-[#071463]" }`}
                >
                  Logout
                </button>
              </>
          </div>
        </div>
      )}
    </nav>
  );
}
