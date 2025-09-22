import { useState } from "react";

export default function UserInformation() {
  const [isEditing, setIsEditing] = useState(false);
  const [info, setInfo] = useState({
    username: "dangphonghao",
    email: "dangphonghao772005@gmail.com",
    createdAt: "2025-07-07 10:11:12",
    phone: "0989374254",
    updatedAt: "2025-07-31 10:11:12",
    note: "Không",
  });

  const handleChange = (e) => {
    setInfo({ ...info, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Thông tin tài khoản</h2>
      <hr className="mb-4" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Username */}
        <div>
          <label className="block text-gray-700 mb-1">Tên đăng nhập</label>
          <input
            type="text"
            name="username"
            value={info.username}
            disabled
            className="w-full border rounded-md p-2 bg-gray-100"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-gray-700 mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={info.email}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full border rounded-md p-2 bg-white disabled:bg-gray-100"
          />
        </div>

        {/* CreatedAt */}
        <div>
          <label className="block text-gray-700 mb-1">Ngày tạo tài khoản</label>
          <input
            type="text"
            name="createdAt"
            value={info.createdAt}
            disabled
            className="w-full border rounded-md p-2 bg-gray-100"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-gray-700 mb-1">Số điện thoại</label>
          <input
            type="text"
            name="phone"
            value={info.phone}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full border rounded-md p-2 bg-white disabled:bg-gray-100"
          />
        </div>

        {/* UpdatedAt */}
        <div>
          <label className="block text-gray-700 mb-1">Ngày cập nhật</label>
          <input
            type="text"
            name="updatedAt"
            value={info.updatedAt}
            disabled
            className="w-full border rounded-md p-2 bg-gray-100"
          />
        </div>

        {/* Note */}
        <div>
          <label className="block text-gray-700 mb-1">Ghi chú</label>
          <input
            type="text"
            name="note"
            value={info.note}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full border rounded-md p-2 bg-white disabled:bg-gray-100"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-6 flex gap-3">
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Sửa thông tin
          </button>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
            >
              Lưu
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600"
            >
              Hủy
            </button>
          </>
        )}
      </div>
    </div>
  );
}
