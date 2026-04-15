import type { ReactNode } from "react";

/** Code block scoped — dùng với `.wiki-code-block` trong CSS wiki */
export function WikiCodeBlock({
  filename,
  children,
  className = "",
}: {
  filename?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`wiki-code-block-wrap ${className}`.trim()}>
      {filename ? (
        <div className="wiki-code-block-filename" data-filename>
          {filename}
        </div>
      ) : null}
      <pre className="wiki-code-block-pre">
        <code>{children}</code>
      </pre>
    </div>
  );
}
