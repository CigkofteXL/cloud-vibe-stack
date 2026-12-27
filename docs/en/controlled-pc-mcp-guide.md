# 🖥️ Controlled Local PC MCP & KDE Connect Guide (Zero-Dependency)

Give your AI controlled access to your Linux desktop **without exposing unrestricted shell execution (`bash -c`)**—using only allowlisted tools (safe file management, trash instead of permanent delete, system health, media/PDF CLI tools, and **KDE Connect** to send files/notifications straight to your phone).

> **Important Distinction:** For coding and Obsidian notes, **Cloudflare GitHub MCP** alone is enough and runs 24/7 even with your PC off. This **Local PC MCP** is strictly for tasks you want to run on your local machine while it is powered on.

---

## 🛡️ Why a Controlled MCP Instead of Raw Shell Access?

Giving an AI raw `bash -c` access carries serious risks: accidental `rm -rf`, leaking browser cookies/passwords, or reading `~/.ssh` and `.env` files.

Instead, this **zero-dependency Node.js MCP server** enforces 6 layers of defense:

1. **Hard-Denied Sensitive Paths:** `~/.ssh`, `~/.gnupg`, `~/.aws`, `~/.kube`, browser profiles (`google-chrome`, `chromium`, `BraveSoftware`, `mozilla`, `zen`), `/etc/shadow`, `/root`, and filenames like `.env`, `id_ed25519`, and `cookies.sqlite` are blocked in code.
2. **No Shell (`execFile` + Args Array):** Commands are never passed through a shell. Using `child_process.execFile` with an explicit argument array eliminates shell injection (`;`, `&&`, `|`).
3. **Binary Allowlist + Read-Only Subcommands:** Only explicitly approved binaries (`ffmpeg`, `yt-dlp`, `pdftotext`, `kdeconnect-cli`, `git`, `tar`, `zip`, etc.) can run. Package/system tools (`dnf`, `flatpak`, `systemctl`) are restricted to read-only subcommands (`info`, `search`, `list`, `status`).
4. **No Permanent Delete (`gio trash`):** File deletion moves items to the desktop Trash via `gio trash` instead of unlinking permanently.
5. **Localhost-Only (`127.0.0.1`) + Constant-Time Auth:** Listens only on `127.0.0.1:8787` and verifies a random 256-bit `MCP_AUTH_KEY` using `crypto.timingSafeEqual`.
6. **Audit Log:** Every tool call and its arguments are appended with timestamps to `~/.local/share/linux-pc-mcp/audit.log`.

---

## 🧰 Example Toolset

| Category | Example Tools | Purpose |
| :--- | :--- | :--- |
| **Files** | `fs_list_dir`, `fs_read_file`, `fs_write_file`, `fs_move`, `fs_trash`, `fs_search` | Browse, search, edit, and safely trash files |
| **System & Logs** | `sys_overview`, `sys_top_processes`, `sys_disk_hogs`, `sys_journal` | CPU/RAM/disk/battery overview, find large folders, inspect service logs |
| **KDE Connect** | `kde_list_devices`, `kde_send_file`, `kde_send_text`, `kde_notify_desktop` | Push files/links straight to your Android phone or trigger desktop notifications |
| **Allowlisted CLI** | `run_tool_cmd`, `bg_start_job`, `bg_job_status` | Run `ffmpeg`, `yt-dlp`, `pdftotext`, etc. synchronously or as background jobs |

---

## 🚀 Step-by-Step Setup (Linux / Fedora KDE Example)

### Step 1: Install the Starter Template

Starter files: [`templates/linux-pc-mcp/`](../../templates/linux-pc-mcp/)

```bash
# Make sure Node.js and KDE Connect CLI are installed (Fedora example)
sudo dnf install -y nodejs kde-connect

# Run the installer inside the template folder
chmod +x install.sh
./install.sh
```

`install.sh` automatically:
* Generates a 32-byte random `MCP_AUTH_KEY` (`openssl rand -hex 32`) into `~/.config/linux-pc-mcp/env` with `chmod 600`.
* Creates `~/.config/systemd/user/linux-pc-mcp.service`.
* Enables and starts the service via `systemctl --user enable --now`.

### Step 2: Expose Safely via Cloudflare Tunnel (`cloudflared`)

No port forwarding or router changes needed:

1. Install `cloudflared` and authenticate (`cloudflared tunnel login`).
2. Create a tunnel under **Cloudflare Zero Trust → Networks → Tunnels**.
3. Map a **Public Hostname** (e.g. `<TUNNEL_HOST>`) to service type `HTTP` at **`127.0.0.1:8787`**.
4. When your PC is off, the tunnel is offline; when you boot up, it reconnects automatically.

### Step 3: Connect in Your AI Client (Remote MCP)

* **With Bearer Header:** Host `<TUNNEL_HOST>/mcp` (HTTPS) + Header `Authorization: Bearer <MCP_AUTH_KEY>`
* **With Secret Path (if your client lacks custom headers):** Host `<TUNNEL_HOST>/mcp/<MCP_AUTH_KEY>` (HTTPS)

---

## 📱 KDE Connect Workflow

* Pair your Linux desktop and Android phone once on the same Wi-Fi network via **KDE Connect**.
* Ask your AI *"Send the latest PDF in Downloads to my phone"* — it calls `kde_list_devices` and pushes the file directly with `kde_send_file`.

---

## 🔍 Monitoring & Kill Switch

* **Service status:** `systemctl --user status linux-pc-mcp.service`
* **Live audit log:** `tail -f ~/.local/share/linux-pc-mcp/audit.log`
* **Instant stop:** `systemctl --user stop linux-pc-mcp.service`
