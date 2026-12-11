const path = require("path");
const { bundle } = require("@remotion/bundler");
const { renderStill, selectComposition, ensureBrowser } = require("@remotion/renderer");

async function main() {
  await ensureBrowser();
  const bundled = await bundle({
    entryPoint: path.resolve("src/index.ts"),
  });
  const comp = await selectComposition({
    serveUrl: bundled,
    id: "SurePlusPromo",
  });
  for (const frame of [45, 340, 825]) {
    const out = path.resolve(`output/previews_cartoon/frame_${frame}.png`);
    await renderStill({
      composition: comp,
      serveUrl: bundled,
      output: out,
      frame,
    });
    console.log("Rendered still:", out);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
