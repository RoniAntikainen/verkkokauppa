"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { getOrCreateSid } from "@/lib/sid";

export default function ShopCtaLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const router = useRouter();

  return (
    <Link
      href={href}
      className={className}
      onClick={(e) => {
        // varmistetaan SID ennen siirtymää
        getOrCreateSid();
        // Next Link navigoi muutenkin, mutta router push varmistaa.
        // e.preventDefault(); router.push(href);
      }}
    >
      {children}
    </Link>
  );
}
