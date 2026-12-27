import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { logAudit, resolveSafePath } from "./security.mjs";

const execFileAsync = promisify(execFile);

function runSafe(binary, args = [], timeout = 15000) {
  return execFileAsync(binary, args, { timeout, maxBuffer: 2 * 1024 * 1024 });
}

export const TOOLS = [
  {
    name: "fs_list_dir",
    description: "List files and directories inside a safe path.",
    inputSchema: {
      type: "object",
      properties: {
        path: { type: "string", description: "Directory path (default: ~)" }
      }
    }
  },
  {
    name: "fs_trash",
    description: "Safely move a file or folder to the desktop Trash via gio trash (no permanent rm).",
    inputSchema: {
      type: "object",
      properties: {
        path: { type: "string", description: "File or directory path to trash" }
      },
      required: ["path"]
    }
  },
  {
    name: "sys_overview",
    description: "Return CPU, RAM, uptime, and kernel summary.",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "kde_list_devices",
    description: "List paired and reachable KDE Connect devices.",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "kde_send_text",
    description: "Share text/URL or send a ping notification to a paired phone via KDE Connect.",
    inputSchema: {
      type: "object",
      properties: {
        device_id: { type: "string", description: "Device ID from kde_list_devices" },
        text: { type: "string", description: "Text or URL to send" },
        mode: { type: "string", enum: ["share", "ping"], description: "share or ping (default: share)" }
      },
      required: ["device_id", "text"]
    }
  },
  {
    name: "kde_notify_desktop",
    description: "Show a local desktop notification via notify-send.",
    inputSchema: {
      type: "object",
      properties: {
        title: { type: "string" },
        body: { type: "string" }
      },
      required: ["title", "body"]
    }
  }
];

export async function executeTool(name, args = {}) {
  try {
    let result = "";

    if (name === "fs_list_dir") {
      const target = resolveSafePath(args.path || "~");
      const entries = await fs.readdir(target, { withFileTypes: true });
      result = entries
        .filter((e) => !e.name.startsWith("."))
        .map((e) => `${e.isDirectory() ? "[DIR]" : "[FILE]"} ${e.name}`)
        .join("\n") || "(empty directory)";
    } else if (name === "fs_trash") {
      const target = resolveSafePath(args.path);
      await runSafe("gio", ["trash", target]);
      result = `Moved to Trash: ${target}`;
    } else if (name === "sys_overview") {
      const totalGb = (os.totalmem() / 1024 ** 3).toFixed(1);
      const freeGb = (os.freemem() / 1024 ** 3).toFixed(1);
      const upHours = (os.uptime() / 3600).toFixed(1);
      result = [
        `Host: ${os.hostname()} (${os.platform()} ${os.release()})`,
        `CPU: ${os.cpus()[0]?.model || "unknown"} (${os.cpus().length} cores)`,
        `RAM: ${freeGb} GB free / ${totalGb} GB total`,
        `Uptime: ${upHours} hours`
      ].join("\n");
    } else if (name === "kde_list_devices") {
      const { stdout } = await runSafe("kdeconnect-cli", ["--list-available"]);
      result = stdout.trim() || "No reachable KDE Connect devices found.";
    } else if (name === "kde_send_text") {
      const mode = args.mode === "ping" ? "--ping-msg" : "--share-text";
      await runSafe("kdeconnect-cli", ["-d", String(args.device_id), mode, String(args.text)]);
      result = `Sent via KDE Connect (${args.mode || "share"}).`;
    } else if (name === "kde_notify_desktop") {
      await runSafe("notify-send", [String(args.title), String(args.body)]);
      result = "Desktop notification sent.";
    } else {
      throw new Error(`Unknown tool: ${name}`);
    }

    await logAudit(name, args, "ok");
    return result;
  } catch (err) {
    await logAudit(name, args, "error", err.message);
    throw err;
  }
}
