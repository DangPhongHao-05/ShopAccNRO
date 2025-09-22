export default function HistoryRechage() {
  const rechage = [
    {
      ID: 123,
      MaGD: "HAGAXS1545F",
      balanceOld: 100000,
      money: 100000,
      balanceNew: 200000,
      createAt: "1-1-2023",
      content: "Nạp tiền"
    },
    {
      ID: 122,
      MaGD: "HAGAXS1545F",
      balanceOld: 100000,
      money: 100000,
      balanceNew: 200000,
      createAt: "1-1-2023",
      content: "Nạp tiền"
    },
  ];
  return (
    <div className="bg-white shadow rounded-xl p-4">
      <h2 className="text-lg font-semibold mb-3">Lịch sử giao dịch</h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100 text-left">
            <th className="p-3 border-b">ID</th>
            <th className="p-3 border-b">Mã giao dịch</th>
            <th className="p-3 border-b">Số dư trước</th>
            <th className="p-3 border-b">Số tiền</th>
            <th className="p-3 border-b">Số sư sau</th>
            <th className="p-3 border-b">Nội dung</th>
            <th className="p-3 border-b">Thời gian</th>
          </thead>
          <tbody>
            {rechage.map((rc) => (
              <tr key={rc.ID}>
                <td className="p-3 border-b">{rc.ID}</td>
                <td className="p-3 border-b">{rc.MaGD}</td>
                <td className="p-3 border-b">{rc.balanceOld}</td>
                <td className="p-3 border-b">{rc.money}</td>
                <td className="p-3 border-b">{rc.balanceNew}</td>
                <td className="p-3 border-b">{rc.content}</td>
                <td className="p-3 border-b">{rc.createAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
