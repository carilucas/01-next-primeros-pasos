import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Descipción para metadata",
  keywords: ["About", "carlos mora", "carlitos"],
};
export default function AboutPage() {
    return (
        <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
        <h1 className="text-5xl">About</h1>
        </div>
    );
}