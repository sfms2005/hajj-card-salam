import type { Metadata } from "next";
import "./globals.css";
import "./html2canvas-overrides.css";

export const metadata: Metadata = {
  title: {
    default: "بطاقات السلام للحج والعيد",
    template: "%s | بطاقات السلام",
  },
  description:
    "بطاقات تهنئة أنيقة لمناسك الحج والعيد — تصاميم فاخرة بلمسة ذهبية مستوحاة من شعار السلام",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="min-h-screen antialiased">
      <body
        className="relative min-h-screen antialiased text-[#1a1610]"
        style={{
          backgroundColor: "#faf3df",
          backgroundImage:
            "linear-gradient(168deg, #fdf9ec 0%, #f3e3b6 38%, #fbf2d4 72%, #fdf9ec 100%)",
          backgroundAttachment: "fixed",
        }}
      >
        <div aria-hidden className="salam-aura" />
        <div className="relative z-1">{children}</div>
      </body>
    </html>
  );
}
