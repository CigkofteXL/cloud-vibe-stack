import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const HOME = os.homedir();
const AUDIT_DIR = path.join(HOME, ".local", "share", "linux-pc-mcp");
const AUDIT_LOG = path.join(AUDIT_DIR, "audit.log");

// Hard-denied sensitive directories
const DENIED_PATHS = [
  path.join(HOME, ".ssh"),
  path.join(HOME, ".gnupg"),
  path.join(HOME, ".aws"),
  path.join(HOME, ".kube"),
  path.join(HOME, ".config", "linux-pc-mcp"),
  path.join(HOME, ".config", "google-chrome"),
  path.join(HOME, ".config", "chromium"),
  path.join(HOME, ".config", "BraveSoftware"),
  path.join(HOME, ".config", "zen"),
  path.join(HOME, ".mozilla"),
  path.join(HOME, ".zen"),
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

// Allowlisted binaries (no shell execution)
export const ALLOWED_BINARIES = new Set([
  "ffmpeg",
  "ffprobe",
  "yt-dlp",
  "pdftotext",
  "pdfinfo",
  "dnf",
  "flatpak",
  "git",
  "tar",
  "zip",
  "unzip",
  "notify-send",
  "systemctl",
  "journalctl",
  "kdeconnect-cli"
]);

// Read-only subcommand allowlist for system tools
const READONLY_SUBCOMMANDS = {
  dnf: new Set(["info", "search", "list", "check-update", "repolist", "provides"]),
  flatpak: new Set(["list", "info", "search", "history"]),
  systemctl: new Set(["status", "is-active", "is-enabled", "list-units", "list-timers"])
};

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
  if (segments.length === 1 && verifyRawToken(segments[0], expectedToken)) {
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
    throw new Error(`Security policy: access to '${base}' is denied.`);
  }

  for (const denied of DENIED_PATHS) {
    if (resolved === denied || resolved.startsWith(denied + path.sep)) {
      throw new Error(`Security policy: access under '${denied}' is denied.`);
    }
  }

  return resolved;
}

export function validateCommand(binary, args = []) {
  if (!binary || typeof binary !== "string") {
    throw new Error("Binary name is required.");
  }

  const cleanBin = binary.trim();
  if (cleanBin.includes("/") || cleanBin.includes(" ")) {
    throw new Error("Binary name must not contain paths or spaces.");
  }

  if (!ALLOWED_BINARIES.has(cleanBin)) {
    throw new Error(`Binary not allowed: '${cleanBin}'.`);
  }

  if (!Array.isArray(args) || !args.every((a) => typeof a === "string")) {
    throw new Error("args must be an array of strings.");
  }

  if (READONLY_SUBCOMMANDS[cleanBin]) {
    const firstSub = args.find((a) => !a.startsWith("-"));
    if (!firstSub || !READONLY_SUBCOMMANDS[cleanBin].has(firstSub)) {
      throw new Error(`Only read-only subcommands are allowed for '${cleanBin}'.`);
    }
  }

  for (const arg of args) {
    if (arg.startsWith("~") || arg.startsWith("/")) {
      const candidate = arg.startsWith("~/") ? path.join(HOME, arg.slice(2)) : arg;
      const normalized = path.resolve(candidate);
      if (DENIED_BASENAMES.has(path.basename(normalized))) {
        throw new Error(`Security policy: denied file in argument (${arg}).`);
      }
      for (const denied of DENIED_PATHS) {
        if (normalized === denied || normalized.startsWith(denied + path.sep)) {
          throw new Error(`Security policy: denied path in argument (${denied}).`);
        }
      }
    }
  }

  return { binary: cleanBin, args };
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
    // Do not break execution if logging fails
  }
}
