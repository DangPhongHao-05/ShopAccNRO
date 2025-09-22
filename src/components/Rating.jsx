import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

export default function Rating({ rating }) {
  const maxStars = 5;
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  return (
    <div className="flex items-center justify-center">
      {/* Sao đầy */}
      {[...Array(fullStars)].map((_, i) => (
        <FaStar key={`full-${i}`} className="text-yellow-500 text-xl" />
      ))}

      {/* Sao nửa */}
      {hasHalfStar && <FaStarHalfAlt className="text-yellow-500 text-xl" />}

      {/* Sao rỗng */}
      {[...Array(maxStars - fullStars - (hasHalfStar ? 1 : 0))].map((_, i) => (
        <FaRegStar key={`empty-${i}`} className="text-gray-300 text-xl" />
      ))}
    </div>
  );
}