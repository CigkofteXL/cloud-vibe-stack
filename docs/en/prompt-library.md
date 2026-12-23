> 🇬🇧 **English** | 🇹🇷 [Türkçe](../prompt-kutuphanesi.md)

# 💬 Vibe Coding Prompt Library

When building apps with zero manual code, **clear, structured prompts** prevent 90% of build errors. Adapt these copy-paste templates for your own projects.

---

## 1. Start a New Mobile App From Scratch

```text
Use GitHub MCP to create a new private repo named "[app-name]".
We are building an Android app from scratch using Flutter.

App goal: [e.g., Offline daily habit and water tracker]
Core v1.0 features:
1. [Feature 1 - e.g., Set daily goals]
2. [Feature 2 - e.g., One-tap completion toggle]
3. [Feature 3 - e.g., Save data locally on the phone]

Design: Modern dark theme, clean typography, comfortable for one-handed use.
Rules:
- First outline the folder structure and architecture for my approval before creating files.
- Include `.github/workflows/build-apk.yml` so GitHub Actions builds the Android APK automatically.
- Write complete, compilable files with no placeholders.
```

---

## 2. Add a New Feature Safely (With a Branch & PR)

```text
Use GitHub MCP to read the relevant files in "[repo-name]".
Create a new branch named "feat-[feature-name]" from main.

On this branch, implement:
- [Describe the feature in bullet points]

When done, open a Pull Request into main and summarize which files changed.
```

---

## 3. Fix a GitHub Actions Build Error

When you see a red X in GitHub Actions, copy the error lines and send:

```text
GitHub Actions failed while building "[repo-name]" with this error:

[PASTE ERROR LOG HERE]

Use GitHub MCP to read the affected files, identify the root cause, and commit the fix directly.
Double-check imports and pubspec.yaml dependencies so the build passes cleanly.
```

---

## 4. UI / Layout Polish After Testing on Phone

```text
I tested the APK on my phone—it works, and I want these UI improvements:
1. Add more breathing room (padding) around cards on the home screen.
2. Make the bottom navigation icons slightly larger with a clearer active color.
3. Place the Add button as a fixed FloatingActionButton in the bottom-right corner.

Read the relevant screen file via GitHub MCP and apply these updates.
```

---

## 5. Hand Off to a Fresh Chat (Context Reset)

```text
Use GitHub MCP to read ARCHITECTURE.md, pubspec.yaml, and the root folder structure
of "[your-username]/[repo-name]".
Understand the project's current state and rules, give me a brief summary,
and then we'll build our next goal: [Next feature].
```

---

## 6. Build a Companion Website (Astro + Cloudflare Pages)

```text
Use GitHub MCP to create a new repo named "[site-name]".
Build a fast, dark-themed, SEO-friendly landing and download site using Astro.
Include a hero section, feature highlights, screenshots section, and a primary
"Download Android APK" button linked to our GitHub Releases latest APK.
Add a public/_redirects file so /download redirects to the latest APK cleanly.
```

---

[← Back to Main Guide](../../README.md)
