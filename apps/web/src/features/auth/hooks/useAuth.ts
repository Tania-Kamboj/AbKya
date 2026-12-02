import { type PublicUser } from "@app/shared";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ApiRequestError } from "../../../services/http";
import { useUi } from "../../../store/ui.store";
import { pending } from "../../bookmarks/pending";
import { authService } from "../../../services/auth.service";
import { bookmarkService } from "../../../services/bookmark.service";

export function useMe() {
  return useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      try {
        return (await authService.me()).user;
      } catch (e) {
        if (e instanceof ApiRequestError && e.status === 401) return null;
        throw e;
      }
    },
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
}

/** Call after a successful login or sign-up: stores the user and saves any waiting bookmark. */
export function useSignedIn() {
  const qc = useQueryClient();
  const notify = useUi((s) => s.notify);
  return async (user: PublicUser) => {
    qc.removeQueries({ queryKey: ["bookmarks"] });
    qc.setQueryData(["me"], user);
    const item = pending.get();
    if (item) {
      pending.set(null);
      try {
        await bookmarkService.add(item);
        notify("Saved to your Wishlist");
      } catch {
        notify("Logged in, but we could not save that option. Please tap save again.");
      }
    }
  };
}

export function useSignOut() {
  const qc = useQueryClient();
  return () => {
    qc.setQueryData(["me"], null);
    qc.removeQueries({ queryKey: ["bookmarks"] });
    qc.removeQueries({ queryKey: ["feedback"] });
  };
}
