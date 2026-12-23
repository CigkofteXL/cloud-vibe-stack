# ☁️ GitHub MCP'yi Cloudflare Workers'a Yükleme (7/24 Online Remote MCP)

Standart yerel (local) MCP kurulumlarında bilgisayarının sürekli açık olması ve terminalde bir sunucunun çalışması gerekir. Peki ya **otobüste, okulda veya telefondan** yapay zekaya kod yazdırmak istersen?

İşte burada **Cloudflare Workers** devreye giriyor. Kendi GitHub MCP sunucunu Cloudflare Workers üzerine yüklediğinde, tamamen **ücretsiz**, **7/24 ayakta duran** ve kontrolü tamamen sende olan bir Remote MCP URL'in olur.

---

## ❓ Neden Mağazadaki Hazır GitHub MCP Değil de Kendi MCP'miz?

Haklı olarak şunu sorabilirsin: *"Hazır web mağazalarında (örneğin Gemini'nin web mağazasında) zaten GitHub MCP var, neden kendi Cloudflare Worker'ımızı kuruyoruz?"*

Gerçek kullanım deneyiminde bu yola geçmemizin çok net sebepleri var:

1. **Hazır Mağaza MCP'lerindeki Sorunlar:** Gemini'nin web mağazasındaki hazır GitHub MCP'si zaman zaman dosya güncellerken sürüm çakışmaları, eksik/hantal araç yanıtları, bağlantı kopmaları veya yetki/kısıtlama problemleri çıkarabiliyor. Uzun bir projeyi sıfırdan kurarken yarı yolda takılmak tüm akışı bozuyor.
2. **Düz Metin Rahatlığı, Sıfır Teknik Angarya:** Kendi Worker'ını yazdığında yapay zeka her şeyi doğrudan **düz metin (UTF-8)** olarak okuyup yazar. GitHub API'sinin arka planda zorunlu tuttuğu Base64 dönüşümü ve mevcut dosya sürüm kimliği (SHA) gibi teknik işleri Worker otomatik halleder; AI bunlarla uğraşmadığı için hata oranı ciddi şekilde düşer.
3. **Sadece İhtiyacın Olan Araçlar:** Hazır MCP'ler onlarca gereksiz araç tanımıyla AI'ın bağlamını (context) şişirebilir. Kendi MCP'nde sadece gerçekten kullandığın 7-8 temiz aracı tutarsın; yapay zeka hem daha hızlı hem daha akıllı çalışır.
4. **Tam Kontrol ve Güvenlik:** Hangi repolara veya işlemlere izin verileceğini, hangi özel araçların ekleneceğini doğrudan kendi kodundan yönetirsin.

---

## ⚡ Neden Cloudflare Workers?

* **Bilgisayar Gerekmez:** Sunucu Cloudflare'in küresel ağında çalışır; telefonundan bile AI'a bağlayıp GitHub'da işlem yaptırabilirsin.
* **Ücretsiz Kota Çok Geniş:** Cloudflare Workers ücretsiz planında günlük **100.000 istek (request)** hakkı verir. Bireysel vibe coding için bu kotayı doldurmak neredeyse imkansızdır.
* **Sıfır Soğuk Başlatma (Cold Start):** Ücretsiz diğer servisler gibi 15 dakika sonra uykuya geçmez, anında tepki verir.
* **Güvenli Secret Yönetimi:** GitHub Personal Access Token (PAT) anahtarın kodun içine yazılmaz; Cloudflare panelinde şifreli `Secret` olarak saklanır.

---

## 🧩 Çalışma Mantığı

<p align="center">
  <img src="../assets/architecture-flow.svg" alt="Mobil Vibe Coding Mimarisi: Fikirden Telefona Tam Akış" width="100%" />
</p>

Cloudflare Worker burada güvenli bir **tercüman (köprü)** görevi görür:
1. AI istemcin, Worker URL'ine *"şu dosyayı oku"* veya *"şu branch'e commit at"* isteği yollar.
2. Worker önce gelen isteğin senden geldiğini doğrular (`Authorization: Bearer <MCP_AUTH_KEY>`).
3. Ardından kendi içinde şifreli tuttuğu `GITHUB_TOKEN` ile GitHub API'ye güvenli isteği atar ve sonucu AI'a döndürür.

---

## 🚀 Adım Adım Kurulum (Hazır Şablonla 5 Dakika!)

Sıfırdan kod yazmana bile gerek yok. Bu repodaki **sıfır bağımlılıklı hazır şablonu** doğrudan kullanabilirsin:

👉 **[Hazır Cloudflare Worker MCP Şablonu (`templates/cloudflare-mcp-worker/`)](../templates/cloudflare-mcp-worker/README.md)**

### Özet Adımlar
1. Ücretsiz bir **Cloudflare** hesabı aç.
2. **Workers & Pages → Create → Create Worker** yolundan yeni bir Worker oluştur.
3. **Edit code** ekranında [`templates/cloudflare-mcp-worker/index.js`](../templates/cloudflare-mcp-worker/index.js) dosyasının içeriğini yapıştırıp **Deploy** de.
4. Worker ayarlarına gir: **Settings → Variables and Secrets → Add**

| Değişken Adı | Tür | Ne Yazılır? |
| :--- | :--- | :--- |
| `GITHUB_TOKEN` | **Secret** (Şifreli) | GitHub'dan aldığın `repo` + `workflow` yetkili PAT anahtarı |
| `MCP_AUTH_KEY` | **Secret** (Şifreli) | Sadece senin AI istemcinin Worker'a erişmesi için belirlediğin gizli şifre |

> **⚠️ Kritik Güvenlik Kuralı:** `MCP_AUTH_KEY` koruması koymadan Worker'ını asla herkese açık bırakma. Aksi halde URL'ini bulan herkes senin GitHub hesabında işlem yapabilir.

5. Worker yayına alındığında sana verilen `.workers.dev` adresini ve `MCP_AUTH_KEY` bilgisini AI istemcinin **Remote MCP / Custom Connector** ayarlarına gir. Artık telefonundan bile GitHub'ını yönetebilirsin!

---

## 🌍 Sadece GitHub Değil: Kendi Farklı MCP'lerini de Üretebilirsin!

Bu mimariyi bir kez kurduğunda sadece GitHub ile sınırlı kalmazsın. Aynı Cloudflare Workers yapısıyla yapay zekaya **istediğin her sistemin kapısını açabilirsin**:

* **Kendi Web Siten / Backend API'n için MCP:** Kendi yazdığın bir API'yi (örneğin ürün ekleme, duyuru yayınlama, istatistik çekme) AI'a araç olarak bağlayabilirsin.
* **Cloudflare Yönetim MCP'si:** DNS kayıtlarını, Pages deploy durumlarını veya R2 dosyalarını sohbetten kontrol edebilirsin.
* **Discord / Telegram Bildirim MCP'si:** AI yeni bir özellik bitirip APK derlediğinde otomatik olarak Discord sunucuna veya Telegram kanalına sürüm notu atabilir.
* **Bulut Not Defteri / Hafıza MCP'si (Cloudflare KV / D1):** Proje fikirlerini, yapılacaklar listesini veya ders/çalışma planlarını doğrudan kendi veritabanına kaydettirebilirsin.

Tek yapman gereken, şablondaki `TOOLS` listesine yeni aracı eklemek ve `runTool` içine o servisin API isteğini yazmak — üstelik bu kodu da yine yapay zekaya yazdırabilirsin!

---

[← Ana Rehbere Dön](../README.md) | [Ekosistem ve Hosting Taktikleri →](./ekosistem-ve-hosting-taktikleri.md)
