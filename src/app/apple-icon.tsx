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
          background: "#050B10",
          borderRadius: 40,
        }}
      >
        <svg width="120" height="120" viewBox="0 0 64 64">
          <path
            d="M32 34 C26 28 18 20 14 12"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M32 34 C38 27 46 18 50 12"
            fill="none"
            stroke="#FB923C"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M32 34 C40 33 48 34 54 36"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M32 34 C38 42 44 50 48 54"
            fill="none"
            stroke="#EA580C"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M32 34 C24 42 18 48 14 52"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M32 34 C22 32 14 30 10 28"
            fill="none"
            stroke="#FB923C"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="14" cy="12" r="3.1" fill="#2DD4BF" />
          <circle cx="50" cy="12" r="3" fill="#38BDF8" />
          <circle cx="54" cy="36" r="2.8" fill="#14B8A6" />
          <circle cx="48" cy="54" r="2.9" fill="#22D3EE" />
          <circle cx="14" cy="52" r="2.8" fill="#2DD4BF" />
          <circle cx="10" cy="28" r="2.9" fill="#38BDF8" />
          <circle cx="32" cy="34" r="5.6" fill="#F59E0B" />
          <circle cx="32" cy="34" r="2.2" fill="#FFF7ED" />
        </svg>
      </div>
    ),
    size,
  );
}
