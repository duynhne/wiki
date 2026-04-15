import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { LearnPageHeader } from "@/components/layout/LearnPageHeader";

const PostgresqlArchitectureClient = dynamic(
  () =>
    import("@/components/postgresql/PostgresqlArchitectureClient").then(
      (m) => m.PostgresqlArchitectureClient
    ),
  {
    loading: () => (
      <div className="mx-auto max-w-6xl px-4 py-12 text-center text-sm text-slate-500">
        Đang tải diagram…
      </div>
    ),
  }
);

export const metadata: Metadata = {
  title: "PostgreSQL — Kiến trúc nội bộ",
};

export default function PostgresqlArchitecturePage() {
  return (
    <>
      <LearnPageHeader
        breadcrumb={[
          { href: "/", label: "Hub" },
          { href: "/postgresql", label: "PostgreSQL" },
          { label: "Kiến trúc nội bộ" },
        ]}
        title="PostgreSQL — Kiến trúc nội bộ"
        description="Port từ tài liệu HTML gốc — tương tác (tab INSERT/UPDATE/DELETE, layer, tooltip, mobile menu) được nối lại bằng React hooks."
      />
      <PostgresqlArchitectureClient />
    </>
  );
}
