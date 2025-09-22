export default function AccInformation({ data }) {
  const firstImage = data.img?.split(",")[0].trim();
  return (
    <div className="bg-white border rounded shadow p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="w-full max-w-[500px] mx-auto">
        <img
          src={firstImage}
          alt={`Tài khoản ${data.ID}`}
          className="w-full aspect-[16/9] object-cover rounded border"
        />
      </div>

      <div className="flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2 flex justify-center">
            Chi tiết tài khoản <span className="text-red-600">#{data.ID}</span>
          </h2>
          <hr className="border-black mb-4" />
          <div className="flex flex-col items-center font-bold mb-4">
            <p className="text-lg">Nick Ngọc rồng online</p>
            <p className="text-2xl">
              Giá:{" "}
              <span className="text-red-600">
                {Number(data.price).toLocaleString("vi-VN")} đ
              </span>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-y-2 text-sm">
            <p>
              Hành tinh: <span className="font-bold">{data.planet}</span>
            </p>
            <p>
              Bông tai: <span className="font-bold">{data.earring}</span>
            </p>
            <p>
              Server: <span className="font-bold">{data.server}</span>
            </p>
            <p>
              Đệ tử: <span className="font-bold">{data.disciple}</span>
            </p>
            <p>
              Chủ sở hữu: <span className="font-bold">{data.owner}</span>
            </p>{" "}
            <p>
              Trạng thái: <span className="font-bold">{data.status}</span>
            </p>
          </div>
        </div>

        {/* Nút mua */}
        <div className="mt-6 flex justify-center">
          {data.owner === "Admin" ? (
            <button className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded font-bold">
              Mua ngay
            </button>
          ) : (
            <button className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded font-bold">
              Liên hệ ngay
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
