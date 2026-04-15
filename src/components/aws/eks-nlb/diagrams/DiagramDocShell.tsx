import { DocsBreadcrumb } from "@/components/layout/DocsBreadcrumb";
import { breadcrumbAwsStandaloneDiagram } from "@/config/awsBreadcrumbs";

export function DiagramDocShell({
  title,
  description,
  breadcrumbCurrent,
  children,
}: {
  title: string;
  description?: string;
  /** Nhãn bước cuối breadcrumb (trùng hoặc rút gọn metadata.title) */
  breadcrumbCurrent: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-8">
      <DocsBreadcrumb segments={breadcrumbAwsStandaloneDiagram(breadcrumbCurrent)} />
      <h1 className="text-2xl font-bold text-white">{title}</h1>
      {description ? <p className="mt-2 text-slate-400">{description}</p> : null}
      <div className="mt-8 eks-diagram-page-canvas">{children}</div>
    </div>
  );
}
