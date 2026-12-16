import LegalHashScroll from "@/components/legal/LegalHashScroll";
import TermsProse from "@/components/legal/TermsProse";
import LegalShell from "@/components/LegalShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions — Mindexa Technologies",
};

export default function TermsPage() {
  return (
    <>
      <LegalHashScroll />
      <LegalShell
        title="Terms & Conditions"
        description="Terms governing your use of Mindexa and our services."
      >
        <TermsProse />
      </LegalShell>
    </>
  );
}