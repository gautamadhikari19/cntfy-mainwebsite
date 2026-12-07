"use client";

import React, { useEffect, useState } from "react";

interface EmailObfuscatorProps {
  user?: string;
  domain?: string;
  className?: string;
}

export default function EmailObfuscator({
  user = "info",
  domain = "contentify.co.in",
  className = "",
}: EmailObfuscatorProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <span className={className}>
        <span aria-hidden="true">[email protected]</span>
      </span>
    );
  }

  const email = `${user}@${domain}`;

  return (
    <a
      href={`mailto:${email}`}
      className={`rounded-sm transition-colors hover:text-[#F5B82E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] ${className}`}
    >
      {email}
    </a>
  );
}
