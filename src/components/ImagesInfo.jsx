export default function ImagesInfo({ images }) {
  if (!images || images.trim() === "") {
    return <p className="text-gray-500 italic">No images available</p>;
  }

  // Tách chuỗi thành mảng, loại bỏ khoảng trắng thừa
  const imagesInfo = images.split(",").map((url) => url.trim());

  return (
    <div className="w-full flex flex-col gap-4">
      {imagesInfo.map((url, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-xl shadow hover:shadow-lg transition"
        >
          <img
            src={url}
            alt={`Image ${index + 1}`}
            className="w-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}
