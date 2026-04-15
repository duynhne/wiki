import { LearnHubLinkList } from "@/components/layout/LearnHubLinkList";
import { LearnPageHeader } from "@/components/layout/LearnPageHeader";

const POSTGRESQL_HUB_LINKS = [
  {
    href: "/postgresql/flows",
    title: "Luồng xử lý (diagram)",
    description: "Kiến trúc tổng quan, INSERT / UPDATE / DELETE / MVCC",
  },
  {
    href: "/postgresql/architecture",
    title: "Kiến trúc nội bộ",
    description: "Layers, memory, storage, WAL — tương tác mở rộng",
  },
];

export default function PostgresqlIndexPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <LearnPageHeader
        breadcrumb={[{ href: "/", label: "Hub" }, { label: "PostgreSQL" }]}
        title="PostgreSQL"
        description="Diagram và giải thích kiến trúc — port từ tài liệu HTML gốc."
      />
      <LearnHubLinkList items={POSTGRESQL_HUB_LINKS} />
    </div>
  );
}
