# 💻 Güvenli Yerel PC Erişimi & KDE Connect MCP Rehberi

Kodlama ve not işleri için **Cloudflare GitHub MCP** tek başına 7/24 yeterlidir. Peki bilgisayarın açıkken yapay zekanın **yerel dosyalarını düzenlemesini, sistem sağlığını kontrol etmesini, video/PDF araçlarını çalıştırmasını ve KDE Connect üzerinden telefonuna dosya/link/bildirim atmasını** istersen bunu sistemi riske atmadan nasıl yaparsın?

Bu rehber, yapay zekaya **rastgele terminal (`shell exec`) yetkisi vermeden**, sıfır bağımlılıklı (`npm install` gerektirmeyen) bir Node.js yerel MCP sunucusu + **Cloudflare Tunnel** ile kontrollü PC erişimi kurma mimarisini anlatır.

---

## 🛡️ Neden Rastgele Terminal Yerine "İzinli Şablon MCP"?

Bir yapay zekaya doğrudan `bash` / `sh` erişimi açmak ciddi riskler doğurur: yanlış bir `rm -rf`, tarayıcı çerezlerinin veya `.ssh` anahtarlarının okunması ya da beklenmeyen bir paket komutu sistemi bozabilir.

**Kontrollü PC MCP yaklaşımında 6 katmanlı güvenlik vardır:**

1. **Shell Yok (`execFile` / `spawn`):** Komutlar asla `bash -c` üzerinden geçmez; argümanlar dizi (`args[]`) olarak verilir. Komut enjeksiyonu (`; rm -rf`, `&&`, `|`) teknik olarak çalışmaz.
2. **İzinli İkili Liste (Allowlist):** Sadece açıkça izin verdiğin araçlar çalışabilir (`ffmpeg`, `yt-dlp`, `pdftotext`, `kdeconnect-cli`, `notify-send`, `git` vb.). `dnf`, `flatpak` ve `systemctl` gibi sistem araçları yalnızca **salt-okunur** (`status`, `info`, `list`) alt komutlarla sınırlandırılır.
3. **Kalıcı Silme Yok (`gio trash`):** Dosya silme aracı dosyayı kalıcı yok etmez, masaüstü **Çöp Kutusu'na** taşır; yanlışlık olursa tek tıkla geri alınır.
4. **Hard-Deny (Yasaklı Yollar):** `.ssh`, `.gnupg`, `.aws`, tarayıcı profilleri (`google-chrome`, `chromium`, `mozilla`, `zen`), `.env`, `id_ed25519` ve `/etc/shadow` gibi hassas yollar kod seviyesinde tamamen kilitlidir.
5. **Sadece `127.0.0.1` + Cloudflare Tunnel:** Sunucu dış ağa port açmaz, sadece `127.0.0.1` üzerinde `8787` portunu dinler. Dışarıdan erişim, modemde port yönlendirmeden **Cloudflare Tunnel (`cloudflared`)** üzerinden şifreli olarak sağlanır.
6. **Sabit Zamanlı Token & Denetim Logu:** Her istek `crypto.timingSafeEqual` ile `MCP_AUTH_KEY` kontrolünden geçer ve her araç çağrısı yerel `~/.local/share/local-pc-mcp/audit.log` dosyasına tarih damgasıyla kaydedilir.

---

## 🧩 Sistem Mimarisi

```text
Telefon / Tarayıcı (AI Sohbet)
        │  HTTPS + Bearer Token / Gizli Yol
        ▼
Cloudflare Tunnel (cloudflared)
        │  Şifreli Tünel (Port Açma Yok)
        ▼
127.0.0.1 (Port 8787) — Yerel Node.js MCP Sunucusu (0 Bağımlılık)
   ├── Dosya Araçları (list, read, write, move, gio trash, search)
   ├── Sistem İzleme (CPU/RAM/disk/pil, top processes, journalctl)
   ├── KDE Connect (telefon listele, dosya gönder, metin/link/ping at)
   └── İzinli Araç Çalıştırıcı (ffmpeg, yt-dlp, pdftotext, arka plan işleri)
```

---

## 🚀 Adım Adım Kurulum (Linux / Fedora KDE Örneği)

> Hazır, sadeleştirilmiş ve sıfır bağımlılıklı başlangıç şablonu: **[`templates/safe-local-pc-mcp/`](../templates/safe-local-pc-mcp/README.md)**

### Adım 1: Gereksinimleri Kur

```bash
# Fedora Linux
sudo dnf install -y nodejs openssl kde-connect libnotify

# Ubuntu / Debian
# sudo apt install -y nodejs openssl kdeconnect libnotify-bin
```

* Telefonuna **KDE Connect** uygulamasını kur ve bilgisayarınla aynı Wi-Fi ağında eşleştir.
* Terminalde eşleşmeyi test et:
  ```bash
  kdeconnect-cli --list-available
  ```

### Adım 2: Şablonu İndir ve `systemd` Kullanıcı Servisi Olarak Kur

1. `templates/safe-local-pc-mcp/` klasörünü bilgisayarına kopyala (örneğin `~/local-pc-mcp`).
2. Kurulum script'ini çalıştır:
   ```bash
   cd ~/local-pc-mcp
   chmod +x install-systemd.sh
   ./install-systemd.sh
   ```
3. Script otomatik olarak:
   * `openssl rand -hex 32` ile güçlü bir `MCP_AUTH_KEY` üretir ve `~/.config/local-pc-mcp/env` içine `chmod 600` ile kaydeder.
   * Bir `systemd --user` servisi oluşturup sunucuyu başlatır (`127.0.0.1`, port `8787`).
   * Bilgisayar her açıldığında servis arka planda otomatik ayağa kalkar; kapandığında erişim de doğal olarak kapanır.

### Adım 3: Cloudflare Tunnel ile Güvenli HTTPS Adresi Aç

Modem ayarlarıyla veya statik IP ile uğraşmadan yerel `8787` portunu internete açmanın en temiz yolu **Cloudflare Tunnel** kullanmaktır:

1. `cloudflared` aracını kur ve Cloudflare hesabına bağla.
2. **Cloudflare Zero Trust → Networks → Tunnels** üzerinden yeni bir tünel oluştur.
3. Public Hostname olarak kendi alt alan adını seç, servis türünü **HTTP**, hedefi de **`127.0.0.1` / port `8787`** olarak yönlendir.
4. *(İsteğe bağlı ekstra güvenlik)* Cloudflare Access veya özel bir gizli yol (`/mcp/<TOKEN>`) ile bağlantıyı sınırla.

### Adım 4: AI İstemcisine Bağla

AI istemcinin Remote MCP ayarlarına:
* **URL:** `<TUNNEL_URL>/mcp` *(veya özel header desteklemeyen istemcilerde `<TUNNEL_URL>/mcp/<TOKEN>`)*
* **Auth Header:** `Authorization: Bearer <TOKEN>`

---

## 💡 Günlük Hayatta Neler Yapabilirsin?

* **Telefona Hızlı Dosya & Link Gönderimi:** *"Downloads klasöründeki son PDF dosyasını KDE Connect ile telefonuma gönder."*
* **Akıllı Disk & Sistem Temizliği:** *"Ev dizinimde en çok yer kaplayan 10 klasörü göster, gereksiz eski kurulum dosyalarını çöp kutusuna taşı."*
* **Masaüstü Bildirimi & Hatırlatma:** *"Bilgisayarda masaüstü bildirimi çıkar: 10 dakika mola."*
* **Arka Planda Medya/PDF İşleri:** *"Downloads'taki videoyu `ffmpeg` ile arka planda sıkıştırıp MP4'e çevir, bitince durumunu söyle."*

---

## ⚠️ Altın Güvenlik Kuralları

1. **Asla `0.0.0.0` dinleme:** `MCP_HOST` her zaman `127.0.0.1` kalmalıdır.
2. **Token'ı paylaşma ve loglama:** `~/.config/local-pc-mcp/env` dosyası `chmod 600` ile korunmalı ve asla Git'e eklenmemelidir.
3. **Allowlist'i dar tut:** İhtiyacın olmayan hiçbir komutu izinli ikili listesine ekleme.
4. **Denetim logunu arada kontrol et:** `~/.local/share/local-pc-mcp/audit.log` dosyasında yapay zekanın yaptığı her çağrıyı şeffaf şekilde görebilirsin.
