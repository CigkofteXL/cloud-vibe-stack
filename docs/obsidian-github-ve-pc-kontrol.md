# 🧠 Obsidian + GitHub Senkronu, YZ Beyin İskeleti ve Kontrollü PC Erişimi (KDE Connect & MCP)

<p align="left">
  🇹🇷 <b>Türkçe</b> &nbsp;|&nbsp; 🇬🇧 <a href="en/obsidian-github-and-pc-control.md">English</a>
</p>

Bulut tabanlı vibe-coding ekosistemini sadece kod repolarıyla sınırlı tutmak zorunda değilsin. Bu rehberde;

1. **Obsidian** notlarını ücretli abonelik veya Syncthing uğraşı olmadan **gizli bir GitHub reposu** üzerinden PC + Android arasında ücretsiz senkronize etmeyi,
2. Bu kasanın içine yapay zekaların **GitHub MCP** ile 7/24 okuyup güncelleyebileceği ortak bir **`YZ-Beyin` (Orkestratör Hafızası)** kurmayı,
3. Göz yormayan **AMOLED Obsidian temasını** ekleyip telefona kadar otomatik senkronlamayı,
4. Bilgisayarına rastgele terminal yetkisi vermek yerine **kontrollü, izin listeli (allowlist) bir yerel PC MCP + KDE Connect** köprüsü kurmanın mantığını adım adım anlatıyorum.

---

## 1. Neden Syncthing Yerine Gizli GitHub Reposu?

Obsidian Sync ücretli; Syncthing ise iki cihazın aynı anda açık olmasını veya çakışma dosyalarıyla uğraşmayı gerektirebiliyor. **Gizli (Private) GitHub Reposu** kullandığında tek taşla 3 kuş vurursun:

| Özellik | Syncthing | Gizli GitHub Reposu |
| :--- | :--- | :--- |
| **Maliyet** | 0 TL | **0 TL** |
| **PC kapalıyken telefondan senkron** | Çalışmaz (aracı sunucu yoksa) | **7/24 Çalışır** |
| **Eski sürümlere dönme / yedek** | Kısıtlı | **Tam Git geçmişi** |
| **Yapay Zeka (MCP) doğrudan erişimi** | Yok | **GitHub MCP ile anında okuma & yazma** |

---

## 2. Adım Adım Obsidian + GitHub Senkron Kurulumu

### Adım 1: Gizli GitHub Reposunu Aç
1. GitHub'da **Private (Gizli)** bir repo oluştur (örnek: `obsidian-beyin`).
2. Kök dizine aşağıdaki `.gitignore` dosyasını ekle ki cihazlar arası gereksiz önbellek dosyaları çakışma çıkarmasın:

```gitignore
.obsidian/workspace.json
.obsidian/workspace-mobile.json
.obsidian/cache
.trash/
.DS_Store
Thumbs.db
```

> **Not:** `.obsidian/snippets/` klasörünü `.gitignore`'a **ekleme**! Böylece bilgisayarda eklediğin CSS temaları ve ayarlar telefona da otomatik senkronize olur.

### Adım 2: Bilgisayarda Git + SSH (`gh` ile 2FA Sorunsuz) ve Obsidian Git Kurulumu

GitHub hesaplarında 2FA (iki adımlı doğrulama) açık olduğunda klasik HTTPS şifresiyle push atarken hata alırsın. En temiz yol **OpenSSH + GitHub CLI (`gh`)** kullanmaktır:

1. **Git, OpenSSH ve `gh` kur (Fedora Linux örneği):**
   ```bash
   sudo dnf install -y git gh openssh
   ```
2. **GitHub CLI ile giriş yap ve SSH anahtarı bağla:**
   ```bash
   gh auth login
   ```
   Açılan sihirbazda **GitHub.com → SSH → Generate a new SSH key (veya mevcut anahtarını seç) → Login with a web browser** adımlarını izle. Bu işlem SSH anahtarını otomatik oluşturup GitHub hesabına ekler.
3. **Repoyu bilgisayarına klonla:**
   ```bash
   git clone git@github.com:<kullanici-adin>/obsidian-beyin.git ~/Obsidian/obsidian-beyin
   ```
4. **Obsidian'da kasayı aç ve `Obsidian Git` eklentisini kur:**
   * Obsidian → **Ayarlar → Topluluk Eklentileri** → **Obsidian Git** eklentisini kurup aktifleştir.
   * Eklenti ayarlarından önerilen pratik yapılandırma:
     * **Auto backup interval (minutes):** `5` veya `10`
     * **Auto pull interval (minutes):** `5`
     * **Pull updates on startup:** Açık
     * **Disable push:** Kapalı (otomatik push atsın)

### Adım 3: Android Telefonda `GitSync` ile Senkronizasyon

Android'de Obsidian Git eklentisi mobil kısıtlamalar yüzünden bazen hantal kalabiliyor. Bunun yerine Android'de **GitSync** uygulaması çok daha kararlı ve hızlı çalışır:

1. Android telefonuna **GitSync** ve **Obsidian** uygulamalarını kur.
2. **GitSync** uygulamasını aç → GitHub ile bağlan (OAuth veya sadece bu repoya yetkili Fine-Grained PAT / SSH key ile).
3. Gizli `obsidian-beyin` reponu seç ve telefon hafızasında temiz bir klasöre (örnek: `Documents/obsidian-beyin`) klonla.
4. GitSync ayarlarından **Auto Sync** (örneğin uygulama açılıp kapanınca veya belirli aralıklarla) seçeneğini aktif et.
5. **Obsidian** mobil uygulamasını aç → **Mevcut klasörü kasa olarak aç** diyerek `Documents/obsidian-beyin` klasörünü seç.

Artık bilgisayarda yazdığın bir not dakikalar içinde telefona, telefonda aldığın bir not da bilgisayara ve GitHub'a otomatik akar.

---

## 3. `YZ-Beyin` (Orkestratör Hafızası) İskeleti

Aynı anda birden fazla proje yürütürken veya farklı AI sohbetleri açarken her seferinde *"şunu yapmıştık, şu kararı almıştık"* diye tekrar anlatmamak için kasanın içinde iki ayrı bölge oluştur:

```text
obsidian-beyin/
├── Kisisel/             # Senin özel notların (AI açıkça istenmedikçe buraya DOKUNMAZ)
└── YZ-Beyin/            # Yapay zekaların ortak hafıza ve orkestrasyon merkezi
    ├── README.md        # Klasör haritası ve temel kurallar
    ├── 00-Durum.md      # Şu an hangi aşamadayız, aktif odak ne?
    ├── 01-Gorevler.md   # Yapılacaklar, devam edenler ve bitenler
    ├── 02-Kurallar.md   # Her sohbetin/ajanın uyması gereken çalışma protokolü
    ├── 03-Kararlar.md   # Mimari ve ürün kararlarının "neden"leri
    └── Projeler/        # Her proje için tek sayfalık özet durum notu
```

### Nasıl Kullanılır?
* **İş başı yaparken:** Yeni bir AI sohbeti açtığında sadece şunu yaz:
  > *"GitHub MCP üzerinden `obsidian-beyin` reposundaki `YZ-Beyin/00-Durum.md`, `01-Gorevler.md` ve `02-Kurallar.md` dosyalarını oku; kaldığımız yerden devam edelim."*
* **İş bitiminde:** Sohbeti kapatmadan önce:
  > *"Bugün yaptıklarımızı `YZ-Beyin/00-Durum.md` ve `01-Gorevler.md` dosyalarına kısa ve net şekilde işle."*
* **Senin kontrolün:** Kodlar yine kendi proje repolarında kalır; sen otobüste veya yatakta telefondan Obsidian'ı açıp `01-Gorevler.md` içine bir madde eklersin, bir sonraki sohbette yapay zeka o maddeyi doğrudan görür.

---

## 4. Göz Yormayan AMOLED Tema (PC + Telefon Senkron)

Gece karanlıkta not okurken sert beyaz yazılar ve gri arka planlar gözü yorar. Bunun için hazır **[`templates/obsidian-amoled-theme.css`](../templates/obsidian-amoled-theme.css)** dosyasını kullanabilirsin:

1. Dosyayı kasanın içindeki `.obsidian/snippets/haduva-amoled.css` konumuna kaydet (veya GitHub MCP ile doğrudan repoya eklet).
2. Obsidian'da **Ayarlar → Görünüm (Appearance) → CSS Parçacıkları (CSS Snippets)** bölümünü yenile ve **`haduva-amoled`** anahtarını aç.
3. `.obsidian/snippets/` GitHub'a senkronlandığı için telefonunda da aynı anahtarı açtığında mobil üst bar ve araç çubuğu dahil tam AMOLED siyah görünüm aktif olur.

---

## 5. Kontrollü PC Erişimi ve KDE Connect MCP Mimarisi

Proje geliştirme tarafında **Cloudflare GitHub MCP** tek başına yetiyor. Ancak günlük kullanımda *"bilgisayarımdaki Downloads klasörüne bak, şu videoyu dönüştür, büyük dosyaları bul veya şu dosyayı telefonuma gönder"* gibi işler için yapay zekaya bilgisayarına erişim vermek isteyebilirsin.

### Neden Rastgele Terminal (`bash` / `exec`) Vermemelisin?
Yapay zekaya sınırsız shell yetkisi vermek risklidir: yanlış bir `rm -rf`, sistem dosyalarına yazma veya beklenmedik bir komut zinciri bilgisayarına zarar verebilir.

Bunun yerine **izin listeli (allowlist) ve kontrollü yerel MCP sunucusu** mimarisi çok daha güvenlidir:

```text
[Telefon / Gemini AI]
        │  HTTPS + Bearer Token
        ▼
[Cloudflare Tunnel (cloudflared)]
        │  Sadece localhost (port dışarı açık değil)
        ▼
[Yerel Node.js MCP Sunucusu (127.0.0.1:8787)]
   ├── Dosya Araçları     → Sadece $HOME içi; silme yok, Çöp Kutusu (gio trash) var
   ├── Sistem Araçları    → CPU/RAM/Disk özeti, en çok yer kaplayan klasörler, journalctl
   ├── İzinli Medya/CLI   → Shell yok (execFile); sadece ffmpeg, yt-dlp, pdftotext vb.
   └── KDE Connect        → Eşleşmiş telefona dosya, link veya masaüstü bildirimi gönder
```

### Temel Güvenlik Prensipleri (Kendi PC MCP'ni Kurarken)
1. **Sadece `127.0.0.1` Dinleme:** Sunucuyu asla `0.0.0.0` ile ağa açma; dış erişimi sadece **Cloudflare Tunnel** üzerinden HTTPS + güçlü bir `MCP_AUTH_KEY` (örneğin `openssl rand -hex 32`) ile sağla.
2. **Kalıcı Silme Yasağı:** `fs.rm` yerine masaüstünün Çöp Kutusu komutunu (`gio trash`) bağla; yanlışlıkla silinen dosya geri alınabilsin.
3. **Hassas Klasör Koruması:** `~/.ssh`, `~/.gnupg`, `/etc`, `.env` gibi kritik yolları sunucu kodunda yasaklı liste (denylist) ile kilitle.
4. **Shell Injection Engeli:** Komutları `sh -c "..."` ile değil, doğrudan ikili dosya + argüman dizisiyle (`child_process.execFile`) ve yalnızca izinli araçlar (`ffmpeg`, `yt-dlp`, `pdftotext`, `dnf info/search` vb.) için çalıştır.
5. **KDE Connect Şablonları:** Linux (Fedora KDE) kullanıyorsan `kdeconnect-cli` komutlarını hazır araçlara sar:
   * Eşleşmiş cihazları listeleme (`--list-available`)
   * Telefona dosya gönderme (`--share <dosya>`)
   * Telefona metin/link veya ping atma (`--share-text` / `--ping-msg`)
   * Masaüstü bildirimi gösterme (`notify-send`)
6. **Arka Planda Otomatik Başlatma:** Sunucuyu `~/.config/systemd/user/` altında bir **user systemd servisi** olarak tanımla (`systemctl --user enable --now`). Bilgisayarın açık olduğu her an MCP hazır olur; kapalı olduğunda ise erişim doğal olarak kapanır.

---

## 🔗 İlgili Rehberler

* ☁️ [Cloudflare Workers Remote MCP Kurulumu](cloudflare-mcp-kurulumu.md)
* 🧠 [Proje Hafızası (`MIMARI.md`) Taktiği](proje-hafizasi-takigi.md)
* 🎨 [Hazır AMOLED Obsidian Teması (`templates/obsidian-amoled-theme.css`)](../templates/obsidian-amoled-theme.css)
