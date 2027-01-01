// The parts that /api/contact-sales and /api/website-analysis share: the check
// of a work email, and the email (Resend) and the Slack message that tell the
// team about a submission.
//
// Vercel makes no route for a file of api/ whose name starts with `_`, thus
// this file is only a module of the two functions.
//
// The visitor gets a success response when the function log holds the
// submission, also when the email or the Slack message fails. Thus each value
// must be valid for Resend and for Slack before it goes to them: a value that
// they refuse loses the notification, and only the log holds the lead.

const fs = require("node:fs");
const path = require("node:path");

const DEFAULT_RECIPIENTS = ["paula@genez.io", "andra.patru@genezio.com"];

const FREE_EMAIL_DOMAINS = new Set([
  "gmail.com", "googlemail.com", "yahoo.com", "yahoo.co.uk", "ymail.com",
  "rocketmail.com", "hotmail.com", "hotmail.co.uk", "outlook.com", "live.com",
  "msn.com", "icloud.com", "me.com", "mac.com", "aol.com", "proton.me",
  "protonmail.com", "gmx.com", "gmx.net", "mail.com", "yandex.com", "yandex.ru",
  "zoho.com", "pm.me", "hey.com", "fastmail.com", "tutanota.com", "qq.com",
  "163.com", "126.com", "web.de", "orange.fr", "free.fr",
]);

// The same list as genezio-code (apps/api/utils/disposable_email_domains.txt), a
// copy of the public list (CC0) at commit a7b03dbc9bcd. To refresh it, replace
// the file: https://github.com/disposable-email-domains/disposable-email-domains
// The names below are our additions to the public list.
const DISPOSABLE_EMAIL_DOMAINS = new Set([
  "pippoc.com", "virgilian.com", "elafans.com", "lnovic.com", "forexzig.com",
  "necub.com", "noihse.com", "tempbinbox.xyz", "33mail.com", "burnermail.io",
  "mail-temp.com", "mailtemp.net", "minutemail.com", "spamgourmet.com",
  "temp-mail.io", "tempmail.com", "tempmail.dev", "tempmail.net",
  "throwaway.email",
  ...fs.readFileSync(path.join(__dirname, "_disposable_email_domains.txt"), "utf8").split(/\s+/),
]);

// One @, no space, and a dot in the domain. Resend refuses a `reply_to` such
// as "john smith@acme.com" or "a@b@acme.com", and then it sends no email.
// No "/", "?", "#" or "|": Slack shows "a@evil.com/login" as a link to a page.
const EMAIL_SYNTAX = /^[^\s@<>(),;:"[\]\\/?#|]+@[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+$/u;

// A public host name. The last label has no digits, thus an IP address fails.
const PUBLIC_HOST = /^([a-z0-9_-]+\.)+([a-z]{2,63}|xn--[a-z0-9-]+)$/;
const PRIVATE_HOST = /\.(local|localhost|internal|intranet|lan|home|corp|arpa|test|invalid)$/;

// Control characters (but not tab and newline), and the invisible and
// bidirectional characters that can hide or reverse a part of a link.
const HIDDEN_CHARS = /[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u200b\u200e\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g;

// The limits of Slack for a text object. Slack refuses the whole message when
// one text is longer.
const SLACK_FIELD_MAX = 2000;
const SLACK_SECTION_MAX = 3000;

/** An address that Resend takes as a recipient or a `reply_to`. */
function isEmail(email) {
  return EMAIL_SYNTAX.test(String(email).trim());
}

function isWorkEmail(email) {
  const value = String(email).trim();
  if (!isEmail(value)) return false;
  const domain = value.slice(value.lastIndexOf("@") + 1).toLowerCase();
  return !FREE_EMAIL_DOMAINS.has(domain) && !DISPOSABLE_EMAIL_DOMAINS.has(domain);
}

/** Trim and cap a free-text field, thus one submission cannot flood Slack or the email. */
function clean(value, maxLength) {
  return String(value == null ? "" : value)
    .replace(HIDDEN_CHARS, "")
    .trim()
    .slice(0, maxLength);
}

/**
 * The host name of a website that a visitor gives, or null if it is not a
 * public one. The path, the query and the port are dropped. A URL with a user
 * name ("https://genezio.com@evil.com") is refused.
 */
function publicHost(value) {
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(value) ? value : `https://${value}`);
    if (!/^https?:$/.test(url.protocol) || url.username || url.password) return null;
    const host = url.hostname;
    return PUBLIC_HOST.test(host) && !PRIVATE_HOST.test(host) ? host : null;
  } catch {
    return null;
  }
}

/** Free text with no link to click: "https://evil.com" becomes "https[:]//evil[.]com". */
function defang(text) {
  return text.replace(/:\/\//g, "[:]//").replace(/\.(?=[\p{L}\p{N}-]*\p{L})/gu, "[.]");
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Slack reads <!channel>, <!here> and <url|label> in mrkdwn. A visitor must
// not ping the channel or show a false link, thus the text of a visitor gets
// the escapes of Slack. Then the text is cut to the limit of Slack.
function slackText(value, maxLength) {
  const text = String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  if (text.length <= maxLength) return text;
  // Do not cut an escape in two.
  return `${text.slice(0, maxLength - 1).replace(/&[a-z]*$/, "")}…`;
}

/** A field of a Slack section: a bold label and the value of the visitor. */
function slackField(label, value) {
  const prefix = `*${label}:*\n`;
  return { type: "mrkdwn", text: prefix + slackText(value, SLACK_FIELD_MAX - prefix.length) };
}

/** A section of Slack for a long text of the visitor, such as a message. */
function slackSection(label, value) {
  const prefix = `*${label}:*\n`;
  return {
    type: "section",
    text: { type: "mrkdwn", text: prefix + slackText(value, SLACK_SECTION_MAX - prefix.length) },
  };
}

function recipients(variable) {
  const value = process.env[variable];
  return value ? value.split(",").map((s) => s.trim()).filter(Boolean) : DEFAULT_RECIPIENTS;
}

/**
 * Send an email to the team with Resend. `rows` is a list of [label, value].
 * A missing RESEND_API_KEY skips the email.
 */
async function sendEmail({ tag, from, to, replyTo, subject, title, rows }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn(`[${tag}] RESEND_API_KEY not set, email skipped`);
    return;
  }
  try {
    const resp = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.MAIL_FROM || from,
        to,
        reply_to: replyTo,
        subject,
        text:
          `${title}\n\n` +
          rows.map(([label, value]) => `${label}: ${value}`).join("\n") +
          `\n`,
        html:
          `<h2 style="margin:0 0 12px">${escapeHtml(title)}</h2>` +
          `<p style="margin:0;line-height:1.6">` +
          rows
            .map(([label, value]) => `<strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}`)
            .join("<br/>") +
          `</p>`,
      }),
    });
    if (!resp.ok) {
      const detail = await resp.text().catch(() => "");
      console.error(`[${tag}] email send failed`, resp.status, detail);
    }
  } catch (err) {
    console.error(`[${tag}] email error`, err);
  }
}

/** Post a message to a Slack Incoming Webhook. A missing webhook skips it. */
async function sendSlack({ tag, webhook, webhookName, text, blocks }) {
  if (!webhook) {
    console.warn(`[${tag}] ${webhookName} not set, Slack skipped`);
    return;
  }
  try {
    const resp = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // No unfurl: Slack must not get the page of a link that a visitor gives.
      body: JSON.stringify({
        text: slackText(text, SLACK_SECTION_MAX),
        blocks,
        unfurl_links: false,
        unfurl_media: false,
      }),
    });
    if (!resp.ok) {
      const detail = await resp.text().catch(() => "");
      console.error(`[${tag}] slack post failed`, resp.status, detail);
    }
  } catch (err) {
    console.error(`[${tag}] slack error`, err);
  }
}

module.exports = {
  clean,
  defang,
  isEmail,
  isWorkEmail,
  publicHost,
  recipients,
  sendEmail,
  sendSlack,
  slackField,
  slackSection,
};
