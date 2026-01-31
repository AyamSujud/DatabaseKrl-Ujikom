import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { apiRequest } from "../api";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const data = await apiRequest("/auth/login", "POST", { username, password });
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    if (data.user.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/home");
    }

    window.location.reload();

  } catch (err) {
    console.error(err);
    alert("Login gagal. Periksa kembali username atau password.");
  }
};


  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/bg-krl.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      {/* card login */}
      <div className="animate-fadeIn relative z-10 bg-white/90 backdrop-blur-sm shadow-xl rounded-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-red-600 mb-6">
          Login Akun
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-red-600 outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold text-gray-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-red-600 outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white font-semibold py-2 rounded hover:bg-red-700 transition"
          >
            Login
          </button>
        </form>

        {/* link ke page register */}
        <p className="text-center text-gray-800 mt-6">
          Belum punya akun?{" "}
          <Link to="/register" className="text-red-600 hover:underline font-semibold">
            Register di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
