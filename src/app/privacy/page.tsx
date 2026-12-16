import PrivacyProse from "@/components/legal/PrivacyProse";
import LegalShell from "@/components/LegalShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Mindexa Technologies",
};

export default function PrivacyPage() {
  return (
    <LegalShell
      title="Privacy Policy"
      description="How Mindexa collects, uses, and protects your personal information."
    >
      <PrivacyProse />
    </LegalShell>
  );
}