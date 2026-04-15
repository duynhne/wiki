import { DM_Sans, JetBrains_Mono, Space_Grotesk, Syne } from "next/font/google";

/** Typography cho wiki GCP + Flux (Syne / DM Sans / JetBrains Mono) */
export const wikiSyne = Syne({
  subsets: ["latin"],
  variable: "--font-wiki-syne",
  display: "swap",
});

export const wikiDmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-wiki-dm",
  display: "swap",
});

export const wikiJetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-wiki-mono",
  display: "swap",
});

export const wikiSpaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-wiki-space",
  display: "swap",
});

export const wikiFontClassGcpFlux = `${wikiSyne.variable} ${wikiDmSans.variable} ${wikiJetbrains.variable}`;

/** AWS GitOps wiki: Space Grotesk body như HTML gốc + Syne headings */
export const wikiFontClassAwsGitops = `${wikiSyne.variable} ${wikiSpaceGrotesk.variable} ${wikiJetbrains.variable}`;
