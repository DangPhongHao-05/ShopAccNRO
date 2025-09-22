import { useNavigate } from "react-router-dom";

export default function ItemsCard({
  data,
  showActions = false,
  showDetailButton = true,
}) {
  const navigate = useNavigate();
  const handleDetailClick = () => {
    navigate(`/vat-pham/chi-tiet/${data.ID}`, { state: data });
  };
  const firstImage = data.img?.split(",")[0].trim();
  return (
    <div className="relative border rounded p-3 bg-white">
      {/* Hình ảnh */}
      <img
        src={firstImage}
        alt={data.name}
        className="w-full aspect-[16/9] object-cover mb-2 rounded"
      />

      {/* Lưới thông tin */}
      <div className="grid grid-cols-2 gap-y-1 text-sm">
        <p>
          Hành tinh: <span className="font-bold">{data.planet}</span>
        </p>
        <p>
          Loại trang bị: <span className="font-bold">{data.typeEquip}</span>
        </p>
        <p>
          Server: <span className="font-bold">{data.server}</span>
        </p>
        <p>
          Số sao pha lê: <span className="font-bold">{data.numberStar}</span>
        </p>
        <p>
          Loại sao: <span className="font-bold">{data.typeStar}</span>
        </p>
        {/* <p>
          Trạng thái: <span className="font-bold">{data.status}</span>
        </p> */}
        <p>
          Chủ sở hữu: <span className="font-bold">{data.owner}</span>
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-2">
        <div className="bg-slate-900 text-white font-bold text-center py-2 rounded">
          {Number(data.price).toLocaleString("vi-VN")} đ
        </div>

        {showDetailButton && (
          <button
            className="bg-green-700 hover:bg-green-800 text-white font-bold py-2 rounded"
            onClick={handleDetailClick}
          >
            Chi tiết
          </button>
        )}

        {showActions && (
          <div className="flex gap-2 col-span-1 justify-end">
            {/* Nút đã bán */}
            <button
              className="bg-green-600 text-white text-base font-semibold px-5 py-1 rounded hover:bg-green-700"
              onClick={() => console.log("Đã bán:", data.ID)}
            >
              Đã bán
            </button>

            {/* Nút ba chấm */}
            <button className="p-2 rounded-full hover:bg-gray-200 font-black">
              ⋮
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
