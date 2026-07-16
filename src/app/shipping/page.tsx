import { SectionHeading } from "@/components/ui/SectionHeading";

export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SectionHeading eyebrow="Support" title="Shipping Information" />
      <div className="mt-10 flex flex-col gap-6 text-sm text-neutral-600">
        <p>
          We offer free shipping on all orders over ₹2000 across India. Orders
          below this threshold incur a flat shipping fee calculated at checkout.
        </p>
        <p>
          Standard delivery takes 3-7 business days depending on your location.
          You&apos;ll receive tracking details by email once your order ships.
        </p>
        <p>
          All orders are currently fulfilled with Cash on Delivery (COD) as the
          payment method.
        </p>
      </div>
    </div>
  );
}
