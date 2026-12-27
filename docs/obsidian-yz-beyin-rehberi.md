# 🧠 Obsidian + GitHub ile 7/24 YZ Beyin (Orkestratör) Kurulumu

**Syncthing** veya ücretli Obsidian Sync olmadan; tek bir **gizli (private) GitHub reposu** üzerinden **Bilgisayar + Android Telefon + Yapay Zeka (Cloudflare GitHub MCP)** üçlüsünü tamamen ücretsiz (0 TL) ve 7/24 senkronize etme rehberi.

---

## 🎯 Neden Syncthing Yerine GitHub + Obsidian?

| Özellik | Syncthing | GitHub + Obsidian + GitHub MCP |
| :--- | :--- | :--- |
| **PC Kapalıyken Senkron** | ❌ İki cihaz aynı anda açık olmalı | ✅ GitHub 7/24 açık, PC kapalıyken de telefondan senkron olur |
| **Yapay Zeka Erişimi** | ❌ AI yerel dosyalara erişemez | ✅ AI, Cloudflare GitHub MCP üzerinden notları okuyup günceller |
| **Sürüm Geçmişi / Geri Alma** | ❌ Kısıtlı | ✅ Her değişiklik Git commit olarak saklanır, tek tıkla geri alınır |
| **Maliyet** | Ücretsiz | **0 TL** (GitHub sınırsız private repo) |

---

## 🧩 Sistem Nasıl Çalışır?

1. **Merkez (GitHub Private Repo):** Tüm Obsidian notların, tema snippet'ların ve YZ beyin dosyaların gizli bir GitHub reposunda (örneğin `obsidian-beyin`) durur.
2. **Bilgisayar (Obsidian Git + OpenSSH):** PC'deki Obsidian, **Obsidian Git** eklentisi ile değişiklikleri arka planda otomatik çeker (`pull`) ve gönderir (`push`).
3. **Android Telefon (GitSync + Obsidian):** Telefonda **GitSync** uygulaması aynı repoyu yerel bir klasöre senkronlar; Android Obsidian bu klasörü kasa (vault) olarak açar.
4. **Yapay Zeka (Gemini + Cloudflare GitHub MCP):** Bilgisayarın kapalı olsa bile AI sohbetten `obsidian-beyin` reposundaki görevleri, kararları ve proje durumlarını okuyup doğrudan günceller.

---

## 🚀 Adım Adım Kurulum

### Adım 1: Gizli GitHub Reposunu ve `.gitignore` Dosyasını Hazırla

1. GitHub'da **Private (Gizli)** bir repo oluştur (örneğin `obsidian-beyin`).
2. Bilgisayar ve telefon arasındaki arayüz dosyalarının çakışmaması (merge conflict olmaması) için reponun kök dizinine şu `.gitignore` dosyasını ekle *(hazır şablon: [`templates/obsidian-amoled-theme/.gitignore`](../templates/obsidian-amoled-theme/.gitignore))*:

```gitignore
# Obsidian arayüz ve önbellek dosyaları (çakışma önleyici)
.obsidian/workspace.json
.obsidian/workspace-mobile.json
.obsidian/cache
.trash/

# Eski Syncthing kalıntıları (varsa)
.stfolder/
.stignore
```

> **Neden önemli?** `workspace.json` her sekme açtığında değişir. Bunu yoksaymazsan PC ve telefon arasında sürekli gereksiz çakışma (conflict) çıkar.

---

### Adım 2: Bilgisayarda Git + OpenSSH + Obsidian Git Kurulumu (2FA Hatasız)

GitHub artık klasik parola ile HTTPS push kabul etmediği için **2FA / kimlik doğrulama hatası** yaşamamanın en temiz yolu **GitHub CLI (`gh`) + OpenSSH** kullanmaktır.

1. **Git ve GitHub CLI kur** (Fedora Linux örneği; Ubuntu'da `apt`, Windows'ta `winget` kullanabilirsin):
   ```bash
   sudo dnf install git gh openssh-clients
   ```
2. **GitHub'a SSH üzerinden giriş yap:**
   ```bash
   gh auth login
   ```
   * *What account?* → `GitHub.com`
   * *Preferred protocol?* → **`SSH`** seç (en kritik adım!)
   * *Generate a new SSH key?* → `Yes` (OpenSSH anahtarını otomatik üretip GitHub hesabına yükler)
   * *Authenticate via browser* → Tarayıcıda tek seferlik kodu girip onayla.
3. **Repoyu bilgisayarına klonla:**
   ```bash
   git clone git@github.com:KULLANICI_ADIN/obsidian-beyin.git ~/Obsidian/obsidian-beyin
   ```
4. **Obsidian'da kasayı aç ve eklentiyi kur:**
   * Obsidian'ı aç → **Open folder as vault** → `~/Obsidian/obsidian-beyin` klasörünü seç.
   * **Settings → Community plugins** → Restricted mode'u kapat → **Browse** → **`Git`** (Obsidian Git) eklentisini kur ve etkinleştir.
   * **Git eklentisi ayarları:**
     * *Auto commit-and-sync interval (minutes):* `5` (veya `10`)
     * *Auto pull on startup:* `Açık`
     * *Pull updates on startup:* `Açık`

---

### Adım 3: Android Telefonda GitSync + Obsidian Kurulumu

Telefonda Obsidian Git eklentisi mobil Git motoru yüzünden yavaş veya kararsız olabiliyor. Bunun yerine **GitSync** uygulamasını kullanmak çok daha hızlı ve sorunsuzdur:

1. Android telefonuna **GitSync** uygulamasını kur (Play Store veya F-Droid / GitHub Releases).
2. GitSync içinde GitHub hesabınla giriş yap (OAuth ile tek tıkla bağlanır, token kopyalamana bile gerek kalmaz).
3. `obsidian-beyin` reponu seç ve telefonunda temiz bir klasöre klonla (örneğin `Documents/obsidian-beyin`).
4. GitSync ayarlarından **Otomatik Senkronizasyon (Auto-sync)** ve **Uygulama açılış/kapanış tetikleyicisi** (Obsidian açılınca pull, kapanınca push) seçeneklerini aktif et.
5. Android **Obsidian** uygulamasını aç → **Mevcut klasörü kasa olarak aç** → `Documents/obsidian-beyin` klasörünü seç.

Artık telefonda yazdığın not saniyeler içinde GitHub'a gider, bilgisayarını açtığında otomatik önüne düşer.

---

### Adım 4: YZ Beyin (Orkestratör) İskeletini Oluştur

Yapay zekanın her yeni sohbette bağlamı kaybetmemesi ve birden fazla sohbetin/ajanın ortak hafıza kullanabilmesi için kasanı **iki net bölgeye** ayır:

```text
obsidian-beyin/
├── Kisisel/             # Sadece senin özel notların (AI buraya dokunmaz)
└── YZ-Beyin/            # Yapay zeka ile ortak çalışma alanı
    ├── README.md        # Hızlı erişim ve temel kurallar
    ├── 00-Durum.md      # Şu an hangi aşamadayız, aktif öncelik ne?
    ├── 01-Gorevler.md   # Yapılacaklar, aktif işler ve tamamlananlar
    ├── 02-Kurallar.md   # Her sohbetin uyması gereken ortak çalışma protokolü
    ├── 03-Kararlar.md   # Mimari kararlar ve gerekçeleri (bağlam kaybını önler)
    └── Projeler/        # Her proje/uygulama için ayrı kısa durum notları
```

**Altın Kural:**
* `Kisisel/` klasörü senin özel alanındır; açıkça istemediğin sürece yapay zeka buraya dokunmaz.
* `YZ-Beyin/` ortak alandır; yapay zeka işe başlarken `00-Durum.md` ve `01-Gorevler.md` dosyalarını okur, iş bitiminde yaptıklarını işler.

---

### Adım 5: Göz Yormayan AMOLED Temayı PC ve Telefona Otomatik Senkronla

Obsidian CSS snippet'larını `.obsidian/snippets/` klasörüne koyduğunda, Git senkronizasyonu sayesinde tema **hem bilgisayarına hem telefonuna otomatik yansır**.

1. Hazır tema dosyasını kopyala: [`templates/obsidian-amoled-theme/haduva-amoled.css`](../templates/obsidian-amoled-theme/haduva-amoled.css)
2. Kasanın içindeki `.obsidian/snippets/haduva-amoled.css` yoluna yapıştır.
3. Obsidian'da (hem PC hem mobilde bir kez): **Ayarlar → Görünüm (Appearance) → CSS parçacıkları (CSS snippets)** bölümünden `haduva-amoled` anahtarını aç.

> **Tema Özellikleri:** Gerçek `#000000` AMOLED siyah zemin, sert beyaz yerine göz yormayan kırık beyaz metin (`#d8e1dd`), zümrüt yeşili vurgular (`#0ca16d`) ve mobil üst/alt araç çubuklarıyla tam uyum.

---

### Adım 6: Yapay Zekayı (Gemini + GitHub MCP) Kasana Bağla

Eğer [Cloudflare Workers Remote GitHub MCP](cloudflare-mcp-kurulumu.md) kurulumunu yaptıysan ek hiçbir ayar gerekmez! Aynı GitHub PAT (`repo` izni olan) zaten gizli `obsidian-beyin` repona erişebilir.

Yeni bir sohbete başlarken yapay zekaya şunu yazman yeterli:

```text
GitHub'daki `KULLANICI_ADIN/obsidian-beyin` reposunda `YZ-Beyin/00-Durum.md` ve `YZ-Beyin/01-Gorevler.md` dosyalarını oku. Kaldığımız yerden devam edelim; iş bitiminde bu iki dosyayı güncelle.
```

---

## 💻 Bonus: Kontrollü PC Erişimi Fikri (Genel Kullanım İçin)

Kod ve not işleri için **GitHub MCP** tek başına yeterlidir ve bilgisayarın kapalıyken bile 7/24 çalışır. Ancak bilgisayarın açıkken yerel dosyalara, sistem durumuna veya telefona dosya gönderimine ihtiyacın olursa:

* Rastgele terminal komutu (`shell exec`) yetkisi vermek yerine **izinli şablon araçlar** (örneğin sadece belirli dizin okuma, `gio trash` ile güvenli çöp kutusuna taşıma, sistem özeti ve **KDE Connect** ile telefona metin/dosya gönderme) tanımlayan kontrollü bir yerel MCP sunucusu kurmak çok daha güvenlidir.
* Böylece yapay zeka sistem dosyalarına veya tehlikeli komutlara dokunmadan sadece izin verdiğin günlük işleri (dosya düzenleme, video/PDF aracı çalıştırma, telefona bildirim/dosya atma) yapabilir.

---

## 🛠️ Sık Karşılaşılan Sorunlar

* **`Authentication failed` / 2FA hatası (PC):** HTTPS URL yerine SSH URL (`git@github.com:...`) kullandığından emin ol. `git remote -v` ile kontrol edip gerekirse `git remote set-url origin git@github.com:KULLANICI_ADIN/obsidian-beyin.git` komutunu çalıştır.
* **Telefonda ve PC'de çakışma (Merge Conflict):** `.gitignore` dosyasında `.obsidian/workspace.json` ve `.obsidian/workspace-mobile.json` satırlarının olduğundan emin ol. Daha önce commit'lendiyse `git rm --cached .obsidian/workspace.json` ile takipten çıkar.
* **Mobil temada snippet görünmüyor:** GitSync ile son değişiklikleri çektiğinden emin ol, ardından Obsidian mobil ayarlarında **CSS snippets** yanındaki yenile (🔄) ikonuna bas.
