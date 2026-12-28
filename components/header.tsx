"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";

export const navigation = [
  { label: "Início", href: "/" },
  { label: "Projetos", href: "/projetos" },
  { label: "Sobre", href: "/sobre" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return <header className={`site-header ${pathname !== "/" || scrolled ? "site-header--solid" : ""}`}>
    <div className="header-inner">
      <button className="icon-action menu-toggle" type="button" aria-label="Abrir menu" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <Menu size={23} strokeWidth={1.35} aria-hidden />
      </button>
      <Logo />
      <nav className="desktop-nav" aria-label="Navegação principal">
        {navigation.map(({ label, href }) => <Link key={href} href={href} className={isActive(href) ? "nav-active" : undefined}
          aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}
      </nav>
      <div className="header-actions">
        <Link href="/contato" className="header-contact">Atendimento <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden /></Link>
      </div>
    </div>
    <dialog ref={dialog} className="menu-dialog" aria-label="Menu principal">
      <div className="menu-panel">
        <div className="menu-top"><Logo onClick={() => dialog.current?.close()} /><form method="dialog"><button className="icon-action" aria-label="Fechar menu"><X size={25} strokeWidth={1.35} aria-hidden /></button></form></div>
        <nav aria-label="Navegação móvel">
          {[...navigation, { label: "Atendimento", href: "/contato" }].map(({ href, label }) =>
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => dialog.current?.close()}>
              {label}<ArrowUpRight size={19} strokeWidth={1.3} aria-hidden />
            </Link>
          )}
        </nav>
        <p className="eyebrow">Itabaiana · Sergipe</p>
      </div>
    </dialog>
  </header>;
}
