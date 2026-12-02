import { type CollegeList, type ContentIndex, type ItemByType, type ItemType, type SwitchRule } from "@app/shared";
import { useQuery } from "@tanstack/react-query";
import { getData } from "../../services/content.service";

const forever = { staleTime: 60 * 60 * 1000 };

export const useIndex = () => useQuery({ queryKey: ["index"], queryFn: () => getData<ContentIndex>("index.json"), ...forever });

export const useSwitchRules = () => useQuery({ queryKey: ["switch"], queryFn: () => getData<SwitchRule[]>("switch.json"), ...forever });

export const useColleges = () => useQuery({ queryKey: ["colleges"], queryFn: () => getData<CollegeList[]>("colleges.json"), ...forever });

export function useItem<T extends ItemType>(type: T, slug: string) {
  return useQuery({ queryKey: ["item", type, slug], queryFn: () => getData<ItemByType[T]>(`${type}/${slug}.json`), retry: false, ...forever });
}
