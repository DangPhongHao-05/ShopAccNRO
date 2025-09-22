import { FaChartBar } from "react-icons/fa";

function TopRanking() {
  const data = [
    { name: "Nguyễn Văn A", spending: 5_000_000 },
    { name: "Trần Thị B", spending: 3_800_000 },
    { name: "Lê Văn C", spending: 2_700_000 },
    { name: "Phạm Thị D", spending: 1_900_000 },
    { name: "Hoàng Văn E", spending: 1_000_000 },
  ];

  return (
    <div className="bg-[#f5dcdc] text-white rounded-lg overflow-hidden w-full max-w-md shadow-lg">
      <div className="flex items-center gap-2 bg-[#1a0000] px-4 py-2 font-bold text-sm">
        <FaChartBar className="text-white text-lg" />
        TOP 10 CHI TIÊU THÁNG 8
      </div>

      <div className="bg-[#f5dcdc] text-black p-4 space-y-2 text-sm max-h-[250px] overflow-y-auto">
        {data.map((user, index) => (
          <div
            key={index}
            className="bg-white rounded-md shadow px-3 py-2 flex justify-between items-center border"
          >
            <span className="font-medium">
              {index + 1}. {user.name}
            </span>
            <span className="text-[#006f00] font-semibold">
              {user.spending.toLocaleString()}đ
            </span>
          </div>
        ))}
      </div>
      <div className="flex justify-center">
        <button className="bg-[#006f00] text-white text-sm px-10 py-2 rounded hover:bg-green-700 transition-all mb-2">
          Mua ngay
        </button>
      </div>
    </div>
  );
}

export default TopRanking;
