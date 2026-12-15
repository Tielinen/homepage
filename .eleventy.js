module.exports = function (eleventyConfig) {
  eleventyConfig.addFilter("truncateWordsAt", (value, limit) => {
    const text = String(value ?? "").trim();
    if (text.length <= limit) return text;
    const excerpt = text.slice(0, limit - 1);
    const complete = /^\s/.test(text.charAt(limit - 1))
      ? excerpt.trimEnd()
      : excerpt.replace(/\s*\S+$/, "").trimEnd();
    return complete ? complete + "\u2026" : "\u2026";
  });
  eleventyConfig.addFilter("reviewMonth", (value, locale, long) => {
    const m = /^(\d{4})-(\d{2})-\d{1,2}$/.exec(String(value ?? ""));
    if (!m) return String(value ?? "");
    const month = Number(m[2]) - 1;
    const en = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    const fi = ["tammikuu","helmikuu","maaliskuu","huhtikuu","toukokuu","kesakuu","heinakuu","elokuu","syyskuu","lokakuu","marraskuu","joulukuu"];
    fi[5] = "kes\u00e4kuu";
    fi[6] = "hein\u00e4kuu";
    const label = locale === "fi" ? fi[month] : (long ? en[month] : en[month]?.slice(0, 3));
    return label ? label + " " + m[1] : value;
  });
  eleventyConfig.addGlobalData(
    "showPendingTestimonials",
    process.argv.includes("--serve") || process.env.PREVIEW_TESTIMONIALS === "1",
  );
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("snippets");
  eleventyConfig.addPassthroughCopy("settings.js");
  eleventyConfig.addPassthroughCopy("_redirects");
};
