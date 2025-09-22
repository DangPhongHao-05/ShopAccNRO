import ButtonGameSevices from "./ButtonGameServices";

const services = [
  {
    id: "shop-acc",
    title: "Shop acc NRO",
    status: "Cập nhật",
    image: "link-to-your-image3.jpg",
  },
  {
    id: "nick-ngoc-rong",
    title: "Nick Ngọc Rồng",
    status: "Sẵn sàng",
    image: "link-to-your-image1.jpg",
  },
  {
    id: "vat-pham",
    title: "Vật phẩm NRO",
    status: "Sẵn sàng",
    image: "link-to-your-image2.jpg",
  },
  {
    id: "dang-bai",
    title: "Bài đăng",
    status: "Bảo trì",
    image: "link-to-your-image3.jpg",
  },
];

function GameServices() {
  return (
    <>
      <div className="text-center font-bold text-2xl mb-10">
        DỊCH VỤ NGỌC RỒNG ONLINE
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center">
        {services.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-center bg-gray-100 rounded-lg shadow-md w-full max-w-72 border border-gray-500"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full aspect-[16/9] object-cover mb-2 rounded"
            />
            <div className="font-bold mb-2 text-xl">{item.title}</div>
            <div className="font-bold mb-2 text-base">
              Trạng thái:{" "}
              <span
                className={
                  item.status === "Sẵn sàng"
                    ? "text-lime-500"
                    : item.status === "Bảo trì"
                    ? "text-red-500"
                    : "text-yellow-500"
                }
              >
                {item.status}
              </span>
            </div>
            <div className="mb-3">
              <ButtonGameSevices id={item.id} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default GameServices;
