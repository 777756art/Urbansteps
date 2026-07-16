import { SectionHeading } from "@/components/ui/SectionHeading";

export default function CookiesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SectionHeading eyebrow="Legal" title="Cookies Policy" />
      <div className="mt-10 flex flex-col gap-6 text-sm text-neutral-600">
        <p>
          Urban Steps uses cookies to keep you signed in, remember items in
          your cart, and understand how our site is used so we can improve
          it.
        </p>
        <p>
          We don&apos;t use cookies for third-party advertising. You can clear
          or block cookies at any time through your browser settings, though
          some features like cart and checkout may stop working correctly.
        </p>
        <p>
          For questions about our use of cookies, reach out via our Contact
          page.
        </p>
      </div>
    </div>
  );
}
