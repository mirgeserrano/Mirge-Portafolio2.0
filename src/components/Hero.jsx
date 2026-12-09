import Image from "next/image";
import foto from "@/assets/images/foto.webp";
import { heroContent, profile } from "@/content/siteContent";
import Icon from "./Icon";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 pb-24 pt-16 sm:pt-22"
    >
      <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-6">
        {profile.available && (
          <p className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-white px-3.5 py-2 text-sm font-semibold text-ink-soft">
            <span aria-hidden="true" className="size-2 rounded-full bg-green-600" />
            Disponible para nuevos proyectos
          </p>
        )}
        <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-[68px]">
          {heroContent.title} <span className="text-accent">{heroContent.highlight}</span>.
        </h1>
        <p className="max-w-[600px] text-lg leading-relaxed text-muted sm:text-[19px]">
          {heroContent.intro}
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#proyectos"
            className="rounded-full bg-ink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-ink-soft"
          >
            Ver proyectos
          </a>
          <a
            href={profile.cvUrl}
            className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white px-6 py-3.5 font-semibold text-ink transition-colors hover:border-ink"
          >
            <Icon name="download" size={16} strokeWidth={2} />
            Descargar CV
          </a>
        </div>
        <dl className="flex flex-wrap gap-8 pt-2">
          {heroContent.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="text-sm text-muted">{stat.label}</dt>
              <dd className="font-display text-[28px] font-extrabold">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative min-w-[260px] flex-[0_1_380px]">
        <div className="aspect-[4/5] overflow-hidden rounded-[32px] bg-[#f1dce7]">
          <Image
            src={foto}
            alt={`Foto de ${profile.name}`}
            priority
            sizes="(max-width: 640px) 100vw, 380px"
            className="size-full object-cover object-top"
          />
        </div>
        <div className="absolute bottom-7 left-4 rounded-2xl border border-line bg-white px-4 py-3.5 shadow-[0_16px_32px_-16px_rgba(26,21,35,0.25)] sm:-left-6">
          <p className="text-[13px] text-muted">Actualmente</p>
          <p className="text-[15px] font-semibold">{profile.currentJob}</p>
        </div>
      </div>
    </section>
  );
}
