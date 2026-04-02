import { categoryColors } from "../utils/helpers";

export default function MerchantImage({ src, name, category, size = 36 }) {
  const color = categoryColors[category] || "#FB7185";
  const letter = name ? name.charAt(0).toUpperCase() : "?";

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        width={size}
        height={size}
        className="rounded-full object-cover shrink-0"
        style={{ width: size, height: size }}
        onError={(e) => {
          // Replace with letter avatar on error
          e.target.style.display = "none";
          e.target.nextSibling.style.display = "flex";
        }}
      />
    );
  }

  return (
    <div
      className="rounded-full flex items-center justify-center text-white font-medium shrink-0 text-sm"
      style={{ width: size, height: size, backgroundColor: color }}
    >
      {letter}
    </div>
  );
}

/** Wraps image + fallback together */
export function MerchantAvatar({ src, name, category, size = 36 }) {
  const color = categoryColors[category] || "#FB7185";
  const letter = name ? name.charAt(0).toUpperCase() : "?";

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      {src ? (
        <>
          <img
            src={src}
            alt={name}
            width={size}
            height={size}
            className="rounded-full object-cover"
            style={{ width: size, height: size }}
            onError={(e) => {
              e.target.style.display = "none";
              e.target.nextElementSibling.style.display = "flex";
            }}
          />
          <div
            className="rounded-full items-center justify-center text-white font-medium text-sm absolute inset-0"
            style={{ backgroundColor: color, display: "none" }}
          >
            {letter}
          </div>
        </>
      ) : (
        <div
          className="rounded-full flex items-center justify-center text-white font-medium text-sm"
          style={{ width: size, height: size, backgroundColor: color }}
        >
          {letter}
        </div>
      )}
    </div>
  );
}
