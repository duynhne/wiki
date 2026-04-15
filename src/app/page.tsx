import Link from "next/link";
import { awsEksNlbGuideHref, hubTracks } from "@/config/site";
import { TrackCard } from "@/components/layout/TrackCard";

export default function HubPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
        Học tập
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        DevOps Lab
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
        Tài liệu tương tác — diagram, giải thích tiếng Việt, YAML mẫu, portfolio wiki (GCP, GitOps, EKS). Chọn một trong{" "}
        <strong className="font-medium text-slate-300">bốn chủ đề</strong> bên dưới
        hoặc dùng link nhanh vào từng bài.
      </p>

      <h2 className="mt-12 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Các chủ đề học tập
      </h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {hubTracks.map((track) => (
          <TrackCard key={track.id} track={track} />
        ))}
      </div>

      <p className="mt-8 text-center text-sm text-slate-500">
        <Link
          href={awsEksNlbGuideHref}
          className="text-sky-400/90 underline-offset-2 transition hover:text-sky-300 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500/80"
        >
          Xem tất cả diagram EKS + NLB
        </Link>
        <span className="text-slate-600"> — guide và link diagram tham khảo.</span>
      </p>

      <p className="mt-10 text-center text-xs text-slate-600">
        Menu trên cùng (Hub · AWS · GCP · GitOps · PostgreSQL) luôn có sẵn để chuyển track bất kỳ lúc nào.
      </p>
    </div>
  );
}
