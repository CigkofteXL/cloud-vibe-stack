> 🇬🇧 **English** | 🇹🇷 [Türkçe](../proje-hafizasi-takigi.md)

# 🧠 The Project Memory (`ARCHITECTURE.md`) Tactic — Prevent AI Loops & Amnesia

When building a real app or website with zero manual code, the biggest bottleneck isn't writing code—it's **context window bloat**.

After 40–50 messages in a single chat:
* The AI starts forgetting your early design rules,
* Fixing one bug accidentally breaks another screen,
* The model gets stuck in repetitive **loops**.

The cleanest solution is keeping a short **AI memory file** (`ARCHITECTURE.md` or `STATUS.md`) in the root of every repo.

---

## 📋 What Is `ARCHITECTURE.md`?

It is a single-page x-ray of your project. Instead of forcing a fresh AI chat to read 30 source files, you have it read **just `ARCHITECTURE.md` first** so it understands the entire project in seconds.

### Example `ARCHITECTURE.md` Template

```markdown
# Project Architecture & Memory

## Goal
Offline-first, dark-themed daily habit tracker Android app (Flutter).

## Folder Structure
- `lib/main.dart` — App entry point & theme config
- `lib/models/habit.dart` — Habit data model
- `lib/services/storage_service.dart` — Local JSON/SharedPreferences persistence
- `lib/screens/home_screen.dart` — Main screen & daily checklist
- `lib/screens/stats_screen.dart` — Weekly analytics view

## Non-Negotiable Rules
- Package ID (`com.example.myapp`) must NEVER change.
- No external backend or login screen; all data stays local on device.
- Primary accent color: `#10B981` (Emerald), background: `#030806`.

## Current Status (v1.2)
- [x] Add, edit, delete, and complete habits
- [x] Local persistence
- [x] Automated Release APK via GitHub Actions
- [ ] Reminder notifications (Next up)
- [ ] JSON backup export & import
```

---

## 🔄 How to Use This Workflow

### 1. Sync After Every Milestone
Once a feature is tested and working, send one final prompt in that chat:
```text
Everything works great. Update ARCHITECTURE.md in the repo with the files we
just added and mark this feature as completed.
```

### 2. Hand Off Cleanly to a New Chat
As soon as a chat feels slow or repetitive, open a **brand-new chat** and write:
```text
Use GitHub MCP to read ARCHITECTURE.md in "[your-username]/[repo-name]".
Understand the current state and rules. Our next goal is: "Add reminder notifications."
Read only the relevant files first and propose a brief plan.
```

### 3. Why It Works So Well
* **Faster:** AI doesn't waste calls reading unrelated files.
* **Zero Drift:** Package IDs, color palettes, and core constraints stay intact across chats.
* **Zero Loops:** A fresh context window produces much cleaner code than fighting a cluttered 60-message thread.

---

[← Back to Main Guide](../../README.md) | [Prompt Library →](./prompt-library.md)
