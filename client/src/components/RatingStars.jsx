import { Star } from "lucide-react";

const RatingStars = ({ value = 0, onChange, readonly = false, size = 20 }) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="flex items-center gap-0.5">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => !readonly && onChange && onChange(star)}
          disabled={readonly}
          aria-label={`Rate ${star} out of 5`}
          className={`transition-transform ${!readonly ? "hover:scale-110 cursor-pointer" : "cursor-default"} disabled:cursor-default`}
          style={{ background: "none", border: "none", padding: "2px" }}
        >
          <Star
            size={size}
            className={star <= value ? "star-filled" : "star-empty"}
            fill={star <= value ? "#f59e0b" : "none"}
          />
        </button>
      ))}
    </div>
  );
};

export default RatingStars;
