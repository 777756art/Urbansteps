import { SectionHeading } from "@/components/ui/SectionHeading";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SectionHeading eyebrow="Our Story" title="About Urban Steps" />
      <div className="mt-10 flex flex-col gap-6 text-sm text-neutral-600">
        <p>
          Urban Steps was founded on a simple belief: footwear should be
          crafted, not manufactured. Every pair is made from genuine leather
          by hands that care about the details — the stitching, the finish,
          the fit.
        </p>
        <p>
          We design for people who move through their day with purpose and
          want comfort that doesn&apos;t compromise on style. No shortcuts,
          no throwaway fashion — just timeless pairs built to last.
        </p>
        <p>
          Every Urban Steps shoe is made in India, from sourcing the leather
          to the final stitch.
        </p>
      </div>
    </div>
  );
}
