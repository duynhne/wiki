"use client";

import parse from "html-react-parser";
import { useRef } from "react";
import { PGSQL_ARCH_BODY_HTML } from "./pgsqlArchBody";
import { usePostgresqlArchitectureEffects } from "./usePostgresqlArchitectureEffects";

export function PostgresqlArchitectureClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  usePostgresqlArchitectureEffects(rootRef);

  return (
    <div ref={rootRef} className="pgsql-arch-root">
      {parse(PGSQL_ARCH_BODY_HTML)}
    </div>
  );
}
