import { ImageResponse } from "next/og";

export function iconImage(size: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fff9f0",
          borderRadius: size * 0.22,
          border: `${Math.max(2, size * 0.012)}px solid #e6d6c4`,
        }}
      >
        <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 100 100">
          <polygon points="8,18 32,18 50,64 50,86" fill="#1d1d1f" />
          <polygon points="68,18 92,18 50,86 50,64" fill="#a66a4d" />
        </svg>
      </div>
    ),
    { width: size, height: size },
  );
}
