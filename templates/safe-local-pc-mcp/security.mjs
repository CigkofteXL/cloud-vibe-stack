import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const HOME = os.homedir();
const AUDIT_DIR = path.join(HOME, ".local", "share", "local-pc-mcp");
const AUDIT_LOG = path.join(AUDIT_DIR, "audit.log");

// Sensitive paths hard-denied at code level
const DENIED_PATHS = [
  path.join(HOME, ".ssh"),
  path.join(HOME, ".gnupg"),
  path.join(HOME, ".aws"),
  path.join(HOME, ".kube"),
  path.join(HOME, ".config", "local-pc-mcp"),
  path.join(HOME, ".config", "google-chrome"),
  path.join(HOME, ".config", "chromium"),
  path.join(HOME, ".config", "BraveSoftware"),
  path.join(HOME, ".mozilla"),
  path.join(HOME, ".pki"),
  "/etc/shadow",
  "/etc/gshadow",
  "/etc/sudoers",
  "/root"
];

const DENIED_BASENAMES = new Set([
  ".env",
  ".env.local",
  ".env.production",
  "git-credentials",
  ".git-credentials",
  "id_rsa",
  "id_ed25519",
  "cookies.sqlite",
  "logins.json",
  "Login Data"
]);

export function verifyRawToken(provided, expectedToken) {
  if (!expectedToken || !provided || typeof provided !== "string") return false;
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expectedToken, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function verifyRequestAuth(req, urlPath, expectedToken) {
  const authHeader = req.headers["authorization"];
  if (authHeader && authHeader.startsWith("Bearer ") && verifyRawToken(authHeader.slice(7), expectedToken)) {
    return true;
  }
  const segments = urlPath.split("/").filter(Boolean);
  if (segments.length === 2 && segments[0] === "mcp" && verifyRawToken(segments[1], expectedToken)) {
    return true;
  }
  return false;
}

export function resolveSafePath(inputPath) {
  if (!inputPath || typeof inputPath !== "string") {
    throw new Error("A valid file path is required.");
  }
  let expanded = inputPath.trim();
  if (expanded === "~") expanded = HOME;
  else if (expanded.startsWith("~/")) expanded = path.join(HOME, expanded.slice(2));

  const resolved = path.resolve(expanded);
  const base = path.basename(resolved);

  if (DENIED_BASENAMES.has(base)) {
    throw new Error(`Access denied to sensitive file: ${base}`);
  }
  for (const denied of DENIED_PATHS) {
    if (resolved === denied || resolved.startsWith(denied + path.sep)) {
      throw new Error(`Access denied to protected directory: ${denied}`);
    }
  }
  return resolved;
}

export async function logAudit(toolName, args, status, detail = "") {
  try {
    await fs.mkdir(AUDIT_DIR, { recursive: true });
    const entry = JSON.stringify({
      ts: new Date().toISOString(),
      tool: toolName,
      args,
      status,
      ...(detail ? { detail: String(detail).slice(0, 300) } : {})
    });
    await fs.appendFile(AUDIT_LOG, entry + "\n", "utf8");
  } catch {
    // Do not interrupt main flow if audit log write fails
  }
}
