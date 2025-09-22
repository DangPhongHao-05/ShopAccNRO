import StatisticsCard from "./StatisticsCard";

export default function HistoryCard() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatisticsCard
        title="Tài khoản đã mua:"
        value="2 tài khoản"
        buttonText="Mua thêm"
        onButtonClick={() => console.log("Mua thêm")}
      />
      <StatisticsCard
        title="Số dư khả dụng"
        value="10.000.000 đ"
        buttonText="Nạp thêm"
        onButtonClick={() => console.log("Nạp thêm")}
      />
      <StatisticsCard
        title="Số tiền đã tiêu"
        value="1.234.567 đ"
        buttonText="Mua thêm"
        onButtonClick={() => console.log("Mua thêm")}
      />
      <StatisticsCard
        title="Chi tiêu trong tháng"
        value="234.567 đ"
        buttonText="Mua thêm"
        onButtonClick={() => console.log("Mua thêm")}
      />
    </div>
  );
}
