const cheerio = require("cheerio");

function parseHTML(html) {
  const $ = cheerio.load(html);

  const title = $("title").text().trim();

  const metaDescription =
    $('meta[name="description"]').attr("content") || "";

  const h1Count = $("h1").length;

  let missingAltImages = 0;

  $("img").each((_, img) => {
    if ($(img).attr("alt") === undefined) {
      missingAltImages++;
    }
  });

  $("script, style, noscript, template").remove();
  const bodyText = $("body").text();

  const wordCount = bodyText
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean).length;

  return {
    title,
    metaDescription,
    h1Count,
    missingAltImages,
    wordCount,
  };
}

module.exports = parseHTML;