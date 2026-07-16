import { SectionHeading } from "@/components/ui/SectionHeading";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SectionHeading eyebrow="Legal" title="Terms of Service" />
      <div className="mt-10 flex flex-col gap-6 text-sm text-neutral-600">
        <p>
          By using the Urban Steps website, you agree to purchase products for
          personal use and to provide accurate information at checkout.
        </p>
        <p>
          Prices and availability are subject to change without notice. We
          reserve the right to cancel orders in cases of pricing errors or
          suspected fraud.
        </p>
        <p>
          Continued use of this site constitutes acceptance of these terms as
          they may be updated from time to time.
        </p>
      </div>
    </div>
  );
}
