import Link from "next/link";
import { navigationItems } from "@/content/siteContent";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-blush/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-4 px-6 py-3">
        <Link
          href="/#inicio"
          className="font-display text-2xl font-extrabold tracking-[-0.02em] text-ink"
        >
          Mirge<span className="text-accent">/</span>
        </Link>
        <nav
          aria-label="Secciones"
          className="order-last -mx-3 flex w-full gap-1 overflow-x-auto text-[15px] font-medium sm:order-none sm:mx-0 sm:w-auto"
        >
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={`/${item.href}`}
              className="whitespace-nowrap rounded-lg px-2.5 py-3 text-[14px] text-muted sm:px-3 sm:text-[15px] transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/#contacto"
          className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
        >
          Hablemos
        </Link>
      </div>
    </header>
  );
}
