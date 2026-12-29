"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function DocumentLanguage() {
  const pathname = usePathname();
  useEffect(() => {
    const first = (pathname || "/").split("/")[1];
    document.documentElement.lang = ["en", "so", "ar"].includes(first) ? first : "fi";
  }, [pathname]);
  return null;
}
