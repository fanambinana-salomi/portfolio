import { useState } from "react";

function initials(text) {
  return String(text || "IMG")
    .replace(/logo|portrait|image/gi, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0] || "")
    .join("")
    .toUpperCase() || "IMG";
}

export default function ImageWithFallback({ src, alt, kind = "generic", className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    if (kind === "portrait") {
      return (
        <div className="w-64 h-64 md:w-72 md:h-80 rounded-2xl bg-gradient-to-br from-sky-100 via-white to-indigo-100 border-4 border-white shadow-xl flex items-center justify-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white flex items-center justify-center font-bold shadow-sm">
            FS
          </div>
        </div>
      );
    }

    if (kind === "icon") {
      return (
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white flex items-center justify-center font-bold shadow-sm">
          {initials(alt)}
        </div>
      );
    }

    return (
      <div className="h-20 w-28 rounded-2xl bg-white/70 border border-sky-100 text-indigo-700 flex items-center justify-center font-bold shadow-sm">
        {initials(alt)}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  );
}
