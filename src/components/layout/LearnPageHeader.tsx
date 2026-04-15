import { DocsBreadcrumb, type BreadcrumbSegment } from "./DocsBreadcrumb";

export function LearnPageHeader({
  title,
  description,
  breadcrumb,
}: {
  title: string;
  description?: string;
  breadcrumb: BreadcrumbSegment[];
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-4 pt-8">
      <DocsBreadcrumb segments={breadcrumb} />
      <h1 className="text-2xl font-bold text-white">{title}</h1>
      {description ? (
        <p className="mt-2 max-w-3xl text-slate-400">{description}</p>
      ) : null}
    </div>
  );
}
