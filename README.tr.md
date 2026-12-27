<p align="center">
  🇹🇷 <b>Türkçe</b> &nbsp;|&nbsp; 🇬🇧 <a href="README.md">English</a>
</p>

<p align="center">
  <img src="assets/hero-banner.svg" alt="Cloud Vibe Stack — Sıfır Kod Bulut Ekosistemi Rehberi" width="100%" />
</p>

> **Hiç kod yazmadan, bilgisayar başında saatlerce kurulumla uğraşmadan ve sunucu kiralamadan**; sadece Yapay Zeka (AI), **kendi Cloudflare Workers Remote MCP sunucun**, **GitHub Actions** ve **Cloudflare Pages** birleşimiyle kendi **mobil uygulamanı + web siteni + 7/24 Obsidian YZ beynini** baştan sona inşa edip canlıya alabilirsin.

**Cloud Vibe Stack**; bir nevi **7/24 online Claude Code** ve **bulut vibe coding ekosistemi** mantığıyla, 0 satır kod yazarak hem Android uygulaması (`.apk`) hem de tanıtım/ürün web sitesi geliştirme, derleme, **0 TL sunucu maliyetiyle** hostlama, **Obsidian + GitHub ile ortak yapay zeka hafızası** kurma ve istenirse **kontrollü yerel PC / KDE Connect MCP** bağlama sürecini adım adım anlatan eksiksiz bir Türkçe rehber ve başlangıç kitidir.

---

## 📚 Rehber İçeriği ve Başlangıç Kiti

* [Neden Bu Rehberi Hazırladım?](#-neden-bu-rehberi-hazırladım)
* [Neden Hazır Mağaza MCP'si Değil de Kendi MCP'miz?](#-neden-hazır-mağaza-mcpsi-değil-de-kendi-mcpmiz)
* [Tam Bulut Ekosistemi Nasıl Çalışıyor?](#-tam-bulut-ekosistemi-nasıl-çalışıyor)
* [Canlı Kanıt: Bu Ekosistemle Üretilen Gerçek Projeler](#-canlı-kanıt-bu-ekosistemle-üretilen-gerçek-projeler)
* [Adım Adım Kurulum](#-adım-adım-ekosistem-kurulumu)
* [Altın İpuçları](#-altın-ipuçları-bunu-bilmeyen-yarı-yolda-kalır)

### 📦 Hazır Şablonlar (Kopyala & Çalıştır)
* ☁️ **[Hazır Cloudflare Workers Remote GitHub MCP Şablonu (`templates/cloudflare-mcp-worker/`)](templates/cloudflare-mcp-worker/README.md)** — Sıfır bağımlılıkla 5 dakikada kendi 7/24 MCP sunucunu kur.
* 🤖 **[Hazır Android APK Derleme Dosyası (`templates/build-apk.yml`)](templates/build-apk.yml)** — Flutter kodunu bulutta derleyip direkt Releases sayfasına APK olarak yükler.
* 🖤 **[Haduva AMOLED Obsidian Teması & `.gitignore` Şablonu (`templates/obsidian-amoled-theme/`)](templates/obsidian-amoled-theme/haduva-amoled.css)** — Göz yormayan `#000000` AMOLED tema snippet'ı ve PC/Mobil çakışma önleyici `.gitignore`.
* 💻 **[Güvenli Yerel PC & KDE Connect MCP Şablonu (`templates/safe-local-pc-mcp/`)](templates/safe-local-pc-mcp/README.md)** — Sıfır bağımlılıklı, `gio trash` + KDE Connect + Hard-Deny korumalı yerel Node.js MCP sunucusu.

### 📖 Detaylı Alt Rehberler
* ☁️ **[Cloudflare Workers Remote MCP Kurulumu ve Kendi Farklı MCP'lerini Yazma (`docs/cloudflare-mcp-kurulumu.md`)](docs/cloudflare-mcp-kurulumu.md)**
* 🧠 **[Obsidian + GitHub ile 7/24 YZ Beyin (Orkestratör) & Android GitSync Rehberi (`docs/obsidian-yz-beyin-rehberi.md`)](docs/obsidian-yz-beyin-rehberi.md)** — Syncthing olmadan PC + Telefon + AI senkronu, OpenSSH/`gh` kurulumu ve AMOLED tema.
* 💻 **[Güvenli Yerel PC Erişimi & KDE Connect MCP Rehberi (`docs/guvenli-pc-mcp-ve-kde-connect.md`)](docs/guvenli-pc-mcp-ve-kde-connect.md)** — Rastgele terminal yetkisi vermeden Cloudflare Tunnel + izinli şablonlarla PC ve telefon kontrolü.
* 🌐 **[Tam Ekosistem Kurulumu ve 0 TL Hosting Taktikleri (`docs/ekosistem-ve-hosting-taktikleri.md`)](docs/ekosistem-ve-hosting-taktikleri.md)**
* 🔐 **[Android Sabit İmza (Keystore) Rehberi (`docs/android-keystore-rehberi.md`)](docs/android-keystore-rehberi.md)** — Güncellemede uygulama verilerin silinmesin.
* 🗂️ **[Proje Hafızası (`MIMARI.md`) Taktiği (`docs/proje-hafizasi-takigi.md`)](docs/proje-hafizasi-takigi.md)** — AI unutmasın ve döngüye girmesin.
* 💬 **[Kopyala-Yapıştır Prompt Kütüphanesi (`docs/prompt-kutuphanesi.md`)](docs/prompt-kutuphanesi.md)**
* 🛠️ **[Sorun Giderme ve Hata Çözümleri (`docs/sorun-giderme.md`)](docs/sorun-giderme.md)**

---

## 🎯 Neden Bu Rehberi Hazırladım?

Eskiden aklında bir ürün fikri olduğunda önünde dev duvarlar vardı: güçlü bir bilgisayar, gigabaytlarca Android Studio kurulumu, pahalı sunucu/hosting faturaları, aylarca süren kodlama dersleri ve bitmeyen derleme hataları.

Bugün ise doğru bulut mimarisiyle **0 satır kod yazarak** çalışan, günlük hayatta gerçekten kullanabileceğin mobil uygulamalar ve bunların modern web sitelerini tek başına üretmek mümkün. Bu teknoloji birkaç yıl önce elimizde olsaydı boş vakitlerimizde neler üretebileceğimizi bir düşünün. Aklında uygulama ya da site fikri olan ama nereden başlayacağını bilmeyen, Türkçe ve net bir yol haritası arayan herkes faydalanabilsin diye tüm ekosistemi tek bir yerde topladım.

---

## 🔓 Neden Hazır Mağaza MCP'si Değil de Kendi MCP'miz?

*"Gemini'nin web mağazasında zaten hazır GitHub MCP var, neden kendi Cloudflare Worker MCP'mizi kuruyoruz?"* diye sorabilirsin. Bu yola geçmemizin çok somut sebepleri var:

* **Mağazadaki Hazır GitHub MCP'nin Sorunları:** Gemini'nin web mağazasındaki hazır GitHub MCP'si pratikte dosya güncellerken sürüm çakışmaları, kısıtlı veya hantal araç yanıtları ve beklenmedik bağlantı/yetki hataları çıkarabiliyor. Uzun bir projeyi sıfırdan kurarken yarı yolda takılmak bütün ritmi bozuyor.
* **Bizim Yöntemimiz Çok Daha Özgür ve Sade:** Kendi Cloudflare Worker MCP'ni kurduğunda kontrol tamamen sende olur. Yapay zeka her şeyi doğrudan **düz metin (UTF-8)** olarak okuyup yazar; GitHub API'sinin arka planda istediği Base64 dönüşümü veya dosya sürüm kimliği (SHA) gibi teknik detayları Worker otomatik halleder. Ayrıca AI'ın kafasını karıştıran gereksiz 40 araç yerine sadece kullandığın 7-8 temiz aracı koyarsın; hem daha hızlı hem daha kararlı çalışır.
* **Sadece GitHub ile Sınırlı Değilsin:** Bu mantığı bir kez kavradığında kendi ihtiyacına göre **bambaşka MCP'ler** de oluşturabilirsin — Discord/Telegram duyuru botu MCP'si, kendi özel API'n için MCP, Cloudflare KV/D1 bulut not defteri MCP'si veya kendi bilgisayarına güvenli/kontrollü erişim sağlayan yerel PC MCP'si gibi.

> 👉 5 dakikada kendi Remote MCP'ni ayağa kaldırmak için: **[Cloudflare MCP Kurulumu](docs/cloudflare-mcp-kurulumu.md)** ve **[Hazır Worker Şablonu](templates/cloudflare-mcp-worker/README.md)**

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
| **Cloudflare Workers (Remote MCP)** | 7/24 çalışan özgür bulut köprüsü — PC kapalıyken bile AI'ı GitHub'a ve diğer API'lere bağlar | **0 TL** (Günlük 100 bin istek ücretsiz) |
| **GitHub Repos** | Merkez kod deposu — mobil uygulama, web sitesi ve Obsidian YZ Beyin notları burada durur | **0 TL** (Sınırsız private/public repo) |
| **GitHub Actions + Releases** | Mobil fabrika — Flutter kodunu APK'ya çevirir ve dosya başı 2 GB'a kadar ücretsiz dağıtır | **0 TL** |
| **Cloudflare Pages** | Web fabrikası & Hosting — Astro/React/HTML siteni otomatik derler, sınırsız trafikle yayar | **0 TL** (Sadece istersen yıllık domain ücreti) |

---

## 🏆 Canlı Kanıt: Bu Ekosistemle Üretilen Gerçek Projeler

Bu rehber teorik bir anlatım değil; doğrudan günlük hayatta kullanılan gerçek ürünlerin arkasındaki iş akışıdır:

* **Mobil Uygulama (`CigkofteXL/get-the-discipline`):** Sıfır satır manuel kodlama ile, tamamen AI + GitHub MCP + GitHub Actions kullanılarak geliştirilen, sabit Keystore ile imzalanıp Releases üzerinden dağıtılan açık kaynaklı Flutter Android uygulaması.
* **Web Sitesi (`CigkofteXL/haduva.tr`):** Aynı AI + GitHub MCP düzeniyle Astro kullanılarak sıfırdan oluşturulan, Cloudflare Pages üzerinde ücretsiz barındırılan ve indirme butonları doğrudan GitHub Releases'taki son APK'ya bağlı olan stüdyo web sitesi.

---

## 🚀 Adım Adım Ekosistem Kurulumu

### Adım 1: GitHub Hesabı ve Personal Access Token (PAT) Alma
1. GitHub üzerinde ücretsiz bir hesap aç.
2. Sağ üstteki profil fotoğrafına tıkla → **Settings** → sol menünün en altında **Developer settings**.
3. **Personal access tokens** → **Tokens (classic)** → **Generate new token (classic)** seç.
4. Şu iki izni mutlaka işaretle: `repo` ve `workflow`.
5. Oluşan token'ı **hemen kopyala** ve güvenli bir yerde sakla. *(Asla bir repo içine yazma veya paylaşma!)*

### Adım 2: Kendi GitHub MCP'ni Cloudflare Workers'a Yükleme (5 Dakika)
1. Ücretsiz bir **Cloudflare** hesabı aç.
2. [`templates/cloudflare-mcp-worker/index.js`](templates/cloudflare-mcp-worker/index.js) kodunu yeni bir Cloudflare Worker'a yapıştırıp yayınla.
3. Worker'ın **Settings → Variables and Secrets** kısmından `GITHUB_TOKEN` ve kendi belirlediğin `MCP_AUTH_KEY` anahtarlarını **Secret** olarak ekle.
4. Oluşan `.workers.dev` adresini AI istemcinin Remote MCP ayarlarına bağla.

### Adım 3: İlk Uygulamayı veya Web Sitesini Başlatma
Tek cümlede *"bana devasa bir platform yap"* demek yerine **küçük, net ve adım adım** ilerle. Hazır başlangıç, özellik ekleme ve hata çözdürme şablonları için **[Prompt Kütüphanesi](docs/prompt-kutuphanesi.md)** sayfasını kullan.

### Adım 4: Bilgisayarsız APK Derleme (GitHub Actions + Releases)
1. Reponda `.github/workflows/build-apk.yml` dosyası için hazır **[`templates/build-apk.yml`](templates/build-apk.yml)** şablonunu kullan.
2. Repo → **Settings → Actions → General → Workflow permissions** ayarını **Read and write permissions** yapıp kaydet.
3. Her `main` güncellemesinde GitHub sunucuları 3-5 dakika içinde APK'yı derler ve reponun **Releases** kısmına yükler. Telefonundan tek tıkla indirip kur!
4. Güncellemelerde verilerinin silinmemesi için bir kez **[Android Keystore Rehberi](docs/android-keystore-rehberi.md)** adımlarını uygula.

### Adım 5: Sıfır Maliyetle Web Sitesi Derleme ve Hostlama (Cloudflare Pages)
1. **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git** yolundan web sitenin GitHub reposunu seç.
2. Framework olarak **Astro** (veya kullandığın teknolojiyi) seçip **Save and Deploy** de.
3. AI her commit attığında siten **~1 dakika içinde otomatik derlenip canlıya geçer**.
4. Sitedeki **"İndir"** butonunu `_redirects` ile GitHub Releases'taki son APK'ya bağla. *(Tüm ücretsiz hosting taktikleri: **[Ekosistem ve 0 TL Hosting Taktikleri](docs/ekosistem-ve-hosting-taktikleri.md)**)*

### Adım 6: Güvenli Geliştirme (Branch ve Pull Request)

<p align="center">
  <img src="assets/branch-workflow.svg" alt="Güvenli Geliştirme: Branch ve Pull Request Mantığı" width="100%" />
</p>

* **Mobil uygulamada:** AI ayrı branch'te yazar → PR açar → kontrol edip Merge ettiğinde yeni APK derlenir.
* **Web sitesinde (Cloudflare Pages):** AI ayrı branch'te yazar → Cloudflare o branch için **otomatik önizleme linki** üretir → önce canlı linkten tasarımına bakarsın, beğenirsen Merge edip ana siteye alırsın!

### Adım 7: 7/24 Obsidian + GitHub YZ Beyin (Orkestratör)
Tüm projelerinin ortak hafızasını, görevlerini ve mimari kararlarını **PC + Android Telefon + Yapay Zeka** arasında 0 TL maliyetle senkronlamak için **[Obsidian + GitHub YZ Beyin Rehberi](docs/obsidian-yz-beyin-rehberi.md)** adımlarını uygula.

### Adım 8 (Opsiyonel): Kontrollü Yerel PC & KDE Connect MCP
Bilgisayarın açıkken yapay zekanın güvenli izinli şablonlarla yerel dosyalarını düzenlemesini veya KDE Connect ile telefonuna dosya/bildirim göndermesini istersen **[Güvenli Yerel PC & KDE Connect MCP Rehberi](docs/guvenli-pc-mcp-ve-kde-connect.md)** sayfasına göz at.

---

## 💡 Altın İpuçları (Bunu Bilmeyen Yarı Yolda Kalır)

1. **`MIMARI.md` Tut ve Yeni Sohbete Geçmekten Çekinme:** Sohbet uzadıkça yapay zekanın bağlamı (context) dolar ve döngüye (loop) girer. Her büyük özellikten sonra `MIMARI.md` dosyasını güncelletip yeni sohbetten devam et. *(Detaylar: [Proje Hafızası Taktiği](docs/proje-hafizasi-takigi.md))*
2. **Küçük Adımlarla İlerle:** Aynı anda 10 özellik isteme. 1 özellik iste → derle → test et → onay ver → sıradakine geç.
3. **Kırmızı Çarpıdan Korkma:** GitHub Actions veya Cloudflare Pages hata verirse logun ilgili kısmını kopyalayıp AI'a yapıştır; çoğu zaman saniyeler içinde çözer.
4. **APK'yı Site Reposuna Atma:** Web sitesi reposuna büyük APK dosyası koyma (Pages'te 25 MB sınırı var); APK'yı **GitHub Releases**'ta (dosya başı 2 GB ücretsiz) tut, siteden sadece link ver.
5. **Bilgisayar Şart Değil:** Tüm süreci (prompt yazma, PR onaylama, Releases'dan APK indirme) tamamen telefonundan yürütebilirsin.

---

## 🤝 Katkıda Bulunma

Bu rehbere kendi hosting taktiklerini, farklı Cloudflare MCP şablonlarını veya işe yarayan promptlarını eklemek istersen **Issue** ya da **Pull Request** açabilirsin.

**Fikrini erteleme — sıfır kod ve sıfır sunucu maliyetiyle kendi ekosistemini kurmaya başla!** 🚀
