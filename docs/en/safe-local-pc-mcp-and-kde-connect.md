# 💻 Safe Local PC Access & KDE Connect MCP Guide

For coding and notes, **Cloudflare GitHub MCP** alone runs 24/7 even with your PC off. But when your computer is on, what if you want your AI to **organize local files, inspect system health, run media/PDF tools, or send files and pings straight to your phone via KDE Connect**—without giving it dangerous unrestricted shell access?

This guide explains how to run a **zero-dependency Node.js Local PC MCP server** behind **Cloudflare Tunnel** using strict allowlists and safe tool templates.

---

## 🛡️ Why Allowlisted Templates Instead of Raw Shell Access?

Giving an AI unrestricted `bash` / `sh` access introduces unnecessary risk: an accidental `rm -rf`, reading `.ssh` keys or browser cookies, or running destructive package commands.

**This controlled PC MCP design uses 6 layers of defense:**

1. **No Shell Execution (`execFile` / `spawn`):** Commands never pass through `bash -c`; arguments are passed strictly as an array (`args[]`), preventing command injection (`;`, `&&`, `|`).
2. **Binary Allowlist:** Only explicitly approved binaries can run (`ffmpeg`, `yt-dlp`, `pdftotext`, `kdeconnect-cli`, `notify-send`, `git`, etc.). System tools like `dnf`, `flatpak`, and `systemctl` are restricted to **read-only** subcommands (`status`, `info`, `list`).
3. **No Permanent Deletion (`gio trash`):** File deletion moves items to the desktop **Trash** instead of permanently unlinking them.
4. **Hard-Denied Sensitive Paths:** `.ssh`, `.gnupg`, `.aws`, browser profile folders (`google-chrome`, `chromium`, `mozilla`, `zen`), `.env`, `id_ed25519`, and `/etc/shadow` are blocked at the code level.
5. **Localhost-Only (`127.0.0.1`) + Cloudflare Tunnel:** No open router ports. The server binds strictly to `127.0.0.1` on port `8787` and is exposed securely through **Cloudflare Tunnel (`cloudflared`)**.
6. **Constant-Time Auth & Audit Log:** Every request is verified using `crypto.timingSafeEqual` against `MCP_AUTH_KEY`, and every tool call is logged to `~/.local/share/local-pc-mcp/audit.log`.

---

## 🧩 Architecture

```text
Phone / Browser (AI Chat)
        │  HTTPS + Bearer Token / Secret Path
        ▼
Cloudflare Tunnel (cloudflared)
        │  Encrypted Tunnel (Zero Open Ports)
        ▼
127.0.0.1 (Port 8787) — Local Node.js MCP Server (0 Dependencies)
   ├── File Tools (list, read, write, move, gio trash, search)
   ├── System Overview (CPU/RAM/disk/battery, top processes, journalctl)
   ├── KDE Connect (list devices, send file, share text/URL, ping)
   └── Allowlisted Runner (ffmpeg, yt-dlp, pdftotext, background jobs)
```

---

## 🚀 Step-by-Step Setup (Linux / KDE Example)

> Ready-to-use zero-dependency starter template: **[`templates/safe-local-pc-mcp/`](../../templates/safe-local-pc-mcp/README.md)**

### Step 1: Install Prerequisites

```bash
# Fedora Linux
sudo dnf install -y nodejs openssl kde-connect libnotify

# Ubuntu / Debian
# sudo apt install -y nodejs openssl kdeconnect libnotify-bin
```

* Install **KDE Connect** on your Android phone and pair it on the same Wi-Fi network.
* Verify pairing in your terminal:
  ```bash
  kdeconnect-cli --list-available
  ```

### Step 2: Deploy as a `systemd` User Service

1. Copy `templates/safe-local-pc-mcp/` to your machine (e.g. `~/local-pc-mcp`).
2. Run the installer script:
   ```bash
   cd ~/local-pc-mcp
   chmod +x install-systemd.sh
   ./install-systemd.sh
   ```
3. The script automatically:
   * Generates a strong `MCP_AUTH_KEY` via `openssl rand -hex 32` and stores it in `~/.config/local-pc-mcp/env` (`chmod 600`).
   * Registers and starts a `systemd --user` service listening on `127.0.0.1` (port `8787`).

### Step 3: Expose Safely via Cloudflare Tunnel

1. Install `cloudflared` and authenticate it with your Cloudflare account.
2. Under **Cloudflare Zero Trust → Networks → Tunnels**, create a tunnel.
3. Map your subdomain to service type **HTTP** targeting **`127.0.0.1` (port `8787`)**.

### Step 4: Connect to Your AI Client

Configure your AI client's Remote MCP settings:
* **URL:** `<TUNNEL_URL>/mcp` *(or `<TUNNEL_URL>/mcp/<TOKEN>` for clients without custom Bearer header support)*
* **Auth Header:** `Authorization: Bearer <TOKEN>`

---

## 💡 Practical Daily Use Cases

* **Push Files to Phone:** *"Send the latest PDF in my Downloads folder to my phone via KDE Connect."*
* **Safe Disk Cleanup:** *"Find the top 10 largest folders in my home directory and move old installer files to Trash."*
* **Desktop Notifications:** *"Send a desktop notification: Take a 10-minute break."*
* **Safe CLI Utilities:** *"Extract text from that PDF using `pdftotext` or compress the screen recording with `ffmpeg`."*

---

## ⚠️ Golden Security Rules

1. **Always bind to `127.0.0.1`:** Never expose the server directly on `0.0.0.0`.
2. **Protect your token:** Keep `~/.config/local-pc-mcp/env` at `chmod 600` and never commit it to Git.
3. **Keep the allowlist minimal:** Only add binaries you genuinely use.
4. **Review the audit log:** Check `~/.local/share/local-pc-mcp/audit.log` anytime to inspect past AI actions.
