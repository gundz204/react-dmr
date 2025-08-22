import type { FC } from "react";
import { useNavigate } from "react-router-dom";

interface CourseCardProps {
  _id: string;
  title: string;
  description: string;
  price: number;
  image: string;
}

const CourseCard: FC<CourseCardProps> = ({
  _id,
  title,
  description,
  price,
  image,
}) => {
  const navigate = useNavigate();

  // Format harga ke Rupiah
  const formatRupiah = (num: number) => {
    return num.toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    });
  };

  const isFree = price === 0;

  const truncateWords = (text: string, maxWords: number) => {
    const words = text.split(" ");
    if (words.length <= maxWords) return text;
    return words.slice(0, maxWords).join(" ") + "...";
  };

  return (
    <div
      className="bg-white rounded-2xl shadow-md p-4 w-full hover:shadow-lg transition cursor-pointer flex flex-col justify-between"
      onClick={() => navigate(`/courses/${_id}`)}
    >
      {/* Image */}
      <div className="w-full h-32 mb-3">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover rounded-lg"
        />
      </div>

      {/* Title + Description */}
      <div className="mb-2">
        <h3 className="font-semibold text-gray-800">
          {truncateWords(title, 6)}
        </h3>
        {/* <p className="text-sm text-gray-600">
          {truncateWords(description, 8)}
        </p> */}
      </div>

      {/* Price / Badge */}
      <div className="mb-3">
        {isFree ? (
          <span className="inline-block text-xs px-2 py-0.5 rounded bg-green-100 text-green-600">
            Free
          </span>
        ) : (
          <span className="text-gray-700 font-medium">{formatRupiah(price)}</span>
        )}
      </div>

      {/* Tombol */}
      <button
        className={`w-full py-2 rounded-lg font-medium transition 
    border ${isFree ? "border-blue-300 text-blue-500 hover:bg-blue-50" : "border-green-300 text-green-500 hover:bg-green-50"}`}
        onClick={(e) => {
          e.stopPropagation(); // supaya klik tombol tidak ikut navigate card
          if (isFree) {
            navigate(`/courses/${_id}`);
          } else {
            navigate(`/courses/${_id}/buy`);
          }
        }}
      >
        {isFree ? "Start Learning" : "Buy"}
      </button>

    </div>
  );
};

export default CourseCard;
