<p align="center">
  🇬🇧 <b>English</b> &nbsp;|&nbsp; 🇹🇷 <a href="README.tr.md">Türkçe</a>
</p>

<p align="center">
  <img src="assets/en/hero-banner.svg" alt="Cloud Vibe Stack — Zero-Code Cloud Ecosystem Guide" width="100%" />
</p>

> **Write zero manual code, skip heavy local SDK setups, and pay $0 in server bills**—combine AI, **your own Cloudflare Workers Remote MCP server**, **GitHub Actions**, and **Cloudflare Pages** to build, compile, and ship **Android apps (`.apk`), live websites, and a 24/7 Obsidian AI Brain** straight from your phone or browser.

**Cloud Vibe Stack** is a complete guide and starter kit for a **24/7 online cloud vibe-coding ecosystem** (like an always-online Claude Code workflow) that takes you from idea to installed Android APK, live website, synced Obsidian AI memory, and optional **safe local PC + KDE Connect MCP** at **$0/month server cost**.

---

## 📚 Guide Contents & Starter Kit

* [Why I Built This Guide](#-why-i-built-this-guide)
* [Why Build Your Own MCP Instead of Using a Store GitHub MCP?](#-why-build-your-own-mcp-instead-of-using-a-store-github-mcp)
* [How the Full Cloud Ecosystem Works](#-how-the-full-cloud-ecosystem-works)
* [Live Proof: Real Projects Built With This Stack](#-live-proof-real-projects-built-with-this-stack)
* [Step-by-Step Setup](#-step-by-step-ecosystem-setup)
* [Golden Tips](#-golden-tips-read-before-starting)

### 📦 Ready-to-Use Templates (Copy & Deploy)
* ☁️ **[Cloudflare Workers Remote GitHub MCP Template (`templates/cloudflare-mcp-worker/`)](templates/cloudflare-mcp-worker/README.en.md)** — Zero-dependency Worker you can deploy in 5 minutes for a 24/7 Remote MCP.
* 🤖 **[Android APK Cloud Build Workflow (`templates/build-apk.yml`)](templates/build-apk.yml)** — Compiles Flutter in the cloud and uploads a direct-download APK to GitHub Releases.
* 🖤 **[Haduva AMOLED Obsidian Theme & `.gitignore` Template (`templates/obsidian-amoled-theme/`)](templates/obsidian-amoled-theme/haduva-amoled.css)** — Eye-friendly `#000000` AMOLED CSS snippet and PC/Mobile conflict-free `.gitignore`.
* 💻 **[Safe Local PC & KDE Connect MCP Template (`templates/safe-local-pc-mcp/`)](templates/safe-local-pc-mcp/README.md)** — Zero-dependency Node.js local MCP server with `gio trash`, KDE Connect, and Hard-Deny protection.

### 📖 Deep-Dive Guides
* ☁️ **[Deploying GitHub MCP on Cloudflare Workers & Building Custom MCPs (`docs/en/cloudflare-mcp-setup.md`)](docs/en/cloudflare-mcp-setup.md)**
* 🧠 **[24/7 Obsidian + GitHub AI Brain (Orchestrator) & Android GitSync Guide (`docs/en/obsidian-ai-brain-guide.md`)](docs/en/obsidian-ai-brain-guide.md)** — Sync PC + Android + AI without Syncthing via OpenSSH/`gh` and AMOLED theme.
* 💻 **[Safe Local PC Access & KDE Connect MCP Guide (`docs/en/safe-local-pc-mcp-and-kde-connect.md`)](docs/en/safe-local-pc-mcp-and-kde-connect.md)** — Controlled PC & phone automation via Cloudflare Tunnel + allowlisted tools without raw shell access.
* 🌐 **[Full Cloud Ecosystem & $0 Hosting Tactics (`docs/en/ecosystem-and-hosting-tactics.md`)](docs/en/ecosystem-and-hosting-tactics.md)**
* 🔐 **[Android Fixed Keystore Guide (`docs/en/android-keystore-guide.md`)](docs/en/android-keystore-guide.md)** — Update your app without wiping user data.
* 🗂️ **[The Project Memory (`ARCHITECTURE.md`) Tactic (`docs/en/project-memory-tactic.md`)](docs/en/project-memory-tactic.md)** — Prevent AI amnesia and infinite loops.
* 💬 **[Copy-Paste Prompt Library (`docs/en/prompt-library.md`)](docs/en/prompt-library.md)**
* 🛠️ **[Troubleshooting & Common Fixes (`docs/en/troubleshooting.md`)](docs/en/troubleshooting.md)**

---

## 🎯 Why I Built This Guide

Turning an app idea into something real used to require a beefy PC, gigabytes of Android Studio installs, paid hosting, months of boilerplate learning, and endless build errors.

With the right cloud stack today, you can ship real, daily-driver Android apps and companion websites with **0 lines of manual coding**. This repo puts the entire end-to-end architecture, templates, and lessons learned in one place so anyone with an idea—and even just a phone—can start shipping.

---

## 🔓 Why Build Your Own MCP Instead of Using a Store GitHub MCP?

*"Pre-built GitHub MCPs already exist in web stores (like Gemini's web store)—why deploy our own Cloudflare Worker?"*

* **Reliability Issues in Pre-built Store MCPs:** In real-world use, pre-built store GitHub MCPs can hit version-conflict errors when updating files, return bloated or awkward tool responses, or drop connections mid-workflow.
* **Plain-Text Simplicity & Full Freedom:** With your own Cloudflare Worker MCP, the AI reads and writes pure **plain UTF-8 text**. Technical GitHub API requirements like Base64 encoding and fetching the current file's version hash (SHA) happen automatically in the background. You also expose only the 7–8 clean tools you actually use instead of 40+ noisy schemas—keeping the AI faster and sharper.
* **Not Limited to GitHub:** Once you learn this Worker pattern, you can build **any custom MCP you want**—Discord/Telegram release bots, your own REST API tools, Cloudflare DNS/Pages managers, or a safe allowlisted Local PC MCP server.

> 👉 Deploy your own Remote MCP in 5 minutes: **[Cloudflare MCP Setup](docs/en/cloudflare-mcp-setup.md)** & **[Starter Worker Template](templates/cloudflare-mcp-worker/README.en.md)**

---

## 🧩 How the Full Cloud Ecosystem Works

Not just a single APK—**mobile app + companion website + automated release hosting** working together:

<p align="center">
  <img src="assets/en/ecosystem-architecture.svg" alt="Full Cloud Vibe Coding Ecosystem" width="100%" />
</p>

### Who Does What?

| Component | Role | Cost |
| :--- | :--- | :--- |
| **You (Phone / Browser)** | Product director — describe features, review, and test live builds | Free |
| **AI Assistant** | Developer — reads files, writes code, fixes build errors | Depends on your AI plan |
| **Cloudflare Workers (Remote MCP)** | 24/7 cloud bridge — connects AI to GitHub & custom APIs even with your PC off | **$0** (100k free requests/day) |
| **GitHub Repos** | Central hub — stores mobile app, website code, and your Obsidian AI Brain vault | **$0** (Unlimited public/private repos) |
| **GitHub Actions + Releases** | Mobile factory — builds Flutter APKs in the cloud and hosts up to 2 GB/file | **$0** |
| **Cloudflare Pages** | Web factory & hosting — auto-builds Astro/React/HTML with unlimited bandwidth | **$0** (Optional annual custom domain) |

---

## 🏆 Live Proof: Real Projects Built With This Stack

This isn't theory—it's the exact workflow behind real, live projects:

* **Mobile App (`CigkofteXL/get-the-discipline`):** An open-source Flutter Android app built with zero manual coding using AI + GitHub MCP + GitHub Actions, signed with a fixed Keystore and distributed directly via GitHub Releases.
* **Companion Website (`CigkofteXL/haduva.tr`):** Built from scratch with Astro via the same AI + GitHub MCP workflow, hosted for free on Cloudflare Pages, with download buttons wired directly to the latest GitHub Release APK.

---

## 🚀 Step-by-Step Ecosystem Setup

### Step 1: Create a GitHub Account & Personal Access Token (PAT)
1. Create a free GitHub account.
2. Click your profile picture → **Settings** → **Developer settings** (bottom left).
3. Go to **Personal access tokens → Tokens (classic) → Generate new token (classic)**.
4. Check both **`repo`** and **`workflow`** scopes.
5. Copy the generated token immediately and store it safely. *(Never commit or share your token!)*

### Step 2: Deploy Your Own GitHub MCP on Cloudflare Workers (5 Minutes)
1. Create a free **Cloudflare** account.
2. Paste [`templates/cloudflare-mcp-worker/index.js`](templates/cloudflare-mcp-worker/index.js) into a new Cloudflare Worker and click **Deploy**.
3. Under **Settings → Variables and Secrets**, add `GITHUB_TOKEN` and your own secret `MCP_AUTH_KEY` as **Secrets**.
4. Connect your `.workers.dev` URL and Bearer key in your AI client's Remote MCP settings.

### Step 3: Kick Off Your First App or Website
Avoid one-line mega-prompts like *"build me Instagram."* Work in **small, clear milestones**. Grab ready-to-use templates from the **[Prompt Library](docs/en/prompt-library.md)**.

### Step 4: Cloud APK Builds Without a PC (GitHub Actions + Releases)
1. Add [`templates/build-apk.yml`](templates/build-apk.yml) to your app repo at `.github/workflows/build-apk.yml`.
2. In Repo **Settings → Actions → General → Workflow permissions**, enable **Read and write permissions** and save.
3. Every push to `main` builds a fresh APK in ~3–5 minutes and publishes it under **Releases**—tap to download and install straight on Android.
4. Set up a fixed signing key once via the **[Android Keystore Guide](docs/en/android-keystore-guide.md)** so updates never wipe your app data.

### Step 5: $0 Website Hosting & Auto-Deploys (Cloudflare Pages)
1. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git** and pick your website repo.
2. Select your framework (e.g., **Astro**) and click **Save and Deploy**.
3. Every commit your AI pushes goes live automatically in ~1 minute.
4. Link your site's **"Download"** button to GitHub Releases using `_redirects`. *(See all tactics in **[Ecosystem & $0 Hosting Tactics](docs/en/ecosystem-and-hosting-tactics.md)**)*

### Step 6: Safe Iterations With Branches & Pull Requests

<p align="center">
  <img src="assets/en/branch-workflow.svg" alt="Safe Development: Branch and Pull Request Workflow" width="100%" />
</p>

* **Mobile apps:** AI codes on a feature branch → opens a PR → merge triggers a new APK build.
* **Websites (Cloudflare Pages):** AI codes on a feature branch → Cloudflare automatically generates a **live preview URL** → inspect the live design before merging into `main`.

### Step 7: 24/7 Obsidian + GitHub AI Brain (Orchestrator)
Keep shared project memory, tasks, and architecture decisions synced across **PC + Android Phone + AI** at $0 cost by following the **[Obsidian + GitHub AI Brain Guide](docs/en/obsidian-ai-brain-guide.md)**.

### Step 8 (Optional): Safe Local PC & KDE Connect MCP
Want controlled AI access to local files or instant phone file/link sharing via KDE Connect when your PC is on? Follow the **[Safe Local PC & KDE Connect MCP Guide](docs/en/safe-local-pc-mcp-and-kde-connect.md)**.

---

## 💡 Golden Tips (Read Before Starting)

1. **Maintain `ARCHITECTURE.md` & Reset Chats Early:** Long threads fill up context and cause AI loops. After each milestone, update `ARCHITECTURE.md` and continue in a fresh chat. *(Details: [Project Memory Tactic](docs/en/project-memory-tactic.md))*
2. **Ship One Feature at a Time:** Ask for 1 feature → build → test on phone → approve → move to the next.
3. **Don't Fear Red X Build Errors:** Copy the error log from GitHub Actions or Cloudflare Pages and paste it to your AI—it usually fixes it on the first try.
4. **Keep APKs Out of Your Website Repo:** Cloudflare Pages has a 25 MB per-file limit; host APKs on **GitHub Releases** (up to 2 GB/file free) and link to them from your site.
5. **No PC Required:** You can run the entire loop—prompting, merging PRs, and installing APKs—purely from your phone.

---

## 🤝 Contributing

Want to share your own hosting tactics, custom Cloudflare MCP templates, or battle-tested prompts? Open an **Issue** or **Pull Request** anytime.

**Stop waiting—start shipping your own cloud ecosystem with zero manual code and $0 server bills!** 🚀
