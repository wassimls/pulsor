"use client";

import { useEffect } from "react";
import { useLenis } from "@/hooks/useLenis";

export default function Providers({ children }: { children: React.ReactNode }) {
  useLenis();
  useEffect(() => {
    document.documentElement.classList.add("js-ready");
  }, []);
  return <>{children}</>;
}
