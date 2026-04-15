/**
 * Wiki HTML → React parity target (see plan: Tier A vs Tier B).
 * Default: semantic 100% (all section ids + prose/tables/code; diagrams equivalent or noted).
 * Pixel-level SVG/code parity is opt-in per asset (bundle size).
 */
export const WIKI_PARITY_TIER = "semantic" as const;

export type WikiParityTier = typeof WIKI_PARITY_TIER;
