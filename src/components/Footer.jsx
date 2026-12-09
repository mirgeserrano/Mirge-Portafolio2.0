import Link from "next/link";
import { profile } from "@/content/siteContent";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-6 py-7 text-sm text-muted">
        <p>© 2024–{new Date().getFullYear()} {profile.name}</p>
        <Link href="/#inicio" className="hover:text-ink">
          Volver arriba ↑
        </Link>
      </div>
    </footer>
  );
}
