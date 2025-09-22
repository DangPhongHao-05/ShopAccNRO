export default function PurCharHistory() {
  const transactions = [
    { id: 1, date: "14/08/2025", accountName: "Nick Ngọc Rồng #12345", price: "500.000 đ", status: "Hoàn tất", server: "Server 1", buyer: "Nguyễn Văn A" },
    { id: 2, date: "10/08/2025", accountName: "Nick Ngọc Rồng #67890", price: "1.200.000 đ", status: "Hoàn tất", server: "Server 2", buyer: "Trần Văn B" },
    { id: 3, date: "05/08/2025", accountName: "Nick Ngọc Rồng #24680", price: "750.000 đ", status: "Hoàn tất", server: "Server 3", buyer: "Lê Văn C" }
  ];

  return (
    <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md border border-gray-200 p-6">
      <h2 className="text-lg font-semibold mb-4">Lịch sử giao dịch</h2>
      {/* Kéo ngang khi nhiều cột */}
      <div className="overflow-x-auto">
        <table className="min-w-[800px] w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="p-3 border-b">Ngày</th>
              <th className="p-3 border-b">Tên tài khoản</th>
              <th className="p-3 border-b">Server</th>
              <th className="p-3 border-b">Người mua</th>
              <th className="p-3 border-b">Giá</th>
              <th className="p-3 border-b">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-gray-50 transition">
                <td className="p-3 border-b">{tx.date}</td>
                <td className="p-3 border-b">{tx.accountName}</td>
                <td className="p-3 border-b">{tx.server}</td>
                <td className="p-3 border-b">{tx.buyer}</td>
                <td className="p-3 border-b text-yellow-600 font-medium">{tx.price}</td>
                <td className="p-3 border-b">
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                    {tx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
