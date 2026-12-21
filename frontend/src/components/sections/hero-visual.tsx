import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

const VISUAL_SRC = "/images/human-robot-visual.png";
const VISUAL_FILE = path.join(process.cwd(), "public", "images", "human-robot-visual.png");
const VISUAL_ALT =
  "A human hand reaching toward a robotic hand, symbolising the connection between human creativity and technology.";

/**
 * Renders the art-directed human + robotic hand visual from
 * `public/images/human-robot-visual.png`. If the asset has not been added yet
 * we show a clearly-labelled missing-asset notice instead of substituting a
 * different graphic, so the hero never presents the wrong visual.
 */
export function HeroVisual() {
  const hasVisual = fs.existsSync(VISUAL_FILE);

  if (!hasVisual) {
    return <HeroVisualMissing />;
  }

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px] sm:max-w-[520px] lg:mx-0 lg:max-w-[min(62vh,620px)] lg:justify-self-end">
      <Image
        src={VISUAL_SRC}
        alt={VISUAL_ALT}
        fill
        preload
        sizes="(max-width: 1024px) 92vw, 620px"
        className="object-contain"
      />
    </div>
  );
}

/**
 * Shown only while the hero image asset is missing. It intentionally does not
 * draw a stand-in illustration.
 */
function HeroVisualMissing() {
  return (
    <div
      data-testid="hero-visual-missing"
      className="mx-auto flex aspect-square w-full max-w-[440px] flex-col items-center justify-center gap-3 border border-dashed border-black/15 bg-white/35 p-8 text-center sm:max-w-[520px] lg:mx-0 lg:max-w-[min(62vh,620px)] lg:justify-self-end"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#565b53]">
        Hero visual missing
      </p>
      <p className="max-w-[34ch] text-[13px] leading-relaxed text-[#6e736b]">
        The human + robotic hand image is not in the project yet. Add it at{" "}
        <code className="whitespace-nowrap rounded bg-black/5 px-1.5 py-0.5 text-[12px] text-[#3f443d]">
          public/images/human-robot-visual.png
        </code>{" "}
        and it will appear here automatically.
      </p>
    </div>
  );
}
