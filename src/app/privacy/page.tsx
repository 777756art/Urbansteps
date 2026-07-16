import { SectionHeading } from "@/components/ui/SectionHeading";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SectionHeading eyebrow="Legal" title="Privacy Policy" />
      <div className="mt-10 flex flex-col gap-6 text-sm text-neutral-600">
        <p>
          Urban Steps collects only the information necessary to process your
          orders and improve your shopping experience — including your name,
          shipping address, and contact details.
        </p>
        <p>
          We never sell your personal data to third parties. Payment details
          are handled securely and are never stored on our servers.
        </p>
        <p>
          For questions about how your data is used, reach out via our Contact
          page.
        </p>
      </div>
    </div>
  );
}
