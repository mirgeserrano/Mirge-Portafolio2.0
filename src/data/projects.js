import projects from "./projects.json";
import projectImages from "./projectImages";

export const getProjects = () =>
  projects.map((project) => ({
    ...project,
    imageSrc: project.image ? projectImages[project.image] : null,
  }));

export const getProject = (id) => getProjects().find((project) => project.id === id);
