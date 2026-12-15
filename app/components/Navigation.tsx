"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Navigation() {
  const pathname = usePathname();
  return (
    <nav className="navigation" aria-label="ページナビゲーション">
      <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>色の一覧</Link>
      <Link href="/rgb" aria-current={pathname === "/rgb" ? "page" : undefined}>RGB を入力</Link>
      <Link href="/step" aria-current={pathname === "/step" ? "page" : undefined}>ステップ表示</Link>
    </nav>
  );
}
