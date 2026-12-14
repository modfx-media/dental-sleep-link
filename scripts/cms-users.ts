/**
 * Creates (or resets) the CMS users and writes their credentials ONLY to a file outside the repo.
 * Passwords are generated here and never printed. Users are created through the Payload local API,
 * so no verification or welcome email is sent.
 *
 *   npm run cms:users -- --out "E:\\modfx\\dental-sleep-link-credentials.txt"
 */
import crypto from "node:crypto";
import fs from "node:fs";

const USERS = [
  { email: "muhammadb@modfxmedia.com", name: "Muhammad Bangash", role: "admin" },
  { email: "bbriesemeister88@gmail.com", name: "Brian Briesemeister", role: "editor" },
] as const;

function password(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!#%+=?@";
  const bytes = crypto.randomBytes(28);
  return Array.from(bytes, (b) => chars[b % chars.length]).join("");
}

async function main() {
  const outIdx = process.argv.indexOf("--out");
  const out = outIdx > -1 ? process.argv[outIdx + 1] : "";
  if (!out) throw new Error("--out <file> is required");
  const url = (process.argv.includes("--url") ? process.argv[process.argv.indexOf("--url") + 1] : process.env.NEXT_PUBLIC_SERVER_URL) || "";
  if (!process.env.PAYLOAD_SECRET) process.env.PAYLOAD_SECRET = crypto.randomBytes(32).toString("hex");
  const { getPayload } = await import("payload");
  const { default: config } = await import("../payload.config");
  const payload = await getPayload({ config });
  const lines = ["Dental Sleep Link CMS logins (created " + new Date().toISOString() + ")", "Admin URL: " + url.replace(/\/$/, "") + "/admin", ""];
  for (const u of USERS) {
    const pw = password();
    const found = await payload.find({ collection: "users", where: { email: { equals: u.email } }, limit: 1, overrideAccess: true });
    if (found.docs[0]) {
      await payload.update({ collection: "users", id: found.docs[0].id, data: { password: pw, name: u.name, role: u.role } as never, overrideAccess: true });
    } else {
      await payload.create({ collection: "users", data: { email: u.email, password: pw, name: u.name, role: u.role } as never, overrideAccess: true, disableVerificationEmail: true });
    }
    lines.push("Role: " + u.role, "Email: " + u.email, "Password: " + pw, "");
    console.log("user ready: " + u.email + " (" + u.role + ")");
  }
  fs.writeFileSync(out, lines.join("\n"), { encoding: "utf8" });
  console.log("credentials written to " + out);
  process.exit(0);
}

main().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
