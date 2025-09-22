import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        "http://localhost:8080/shopaccnro/api/login.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        }
      );

      const data = await res.json();
      console.log("API response:", data);

      if (data.status) {
        setMessage("Đăng nhập thành công!");
        // 1️⃣ Lưu user vào localStorage
        localStorage.setItem("user", JSON.stringify(data.user));

        // 2️⃣ Chuyển sang trang dashboard hoặc home
        navigate("/trang-chu"); // đường dẫn trang sau login
      } else {
        setMessage("Lỗi " + data.message);
      }
    } catch (error) {
      console.error("Lỗi:", error);
      setMessage("Lỗi kết nối server");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-gray-950">Đăng nhập</h1>
        <p className="text-gray-500 font-semibold mb-10">
          Đăng nhập để tiếp tục
        </p>
      </div>
      <div>
        <label className="block text-base font-medium text-gray-700">
          Tài khoản
        </label>
        <input
          type="username"
          className="mt-1 w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={username}
          placeholder="Tên đăng nhập"
          onChange={(e) => setUsername(e.target.value)}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Mật khẩu
        </label>
        <input
          type="password"
          className="mt-1 w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={password}
          placeholder="Mật khẩu"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <div className="flex items-center justify-between text-sm text-gray-600 mt-2">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" className="w-4 h-4" />
          <span>Ghi nhớ tài khoản</span>
        </label>

        <a href="#" className="text-blue-500 hover:underline">
          Quên mật khẩu?
        </a>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
      >
        Đăng nhập
      </button>

      {message && <p className="text-center mt-3 font-medium">{message}</p>}

      <div className="flex items-center gap-2 my-4">
        <hr className="flex-grow border-gray-300" />
        <p className="text-gray-500 text-sm font-semibold">Hoặc tiếp tục với</p>
        <hr className="flex-grow border-gray-300" />
      </div>

      <div className="flex items-center justify-center mt-4">
        <p className="font-medium text-gray-500">Bạn chưa có tài khoản? </p>
        <a href="" className="font-bold">
          ĐĂNG KÝ NGAY
        </a>
      </div>
    </form>
  );
}
