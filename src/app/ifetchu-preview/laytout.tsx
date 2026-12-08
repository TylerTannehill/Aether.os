
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "iFetchU | Private Transportation",
  description:
    "Comfortable, convenient and personalized transportation throughout the Lowcountry.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function IFetchULayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen w-full bg-[#F8F6F0] text-[#171717] font-sans antialiased">
      {children}
    </div>
  );
}
