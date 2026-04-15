import type { Metadata } from "next";
import { LearnPageHeader } from "@/components/layout/LearnPageHeader";
import { PostgresqlFlowsDiagram } from "@/components/postgresql/PostgresqlFlowsDiagram";

export const metadata: Metadata = {
  title: "PostgreSQL — Luồng xử lý (diagram)",
};

export default function PostgresqlFlowsPage() {
  return (
    <>
      <LearnPageHeader
        breadcrumb={[
          { href: "/", label: "Hub" },
          { href: "/postgresql", label: "PostgreSQL" },
          { label: "Luồng xử lý" },
        ]}
        title="PostgreSQL — Diagram luồng (INSERT / UPDATE / DELETE / MVCC)"
        description="Port từ tài liệu HTML gốc — điều hướng bằng các tab phía trên."
      />
      <PostgresqlFlowsDiagram />
    </>
  );
}
