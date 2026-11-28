import data from "@/data/projects.json"

export type Project = (typeof data.projects)[number]
export const site = data.site
export const projects: Project[] = data.projects
export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
