import { type ReactNode, useEffect } from "react";
import { BRAND } from "../../config/brand";
import { type Crumb } from "../../types/navigation";
import { Breadcrumbs } from "./Breadcrumbs";

/** Page widths. The breadcrumb row uses the same one as the content below it. */
const WIDTH = { wide: "max-w-6xl", narrow: "max-w-3xl", small: "max-w-[30rem]" };

/** Wraps every inner page: title, breadcrumbs and back button. */
export function Page({ title, crumbs, children, narrow }: { title: string; crumbs?: Crumb[]; children: ReactNode; narrow?: boolean | "small" }) {
  const width = WIDTH[narrow === "small" ? "small" : narrow ? "narrow" : "wide"];
  useEffect(() => {
    document.title = `${title} · ${BRAND.plain}`;
  }, [title]);
  return (
    <div className={`page-in mx-auto px-4 pt-6 ${width}`}>
      <Breadcrumbs width={width} items={[{ label: "Home", to: "/" }, ...(crumbs ?? [{ label: title }])]} />
      {children}
    </div>
  );
}
