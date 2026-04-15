import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";

export const metadata: Metadata = {
  title: {
    default: "DevOps Lab",
    template: "%s · DevOps Lab",
  },
  description:
    "Tài liệu tương tác: AWS EKS/NLB, PostgreSQL — học DevOps theo chủ đề.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="antialiased min-h-screen bg-slate-950">
        <a
          href="#main-content"
          className="sr-only left-4 top-4 z-[300] rounded-md bg-slate-800 px-3 py-2 text-sm text-white ring-1 ring-slate-600 focus:not-sr-only focus:absolute focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-sky-500/80"
        >
          Bỏ qua đến nội dung
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
      </body>
    </html>
  );
}
