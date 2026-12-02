import { type BookmarkDto, type ItemType } from "@app/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ApiRequestError } from "../../../services/http";
import { useUi } from "../../../store/ui.store";
import { useMe } from "../../auth/hooks/useAuth";
import { pending } from "../pending";
import { useBookmarks } from "./useBookmarks";
import { bookmarkService } from "../../../services/bookmark.service";

export function useToggleBookmark(itemType: ItemType, itemSlug: string) {
  const qc = useQueryClient();
  const { data: user } = useMe();
  const { data: bookmarks } = useBookmarks();
  const { notify, setAskLogin } = useUi.getState();
  const saved = !!bookmarks?.some((b) => b.itemType === itemType && b.itemSlug === itemSlug);

  const mutation = useMutation({
    mutationFn: (remove: boolean) =>
      remove ? bookmarkService.remove(itemType, itemSlug) : bookmarkService.add({ itemType, itemSlug }),
    onMutate: async (remove) => {
      await qc.cancelQueries({ queryKey: ["bookmarks"] });
      const before = qc.getQueryData<BookmarkDto[]>(["bookmarks"]);
      qc.setQueryData<BookmarkDto[]>(["bookmarks"], (list = []) =>
        remove
          ? list.filter((b) => !(b.itemType === itemType && b.itemSlug === itemSlug))
          : [{ itemType, itemSlug, createdAt: new Date().toISOString() }, ...list],
      );
      return { before };
    },
    onSuccess: (_d, remove) => notify(remove ? "Removed from Wishlist" : "Saved to your Wishlist"),
    onError: (error, _remove, context) => {
      qc.setQueryData(["bookmarks"], context?.before);
      if (error instanceof ApiRequestError && error.status === 401) {
        qc.setQueryData(["me"], null);
        pending.set({ itemType, itemSlug });
        setAskLogin(true);
      } else notify(error.message);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ["bookmarks"] }),
  });

  const toggle = () => {
    if (!user) {
      pending.set({ itemType, itemSlug });
      setAskLogin(true);
      return;
    }
    mutation.mutate(saved);
  };
  return { saved, toggle, busy: mutation.isPending };
}
