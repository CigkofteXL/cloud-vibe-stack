# 🧠 24/7 Obsidian + GitHub AI Brain (Orchestrator) Setup Guide

Sync **PC + Android Phone + AI (Cloudflare GitHub MCP)** 24/7 at **$0 cost** using a single **private GitHub repository**—without Syncthing or paid Obsidian Sync.

---

## 🎯 Why GitHub + Obsidian Instead of Syncthing?

| Feature | Syncthing | GitHub + Obsidian + GitHub MCP |
| :--- | :--- | :--- |
| **Sync While PC Is Off** | ❌ Both devices must be online together | ✅ GitHub is 24/7 online; phone syncs anytime |
| **AI Read/Write Access** | ❌ AI cannot reach local files | ✅ AI reads & updates notes via Cloudflare GitHub MCP |
| **Version History / Rollback** | ❌ Limited | ✅ Full Git commit history with instant rollback |
| **Cost** | Free | **$0** (Unlimited GitHub private repos) |

---

## 🧩 How the Architecture Works

1. **Central Hub (Private GitHub Repo):** Your Obsidian vault, CSS snippets, and AI brain files live in a private repo (e.g. `obsidian-brain`).
2. **PC (Obsidian Git + OpenSSH):** The **Obsidian Git** plugin automatically pulls and pushes changes in the background.
3. **Android Phone (GitSync + Obsidian):** The **GitSync** app syncs the repo to a local folder, which Android Obsidian opens as a vault.
4. **AI Assistant (Gemini + Cloudflare GitHub MCP):** Even when your PC is powered off, your AI reads tasks, decisions, and project states from the repo and updates them directly.

---

## 🚀 Step-by-Step Setup

### Step 1: Create the Private Repo & Conflict-Free `.gitignore`

1. Create a **Private** repository on GitHub (e.g. `obsidian-brain`).
2. Add this `.gitignore` at the repository root to prevent desktop/mobile UI conflicts *(ready template: [`templates/obsidian-amoled-theme/.gitignore`](../../templates/obsidian-amoled-theme/.gitignore))*:

```gitignore
# Obsidian UI and cache files (prevents merge conflicts)
.obsidian/workspace.json
.obsidian/workspace-mobile.json
.obsidian/cache
.trash/

# Legacy Syncthing folders (if migrating)
.stfolder/
.stignore
```

> **Why this matters:** `workspace.json` changes every time you switch tabs. Ignoring it prevents constant merge conflicts between PC and mobile.

---

### Step 2: PC Setup (Git + OpenSSH + Obsidian Git — No 2FA Errors)

Since GitHub no longer accepts classic HTTPS passwords, using **GitHub CLI (`gh`) + OpenSSH** is the cleanest way to avoid 2FA authentication errors.

1. **Install Git & GitHub CLI** (Fedora example; use `apt` on Ubuntu or `winget` on Windows):
   ```bash
   sudo dnf install git gh openssh-clients
   ```
2. **Authenticate over SSH:**
   ```bash
   gh auth login
   ```
   * *What account?* → `GitHub.com`
   * *Preferred protocol?* → Choose **`SSH`**
   * *Generate a new SSH key?* → `Yes` (automatically creates and uploads your OpenSSH key)
   * *Authenticate via browser* → Enter the one-time code in your browser.
3. **Clone your vault repo:**
   ```bash
   git clone git@github.com:YOUR_USERNAME/obsidian-brain.git ~/Obsidian/obsidian-brain
   ```
4. **Open in Obsidian & configure Obsidian Git:**
   * Open Obsidian → **Open folder as vault** → select `~/Obsidian/obsidian-brain`.
   * **Settings → Community plugins** → disable Restricted mode → **Browse** → install & enable **`Git`** (Obsidian Git).
   * Recommended settings:
     * *Auto commit-and-sync interval (minutes):* `5` (or `10`)
     * *Auto pull on startup:* `On`

---

### Step 3: Android Setup (GitSync + Obsidian)

The Obsidian Git plugin on mobile can be slow or unstable due to mobile Git limitations. Using **GitSync** is much faster and more reliable:

1. Install **GitSync** on Android (Play Store / F-Droid / GitHub Releases).
2. Sign in with GitHub via OAuth inside GitSync.
3. Clone `obsidian-brain` into a clean local folder (e.g. `Documents/obsidian-brain`).
4. Enable **Auto-sync** and app open/close triggers (pull when Obsidian opens, push when it closes).
5. Open Android **Obsidian** → **Open folder as vault** → select `Documents/obsidian-brain`.

---

### Step 4: Build the AI Brain (Orchestrator) Skeleton

Split your vault into **two clear zones** so multiple AI chats/agents share memory without touching your private notes:

```text
obsidian-brain/
├── Personal/            # Your private notes (AI never touches this)
└── AI-Brain/            # Shared workspace for AI orchestrator/workers
    ├── README.md        # Quick index & core rules
    ├── 00-Status.md     # Current stage & top priorities
    ├── 01-Tasks.md      # Active, backlog, and completed tasks
    ├── 02-Rules.md      # Shared workflow rules for every AI chat
    ├── 03-Decisions.md  # Key architecture decisions & rationale
    └── Projects/        # Short per-project status notes
```

---

### Step 5: Sync the Eye-Friendly AMOLED Theme Across PC & Android

Placing CSS snippets inside `.obsidian/snippets/` automatically syncs your custom theme to both PC and phone via Git:

1. Grab the ready snippet: [`templates/obsidian-amoled-theme/haduva-amoled.css`](../../templates/obsidian-amoled-theme/haduva-amoled.css)
2. Save it to `.obsidian/snippets/haduva-amoled.css` inside your vault.
3. Enable `haduva-amoled` once under **Settings → Appearance → CSS snippets** on both PC and mobile.

---

### Step 6: Connect Your AI (Gemini + GitHub MCP)

If you already deployed the [Cloudflare Workers Remote GitHub MCP](cloudflare-mcp-setup.md), no extra setup is required—your `repo`-scoped GitHub token already accesses your private vault.

Start any fresh chat with:

```text
Read `AI-Brain/00-Status.md` and `AI-Brain/01-Tasks.md` from `YOUR_USERNAME/obsidian-brain`. Let's continue from where we left off, and update both files when we finish.
```

---

## 💻 Bonus: Controlled Local PC Access

For coding and notes, **GitHub MCP** alone is enough and runs 24/7 even with your PC off. If you ever want AI access to your local machine while it's on:

* Avoid exposing raw unrestricted shell execution. Instead, expose **allowlisted, safe template tools** (read/move/trash via `gio trash`, system health overview, and **KDE Connect** templates to push files or notifications straight to your phone).

---

## 🛠️ Troubleshooting

* **2FA / Authentication failed on PC:** Verify you are using SSH (`git@github.com:...`) via `git remote -v`. Switch with `git remote set-url origin git@github.com:YOUR_USERNAME/obsidian-brain.git`.
* **Workspace merge conflicts:** Ensure `.obsidian/workspace.json` and `.obsidian/workspace-mobile.json` are in `.gitignore`. If already tracked, untrack them with `git rm --cached .obsidian/workspace.json`.
* **CSS snippet not showing on mobile:** Pull via GitSync, then tap the refresh icon (🔄) next to **CSS snippets** in Obsidian mobile settings.
