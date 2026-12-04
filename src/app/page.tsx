"use client";

import { useEffect } from "react";
import { Loader } from "@/components/Loading";

export default function Index() {
  useEffect(() => {
    window.location.href = "/en";
  }, []);

  return <Loader label="Redirecting…" showLabel className="min-h-svh font-body text-ink-muted" />;
}
