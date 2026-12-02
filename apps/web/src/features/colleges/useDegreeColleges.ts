import { useColleges, useItem } from "../content/useContent";
import { itemPath } from "../../utils/content";

/** The degree, its college list and the breadcrumb trail used by both college pages. */
export function useDegreeColleges(slug: string) {
  const degree = useItem("degree", slug);
  const lists = useColleges();
  const list = lists.data?.find((l) => l.slug === degree.data?.collegeList);
  const trail = [
    { label: degree.data?.shortName ?? "Degree", to: itemPath("degree", slug) },
    { label: "Top colleges", to: `/degrees/${slug}/colleges` },
  ];
  return { degree, lists, list, trail, loading: degree.isPending || lists.isPending, failed: degree.isError || lists.isError };
}
