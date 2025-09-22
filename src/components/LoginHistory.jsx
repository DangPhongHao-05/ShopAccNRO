import StatisticsCard from "./StatisticsCard";

export default function LoginHistory() {
  const login = [
    {
      ID: 123,
      user: "user1",
      balance: 100000,
      time: "7/7/2025",
      update: "7/7/2025",
    },
    {
      ID: 124,
      user: "user2",
      balance: 200000,
      time: "8/7/2025",
      update: "8/7/2025",
    },
    {
      ID: 125,
      user: "user2",
      balance: 200000,
      time: "8/7/2025",
      update: "8/7/2025",
    },
    {
      ID: 126,
      user: "user2",
      balance: 200000,
      time: "8/7/2025",
      update: "8/7/2025",
    },
  ];

  return (
    <div className="space-y-4">
      {/* 2 thẻ thống kê */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <StatisticsCard
          title="Số dư khả dụng"
          value="10.000.000 đ"
          buttonText="Nạp thêm"
          onButtonClick={() => console.log("Nạp thêm")}
        />
        <StatisticsCard
          title="Tổng số tiền đã nạp"
          value="100.000.000 đ"
          buttonText="Nạp thêm"
          onButtonClick={() => console.log("Nạp thêm")}
        />
      </div>

      {/* Lịch sử đăng nhập */}
      <div className="bg-white shadow rounded-xl p-4">
        <h2 className="text-lg font-semibold mb-3">
          Lịch sử đăng nhập gần nhất
        </h2>
        <div className="overflow-x-auto max-h-[250px]">
          <table className="w-full border-collapse">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-3 border-b">ID</th>
                <th className="p-3 border-b">Tài khoản</th>
                <th className="p-3 border-b">Số dư</th>
                <th className="p-3 border-b">Thời gian</th>
                <th className="p-3 border-b">Cập nhật</th>
              </tr>
            </thead>
            <tbody>
              {login.map((lg) => (
                <tr key={lg.ID} className="hover:bg-gray-50 transition">
                  <td className="p-3 border-b">{lg.ID}</td>
                  <td className="p-3 border-b">{lg.user}</td>
                  <td className="p-3 border-b text-yellow-600 font-medium">
                    {lg.balance.toLocaleString()} đ
                  </td>
                  <td className="p-3 border-b">{lg.time}</td>
                  <td className="p-3 border-b">{lg.update}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
