import { useState, useRef } from "react";

export default function ItemsPost() {
  const [value, setValue] = useState("");
  const [images, setImages] = useState([]);
  const inputRef = useRef(null);
  const [showPreview, setShowPreview] = useState(false);

  const formatNumber = (num) => {
    if (!num) return "";
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  const handleChange = (e) => {
    // Chỉ lấy số
    let raw = e.target.value.replace(/\D/g, "");
    setValue(formatNumber(raw));
  };

  const handleClick = () => {
    inputRef.current.click();
  };

  const handleChangeImg = (img) => {
    const files = Array.from(img.target.files);

    const newImages = files.map((file) => ({
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      file,
      preview: URL.createObjectURL(file),
    }));

    setImages((prev) => [...prev, ...newImages]);
  };

  const handleRemove = (id) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const handleReset = () => {
    setImages([]);
    setValue("");
    document.getElementById("planetItem").value = "saiyan";
    document.getElementById("serverItem").value = "1sao";
    document.getElementById("equip").value = "shirt";
    document.getElementById("typeStar").value = "7star";
    document.getElementById("numberStar").value = "0";
  };
  return (
    <div className="max-w-xl rounded-lg bg-white">
      <p className="text-lg font-semibold p-3">Thông tin vật phẩm</p>
      <hr className="border-black mx-3 mb-3" />

      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="flex flex-col m-3">
          <label htmlFor="planetItem" className="font-medium mb-1">
            Hành tinh
          </label>
          <select
            name="planetItem"
            id="planetItem"
            className="w-full border p-2 rounded"
          >
            <option value="saiyan">Xayda</option>
            <option value="namec">Namec</option>
            <option value="earth">Trái đất</option>
          </select>
        </div>

        <div className="flex flex-col m-3">
          <label htmlFor="serverItem" className="font-medium mb-1">
            Máy chủ
          </label>
          <select
            name="serverItem"
            id="serverItem"
            className="w-full border p-2 rounded"
          >
            <option value="1sao">1 Sao</option>
            <option value="2sao">2 Sao</option>
            <option value="3sao">3 Sao</option>
            <option value="4sao">4 Sao</option>
            <option value="5sao">5 Sao</option>
            <option value="6sao">6 Sao</option>
            <option value="7sao">7 Sao</option>
            <option value="8sao">8 Sao</option>
            <option value="9sao">9 Sao</option>
            <option value="10sao">10 Sao</option>
            <option value="11sao">11 Sao</option>
            <option value="12sao">12 Sao</option>
            <option value="13sao">13 Sao</option>
            <option value="vip2">Vip 2</option>
            <option value="lsv">Liên server</option>
            <option value="super1">Super 1</option>
            <option value="super2">Super 2</option>
          </select>
        </div>

        <div className="flex flex-col m-3">
          <label htmlFor="equip" className="font-medium mb-1">
            Loại trang bị
          </label>
          <select name="equip" id="equip" className="border w-full p-2 rounded">
            <option value="shirt">Áo</option>
            <option value="trousers">Quần</option>
            <option value="glove">Găng</option>
            <option value="shoe">Giày</option>
            <option value="rada">Rada</option>
            <option value="set">Set đồ</option>
          </select>
        </div>

        <div className="flex flex-col m-3">
          <label htmlFor="typeStar" className="font-medium mb-1">
            Loại sao pha lê
          </label>
          <select
            name="typeStar"
            id="typeStar"
            className="border w-full p-2 rounded"
          >
            <option value="7star">HP</option>
            <option value="6star">KI</option>
            <option value="5star">HP/30s</option>
            <option value="4star">KI/30s</option>
            <option value="3star">DMG (sức đánh)</option>
            <option value="2star">ARMOR (giáp)</option>
            <option value="1star">DODGE (né)</option>
            <option value="red">BS (hút HP)</option>
            <option value="blue">MS (hút KI)</option>
            <option value="green">EXP (TNSM)</option>
            <option value="yellow">COIN (vàng)</option>
            <option value="pink">SB (phản sát thương)</option>
            <option value="purple">MAP (xuyên giáp chưởng)</option>
            <option value="orange">PAP (xuyên giáp cận chiến)</option>
          </select>
        </div>

        <div className="flex flex-col m-3">
          <label htmlFor="numberStar" className="font-medium mb-1">
            Số sao pha lê
          </label>
          <select
            name="numberStar"
            id="numberStar"
            className="border w-full p-2 rounded"
          >
            <option value="0">0 sao pha lê (zin)</option>
            <option value="1">1 sao pha lê</option>
            <option value="2">2 sao pha lê</option>
            <option value="3">3 sao pha lê</option>
            <option value="4">4 sao pha lê</option>
            <option value="5">5 sao pha lê</option>
            <option value="6">6 sao pha lê</option>
            <option value="7">7 sao pha lê</option>
            <option value="8">8 sao pha lê</option>
            <option value="9">9 sao pha lê</option>
          </select>
        </div>

        <div className="flex flex-col m-3">
          <label htmlFor="priceItem" className="font-medium mb-1">
            Giá bán
          </label>
          <input
            type="text"
            id="priceItem"
            name="priceItem"
            value={value}
            onChange={handleChange}
            placeholder="0"
            className="w-full border p-2 rounded"
          />
        </div>

        <div className="p-4">
          {/* Nút thêm ảnh ở ngoài */}
          <button
            onClick={handleClick}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow"
          >
            ➕ Thêm ảnh
          </button>

          {/* Input file ẩn */}
          <input
            type="file"
            accept="image/*"
            multiple
            ref={inputRef}
            onChange={handleChangeImg}
            className="hidden"
          />

          {/* Hiển thị ảnh đầu + số lượng còn lại */}
          {images.length > 0 && (
            <div
              className="mt-4 w-20 h-20 relative cursor-pointer"
              onClick={() => setShowPreview(true)}
            >
              <img
                src={images[0].preview}
                alt="preview"
                className="w-full h-full object-cover rounded-lg border"
              />
              {images.length > 1 && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-xl font-bold rounded-lg">
                  +{images.length - 1}
                </div>
              )}
            </div>
          )}

          {/* Modal preview */}
          {showPreview && (
            <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
              <div className="bg-white p-4 rounded-lg max-w-3xl w-full max-h-[80vh] overflow-y-auto relative">
                <div className="flex justify-between mb-3">
                  <button
                    onClick={() => setShowPreview(false)}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    Đóng
                  </button>
                  {/* Nút thêm ảnh trong modal */}
                  <button
                    onClick={handleClick}
                    className="px-3 py-1 bg-blue-500 text-white rounded"
                  >
                    ➕ Thêm ảnh
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {images.map((img) => (
                    <div key={img.id} className="relative">
                      <img
                        src={img.preview}
                        alt="preview"
                        className="w-full object-cover rounded-lg border"
                      />
                      {/* Nút xóa */}
                      <button
                        onClick={() => handleRemove(img.id)}
                        className="absolute top-2 right-2 bg-black/60 text-white rounded-full w-7 h-7 flex items-center justify-center hover:bg-black"
                      >
                        ❌
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="flex justify-between p-3">
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-black text-white font-semibold rounded-lg max-h-10"
          >
            Hủy
          </button>
          <button className="px-4 py-2 bg-green-700 font-semibold text-white rounded-lg max-h-10">
            Đăng bài
          </button>
        </div>
      </div>
    </div>
  );
}
