const test = require("node:test");
const assert = require("node:assert");
const parseHTML = require("../utils/parser");

test("parses a valid HTML page", () => {
  const html = `
    <html>
      <head>
        <title>Test Page</title>
        <meta name="description" content="Test description">
      </head>
      <body>
        <h1>Hello World</h1>
        <p>This is a sample paragraph.</p>
        <img src="one.jpg">
        <img src="two.jpg" alt="Logo">
      </body>
    </html>
  `;

  const result = parseHTML(html);

  assert.strictEqual(result.title, "Test Page");
  assert.strictEqual(result.metaDescription, "Test description");
  assert.strictEqual(result.h1Count, 1);
  assert.strictEqual(result.missingAltImages, 1);
  assert.ok(result.wordCount > 0);
});

test("returns empty title if title tag is missing", () => {
  const html = `
    <html>
      <body>
        <h1>No Title</h1>
      </body>
    </html>
  `;

  const result = parseHTML(html);

  assert.strictEqual(result.title, "");
});

test("counts images without alt text", () => {
  const html = `
    <html>
      <body>
        <img src="1.jpg">
        <img src="2.jpg">
        <img src="3.jpg" alt="Logo">
      </body>
    </html>
  `;

  const result = parseHTML(html);

  assert.strictEqual(result.missingAltImages, 2);
});test('decorative images and scripts are handled correctly',()=>{const r=parseHTML('<body><p>Hello world</p><img alt=""><script>ignore me</script></body>');assert.equal(r.missingAltImages,0);assert.equal(r.wordCount,2);});
