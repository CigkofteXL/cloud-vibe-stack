> 🇬🇧 **English** | 🇹🇷 [Türkçe](../android-keystore-rehberi.md)

# 🔐 Android Fixed Keystore Guide — Update Without Losing Data

You built your first APK with GitHub Actions, installed it on your phone, and saved your real data inside it. The next day, you add a new feature, download the new APK, and Android says: **"App not installed as package conflicts with an existing package."**

## 🤔 Why Does This Happen?

Android requires every update of an app to be signed with the **exact same digital signature (keystore)**. Without a fixed keystore configured in GitHub Actions, each build can end up with a different temporary debug signature—forcing you to uninstall the old app (wiping your data) before installing the new one.

The fix: create your own keystore **once** and store it safely in GitHub Actions Secrets.

---

## 🛠️ Step 1: Generate a Keystore File

On any machine with Java installed (or inside a GitHub Codespace terminal), run:

```bash
keytool -genkey -v \
  -keystore upload-keystore.jks \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000 \
  -alias my-app-key
```

Enter a strong password, fill in the basic prompts, confirm with `yes`, and keep `upload-keystore.jks` backed up safely.

> **⚠️ Warning:** Never commit `upload-keystore.jks` into your GitHub repository!

---

## 🔄 Step 2: Convert the Keystore to Base64

GitHub Secrets accept text strings only, so convert `.jks` to a single-line Base64 string:

* **Linux:**
  ```bash
  base64 -w 0 upload-keystore.jks > keystore.b64.txt
  ```
* **macOS:**
  ```bash
  base64 -i upload-keystore.jks | tr -d '\n' > keystore.b64.txt
  ```
* **Windows (PowerShell):**
  ```powershell
  [Convert]::ToBase64String([IO.File]::ReadAllBytes("upload-keystore.jks")) | Out-File -NoNewline keystore.b64.txt
  ```

Copy the contents of `keystore.b64.txt` (then delete the temporary `.txt` file).

---

## 🔒 Step 3: Add to GitHub Secrets

1. Open your app's GitHub repo → **Settings → Secrets and variables → Actions**.
2. Click **New repository secret** and add these 4 secrets:

| Secret Name | Value |
| :--- | :--- |
| `KEYSTORE_BASE64` | Full Base64 text from Step 2 |
| `KEYSTORE_PASSWORD` | Your keystore password from Step 1 |
| `KEY_ALIAS` | The `-alias` you chose (e.g., `my-app-key`) |
| `KEY_PASSWORD` | Your key password (usually same as keystore password) |

---

## ⚙️ Step 4: Wire It Into Your Workflow

Simply tell your AI via MCP:

```text
Update .github/workflows/build-apk.yml to decode KEYSTORE_BASE64 into
android/app/upload-keystore.jks and generate android/key.properties using
KEYSTORE_PASSWORD, KEY_ALIAS, and KEY_PASSWORD. Also verify that
android/app/build.gradle(.kts) reads release signing from key.properties.
```

From now on, every new APK installs smoothly right on top of the previous version while preserving all user data.

---

[← Back to Main Guide](../../README.md) | [Troubleshooting →](./troubleshooting.md)
