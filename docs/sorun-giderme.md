# 🛠️ Sorun Giderme (Sık Karşılaşılan Hatalar ve Çözümleri)

Sıfır kodla mobil uygulama geliştirirken karşılaşabileceğin en yaygın sorunları ve net çözümlerini aşağıda topladık.

---

## 1. GitHub Actions Kırmızı Çarpı (Derleme Hatası) Veriyor

**Neden olur?**
Yapay zeka bazen eksik bir import bırakabilir, `pubspec.yaml` içinde olmayan bir paketi çağırabilir veya yeni Flutter sürümünde değişen bir widget parametresi kullanabilir.

**Çözüm:**
1. GitHub reponda **Actions** sekmesine gir → kırmızı çarpılı işleme tıkla → `build-apk` adımını aç.
2. Kırmızı renkle yazan `Error:` veya `FAILURE:` satırlarını (üstten ve alttan 10-15 satırla birlikte) kopyala.
3. Kopyaladığın logu doğrudan yapay zekaya yapıştırıp *"Bu hatayı ilgili dosyayı okuyarak düzelt"* de.

---

## 2. Telefonda "Uygulama Yüklenemedi" veya "Paket Çakışıyor" Hatası

**Neden olur?**
Her derlemede sabit bir imza anahtarı (keystore) kullanılmıyorsa, yeni APK farklı bir geçici imza ile üretilebilir. Android, farklı imzalı yeni sürümü eskisinin üstüne kurmaya izin vermez.

**Çözüm:**
* **Hızlı geçici çözüm:** Eski sürümü telefondan kaldırıp yeni APK'yı kur. *(Dikkat: Uygulama içindeki veriler silinir.)*
* **Kalıcı profesyonel çözüm:** Bir kez kendi Android Keystore dosyanı oluşturup GitHub Repo → **Settings → Secrets and variables → Actions** kısmına ekle (`KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`). Böylece her güncelleme verilerini kaybetmeden eskisinin üstüne kurulur.

---

## 3. MCP "403 Forbidden" veya "Workflow Dosyası Yazılamadı" Hatası Veriyor

**Neden olur?**
Oluşturduğun GitHub Personal Access Token (PAT) içinde gerekli izinler eksiktir.

**Çözüm:**
* Classic token kullanıyorsan hem **`repo`** hem de **`workflow`** kutucuklarının işaretli olduğundan emin ol.
* Fine-grained token kullanıyorsan **Contents (Read and write)**, **Pull requests (Read and write)** ve **Workflows (Read and write)** izinlerini aç.

---

## 4. Releases Sayfası Boş veya İzin Hatası Veriyor

**Neden olur?**
GitHub Actions'ın Releases oluşturabilmesi için repo ayarlarından yazma iznine sahip olması gerekir.

**Çözüm:**
1. Repo → **Settings** → **Actions** → **General** sayfasına git.
2. En alttaki **Workflow permissions** bölümünde **Read and write permissions** seçeneğini işaretle ve **Save** de.
3. Ayrıca `build-apk.yml` içinde `permissions: contents: write` satırının bulunduğundan emin ol.

---

## 5. Android Telefona APK Kurarken "Bilinmeyen Uygulamaları Yükle" Uyarısı

**Neden olur?**
APK dosyasını Google Play Store yerine doğrudan GitHub'dan indirdiğin için Android güvenlik uyarısı gösterir.

**Çözüm:**
Uyarı ekranında **Ayarlar**'a dokun → indirdiğin tarayıcı (Chrome vb.) veya Dosyalar uygulaması için **Bu kaynaktan izin ver** seçeneğini aç → geri dönüp kurulumu tamamla.

---

## 6. Yapay Zeka Aynı Hatayı Tekrar Ediyor / Döngüye Giriyor

**Neden olur?**
Sohbet penceresi çok uzadığında modelin bağlamı (context) şişer ve eski hatalı kod parçalarına takılı kalabilir.

**Çözüm:**
O sohbeti zorlamayı bırak. **Yepyeni bir sohbet aç** ve [Prompt Kütüphanesi](./prompt-kutuphanesi.md) içindeki *"Yeni Sohbete Geçerken Projeyi Devraldırma"* promptuyla temiz bir başlangıç yap.

---

[← Ana Rehbere Dön](../README.md)
