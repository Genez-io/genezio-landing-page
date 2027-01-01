// Run: node --test api/_notify.test.js
const test = require("node:test");
const assert = require("node:assert");
const { clean, defang, isEmail, isWorkEmail, publicHost } = require("./_notify");

test("publicHost keeps only a public host name", () => {
  for (const [value, host] of [
    ["acme.com", "acme.com"],
    ["https://www.Acme.co.uk:8080/ro?x=1#y", "www.acme.co.uk"],
    ["bücher.de", "xn--bcher-kva.de"],
  ]) assert.equal(publicHost(value), host, value);

  for (const value of [
    "localhost", "http://127.0.0.1", "http://0x7f.1", "http://2130706433", "http://[::1]/",
    "http://169.254.169.254/latest/meta-data/", "metadata.google.internal", "localhost.",
    "https://genezio.com@evil.com", "javascript:alert(1)", "file:///etc/passwd", "ftp://acme.com",
    "<script>alert(1)</script>", "acme.com evil.com", "acme",
  ]) assert.equal(publicHost(value), null, value);
});

test("isEmail refuses an address that holds a link", () => {
  for (const value of ["jane.doe+x@acme.co.uk", "jane@bücher.de"]) assert.ok(isEmail(value), value);
  for (const value of ["a@evil.com/login", "evil.com/x@acme.com", "a@evil.com?x=1", "a@b@acme.com"])
    assert.ok(!isEmail(value), value);
});

test("isWorkEmail refuses a free or a disposable address", () => {
  assert.ok(isWorkEmail("jane@acme.com"));
  for (const value of ["a@gmail.com", "a@0-mail.com", "a@Mailinator.com", "a@pippoc.com"])
    assert.ok(!isWorkEmail(value), value);
});

test("defang leaves no link, and normal text stays the same", () => {
  assert.equal(defang("see https://evil.com/a.js"), "see https[:]//evil[.]com/a[.]js");
  assert.equal(defang("http://10.0.0.1/"), "http[:]//10.0.0.1/");
  assert.equal(defang("go to 1.2fa.com"), "go to 1[.]2fa[.]com");
  assert.equal(defang("Hello. We spend $1.5 on ads. Thanks."), "Hello. We spend $1.5 on ads. Thanks.");
});

test("clean removes hidden characters and keeps a newline", () => {
  assert.equal(clean(" a\u202eb\u200b\u0000\nc ", 10), "ab\nc");
});

test("the endpoints send only safe values to Slack", async () => {
  process.env.SLACK_WEBHOOK_URL = "https://slack.invalid/hook";
  delete process.env.SLACK_CONTACT_SALES_WEBHOOK_URL;
  delete process.env.RESEND_API_KEY;
  const sent = [];
  const realFetch = global.fetch;
  global.fetch = async (_url, init) => { sent.push(init.body); return { ok: true }; };
  const post = async (handler, body) => {
    const res = { status(code) { this.code = code; return this; }, json() { return this; } };
    await handler({ method: "POST", body }, res);
    return res.code;
  };
  try {
    const analysis = require("./website-analysis");
    const sales = require("./contact-sales");
    assert.equal(await post(analysis, { domain: "http://169.254.169.254", email: "a@acme.com" }), 422);
    assert.equal(sent.length, 0);
    assert.equal(await post(analysis, { domain: "https://acme.com/x?y", email: "a@acme.com" }), 200);
    assert.ok(sent[0].includes("acme.com") && !sent[0].includes("/x?y"));
    assert.equal(await post(sales, {
      firstName: "Jane\n*Company:*", lastName: "Doe", email: "jane@acme.com", companyName: "evil.com",
      companyRevenue: "1M", message: "<!channel> <script> https://evil.com",
    }), 200);
    assert.ok(!/<!channel>|<script>|https:\/\/|evil\.com|Jane\\n/.test(sent[1]), sent[1]);
    assert.ok(sent[1].includes("jane@acme.com") && sent[1].includes('"unfurl_links":false'));
  } finally {
    global.fetch = realFetch;
  }
});
