import { services, stack } from "@/content/siteContent";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

export default function Services() {
  return (
    <section id="servicios" className="border-y border-line bg-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-24">
        <SectionHeading eyebrow="Qué hago" title="De la interfaz a la base de datos." />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5">
          {services.map((service) => (
            <article key={service.title} className="flex flex-col gap-3 rounded-[20px] bg-blush p-7">
              <Icon name={service.icon} size={28} className="text-accent" />
              <h3 className="font-display text-xl font-bold">{service.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{service.description}</p>
            </article>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="mr-1.5 text-sm font-semibold text-ink-soft">Stack:</span>
          <ul className="contents">
            {stack.map((item) => (
              <li
                key={item}
                className="rounded-full border border-[#e6d9e1] bg-white px-3.5 py-1.5 text-sm text-ink-soft"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
