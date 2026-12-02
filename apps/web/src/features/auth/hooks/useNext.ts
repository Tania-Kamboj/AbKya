import { useSearchParams } from "react-router";

/** Only paths inside this site may be used as a return address. */
export const useNext = () => {
  const next = useSearchParams()[0].get("next");
  return next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\") ? next : "/profile/wishlist";
};
