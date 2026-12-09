import { education, experience, skills } from "@/content/siteContent";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experiencia" className="bg-ink text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap gap-14 px-6 py-24">
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
          <SectionHeading
            dark
            eyebrow="Experiencia"
            title="Del análisis de sistemas al desarrollo full stack."
          />
          <p className="leading-relaxed text-[#d9d1dd]">{education}</p>
          <ul className="flex flex-wrap gap-2 pt-2">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-[#4a4054] px-3 py-1.5 text-[13.5px] text-[#e9e3ec]"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
        <ol className="flex min-w-0 flex-[1_1_560px] flex-col">
          {experience.map((job) => (
            <li
              key={job.company}
              className="flex flex-wrap gap-x-6 gap-y-2 border-t border-[#3a3144] py-6"
            >
              <p className="flex-[0_0_140px] text-sm leading-normal text-[#b9afbf]">
                {job.period}
                <br />
                {job.place}
              </p>
              <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-1.5">
                <h3 className="font-display text-xl font-bold">{job.role}</h3>
                <p className="text-[15px] font-semibold text-accent-light">{job.company}</p>
                <p className="text-[15px] leading-relaxed text-[#d9d1dd]">{job.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
