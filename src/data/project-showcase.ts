import type { PortfolioProject } from "@/data/portfolio";

export const categories = [
  { id: "campaign-motion", title: { en: "Campaign & motion", fa: "کمپین و فیلم" } },
  { id: "fashion-brand-worlds", title: { en: "Fashion & brand worlds", fa: "دنیای مد و برند" } },
  { id: "character-visual-exploration", title: { en: "Character & visual exploration", fa: "شخصیت و کاوش بصری" } },
  { id: "products-image-making", title: { en: "Products & image-making", fa: "محصول و تصویرسازی" } },
  { id: "spaces-environments", title: { en: "Spaces & environments", fa: "فضا و محیط" } },
] as const;

export type ProjectCategoryId = (typeof categories)[number]["id"];

const projectCategoryById: Record<string, ProjectCategoryId> = {
  "parla-perfume-ad": "campaign-motion",
  "sayeh-character-design": "character-visual-exploration",
  "setare-fashion-house-film": "campaign-motion",
  "khaneh-shalvar": "fashion-brand-worlds",
  "khaneh-mod-setareh": "fashion-brand-worlds",
  moodbean: "products-image-making",
  "random-pieces": "character-visual-exploration",
  "turquoise-jewelry-set": "products-image-making",
  "turkish-coffee-packaging": "products-image-making",
  nikmehr: "fashion-brand-worlds",
  "stillness-wellness-spaces": "spaces-environments",
  "astree-the-emerald-hour": "campaign-motion",
};

export function getProjectCategory(projectId: string): ProjectCategoryId | undefined {
  return projectCategoryById[projectId];
}

export function filterProjects<T extends Pick<PortfolioProject, "id">>(
  projectList: T[],
  selectedCategory: ProjectCategoryId | "all",
): T[] {
  if (selectedCategory === "all") return projectList;
  return projectList.filter((project) => getProjectCategory(project.id) === selectedCategory);
}
