import { type ContentIndex } from "@app/shared";
import { LoadError, Loading } from "../../components/ui/states";
import { useIndex } from "./useContent";

export function withIndex(render: (data: ContentIndex) => React.ReactNode, q: ReturnType<typeof useIndex>) {
  if (q.isPending) return <Loading />;
  if (q.isError) return <LoadError error={q.error} retry={() => q.refetch()} />;
  return render(q.data);
}
