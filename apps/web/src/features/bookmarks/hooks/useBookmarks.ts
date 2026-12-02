import { type BookmarkDto } from "@app/shared";
import { useQuery } from "@tanstack/react-query";
import { useMe } from "../../auth/hooks/useAuth";
import { bookmarkService } from "../../../services/bookmark.service";

export function useBookmarks() {
  const { data: user } = useMe();
  const query = useQuery({
    queryKey: ["bookmarks"],
    queryFn: async () => (await bookmarkService.list()).bookmarks,
    enabled: !!user,
  });
  return { ...query, data: user ? query.data : undefined };
}
