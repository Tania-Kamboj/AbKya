// Bundles the API (including the shared workspace package) into plain JavaScript.
import { build } from "esbuild";

await build({
  entryPoints: ["src/server.ts", "src/vercel.ts"],
  outdir: "dist",
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node22",
  sourcemap: true,
  // Third-party packages stay in node_modules; our own @app/shared is bundled.
  plugins: [
    {
      name: "externalise-packages",
      setup(b) {
        b.onResolve({ filter: /^[^./]/ }, (args) =>
          args.path.startsWith("@app/") || /^[A-Za-z]:/.test(args.path) ? undefined : { external: true },
        );
      },
    },
  ],
});
console.log("API built to apps/api/dist");
