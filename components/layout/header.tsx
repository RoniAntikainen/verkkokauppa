"use client";

import { useEffect, useId, useMemo } from "react";
import { createPortal } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import { mainNavLinks as links } from "@/lib/header";
import Button from "@/components/button";
import Link from "next/link";
import { useToggle } from "@/hooks/useToggle";
import Image from "next/image";

function MobileMenuPortal({
  open,
  menuId,
  onClose,
  children,
}: {
  open: boolean;
  menuId: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  // Lukitaan scroll kun menu auki
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // ESC sulkee
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;
  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="mobile-menu"
      id={menuId}
      role="dialog"
      aria-modal="true"
      aria-label="Valikko"
      onClick={onClose}
    >
      <div
        className="mobile-menu__inner"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    document.body
  );
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const menu = useToggle(false);

  // uniikki id aria-controlsille (parempi kuin kova "mobile-menu")
  const reactId = useId();
  const menuId = useMemo(() => `mobile-menu-${reactId.replace(/:/g, "")}`, [reactId]);

  const renderNavItems = () => {
    return links.map((link) => {
      const isCurrent =
        link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

      return (
        <li key={link.id} className="header__nav-item">
          <Link
            href={link.href}
            aria-current={isCurrent ? "page" : undefined}
            onClick={menu.close}
          >
            {link.label}
          </Link>
        </li>
      );
    });
  };

  return (
    <header className="site-header">
      <div className="header__inner">
        <div className="header__logo">
          <Link href="/" aria-label="Tuottajamarket etusivu">
            <Image
              src="/images/logo/FAVICON.svg"
              alt="Tuottajamarket"
              width={48}
              height={48}
              priority
            />
          </Link>
        </div>

        <nav className="header__nav" aria-label="Päänavigaatio">
          <ul className="header__nav-list">{renderNavItems()}</ul>
        </nav>

        <div className="header__actions">
          <Button
            variant="ghost"
            aria-label="Ostoskori"
            onClick={() => router.push("/cart")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
              />
            </svg>
          </Button>

          <Button variant="primary" onClick={() => router.push("/shop")}>
            Kauppaan
          </Button>

          <Button
            className="toggle__mobile-menu"
            aria-expanded={menu.value}
            aria-controls={menuId}
            onClick={menu.toggle}
            variant="ghost"
          >
            <span aria-hidden="true">☰</span>
            <span className="sr-only">Menu</span>
          </Button>
        </div>
      </div>

      {/* MOBILE MENU PORTAL -> body */}
      <MobileMenuPortal open={menu.value} menuId={menuId} onClose={menu.close}>
        <div className="mobile-menu__header">
          <h2>Menu</h2>
          <Button onClick={menu.close} variant="ghost">
            ✕
          </Button>
        </div>

        <ul className="header__nav-list">{renderNavItems()}</ul>

        <div className="header__actions-mobile">
          <Button variant="ghost" onClick={() => router.push("/cart")}>
            Ostoskori
          </Button>
          <Button variant="primary" onClick={() => router.push("/shop")}>
            Kauppaan
          </Button>
        </div>
      </MobileMenuPortal>
    </header>
  );
}
