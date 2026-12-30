import { Cover } from "@rabbi-kit/react";
import { edition } from "../../src/edition";
import { CoverArt, CoverSeal } from "../../src/cover";

export const metadata = { robots: { index: false, follow: false } };

export default function CoverPage() {
  return (
    <main className="rk spread" dir="rtl">
      <Cover
        edition={edition}
        href="https://barhaim.harav.fans/"
        seal={<CoverSeal />}
      >
        <CoverArt />
      </Cover>
    </main>
  );
}
