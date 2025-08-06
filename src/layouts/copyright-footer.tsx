"use client";

import { getTourflowSystemWebsiteDomain } from "@/lib/dev";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function CopyRightFooter() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  return (
    <div className="w-full mx-auto bg-gray-100 px-2 py-6   h-full">
      <p className="text-gray-500 text-center">
        <Link
          href={`${getTourflowSystemWebsiteDomain()}`}
          target="_blank"
          prefetch
          className="hover:opacity-70 hover:underline"
        >
          Tourflow System{" "}
        </Link>
        2025 © All right reserved.
      </p>
    </div>
  );
}
