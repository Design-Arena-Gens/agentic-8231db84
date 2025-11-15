import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AviCure - Healthcare Super App",
  description: "Complete healthcare solution for Patients, Doctors, Labs & Hospitals",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50">{children}</body>
    </html>
  );
}
