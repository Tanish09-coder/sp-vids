const path = require("path");
const { bundle } = require("@remotion/bundler");
const {
  renderStill,
  selectComposition,
  openBrowser,
  ensureBrowser,
} = require("@remotion/renderer");

async function main() {
  await ensureBrowser();
  const bundled = await bundle({
    entryPoint: path.resolve("src/index.ts"),
  });
  const browser = await openBrowser("chrome-headless-shell");
  try {
    const comp = await selectComposition({
      serveUrl: bundled,
      id: "SurePlus-NeverLoseTouch",
      puppeteerInstance: browser,
      timeoutInMilliseconds: 90000,
    });
    const frames = [90, 210, 1200, 2310];
    for (const frame of frames) {
      const out = path.resolve(`output/previews_nlt/frame_${frame}.png`);
      await renderStill({
        composition: comp,
        serveUrl: bundled,
        puppeteerInstance: browser,
        timeoutInMilliseconds: 90000,
        output: out,
        frame,
      });
      console.log("Rendered NLT still:", out);
    }
  } finally {
    await browser.close({ silent: false });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
