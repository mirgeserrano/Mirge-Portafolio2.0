import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="font-display text-4xl font-extrabold">Página no encontrada</h1>
      <p className="text-muted">La página que buscas no existe o cambió de lugar.</p>
      <Link href="/" className="rounded-full bg-ink px-6 py-3 font-semibold text-white">
        Volver al inicio
      </Link>
    </main>
  );
}
