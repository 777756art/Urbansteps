import { SectionHeading } from "@/components/ui/SectionHeading";

export default function ReturnsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SectionHeading eyebrow="Support" title="Returns & Exchanges" />
      <div className="mt-10 flex flex-col gap-6 text-sm text-neutral-600">
        <p>
          Unworn items in their original packaging can be returned within 30
          days of delivery for a full refund.
        </p>
        <p>
          To start a return, reach out via our Contact page with your order
          number and reason for return — our team will guide you through the
          process.
        </p>
        <p>
          Refunds are processed within 5-7 business days of us receiving the
          returned item.
        </p>
      </div>
    </div>
  );
}
