import { Heart } from "lucide-react";

interface HeartDisplayProps {
  hearts: number;
  maxHearts?: number;
}

export function HeartsDisplay({ hearts, maxHearts = 3 }: HeartDisplayProps) {
  return (
    <div
      className="flex items-center gap-1.5"
      aria-label={`${hearts} of ${maxHearts} hearts`}
    >
      {Array.from({ length: maxHearts }).map((_, idx) => {
        const filled = idx < hearts;
        return (
          <Heart
            key={idx}
            className={`h-5 w-5 transition ${
              filled ? "fill-rose-500 text-rose-500" : "text-slate-700"
            }`}
          />
        );
      })}
    </div>
  );
}
