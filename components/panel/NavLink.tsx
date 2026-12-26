"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const current = usePathname() === href;
  return (
    <Link href={href} aria-current={current ? "page" : undefined} className="flex min-h-10 items-center rounded-lg px-3 text-sm font-medium text-[#4F5359] hover:bg-[#F5F6F7] aria-[current]:bg-[#F4F7FF] aria-[current]:text-[#3245AC]">
      {children}
    </Link>
  );
}
