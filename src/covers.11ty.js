import { cover } from "../lib/cover.js";
export default class {
  data() {
    return {
      pagination: { data: "collections.covers", size: 1, alias: "item" },
      permalink: (data) => `/covers/${data.item.fileSlug}.svg`,
      eleventyExcludeFromCollections: true,
    };
  }
  render({ item }) { return cover(item.fileSlug); }
}
