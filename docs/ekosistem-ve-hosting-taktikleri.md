# 🌐 Tam Ekosistem Kurulumu ve 0 TL Hosting Taktikleri

Sadece mobil APK derlemek buzdağının görünen kısmı. Aynı **AI + GitHub MCP** düzeniyle, yaptığın uygulamanın tanıtım sitesini, indirme sayfasını, portföyünü hatta ufak arka plan servislerini (API) bile **tek kuruş sunucu parası vermeden** canlıya alabilirsin.

---

## 🏗️ 1. Adım: GitHub + Cloudflare Pages ile Sıfır Kod Web Sitesi

Bir web sitesi (örneğin uygulamanın tanıtım ve indirme sitesi) için pahalı hosting paketleri almana gerek yok. **Cloudflare Pages**, GitHub repona doğrudan bağlanır; yapay zeka MCP üzerinden kodda tek bir harf bile değiştirse siteni **1 dakika içinde otomatik derleyip canlıya alır**.

### Nasıl Kurulur?
1. Yapay zekaya GitHub MCP ile yeni bir web sitesi reposu açtır (örneğin **Astro**, **Vite/React** veya saf **HTML/CSS/JS**).
   * *İpucu:* Hızlı, SEO dostu ve modern tanıtım/portföy siteleri için **Astro** harika bir tercihtir; yapay zeka Astro bileşenlerini çok temiz yazar.
2. **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git** yolunu izle.
3. GitHub hesabını bağla ve sitenin reposunu seç.
4. Framework ayarını seç (örneğin Astro seçtiğinde derleme komutu `npm run build`, çıktı klasörü `dist` olarak otomatik gelir).
5. **Save and Deploy** de.

### Cloudflare Pages'in Süper Güçleri
* **Sınırsız Bant Genişliği (Bandwidth):** Siten bir günde yüz binlerce ziyaretçi alsa bile trafik faturası çıkmaz.
* **Branch Önizleme (Preview URL):** Yapay zekaya yeni bir tasarımı `yeni-tasarim` branch'inde yaptırdığında Cloudflare sana sadece o branch'e özel gizli bir test linki üretir. Beğenirsen `main`'e alırsın, beğenmezsen ana siten hiç etkilenmez.
* **Otomatik SSL (HTTPS):** Kendi alan adını (`.com`, `.tr`, `.dev` vb.) bağladığında güvenlik sertifikası saniyeler içinde ücretsiz tanımlanır.

---

## 🔗 2. Adım: Ekosistemi Birbirine Bağlama (Uygulama + Site + Otomatik İndirme)

Gerçek bir yazılım stüdyosu gibi çalışan sistem tam olarak şöyle kurulur:

1. **Uygulama Reposu (`uygulama-adi`):**
   * Flutter kodları burada durur.
   * Her `main` güncellemesinde **GitHub Actions** otomatik APK derler ve **GitHub Releases** altında sabit bir etikete (`latest-build` veya sürüm etiketi) yükler.
2. **Web Sitesi Reposu (`web-sitem`):**
   * Astro veya HTML ile hazırlanmış tanıtım sitesi burada durur ve **Cloudflare Pages** üzerinden yayınlanır.
   * Sitedeki **"Android APK İndir"** butonu, doğrudan GitHub Releases'taki en güncel `.apk` indirme adresine yönlendirilir.
3. **Merkezi Yönetim (AI + Cloudflare Remote MCP):**
   * Telefondan yapay zekaya *"Uygulamaya karanlık mod ekle, ardından web sitesindeki özellikler listesini ve sürüm numarasını da güncelle"* dersin.
   * AI her iki repoya da dokunur; 3-5 dakika içinde hem yeni APK hem de güncellenmiş web sitesi aynı anda yayında olur!

---

## 🧠 3. Adım: Gerçekçi 0 TL Hosting Taktikleri

Sunucu kiralamadan (VPS almadan) projelerini profesyonelce ayakta tutmak için kullanabileceğin en verimli taktikler:

### Taktik 1: Büyük Dosyalar (APK, EXE, ZIP) İçin GitHub Releases Kullan
* Cloudflare Pages'in dosya başına 25 MB sınırı vardır. APK dosyaları ise kolayca 30-60 MB olabilir.
* **Çözüm:** APK'yı web sitesinin reposuna atma! GitHub Releases her bir dosya için **2 GB'a kadar** ücretsiz barındırma ve yüksek hızlı küresel indirme sunar. Web sitenden sadece o Release dosyasına link veya `_redirects` yönlendirmesi ver.

### Taktik 2: Temiz İndirme Linkleri İçin `_redirects` Kullan
* Ziyaretçilere uzun ve karmaşık GitHub indirme linki göstermek yerine, Cloudflare Pages reponun `public/` klasörüne `_redirects` adında bir dosya koy:
  ```text
  /indir  <github-release-apk-linkin>  302
  ```
* Böylece herkes kendi sitenin `/indir` yoluna tıkladığında direkt en son APK inmeye başlar. Yeni sürüm çıkınca tek satırı güncellemen yeter.

### Taktik 3: Statik Site + Hafif API Kombini (Pages + Workers)
* Ön yüz (arayüz, blog, dokümantasyon, tanıtım) → **Cloudflare Pages** (ücretsiz, sınırsız trafik).
* Küçük dinamik işlemler (iletişim formu, JSON veri dönen mini API, webhook, Remote MCP sunucusu) → **Cloudflare Workers** (günlük 100.000 ücretsiz istek).
* İkisini aynı alan adı altında toplayabilirsin: ana alan adın Pages'e, `api` alt alan adın ise Worker'a bağlanır.

### Taktik 4: Çok Fazla Görsel / Video / Medya Varsa Cloudflare R2
* Sitenin içine yüzlerce yüksek çözünürlüklü görsel veya ses dosyası koyarsan repo şişer.
* **Cloudflare R2**, aylık **10 GB depolama** ve **sıfır çıkış (egress) ücreti** sunar. Medyaları R2'ye koyup özel bir `cdn` alt alan adıyla hızlıca sunabilirsin.

### Taktik 5: Ücretsiz Test Adresi vs. Özel Alan Adı
* Başlangıçta tek kuruş bile harcamak istemiyorsan Cloudflare Pages'in verdiği ücretsiz `pages.dev` alt alan adıyla veya GitHub Pages ile her şeyi canlı test et.
* Proje gerçekten oturduğunda ve dışarıya açılmaya hazır olduğunda sadece yıllık makul bir ücretle kendi alan adını (`.com`, `.tr`, `.org` vb.) alıp Cloudflare DNS'e bağlaman yeterli olur.

### Taktik 6: Google Play Zorunluluğu Olmadan Başla
* Android uygulamanı yayınlamak için ilk günden Play Console hesabı açmak zorunda değilsin.
* Kendi web siten + GitHub Releases + sabit Keystore imzası üçlüsüyle uygulamanı açık kaynak veya doğrudan APK olarak dağıtabilir, kullanıcı kitlesi oluştuğunda mağaza adımına geçebilirsin.

---

## 📊 Özet: Hangi İhtiyaç İçin Hangi Ücretsiz Araç?

| İhtiyaç | Önerilen Araç | Neden? |
| :--- | :--- | :--- |
| **Kod Deposu & Sürüm Kontrolü** | GitHub | Ücretsiz sınırsız private/public repo |
| **7/24 AI → GitHub Köprüsü** | Cloudflare Workers (Remote MCP) | PC kapalıyken bile telefondan çalışır |
| **Android APK Derleme** | GitHub Actions | Bilgisayar ve Android Studio gerekmez |
| **APK / Kurulum Dosyası Hosting** | GitHub Releases | Dosya başı 2 GB'a kadar ücretsiz CDN |
| **Web Sitesi Hosting** | Cloudflare Pages | Otomatik deploy, sınırsız trafik, ücretsiz SSL |
| **Mini Backend / API** | Cloudflare Workers | Günlük 100 bin istek ücretsiz, anında yanıt |
| **Büyük Medya / Görsel Deposu** | Cloudflare R2 | 10 GB ücretsiz, bant genişliği ücreti yok |

---

[← Ana Rehbere Dön](../README.md) | [← Cloudflare Remote MCP Kurulumu](./cloudflare-mcp-kurulumu.md)
