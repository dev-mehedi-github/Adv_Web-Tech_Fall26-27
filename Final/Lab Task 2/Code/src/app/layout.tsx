
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIUB Transport Pass",
  description: "AIUB Student Transport Pass Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-100 text-gray-800">
        {children}
      </body>
    </html>
  );
}
