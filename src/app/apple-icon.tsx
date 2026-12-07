import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#071018",
          borderRadius: 40,
        }}
      >
        <svg width="120" height="120" viewBox="0 0 64 64">
          <circle cx="18" cy="20" r="5.5" fill="#3ecfbf" />
          <circle cx="46" cy="20" r="5.5" fill="#c9d8e0" />
          <circle cx="18" cy="44" r="5.5" fill="#8aa0ad" />
          <circle cx="46" cy="44" r="5.5" fill="#3ecfbf" />
          <circle
            cx="32"
            cy="32"
            r="6.5"
            fill="none"
            stroke="#3ecfbf"
            strokeWidth="2.5"
          />
          <path
            d="M22.5 23.5 L27.5 28.5"
            stroke="#3ecfbf"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M41.5 23.5 L36.5 28.5"
            stroke="#8aa0ad"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M22.5 40.5 L27.5 35.5"
            stroke="#8aa0ad"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M41.5 40.5 L36.5 35.5"
            stroke="#3ecfbf"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    ),
    size,
  );
}
