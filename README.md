<p align="center">
  <img src="assets/hero-banner.svg" alt="Sıfır Kod Bulut Vibe Coding Ekosistemi" width="100%" />
</p>

> **Hiç kod yazmadan, bilgisayar başında saatlerce kurulumla uğraşmadan ve sunucu kiralamadan**; sadece Yapay Zeka (AI), **Cloudflare Workers (Remote MCP)**, **GitHub Actions** ve **Cloudflare Pages** birleşimiyle kendi **mobil uygulamanı + web siteni** baştan sona inşa edip canlıya alabilirsin.

Bu rehber; bir nevi **7/24 online Claude Code** ve **bulut vibe coding ekosistemi** mantığıyla, 0 satır kod yazarak hem Android uygulaması (`.apk`) hem de tanıtım/ürün web sitesi geliştirme, derleme ve **0 TL sunucu maliyetiyle** hostlama sürecini adım adım anlatır.

---

## 📚 Rehber İçeriği

* [Neden Bu Rehberi Hazırladım?](#-neden-bu-rehberi-hazırladım)
* [Tam Bulut Ekosistemi Nasıl Çalışıyor?](#-tam-bulut-ekosistemi-nasıl-çalışıyor)
* [Neler Gerekiyor?](#-neler-gerekiyor)
* [Adım 1: GitHub Hesabı ve Token (PAT) Alma](#adım-1-github-hesabı-ve-personal-access-token-pat-alma)
* [Adım 2: GitHub MCP'yi Cloudflare Workers'a Yükleme (7/24 Online)](#adım-2-github-mcpyi-cloudflare-workersa-yükleme-724-online)
* [Adım 3: İlk Uygulamayı veya Web Sitesini Başlatma](#adım-3-ilk-uygulamayı-veya-web-sitesini-başlatma)
* [Adım 4: Bilgisayarsız APK Derleme (GitHub Actions + Releases)](#adım-4-bilgisayarsız-apk-derleme-github-actions--releases)
* [Adım 5: Sıfır Maliyetle Web Sitesi Derleme ve Hostlama (Cloudflare Pages)](#adım-5-sıfır-maliyetle-web-sitesi-derleme-ve-hostlama-cloudflare-pages)
* [Adım 6: Güvenli Geliştirme (Branch ve Pull Request)](#adım-6-güvenli-geliştirme-branch-ve-pull-request)
* [Altın İpuçları](#-altın-ipuçları-bunu-bilmeyen-yarı-yolda-kalır)
* **Detaylı Alt Rehberler ve Şablonlar:**
  * ☁️ [Cloudflare Workers Remote MCP Kurulum Rehberi (`docs/cloudflare-mcp-kurulumu.md`)](docs/cloudflare-mcp-kurulumu.md)
  * 🌐 [Tam Ekosistem Kurulumu ve 0 TL Hosting Taktikleri (`docs/ekosistem-ve-hosting-taktikleri.md`)](docs/ekosistem-ve-hosting-taktikleri.md)
  * 📄 [Hazır Android APK Derleme Dosyası (`templates/build-apk.yml`)](templates/build-apk.yml)
  * 💬 [Kopyala-Yapıştır Prompt Kütüphanesi (`docs/prompt-kutuphanesi.md`)](docs/prompt-kutuphanesi.md)
  * 🛠️ [Sorun Giderme ve Hata Çözümleri (`docs/sorun-giderme.md`)](docs/sorun-giderme.md)

---

## 🎯 Neden Bu Rehberi Hazırladım?

Eskiden aklında bir ürün fikri olduğunda önünde dev duvarlar vardı: güçlü bir bilgisayar, gigabaytlarca Android Studio kurulumu, pahalı sunucu/hosting faturaları, aylarca süren kodlama dersleri ve bitmeyen derleme hataları.

Bugün ise doğru bulut mimarisiyle **0 satır kod yazarak** çalışan, günlük hayatta gerçekten kullanabileceğin mobil uygulamalar ve bunların modern web sitelerini tek başına üretmek mümkün. *(Bu yöntemle geliştirilip aktif olarak kullanılan gerçek bir örnek için profilimdeki `CigkofteXL/get-the-discipline` reposuna göz atabilirsin.)*

Bu teknoloji birkaç yıl önce elimizde olsaydı boş vakitlerimizde neler üretebileceğimizi bir düşünün. Aklında uygulama ya da site fikri olan ama nereden başlayacağını bilmeyen, Türkçe ve net bir yol haritası arayan herkes faydalanabilsin diye tüm ekosistemi tek bir yerde topladım.

---

## 🧩 Tam Bulut Ekosistemi Nasıl Çalışıyor?

Sadece tek bir uygulama değil; **uygulama + web sitesi + otomatik indirme dağıtımı** bir arada şöyle çalışır:

<p align="center">
  <img src="assets/ecosystem-architecture.svg" alt="Tam Bulut Vibe Coding Ekosistemi" width="100%" />
</p>

### Bu Ekosistemde Kim Ne Yapıyor?

| Bileşen | Rolü | Maliyet |
| :--- | :--- | :--- |
| **Sen (Telefon / Tarayıcı)** | Yönetmen / Ürün Sahibi — ne istediğini tarif eder, test edersin | Ücretsiz |
| **Yapay Zeka (AI)** | Yazılımcı — dosyaları okur, kodu yazar, hataları çözer | Kullandığın AI planına göre |
| **Cloudflare Workers (Remote MCP)** | 7/24 çalışan bulut köprüsü — PC açık olmasa bile AI'ı GitHub'a bağlar | **0 TL** (Günlük 100 bin istek ücretsiz) |
| **GitHub Repos** | Merkez kod deposu — hem mobil uygulama hem web sitesi burada durur | **0 TL** (Sınırsız private/public repo) |
| **GitHub Actions + Releases** | Mobil fabrika — Flutter kodunu APK'ya çevirir ve dosya başı 2 GB'a kadar ücretsiz dağıtır | **0 TL** |
| **Cloudflare Pages** | Web fabrikası & Hosting — Astro/React/HTML siteni otomatik derler, sınırsız trafikle yayar | **0 TL** (Sadece istersen yıllık domain ücreti) |

---

## ✅ Neler Gerekiyor?

* Bir **GitHub** hesabı (Ücretsiz)
* Bir **Cloudflare** hesabı (Ücretsiz — Workers, Pages ve DNS için)
* MCP destekleyen bir **Yapay Zeka istemcisi**
* Test etmek için bir **Android telefon** (web siteleri için sadece tarayıcı yeter)

---

## 🚀 Adım Adım Ekosistem Kurulumu

### Adım 1: GitHub Hesabı ve Personal Access Token (PAT) Alma

1. GitHub üzerinde ücretsiz bir hesap aç.
2. Sağ üstteki profil fotoğrafına tıkla → **Settings** → sol menünün en altında **Developer settings**.
3. **Personal access tokens** → **Tokens (classic)** → **Generate new token (classic)** seç.
4. Şu iki izni mutlaka işaretle:
   * `repo` *(Repoları okuma, dosya oluşturma/güncelleme, branch ve PR açma)*
   * `workflow` *(GitHub Actions `.yml` dosyalarını ekleyip güncelleyebilme)*
5. Oluşan token'ı **hemen kopyala** ve güvenli bir yerde sakla.

> **⚠️ Güvenlik Uyarısı:** Token'ını asla bir repo içine yazma, ekran görüntüsünde gösterme veya herkese açık yerde paylaşma.

---

### Adım 2: GitHub MCP'yi Cloudflare Workers'a Yükleme (7/24 Online)

Yerel (local) MCP kullandığında sadece kendi bilgisayarın açıkken kod yazdırabilirsin. Ancak MCP sunucunu **Cloudflare Workers**'a yüklediğinde:
* Bilgisayarın kapalıyken bile **telefonundan** AI'a bağlanıp GitHub'da proje geliştirebilirsin.
* `GITHUB_TOKEN` anahtarın Cloudflare'de şifreli `Secret` olarak durur.
* Araya kendi belirlediğin bir `MCP_AUTH_KEY` güvenlik anahtarı koyarak sadece senin erişmeni sağlarsın.

> 👉 Detaylı kurulum adımları ve güvenlik ayarları için: **[Cloudflare Workers Remote MCP Kurulum Rehberi](docs/cloudflare-mcp-kurulumu.md)**

---

### Adım 3: İlk Uygulamayı veya Web Sitesini Başlatma

Tek cümlede *"bana devasa bir platform yap"* demek yerine **küçük, net ve adım adım** ilerle.

**Örnek Mobil Uygulama Promptu:**
```text
GitHub MCP kullanarak "gunluk-takip-app" adında yeni bir private repo oluştur.
Flutter ile sade, koyu temalı bir günlük alışkanlık takip uygulaması yapacağız.
Önce klasör yapısını ve temel özellikleri bana planla, onayımla dosyaları oluştur.
Ayrıca otomatik Android APK derlemek için .github/workflows/build-apk.yml dosyasını ekle.
```

**Örnek Web Sitesi Promptu:**
```text
GitHub MCP kullanarak "uygulama-web-sitesi" adında yeni bir repo oluştur.
Astro kullanarak koyu temalı, hızlı ve SEO uyumlu bir tanıtım/indirme sitesi yapacağız.
Ana sayfada uygulamanın özellikleri, ekran görüntüleri alanı ve GitHub Releases'taki
son APK'ya yönlenen bir "Android APK İndir" butonu olsun.
```

> 💬 Tüm hazır kopyala-yapıştır şablonlar için: **[Prompt Kütüphanesi](docs/prompt-kutuphanesi.md)**

---

### Adım 4: Bilgisayarsız APK Derleme (GitHub Actions + Releases)

Kendi bilgisayarında Android Studio veya Flutter kurulu olmasına gerek yok:
1. Repondaki `.github/workflows/build-apk.yml` dosyası için hazır **[`templates/build-apk.yml`](templates/build-apk.yml)** şablonunu kullan.
2. Repo → **Settings → Actions → General → Workflow permissions** ayarını **Read and write permissions** yapıp kaydet.
3. Her `main` güncellemesinde GitHub sunucuları 3-5 dakika içinde APK'yı derler ve reponun **Releases** kısmına yükler.
4. Telefonundan **Releases** bölümüne gir, `.apk` dosyasına dokun, indir ve kur! *(ZIP açmakla bile uğraşmazsın.)*

---

### Adım 5: Sıfır Maliyetle Web Sitesi Derleme ve Hostlama (Cloudflare Pages)

Aynı akış web siteleri için çok daha hızlı çalışır:
1. **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git** yolundan web sitenin GitHub reposunu seç.
2. Framework olarak **Astro** (veya kullandığın teknolojiyi) seçip **Save and Deploy** de.
3. Bundan sonra yapay zeka MCP üzerinden sitede bir renk, yazı veya yeni sayfa değiştirdiğinde siten **~1 dakika içinde otomatik derlenip canlıya geçer**.
4. Sitedeki **"İndir"** butonunu GitHub Releases'taki son APK'ya bağladığında, **0 TL sunucu maliyetiyle** çalışan eksiksiz bir yazılım stüdyosu altyapın hazır olur.

> 🌐 `_redirects` ile temiz indirme linki oluşturma, Cloudflare R2 medya depolama, Pages + Workers API kombini ve tüm ücretsiz hosting taktikleri için: **[Tam Ekosistem ve 0 TL Hosting Taktikleri](docs/ekosistem-ve-hosting-taktikleri.md)**

---

### Adım 6: Güvenli Geliştirme (Branch ve Pull Request)

Çalışan uygulamanı veya canlı web siteni bozmamak için büyük değişiklikleri her zaman ayrı bir branch'te yaptır:

<p align="center">
  <img src="assets/branch-workflow.svg" alt="Güvenli Geliştirme: Branch ve Pull Request Mantığı" width="100%" />
</p>

* **Mobil uygulamada:** AI ayrı branch'te yazar → PR açar → kontrol edip Merge ettiğinde yeni APK derlenir.
* **Web sitesinde (Cloudflare Pages):** AI ayrı branch'te yazar → Cloudflare o branch için **otomatik önizleme linki** üretir → önce canlı linkten tasarımına bakarsın, beğenirsen Merge edip ana siteye alırsın!

---

## 💡 Altın İpuçları (Bunu Bilmeyen Yarı Yolda Kalır)

1. **Tek Sohbette Sonsuza Kadar Devam Etme:** Sohbet uzadıkça yapay zekanın bağlamı (context) dolar ve döngüye (loop) girmeye başlar. Bir özellik bittiğinde **yeni sohbet aç** ve *"GitHub'daki şu repoyu incele, kaldığımız yerden devam edelim"* de.
2. **Küçük Adımlarla İlerle:** Aynı anda 10 özellik isteme. 1 özellik iste → derle → test et → onay ver → sıradakine geç.
3. **Kırmızı Çarpıdan Korkma:** GitHub Actions veya Cloudflare Pages derleme hatası verirse logun ilgili kısmını kopyalayıp AI'a yapıştır; çoğu zaman saniyeler içinde çözer.
4. **APK'yı Site Reposuna Atma:** Web sitesi reposuna büyük APK dosyası koymak yerine APK'yı **GitHub Releases**'ta tut; web sitenden sadece indirme linki ver.
5. **Verilerin Silinmemesi İçin Keystore Kullan:** Android uygulamanı her güncellemede eski sürümü silmeden üstüne kurabilmek için sabit Keystore oluşturup GitHub Secrets'a ekle. *(Detaylar: [Sorun Giderme](docs/sorun-giderme.md))*

---

## 🤝 Katkıda Bulunma

Bu rehbere kendi hosting taktiklerini, MCP kurulum deneyimlerini veya işe yarayan promptlarını eklemek istersen **Issue** ya da **Pull Request** açabilirsin.

**Fikrini erteleme — sıfır kod ve sıfır sunucu maliyetiyle kendi ekosistemini kurmaya başla!** 🚀
