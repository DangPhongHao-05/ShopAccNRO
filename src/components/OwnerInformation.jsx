import { Link } from "react-router-dom";
import Rating from "./Rating";

export default function OwnerInformation({ user }) {
  if (!user) return <p>Không tìm thấy thông tin người dùng</p>;
  const isVerified = user.role === "CTV" || user.role === "Admin";

  return (
    <div className="flex flex-col md:flex-row border rounded-lg shadow p-4 bg-white">
      {/* Cột trái 1/3 */}
      <div className="md:w-2/3 w-full flex flex-col items-center text-center md:border-r md:pr-4 mb-4 md:mb-0">
        {/* Avatar */}
        <div className="font-bold text-xl mb-2">
          Thông tin chủ Tài khoản{" "}
          <span className="text-red-600">#{user.accID}</span>
        </div>
        <hr className="w-full border-t-1 border-black mb-4" />
        <div className="w-24 h-24 mb-3">
          <img
            src={user.avatar || "/default-avatar.png"}
            alt={user.username}
            className="w-full h-full rounded-full object-cover border"
          />
        </div>

        {/* Tên + Tick xanh */}
        <div className="flex items-center gap-2 mb-2">
          <p className="text-lg font-semibold">{user.username}</p>
          {isVerified ? (
            <img src="/Verified.gif" alt="verified" className="w-5 h-5" />
          ) : (
            <span className="text-sm text-orange-700 italic font-medium">
              (Nên giao dịch trung gian)
            </span>
          )}
        </div>

        {/* Thông tin thêm */}
        <div className="text-gray-600 text-base">
          <p>
            Đây là <span className="font-medium text-red-600">{user.role}</span>{" "}
            của shop{" "}
            <span className="font-medium text-lime-700">giaodich24h.com</span>
          </p>
          <p>
            Vai trò: <span className="font-medium">{user.ADgroup}</span>
          </p>
          <p className="text-fuchsia-600">
            Vui lòng check lại thông tin AD{" "}
            <Link
              to="/trang-chu#check-ad"
              className="font-medium underline text-blue-600 hover:text-red-600"
            >
              tại đây
            </Link>
          </p>
        </div>
      </div>

      {/* Cột phải 2/3 */}
      <div className="md:w-1/3 w-full flex flex-col items-center justify-center bg-white rounded-xl p-4">
        <h3 className="text-lg font-bold mb-3">Thống kê cá nhân</h3>
        <div className="grid grid-cols-2 gap-4 w-full">
          <div className="bg-green-50 rounded-xl shadow p-3 text-center">
            <p className="text-2xl font-bold text-green-600">{user.listed}+</p>
            <p className="text-gray-500">Acc đã đăng</p>
          </div>
          <div className="bg-blue-50 rounded-xl shadow p-3 text-center">
            <p className="text-2xl font-bold text-blue-600">{user.sold}+</p>
            <p className="text-gray-500">Acc đã bán</p>
          </div>
          <div className="bg-orange-50 rounded-xl shadow p-3 text-center">
            <p className="text-2xl font-bold text-orange-600">
              {user.available}+
            </p>
            <p className="text-gray-500">Đang bán</p>
          </div>
          <div className="bg-yellow-50 rounded-xl shadow p-3 text-center">
            <Rating rating={user.rating} />
            <p className="text-gray-500">{user.rating}/5</p>
            <p className="text-gray-500">Đánh giá</p>
          </div>
        </div>
      </div>
    </div>
  );
}
