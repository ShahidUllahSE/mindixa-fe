import FaqsProse from "@/components/legal/FaqsProse";
import LegalShell from "@/components/LegalShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs — Mindexa Technologies",
};

export default function FaqsPage() {
  return (
    <LegalShell title="FAQs" description="Frequently asked questions about Mindexa.">
      <FaqsProse />
    </LegalShell>
  );
}