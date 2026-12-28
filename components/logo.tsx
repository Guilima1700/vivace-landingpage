"use client";

import Image from "next/image";
import Link from "next/link";

export function Logo({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return <Link href="/#inicio" className={`logo ${className}`} aria-label="Vivace Joias, início" onClick={onClick}
    onNavigate={(event) => {
      if (window.location.pathname === "/" && window.location.hash === "#inicio") {
        event.preventDefault();
        window.scrollTo({ top: 0 });
      }
    }}>
    <Image src="/images/logo.png" alt="" width={398} height={174} unoptimized />
  </Link>;
}
