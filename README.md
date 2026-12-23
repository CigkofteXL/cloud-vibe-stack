<p align="center">
  <img src="assets/hero-banner.svg" alt="Sıfır Kod ile Mobil Vibe Coding Rehberi" width="100%" />
</p>

> **Hiç kod yazmadan, hatta güçlü bir bilgisayara ya da Android Studio kurulumuna bile ihtiyaç duymadan**, sadece yapay zeka (AI) ve **GitHub MCP** kullanarak kendi Android uygulamanı geliştirip telefonuna kurabilirsin.

Bu rehber; bir nevi **online Claude Code** ve **mobil vibe coding** mantığıyla, sıfırdan gerçek bir mobil uygulama üretme, GitHub üzerinde yönetme ve bulutta derleyip (`.apk`) canlı olarak telefonunda test etme sürecini en başından sonuna kadar anlatır.

---

## 📚 Rehber İçeriği

* [Neden Bu Rehberi Hazırladım?](#-neden-bu-rehberi-hazırladım)
* [Sistem Nasıl Çalışıyor? (Görsel Akış)](#-sistem-nasıl-çalışıyor-görsel-akış)
* [Neler Gerekiyor?](#-neler-gerekiyor)
* [Adım 1: GitHub Hesabı ve Token (PAT) Alma](#adım-1-github-hesabı-ve-personal-access-token-pat-alma)
* [Adım 2: Yapay Zekaya GitHub MCP Bağlama](#adım-2-yapay-zekaya-github-mcp-bağlama)
* [Adım 3: İlk Uygulamayı Yapay Zekaya Başlatma](#adım-3-ilk-uygulamayı-yapay-zekaya-başlatma)
* [Adım 4: Bilgisayarsız Bulut Derleme (GitHub Actions ile APK)](#adım-4-bilgisayarsız-bulut-derleme-github-actions-ile-apk)
* [Adım 5: Güvenli Geliştirme (Branch ve Pull Request)](#adım-5-güvenli-geliştirme-branch-ve-pull-request)
* [Adım 6: Vibe Coding Döngüsü (Test Et → Geliştir)](#adım-6-vibe-coding-döngüsü-test-et--geliştir)
* [Altın İpuçları](#-altın-ipuçları-bunu-bilmeyen-yarı-yolda-kalır)
* **Ek Kaynaklar:**
  * 📄 [Hazır APK Derleme Dosyası (`templates/build-apk.yml`)](templates/build-apk.yml)
  * 💬 [Kopyala-Yapıştır Prompt Kütüphanesi (`docs/prompt-kutuphanesi.md`)](docs/prompt-kutuphanesi.md)
  * 🛠️ [Sorun Giderme ve Hata Çözümleri (`docs/sorun-giderme.md`)](docs/sorun-giderme.md)

---

## 🎯 Neden Bu Rehberi Hazırladım?

Eskiden aklında bir mobil uygulama fikri olduğunda önünde dev duvarlar vardı: güçlü bir bilgisayar, gigabaytlarca Android Studio kurulumu, aylarca süren kodlama dersleri ve bitmeyen derleme hataları.

Bugün ise doğru iş akışıyla **0 satır kod yazarak** çalışan, günlük hayatta gerçekten kullanabileceğin mobil uygulamalar üretmek mümkün. *(Bu yöntemle geliştirilip aktif olarak kullanılan gerçek bir örnek için profilimdeki `CigkofteXL/get-the-discipline` reposuna göz atabilirsin.)*

Bu teknoloji birkaç yıl önce elimizde olsaydı boş vakitlerimizde neler üretebileceğimizi bir düşünün. Aklında uygulama fikri olan ama nereden başlayacağını bilmeyen, Türkçe ve net bir yol haritası arayan herkes faydalanabilsin diye tüm adımları tek bir yerde topladım.

---

## 🧩 Sistem Nasıl Çalışıyor? (Görsel Akış)

<p align="center">
  <img src="assets/architecture-flow.svg" alt="Mobil Vibe Coding Mimarisi: Fikirden Telefona Tam Akış" width="100%" />
</p>

### Roller Kimde?

| Rol | Kim? | Ne Yapar? |
| :--- | :--- | :--- |
| **Yönetmen / Ürün Sahibi** | **Sen** | Uygulamanın ne yapacağını, ekranlarını, renklerini ve test sonuçlarını tarif edersin. |
| **Yazılımcı** | **Yapay Zeka (AI)** | Proje dosyalarını okur, kodu yazar, yeni özellik ekler ve derleme hatalarını çözer. |
| **Köprü (Eller)** | **GitHub MCP** | Yapay zekanın senin GitHub hesabına doğrudan bağlanıp repo açmasını, dosya yazmasını ve PR oluşturmasını sağlar. |
| **Bulut Bilgisayar** | **GitHub Actions** | Kendi bilgisayarın olmasa bile kodu GitHub sunucularında derler ve telefonuna kurabileceğin `.apk` dosyasını üretir. |

---

## ✅ Neler Gerekiyor?

Başlamak için ücretli bir araca veya güçlü bir bilgisayara ihtiyacın yok:

* **GitHub Hesabı:** Ücretsiz. Kodların burada durur ve ücretsiz bulut derleme (Actions) kotasıyla APK üretilir.
* **MCP Destekleyen Yapay Zeka Aracı:** GitHub MCP sunucusu bağlayabildiğin bir AI istemcisi (Gemini, Claude vb. MCP destekli arayüzler).
* **GitHub Personal Access Token (PAT):** Yapay zekanın senin adına GitHub'da işlem yapabilmesi için güvenlik anahtarı.
* **Android Telefon:** Üretilen `.apk` dosyasını indirip canlı test etmek için.

---

## 🚀 Adım Adım Kurulum ve Uygulama Yapma

### Adım 1: GitHub Hesabı ve Personal Access Token (PAT) Alma

1. GitHub üzerinde ücretsiz bir hesap aç.
2. Sağ üstteki profil fotoğrafına tıkla → **Settings**.
3. Sol menünün en altına in → **Developer settings**.
4. **Personal access tokens** → **Tokens (classic)** yolunu izle ve **Generate new token (classic)** butonuna tıkla.
5. Token'a anlaşılır bir isim ver (örneğin `ai-mcp-token`) ve şu iki izni mutlaka işaretle:
   * `repo` *(Repoları okuma, dosya oluşturma/güncelleme, branch ve PR açma)*
   * `workflow` *(GitHub Actions `.yml` dosyalarını ekleyip güncelleyebilme)*
6. **Generate token** dedikten sonra çıkan anahtarı **hemen kopyala** ve güvenli bir yere kaydet. *(Sayfayı kapatınca bir daha gösterilmez.)*

> **⚠️ Güvenlik Uyarısı:** Token'ın senin GitHub şifren gibidir. Asla bir repo içine yazma, ekran görüntüsünde gösterme veya başkasıyla paylaşma.

---

### Adım 2: Yapay Zekaya GitHub MCP Bağlama

**MCP (Model Context Protocol)**, yapay zekaya sadece sohbet etme değil, dış araçları (örneğin GitHub API'yi) doğrudan kullanma yeteneği verir.

Kullandığın AI istemcisinin MCP ayarlarına bir GitHub MCP sunucusu ekle (resmi GitHub MCP sunucusu veya kendi kurduğun özel bir GitHub MCP sunucusu olabilir) ve token alanına Adım 1'de aldığın PAT anahtarını gir.

Bağlantı aktif olduğunda yapay zekan artık şu işlemleri kendi başına yapabilir:
* `list_repos` — Hesabındaki repoları listeler.
* `create_repository` — Yeni proje reposu açar.
* `list_dir` / `read_file` — Projendeki klasör ve dosyaları okur.
* `create_branch` — Güvenli geliştirme için yeni dal (branch) oluşturur.
* `create_or_update_file` — Kod dosyalarını sıfırdan yazar veya günceller.
* `create_pull_request` — Yaptığı değişiklikleri onayına sunmak için Pull Request açar.

---

### Adım 3: İlk Uygulamayı Yapay Zekaya Başlatma

Burada en önemli kural: Tek cümlede *"bana Instagram yap"* demek yerine **küçük, net ve adım adım** ilerlemektir.

Örnek ilk prompt:
```text
GitHub MCP kullanarak "gunluk-takip-app" adında yeni bir private repo oluştur.
Flutter ile sade, koyu temalı bir günlük alışkanlık takip uygulaması yapacağız.
Önce klasör yapısını ve temel özellikleri bana planla, onayımla dosyaları oluştur.
Ayrıca otomatik Android APK derlemek için .github/workflows/build-apk.yml dosyasını ekle.
```

> 💡 Daha fazla kopyala-yapıştır şablon için **[Prompt Kütüphanesi](docs/prompt-kutuphanesi.md)** sayfasına göz at.

---

### Adım 4: Bilgisayarsız Bulut Derleme (GitHub Actions ile APK)

Kendi bilgisayarında Flutter veya Android Studio kurulu olmasına gerek yok. Repodaki `.github/workflows/build-apk.yml` dosyası sayesinde `main` branch'e her kod geldiğinde GitHub'ın ücretsiz Ubuntu sunucuları devreye girer ve senin için APK üretir.

1. Bu repodaki hazır **[`templates/build-apk.yml`](templates/build-apk.yml)** dosyasını kullan (veya yapay zekadan bunu doğrudan `.github/workflows/build-apk.yml` olarak eklemesini iste).
2. Reponun **Settings → Actions → General** sayfasından **Workflow permissions** ayarını **Read and write permissions** yapıp kaydet. *(Releases sayfasına otomatik APK yüklemesi için gerekir.)*
3. Kod `main` branch'e eklendiğinde **Actions** sekmesine gir — yaklaşık **3-5 dakika** içinde yeşil tik göreceksin.

#### APK'yı Telefonuna Nasıl Kurarsın?
* **En Kolay Yol (Releases):** GitHub reponun sağ tarafındaki (mobilde alt kısımdaki) **Releases** bölümüne gir → **Son Test Sürümü (APK)** altındaki `.apk` dosyasına dokunup direkt indir ve kur. *(ZIP açmakla uğraşmazsın!)*
* **Alternatif Yol (Artifacts):** **Actions** sekmesinde yeşil tikli son işleme gir → en alttaki **Artifacts** kısmından ZIP'i indir, çıkar ve `.apk` dosyasını kur.

---

### Adım 5: Güvenli Geliştirme (Branch ve Pull Request)

Uygulaman çalışır hale geldikten sonra yeni bir özellik eklerken çalışan sürümü bozmamak için **branch** mantığını kullan:

<p align="center">
  <img src="assets/branch-workflow.svg" alt="Güvenli Geliştirme: Branch ve Pull Request Mantığı" width="100%" />
</p>

1. Yapay zekaya *"main'den yeni bir branch aç ve bu özelliği orada yap"* de.
2. AI dosyaları o branch'te düzenleyip `main` için bir **Pull Request (PR)** açar.
3. GitHub'dan PR'ı onaylayıp **Merge** ettiğinde `main` güncellenir ve GitHub Actions otomatik olarak yeni APK'yı derler.

---

### Adım 6: Vibe Coding Döngüsü (Test Et → Geliştir)

Uygulama telefonunda kurulduktan sonra işin en keyifli kısmı başlar:

```mermaid
sequenceDiagram
    participant Sen
    participant AI as Yapay Zeka (MCP)
    participant GH as GitHub Actions
    participant Tel as Telefonun

    Sen->>AI: "Ana ekrana istatistik kartı ekle, butonları büyüt"
    AI->>GH: İlgili dosyaları okuyup günceller (Commit / PR)
    GH->>GH: Bulutta otomatik APK derler (~3-5 dk)
    GH-->>Tel: Releases üzerinden yeni APK indirilir
    Tel-->>Sen: Telefonunda canlı test edersin
    Sen->>AI: "Harika oldu! Şimdi de bildirim özelliği ekleyelim"
```

---

## 💡 Altın İpuçları (Bunu Bilmeyen Yarı Yolda Kalır)

1. **Tek Sohbette Sonsuza Kadar Devam Etme:** Sohbet uzadıkça yapay zekanın hafızası (context) dolar ve hataları tekrar etmeye (loop) başlar. Büyük bir özellik bittiğinde **yeni bir sohbet aç** ve *"GitHub'daki şu repoyu incele, kaldığımız yerden devam edelim"* de.
2. **Küçük Adımlarla İlerle:** Tek seferde 10 özellik isteme. 1 özellik iste → derle → telefonunda test et → onay ver → sıradakine geç.
3. **Kırmızı Çarpıdan Korkma:** GitHub Actions hata verirse panik yapma. Hata logunu kopyalayıp yapay zekaya yapıştır; genellikle tek seferde düzeltir.
4. **Verilerinin Silinmemesi İçin Keystore Kullan:** İleride uygulamanı her güncellediğinde eski sürümü silmeden üstüne kurabilmek için sabit bir Android Keystore oluşturup GitHub Secrets'a ekleyebilirsin. *(Detaylar: [Sorun Giderme](docs/sorun-giderme.md))*
5. **Bilgisayar Şart Değil:** İstersen tüm süreci (prompt yazma, PR onaylama, Releases'dan APK indirme) tamamen telefonundan yürütebilirsin.

---

## 🤝 Katkıda Bulunma

Bu rehbere kendi deneyimlerini, faydalı promptlarını veya ekran görüntülerini eklemek istersen **Issue** ya da **Pull Request** açabilirsin.

**Fikrini erteleme — sıfır kodla kendi uygulamanı üretmeye başla!** 🚀
