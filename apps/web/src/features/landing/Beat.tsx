import { type ReactNode, useEffect, useRef } from "react";

export function Beat({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const seen = new IntersectionObserver(([e]) => e!.isIntersecting && el.firstElementChild!.classList.add("seen"), { threshold: 0.25 });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  return (
    <section ref={ref} className="flex min-h-[88dvh] items-center justify-center px-4 py-16">
      <div className="reveal w-full max-w-4xl text-center">{children}</div>
    </section>
  );
}
