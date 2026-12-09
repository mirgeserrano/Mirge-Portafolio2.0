import { contactContent, profile } from "@/content/siteContent";
import ContactForm from "./ContactForm";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section id="contacto" className="mx-auto flex max-w-[1200px] flex-wrap gap-14 px-6 py-24">
      <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
        <SectionHeading eyebrow={contactContent.eyebrow} title={contactContent.title} />
        <p className="text-[17px] leading-relaxed text-muted">{contactContent.intro}</p>
        <ul className="flex flex-col gap-3 pt-2">
          <li>
            <a href={`mailto:${profile.email}`} className="font-semibold text-ink hover:text-accent">
              {profile.email}
            </a>
          </li>
          <li>
            <a href={profile.phoneHref} className="font-semibold text-ink hover:text-accent">
              {profile.phone}
            </a>
          </li>
          <li className="text-muted">{profile.location}</li>
          <li className="flex gap-5 pt-1 font-semibold text-accent">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent-dark">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-accent-dark">
              GitHub
            </a>
          </li>
        </ul>
      </div>
      <ContactForm />
    </section>
  );
}
