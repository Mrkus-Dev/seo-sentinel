const assert=require("node:assert/strict");const {parse}=require("./src/scan");
const good='<title>Page title</title><meta name="description" content="Description"><meta property="og:title" content="Title"><link rel="canonical" href="https://example.org/"><h1>Heading</h1>';
assert.ok(Object.values(parse(good)).every(Boolean));
assert.equal(parse("<h1>A</h1><h1>B</h1>").h1,false);
assert.equal(parse("<!-- <title>fake</title> -->").title,false);
assert.equal(parse('<meta name="description" content="">').description,false);
console.log("PASS: static SEO checks");
