/** Lite mode: the same map as flat contour rings, with no WebGL. */
export function LiteMap() {
  const rings = (cx: number, cy: number, color: string) =>
    [1, 2, 3, 4, 5, 6].map((i) => (
      <ellipse key={`${color}-${i}`} cx={cx} cy={cy} rx={i * 62} ry={i * 40} fill="none" stroke={color} strokeWidth="1" opacity={0.2 - i * 0.022} transform={`rotate(${i * 7} ${cx} ${cy})`} />
    ));
  return (
    <svg aria-hidden className="fixed inset-0 -z-10 size-full" viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice">
      {rings(120, 160, "#a9dce3")}
      {rings(690, 330, "#f2b8c6")}
      {rings(260, 690, "#9bc88b")}
      <path d="M-20 560 C180 480 300 620 450 470 S690 360 830 200" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeDasharray="2 12" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}
