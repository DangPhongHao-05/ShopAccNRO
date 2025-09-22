import { useState } from "react";

function RegisterForm() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        "http://localhost:8080/shopaccnro/api/register.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username,
            email,
          }),
        }
      );

      const data = await res.json();

      if (data.status === "success") {
        setMessage(
          "Đăng ký thành công! Vui lòng kiểm tra email để nhận mật khẩu."
        );
      } else {
        setMessage(data.message || "Có lỗi xảy ra.");
      }
    } catch (err) {
      console.error("Register error:", err);
      setMessage("Lỗi kết nối server.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-gray-950">Tạo tài khoản</h1>
        <p className="text-gray-500 font-semibold mb-10">
          Đăng kí tài khoản mới miễn phí
        </p>
      </div>
      <label className="block mb-2">
        <label className="block text-base font-medium text-gray-700">
          Tên đăng nhập
        </label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Tên đăng nhập"
          className="w-full border p-2 rounded mt-1"
          required
        />
      </label>
      <label className="block mb-2">
        <label className="block text-base font-medium text-gray-700">
          Địa chỉ Email
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Mật khẩu sẽ gửi qua email của bạn"
          className="w-full border p-2 rounded mt-1"
          required
        />
      </label>

      {message && <p>{message}</p>}

      <button
        type="submit"
        className="w-full bg-green-600 text-white py-2 rounded mt-4"
      >
        Đăng ký
      </button>

      <div className="flex items-center gap-2 my-4">
        <hr className="flex-grow border-gray-300" />
        <p className="text-gray-500 text-sm font-semibold">Hoặc tiếp tục với</p>
        <hr className="flex-grow border-gray-300" />
      </div>

      <div className="flex items-center justify-center mt-4">
        <p className="font-medium text-gray-500">Bạn đã có tài khoản? </p>
        <a href="" className="font-bold">
          ĐĂNG NHẬP NGAY
        </a>
      </div>
    </form>
  );
}

export default RegisterForm;
