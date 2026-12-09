import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";

export default function ProjectCard({ project }) {
  return (
    <Link
      href={`/proyectos/${project.id}`}
      className="group flex flex-col overflow-hidden rounded-[20px] border border-line bg-white transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(90,20,60,0.28)]"
    >
      <div className="flex aspect-[16/10] items-center justify-center overflow-hidden bg-tint">
        {project.imageSrc ? (
          <Image
            src={project.imageSrc}
            alt={`Vista previa de ${project.title}`}
            sizes="(max-width: 700px) 100vw, 370px"
            className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <span className="flex flex-col items-center gap-2 text-sm text-muted">
            <Icon name="calendar" size={28} strokeWidth={1.6} />
            Captura pendiente
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-[22px]">
        <p className="text-xs font-semibold uppercase tracking-[0.05em] text-muted">{project.client}</p>
        <h3 className="font-display text-xl font-bold">{project.title}</h3>
        <p className="flex-1 text-[15px] leading-relaxed text-muted">{project.description}</p>
        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full bg-tint px-2.5 py-1 text-[12.5px] text-ink-soft">
              {tag}
            </li>
          ))}
        </ul>
        <span className="mt-1.5 text-[14.5px] font-semibold text-accent group-hover:text-accent-dark">
          Ver caso de estudio →
        </span>
      </div>
    </Link>
  );
}
