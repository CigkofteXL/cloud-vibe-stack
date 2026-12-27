# 🧠 Obsidian + GitHub Sync, AI Brain Skeleton & Controlled PC Access (KDE Connect & MCP)

<p align="left">
  🇬🇧 <b>English</b> &nbsp;|&nbsp; 🇹🇷 <a href="../obsidian-github-ve-pc-kontrol.md">Türkçe</a>
</p>

Your cloud vibe-coding ecosystem doesn't have to stop at code repositories. This guide walks through:

1. Syncing **Obsidian** notes between PC and Android for **$0** using a **private GitHub repo** (instead of paid Obsidian Sync or Syncthing),
2. Building a shared **`AI-Brain/` (Orchestrator Memory)** folder inside your vault that any AI chat can read and update 24/7 via **GitHub MCP**,
3. Installing a zero-glare **AMOLED Obsidian CSS theme** that syncs automatically to your phone,
4. Designing a **safe, allowlisted local PC MCP + KDE Connect bridge** instead of handing an AI unrestricted shell access.

---

## 1. Why a Private GitHub Repo Instead of Syncthing?

| Feature | Syncthing | Private GitHub Repo |
| :--- | :--- | :--- |
| **Cost** | $0 | **$0** |
| **Phone sync while PC is off** | No (without a relay/always-on node) | **24/7 Cloud Sync** |
| **Version history & backups** | Limited | **Full Git commit history** |
| **Direct AI (MCP) read/write** | No | **Instant via GitHub MCP** |

---

## 2. Step-by-Step Obsidian + GitHub Sync Setup

### Step 1: Create a Private Repository
1. Create a **Private** GitHub repository (e.g., `obsidian-brain`).
2. Add a `.gitignore` file at the root to avoid workspace cache conflicts across devices:

```gitignore
.obsidian/workspace.json
.obsidian/workspace-mobile.json
.obsidian/cache
.trash/
.DS_Store
Thumbs.db
```

> **Tip:** Do **not** ignore `.obsidian/snippets/`. That way your CSS themes sync straight to mobile too.

### Step 2: Desktop Setup (`gh` + OpenSSH for 2FA & Obsidian Git)

When GitHub 2FA is enabled, HTTPS password pushes fail. Using **OpenSSH + GitHub CLI (`gh`)** solves this cleanly:

1. **Install Git, OpenSSH, and `gh` (Fedora Linux example):**
   ```bash
   sudo dnf install -y git gh openssh
   ```
2. **Authenticate and upload an SSH key automatically:**
   ```bash
   gh auth login
   ```
   Choose **GitHub.com → SSH → Generate a new SSH key (or select existing) → Login with a web browser**.
3. **Clone your private vault:**
   ```bash
   git clone git@github.com:<your-username>/obsidian-brain.git ~/Obsidian/obsidian-brain
   ```
4. **Open in Obsidian & install `Obsidian Git`:**
   * Go to **Settings → Community Plugins** and install **Obsidian Git**.
   * Recommended settings:
     * **Auto backup interval (minutes):** `5` or `10`
     * **Auto pull interval (minutes):** `5`
     * **Pull updates on startup:** Enabled
     * **Disable push:** Disabled

### Step 3: Android Setup With `GitSync`

On Android, the dedicated **GitSync** app is far more reliable than running Git inside Obsidian Mobile:

1. Install **GitSync** and **Obsidian** on Android.
2. Connect GitSync to GitHub (via OAuth, Fine-Grained PAT scoped only to this repo, or SSH key).
3. Clone your private repo to a clean folder (e.g., `Documents/obsidian-brain`).
4. Enable **Auto Sync** in GitSync settings.
5. Open **Obsidian Mobile → Open folder as vault** and pick `Documents/obsidian-brain`.

---

## 3. The `AI-Brain/` Orchestrator Skeleton

Keep your personal notes separate from the shared AI workspace:

```text
obsidian-brain/
├── Personal/            # Your private notes (AI never touches unless asked)
└── AI-Brain/            # Shared memory for all AI sessions & agents
    ├── README.md        # Folder map & core rules
    ├── 00-Status.md     # Current state & top priority
    ├── 01-Tasks.md      # Backlog, in-progress, and done items
    ├── 02-Rules.md      # Shared working protocol for every AI session
    ├── 03-Decisions.md  # Why key architectural decisions were made
    └── Projects/        # One-page status notes per project
```

* **Start of a chat:** Ask your AI to read `AI-Brain/00-Status.md`, `01-Tasks.md`, and `02-Rules.md` via GitHub MCP.
* **End of a chat:** Have the AI update `00-Status.md` and `01-Tasks.md` so the next session picks up with zero context loss.

---

## 4. Eye-Friendly AMOLED Theme (Synced to Mobile)

Grab the ready-to-use CSS snippet at **[`templates/obsidian-amoled-theme.css`](../../templates/obsidian-amoled-theme.css)**:

1. Save it inside your vault at `.obsidian/snippets/haduva-amoled.css`.
2. In Obsidian, go to **Settings → Appearance → CSS Snippets**, refresh, and toggle **`haduva-amoled`** on.
3. Because `.obsidian/snippets/` syncs through GitHub, toggle the same snippet on Android for a full true-black AMOLED mobile UI.

---

## 5. Controlled PC Access & KDE Connect MCP Architecture

For coding projects, a Cloudflare GitHub MCP is enough. For daily personal PC tasks (checking disk hogs, converting media, sending files to your phone), avoid giving an AI unrestricted `bash` access. Instead, build a **scoped, allowlisted local MCP server** exposed through **Cloudflare Tunnel**:

```text
[Phone / AI Client]
        │  HTTPS + Bearer Token
        ▼
[Cloudflare Tunnel (cloudflared)]
        │  Localhost only (no open router ports)
        ▼
[Local Node.js MCP Server (127.0.0.1:8787)]
   ├── File Tools         → Restricted to $HOME; Trash (gio trash) instead of permanent delete
   ├── System Tools       → CPU/RAM/Disk overview, top processes, disk hogs, journalctl
   ├── Allowlisted CLI    → No shell (execFile); only approved binaries (ffmpeg, yt-dlp, pdftotext)
   └── KDE Connect Tools  → Send files/links/pings to paired phone & desktop notifications
```

### Core Security Rules
1. **Bind to `127.0.0.1` only:** Never expose the port directly on LAN/WAN; tunnel via `cloudflared` and require a strong Bearer token (`openssl rand -hex 32`).
2. **Trash, don't delete:** Route file removals through `gio trash` so mistakes are reversible.
3. **Protect sensitive paths:** Block `~/.ssh`, `~/.gnupg`, `.env`, and system directories at the server layer.
4. **No shell execution:** Use `execFile` with an explicit argument array and a strict binary allowlist to prevent shell injection.
5. **KDE Connect templates:** Wrap `kdeconnect-cli` (`--list-available`, `--share`, `--share-text`, `--ping-msg`) and `notify-send` as clean, typed MCP tools.
6. **Run as a user service:** Register a `~/.config/systemd/user/` unit (`systemctl --user enable --now`) so the bridge is available whenever your laptop is on and naturally offline when it's shut down.

---

## 🔗 Related Guides

* ☁️ [Cloudflare Workers Remote MCP Setup](cloudflare-mcp-setup.md)
* 🧠 [The Project Memory (`ARCHITECTURE.md`) Tactic](project-memory-tactic.md)
* 🎨 [Ready-to-Use AMOLED Obsidian Theme (`templates/obsidian-amoled-theme.css`)](../../templates/obsidian-amoled-theme.css)
