import type { ReactNode } from "react";

export default function BurberryPreviewLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: "#f1dfb5",
        color: "#392719",
        fontFamily: "Georgia, 'Times New Roman', serif",
      }}
    >
      {children}
    </div>
  );
}