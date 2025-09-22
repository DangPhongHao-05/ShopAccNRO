import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/trang-chu");
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full bg-[#006f00] text-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo */}
          <div className="text-lg font-bold tracking-wide">Shop Online</div>

          {/* Nav PC */}
          <nav className="hidden md:flex space-x-8 font-medium">
            <Link className="hover:text-yellow-300 transition" to="/trang-chu">
              Trang chủ
            </Link>
            <Link
              className="hover:text-yellow-300 transition"
              to="/lich-su-mua-nick"
            >
              Lịch sử mua nick
            </Link>
            <Link className="hover:text-yellow-300 transition" to="/tai-khoan">
              Tài khoản
            </Link>
            <Link className="hover:text-yellow-300 transition" to="/nap-tien">
              Nạp tiền
            </Link>
            <Link className="hover:text-yellow-300 transition" to="/">
              Dịch vụ khác
            </Link>
          </nav>

          {/* User PC */}
          <div className="hidden md:flex items-center space-x-3 relative">
            <img
              src={user?.avatar || "/User_fill.svg"}
              alt="user_icon"
              className="w-8 h-8 rounded-full border"
            />
            <span className="font-medium">
              {user ? user.username : "Khách"}
            </span>
            {user && (
              <span className="text-red-500 font-bold">
                {/* {user.balance.toLocaleString()} đ */}
                100.000đ
              </span>
            )}

            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="focus:outline-none"
            >
              ▼
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 top-12 w-40 bg-white text-black shadow-lg rounded-md">
                {!user ? (
                  <>
                    <Link
                      to="/dang-nhap"
                      className="block px-4 py-2 hover:bg-gray-100"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Đăng nhập
                    </Link>
                    <Link
                      to="/dang-ky"
                      className="block px-4 py-2 hover:bg-gray-100"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Đăng ký
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      to="/nap-tien"
                      className="block px-4 py-2 hover:bg-gray-100"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Nạp tiền
                    </Link>
                    <Link
                      to="/tai-khoan"
                      className="block px-4 py-2 hover:bg-gray-100"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Thông tin
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      Đăng xuất
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Nút menu mobile */}
          <button
            className="md:hidden p-2 rounded hover:bg-[#005a00] transition"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Menu Mobile */}
        {/* Overlay */}
        {menuOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setMenuOpen(false)}
          ></div>
        )}

        {/* Sidebar */}
        <div
          className={`fixed top-0 left-0 h-full w-72 bg-[#006f00] text-white shadow-lg z-50 transform transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#005a00]">
            <span className="font-bold">Shop online</span>
            <button onClick={() => setMenuOpen(false)}>✖</button>
          </div>

          <nav className="px-4 py-3 space-y-3 font-medium">
            <Link
              onClick={() => setMenuOpen(false)}
              to="/trang-chu"
              className="block hover:text-yellow-300"
            >
              Trang chủ
            </Link>
            <Link
              onClick={() => setMenuOpen(false)}
              to="/lich-su-mua-nick"
              className="block hover:text-yellow-300"
            >
              Lịch sử mua nick
            </Link>
            <Link
              onClick={() => setMenuOpen(false)}
              to="/tai-khoan"
              className="block hover:text-yellow-300"
            >
              Tài khoản
            </Link>
            <Link
              onClick={() => setMenuOpen(false)}
              to="/nap-tien"
              className="block hover:text-yellow-300"
            >
              Nạp tiền
            </Link>
            <Link
              onClick={() => setMenuOpen(false)}
              to="/"
              className="block hover:text-yellow-300"
            >
              Dịch vụ khác
            </Link>

            {/* User Mobile */}
            <div className="pt-3 border-t border-[#005a00] space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <img
                    src={user?.avatar || "/User_fill.svg"}
                    alt="user_icon"
                    className="w-7 h-7 rounded-full border"
                  />
                  <span className="font-medium">
                    {user ? user.username : "Khách"}
                  </span>
                </div>
                {user && (
                  <span className="text-red-500 font-bold">
                    {/* {user.balance.toLocaleString()} đ */}
                    100.000đ
                  </span>
                )}
              </div>

              {!user ? (
                <>
                  <Link
                    onClick={() => setMenuOpen(false)}
                    to="/dang-nhap"
                    className="block hover:text-yellow-300"
                  >
                    Đăng nhập
                  </Link>
                  <Link
                    onClick={() => setMenuOpen(false)}
                    to="/dang-ky"
                    className="block hover:text-yellow-300"
                  >
                    Đăng ký
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    onClick={() => setMenuOpen(false)}
                    to="/nap-tien"
                    className="block hover:text-yellow-300"
                  >
                    Nạp tiền
                  </Link>
                  <Link
                    onClick={() => setMenuOpen(false)}
                    to="/tai-khoan"
                    className="block hover:text-yellow-300"
                  >
                    Thông tin
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setMenuOpen(false);
                    }}
                    className="w-full text-left hover:text-yellow-300"
                  >
                    Đăng xuất
                  </button>
                </>
              )}
            </div>
          </nav>
        </div>
      </header>

      {/* Chừa khoảng trống cho nội dung */}
      <div className="h-[64px] md:h-[70px]"></div>
    </>
  );
}

export default Header;
