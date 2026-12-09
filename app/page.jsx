import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import { getProjects } from "@/data/projects";

export default function Home() {
  const projects = getProjects().filter((project) => project.group !== "practica");

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Projects projects={projects} />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
