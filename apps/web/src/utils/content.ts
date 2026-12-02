import { type Category, type ItemType } from "@app/shared";

export const itemPath = (type: ItemType, slug: string) =>
  type === "stream" ? `/after-10th/streams/${slug}` : type === "degree" ? `/degrees/${slug}` : type === "diploma" ? `/diplomas/${slug}` : `/exams/${slug}`;

export const categoryName = (categories: Category[] | undefined, slug: string) => categories?.find((c) => c.slug === slug)?.name ?? slug;
