import { SectionHeading } from "@/components/ui/SectionHeading";

const FAQS = [
  {
    q: "How do I find my shoe size?",
    a: "Each product page lists available UK sizes with live stock. If you're unsure, our Support team can help you convert from your usual size.",
  },
  {
    q: "How long does delivery take?",
    a: "Orders are typically delivered within 3-7 business days across India, with free shipping on orders over ₹2000.",
  },
  {
    q: "Can I return my order?",
    a: "Yes — unworn items in original packaging can be returned within 30 days of delivery. See our Returns page for details.",
  },
  {
    q: "What payment methods are supported?",
    a: "We currently support Cash on Delivery (COD), with more payment options coming soon.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SectionHeading eyebrow="Support" title="Frequently Asked Questions" />

      <div className="mt-12 flex flex-col divide-y divide-neutral-200">
        {FAQS.map((item) => (
          <div key={item.q} className="py-6">
            <h3 className="text-sm font-semibold text-brand-black">{item.q}</h3>
            <p className="mt-2 text-sm text-neutral-500">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
