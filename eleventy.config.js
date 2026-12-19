import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { HtmlBasePlugin } from "@11ty/eleventy";
import { Resvg } from "@resvg/resvg-js";

export default function (config) {
  config.addPlugin(HtmlBasePlugin);
  config.addPassthroughCopy("src/assets");

  // Social networks need PNG previews, so make one from each SVG cover.
  config.addCollection("covers", (api) => [
    ...api.getFilteredByTag("articles"), ...api.getFilteredByTag("publications"),
  ]);
  config.on("eleventy.after", async ({ dir }) => {
    const covers = join(dir.output, "covers");
    const files = await readdir(covers).catch(() => []);
    for (const file of files.filter((f) => f.endsWith(".svg"))) {
      const png = new Resvg(await readFile(join(covers, file), "utf8")).render().asPng();
      await writeFile(join(covers, file.replace(/svg$/, "png")), png);
    }
  });

  // Drafts show in the local preview but are never part of the published build.
  config.addPreprocessor("drafts", "md", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") return false;
  });

  config.addFilter("longDate", (d) =>
    new Date(d).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }));
  config.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  config.addFilter("isoTime", (d) => new Date(d).toISOString());
  config.addFilter("scholarDate", (d) => new Date(d).toISOString().slice(0, 10).replaceAll("-", "/"));
  config.addFilter("limit", (list, n) => (list || []).slice(0, n));
  config.addFilter("newest", (list) => [...(list || [])].reverse());
  config.addFilter("json", (v) => JSON.stringify(v ?? "").replaceAll("<", "\\u003c"));
  config.addFilter("minutes", (html) =>
    Math.max(1, Math.round(String(html).replace(/<[^>]+>/g, " ").trim().split(/\s+/).length / 220)));

  return {
    dir: { input: "src", output: "_site" },
    pathPrefix: process.env.PATH_PREFIX || "/",
    markdownTemplateEngine: "njk",
  };
}
