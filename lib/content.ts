import data from "@/data/content.json"

export type Highlight = (typeof data.highlights.items)[number]
export const content = data
export const highlights: Highlight[] = data.highlights.items
export const getHighlight = (slug: string) => highlights.find((h) => h.slug === slug)
