import Navbar from "./components/Navbar";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MultiVendor Shop",
  description: "A multivendor e-commerce platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="light">
      <body className="bg-gray-50 text-black min-h-screen">
        <Navbar />
        {children}
      </body>
    </html>
  );
}