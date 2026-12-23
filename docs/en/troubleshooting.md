> 🇬🇧 **English** | 🇹🇷 [Türkçe](../sorun-giderme.md)

# 🛠️ Troubleshooting (Common Issues & Fixes)

The most common snags when building mobile apps and websites in the cloud—and how to solve them fast.

---

## 1. GitHub Actions Shows a Red X (Build Failed)

**Why it happens:**
AI occasionally leaves a missing import, references a package not yet in `pubspec.yaml`, or uses a deprecated Flutter widget property.

**Fix:**
1. Open your repo → **Actions** → click the failed run → open the `build-apk` job.
2. Copy the `Error:` or `FAILURE:` lines (plus 10–15 lines of surrounding context).
3. Paste the log straight into your AI chat and ask it to inspect the file and commit the fix.

---

## 2. Android Says "App Not Installed / Package Conflicts"

**Why it happens:**
If GitHub Actions isn't signing builds with a fixed keystore, Android sees the new APK as signed by a different key and refuses to install over the existing app.

**Fix:**
* **Quick temporary fix:** Uninstall the old version first, then install the new APK. *(Warning: wipes local app data.)*
* **Permanent fix:** Set up a fixed keystore once in GitHub Secrets. See the **[Android Keystore Guide](./android-keystore-guide.md)**.

---

## 3. MCP Returns `403 Forbidden` or Cannot Write Workflow Files

**Why it happens:**
Your GitHub Personal Access Token (PAT) is missing required permissions.

**Fix:**
* For **classic tokens**, make sure both **`repo`** and **`workflow`** are checked.
* For **fine-grained tokens**, enable **Contents (Read & write)**, **Pull requests (Read & write)**, and **Workflows (Read & write)**.

---

## 4. Releases Page Is Empty or Workflow Lacks Permission

**Why it happens:**
GitHub Actions needs write permission to create tags and publish Releases.

**Fix:**
1. Go to Repo → **Settings → Actions → General**.
2. Under **Workflow permissions**, select **Read and write permissions** and click **Save**.
3. Ensure `permissions: contents: write` exists in `.github/workflows/build-apk.yml`.

---

## 5. Android Blocks APK Install ("Install Unknown Apps")

**Why it happens:**
Because you downloaded the APK directly from GitHub instead of the Play Store, Android asks for permission once.

**Fix:**
Tap **Settings** on the prompt → toggle **Allow from this source** for your browser or Files app → go back and finish installing.

---

## 6. AI Keeps Repeating the Same Mistake (Stuck in a Loop)

**Why it happens:**
Long chat threads fill up the model's context window with failed attempts.

**Fix:**
Stop fighting that thread. Open a **fresh chat** and use the **[Project Memory (`ARCHITECTURE.md`) Tactic](./project-memory-tactic.md)** to resume cleanly.

---

[← Back to Main Guide](../../README.md)
