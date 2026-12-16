"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RefundPolicyPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/terms#refund-policy");
  }, [router]);

  return null;
}