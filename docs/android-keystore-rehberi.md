# 🔐 Android Sabit İmza (Keystore) Rehberi — Güncellemede Veriler Silinmesin!

GitHub Actions ile ilk APK'nı derleyip telefonuna kurdun, içine verilerini girdin. Ertesi gün uygulamaya yeni bir özellik ekledin, yeni APK'yı indirdin ve kurmaya çalıştın... Ama Android sana **"Uygulama yüklenemedi / Paket mevcut paketle çakışıyor"** dedi!

## 🤔 Bu Neden Oluyor?

Android güvenlik sistemi, her uygulamanın dijital bir imzası (keystore) olmasını ister. Eğer GitHub Actions'a kendi sabit imzanı vermezsen, her derlemede yeni bir geçici debug imzası üretilebilir. İmzalar uyuşmadığı için Android, eski uygulamayı silmeden yenisini üstüne kurmana izin vermez — eskiyi silersen de **uygulamadaki tüm verilerin gider**.

Çözüm: **Bir kereye mahsus** kendi sabit Keystore dosyanı oluşturup GitHub'ın şifreli kasasına (Secrets) eklemek.

---

## 🛠️ Adım 1: Keystore Dosyası Oluşturma

Java kurulu herhangi bir bilgisayarda (Linux, Windows, macOS — veya GitHub Codespaces terminalinde) şu komutu çalıştır:

```bash
keytool -genkey -v \
  -keystore upload-keystore.jks \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000 \
  -alias uygulama-key
```

Komut senden:
1. Bir **keystore şifresi** (güçlü bir şifre belirle ve not et),
2. Ad, şehir gibi temel bilgiler (örneğin kendi adın veya stüdyo adın),
3. Onay (`yes`) isteyecek ve klasörde `upload-keystore.jks` dosyasını oluşturacaktır.

> **⚠️ Çok Önemli:** `upload-keystore.jks` dosyasını ve şifresini güvenli bir yerde yedekle. Asla GitHub reposunun içine commit etme!

---

## 🔄 Adım 2: Dosyayı Base64 Metnine Çevirme

GitHub Secrets sadece metin kabul ettiği için `.jks` dosyasını tek satırlık Base64 metnine çevirmen gerekir:

* **Linux / macOS:**
  ```bash
  base64 -w 0 upload-keystore.jks > keystore.b64.txt
  ```
  *(macOS'ta `-w 0` yerine `base64 -i upload-keystore.jks | tr -d '\n' > keystore.b64.txt` kullan.)*

* **Windows (PowerShell):**
  ```powershell
  [Convert]::ToBase64String([IO.File]::ReadAllBytes("upload-keystore.jks")) | Out-File -NoNewline keystore.b64.txt
  ```

Oluşan `keystore.b64.txt` dosyasının içindeki tüm metni kopyala (işin bitince bu geçici metin dosyasını silebilirsin).

---

## 🔒 Adım 3: GitHub Secrets'a Ekleme

1. Uygulamanın GitHub reposuna gir → **Settings** → sol menüde **Secrets and variables** → **Actions**.
2. **New repository secret** butonuna tıklayıp şu 4 değeri sırayla ekle:

| Secret Adı | İçine Ne Yazılacak? |
| :--- | :--- |
| `KEYSTORE_BASE64` | Adım 2'de kopyaladığın Base64 metninin tamamı |
| `KEYSTORE_PASSWORD` | Adım 1'de belirlediğin keystore şifresi |
| `KEY_ALIAS` | Adım 1'deki `-alias` değeri (örnekte: `uygulama-key`) |
| `KEY_PASSWORD` | Anahtar şifresi (genellikle keystore şifresiyle aynıdır) |

---

## ⚙️ Adım 4: Workflow Dosyasında Kullanma

Yapay zekaya MCP üzerinden şunu söylemen yeterli:

```text
GitHub Actions build-apk.yml dosyasına KEYSTORE_BASE64, KEYSTORE_PASSWORD, KEY_ALIAS
ve KEY_PASSWORD secretlerini okuyup android/app/upload-keystore.jks ve android/key.properties
oluşturan imzalama adımını ekle. Ayrıca android/app/build.gradle(.kts) dosyasında
release imzasının key.properties dosyasından okunduğunu doğrula.
```

Artık her yeni APK güncellemesi **eski sürümün üzerine sorunsuz kurulur ve uygulama içindeki verilerin korunur**.

---

[← Ana Rehbere Dön](../README.md) | [Sorun Giderme →](./sorun-giderme.md)
