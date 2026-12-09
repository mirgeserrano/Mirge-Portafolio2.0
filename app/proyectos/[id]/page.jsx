import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Icon from "@/components/Icon";
import { getProject, getProjects } from "@/data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/proyectos/${project.id}` },
  };
}

const caseStudySteps = [
  { key: "problem", title: "Problema" },
  { key: "solution", title: "Solución" },
  { key: "work", title: "Qué hice" },
  { key: "result", title: "Resultado" },
];

export default async function ProjectPage({ params }) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();

  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-[1000px] flex-col gap-10 px-6 pb-24 pt-10">
        <Link
          href="/#proyectos"
          className="inline-flex items-center gap-2 self-start py-2 text-[15px] font-semibold text-muted hover:text-ink"
        >
          <Icon name="arrowLeft" size={18} strokeWidth={2} />
          Volver a proyectos
        </Link>

        <header className="flex flex-col gap-3">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-accent">
            Caso de estudio · {project.client}
          </p>
          <h1 className="font-display text-5xl font-extrabold tracking-[-0.035em] sm:text-6xl">
            {project.title}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted">{project.description}</p>
        </header>

        <div className="flex aspect-[16/9] items-center justify-center rounded-3xl bg-tint p-6 sm:p-10">
          {project.imageSrc ? (
            <Image
              src={project.imageSrc}
              alt={`Vista principal de ${project.title}`}
              priority
              sizes="(max-width: 1000px) 100vw, 900px"
              className="max-h-full w-auto rounded-xl object-contain"
            />
          ) : (
            <span className="flex flex-col items-center gap-2 text-muted">
              <Icon name="calendar" size={36} strokeWidth={1.6} />
              Captura pendiente
            </span>
          )}
        </div>

        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-5">
            <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">Rol</dt>
            <dd className="mt-1.5 font-semibold">{project.role}</dd>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5">
            <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">Tecnologías</dt>
            <dd className="mt-1.5 font-semibold">{project.tags.join(" · ")}</dd>
          </div>
        </dl>

        <ol className="grid gap-4 sm:grid-cols-2">
          {caseStudySteps.map((step, index) => (
            <li key={step.key} className="flex flex-col gap-2 rounded-2xl bg-white p-6">
              <span className="text-sm font-semibold text-accent">0{index + 1}</span>
              <h2 className="font-display text-xl font-bold">{step.title}</h2>
              <p className="leading-relaxed text-muted">{project.caseStudy[step.key]}</p>
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap gap-3">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-ink px-6 py-3.5 font-semibold text-white hover:bg-ink-soft"
            >
              Ver proyecto en vivo ↗
            </a>
          )}
          <Link
            href="/#contacto"
            className="rounded-full border border-line-strong bg-white px-6 py-3.5 font-semibold text-ink hover:border-ink"
          >
            ¿Algo parecido? Hablemos
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
