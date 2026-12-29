import { site, type Project } from "@/data/site";

export const projectGroups: readonly {
  id: string;
  title: string;
  note: string;
  showsClient: boolean;
  projects: readonly Project[];
}[] = [
  {
    id: "client-work",
    title: "Client work",
    note: "Products I worked on for companies in Australia, New Zealand, Europe and the US.",
    showsClient: true,
    projects: [...site.featured, ...site.moreProjects, ...site.otherClientWork],
  },
  {
    id: "personal-projects",
    title: "Personal projects",
    note: "My own, not for clients. All have a live demo, and most have public code.",
    showsClient: false,
    projects: site.personal,
  },
];

export const allProjects: readonly Project[] = projectGroups.flatMap((group) => group.projects);

export const nameOf = (project: Project) => project.shortTitle ?? project.title;
export const isPersonal = (project: Project) => site.personal.some(({ slug }) => slug === project.slug);
