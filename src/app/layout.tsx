'use client'
import "./globals.css";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="bg-[#1b1b1f]"
      >
        {children}
      </body>
    </html>
  );
}
