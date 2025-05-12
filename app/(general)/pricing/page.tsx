import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Descipción para metadata",
  keywords: ["pricing", "carlos mora", "carlitos"],
};

export default function PricingPage() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <h1 className="text-5xl">Pricing</h1>
    </div>
  );
}