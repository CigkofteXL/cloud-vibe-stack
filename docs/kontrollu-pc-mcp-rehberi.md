# 🖥️ Kontrollü PC MCP & KDE Connect Rehberi (Sıfır Bağımlılık)

Yapay zekaya bilgisayarına **sınırsız terminal (`shell exec`) yetkisi vermeden**; sadece izin verdiğin güvenli araçlarla (dosya okuma/taşıma, çöp kutusu, sistem sağlığı, izinli medya/PDF komutları ve **KDE Connect** ile telefona dosya/bildirim gönderme) kendi Linux PC'ni uzaktan yönetme rehberi.

> **Önemli Ayrım:** Kod yazma ve not senkronu için **Cloudflare GitHub MCP** tek başına yeterlidir ve PC kapalıyken bile 7/24 çalışır. Bu rehberdeki **Yerel PC MCP**, sadece bilgisayarın açıkken yerel dosyalarla, sistem durumuyla veya telefonla (KDE Connect) iş yapmak istediğin senaryolar içindir.

---

## 🛡️ Neden Rastgele Terminal Komutu Yerine Kontrollü MCP?

Yapay zekaya doğrudan `bash -c "..."` yetkisi vermek büyük güvenlik riski taşır: yanlış bir `rm -rf`, tarayıcı şifrelerinin/çerezlerinin okunması veya `.ssh` / `.env` dosyalarının dışarı sızması mümkündür.

Bunun yerine **sıfır bağımlılıklı (yalnızca Node.js yerleşik modülleri)** bir yerel MCP sunucusunda şu 6 güvenlik katmanını zorunlu kılıyoruz:

1. **Hard Deny (Kod Seviyesinde Yasaklı Yollar):** `~/.ssh`, `~/.gnupg`, `~/.aws`, `~/.kube`, tarayıcı profilleri (`google-chrome`, `chromium`, `BraveSoftware`, `mozilla`, `zen`), `/etc/shadow`, `/root` ve `.env` / `id_ed25519` / `cookies.sqlite` gibi hassas dosyalar kod seviyesinde kalıcı olarak engellenir.
2. **Shell Yok (`execFile` + Argüman Dizisi):** Komutlar asla `bash -c` üzerinden çalıştırılmaz; `child_process.execFile` ile doğrudan ikili dosya (binary) ve argüman dizisi olarak çağrılır. Komut enjeksiyonu (`;`, `&&`, `|`) imkânsızdır.
3. **İzinli İkili Liste (Allowlist) + Salt-Okunur Alt Komutlar:** Yalnızca belirlediğin araçlara (`ffmpeg`, `yt-dlp`, `pdftotext`, `kdeconnect-cli`, `git`, `tar`, `zip` vb.) izin verilir. `dnf`, `flatpak` ve `systemctl` gibi sistem araçları yalnızca salt-okunur (`info`, `search`, `list`, `status`) alt komutlarla sınırlandırılır.
4. **Kalıcı Silme Yok (`gio trash`):** Silme aracı dosyaları kalıcı olarak silmez; Linux masaüstü Çöp Kutusu'na (`gio trash`) gönderir.
5. **Yalnızca `127.0.0.1` + Sabit Zamanlı Token Doğrulaması:** Sunucu internete açık port dinlemez; sadece `127.0.0.1:8787` üzerinde çalışır ve `crypto.timingSafeEqual` ile uzun rastgele `MCP_AUTH_KEY` doğrular.
6. **Denetim Kaydı (Audit Log):** AI'ın çağırdığı her araç ve argüman `~/.local/share/linux-pc-mcp/audit.log` dosyasına tarih damgasıyla işlenir.

---

## 🧰 Örnek Araç Seti (Neler Yapabilir?)

| Kategori | Örnek Araçlar | Ne İşe Yarar? |
| :--- | :--- | :--- |
| **Dosya Yönetimi** | `fs_list_dir`, `fs_read_file`, `fs_write_file`, `fs_move`, `fs_trash`, `fs_search` | Klasör listeleme, dosya arama, düzenleme ve güvenli çöp kutusuna taşıma |
| **Sistem & Log** | `sys_overview`, `sys_top_processes`, `sys_disk_hogs`, `sys_journal` | CPU/RAM/disk/pil özeti, en çok yer kaplayan dosyaları bulma, servis logları |
| **KDE Connect** | `kde_list_devices`, `kde_send_file`, `kde_send_text`, `kde_notify_desktop` | PC'deki bir dosyayı veya linki tek komutla Android telefona atma, masaüstü bildirimi |
| **İzinli Araçlar** | `run_tool_cmd`, `bg_start_job`, `bg_job_status` | `ffmpeg`, `yt-dlp`, `pdftotext`, `dnf info` gibi izinli araçları kısa veya arka plan işi olarak çalıştırma |

---

## 🚀 Adım Adım Kurulum (Linux / Fedora KDE Örneği)

### Adım 1: Hazır Şablonu İndir ve Kur

Hazır sıfır bağımlılıklı şablon dosyaları: [`templates/linux-pc-mcp/`](../templates/linux-pc-mcp/)

```bash
# Node.js ve KDE Connect CLI yüklü olduğundan emin ol (Fedora örneği)
sudo dnf install -y nodejs kde-connect

# Şablon klasörüne geç ve kurulum scriptini çalıştır
chmod +x install.sh
./install.sh
```

`install.sh` betiği şunları otomatik yapar:
* `openssl rand -hex 32` ile güçlü bir `MCP_AUTH_KEY` üretip `~/.config/linux-pc-mcp/env` içine `chmod 600` izniyle kaydeder.
* `~/.config/systemd/user/linux-pc-mcp.service` dosyasını oluşturur.
* Servisi `systemctl --user enable --now` ile başlatır; bilgisayar her açıldığında arka planda otomatik çalışır.

### Adım 2: Cloudflare Tunnel (`cloudflared`) ile Güvenli Uzak Erişim

Ev ağına port açmadan, modem ayarlarıyla uğraşmadan `127.0.0.1:8787` adresini HTTPS üzerinden AI istemcine bağlamak için **Cloudflare Tunnel** kullan:

1. `cloudflared` kur ve Cloudflare hesabınla giriş yap (`cloudflared tunnel login`).
2. **Cloudflare Zero Trust → Networks → Tunnels** üzerinden yeni bir tünel oluştur.
3. **Public Hostname** olarak kendi alt domainini (ör. `<TUNNEL_HOST>`) → hedef servis tipi `HTTP` ve adres **`127.0.0.1:8787`** şeklinde eşle.
4. Bilgisayarın kapalıyken tünel doğal olarak kapalı kalır; açtığın anda birkaç saniye içinde otomatik yeniden bağlanır.

### Adım 3: AI İstemcisine (Remote MCP) Bağla

AI istemcinin Remote MCP ayarlarına iki yöntemden biriyle bağlanabilirsin:
* **Bearer Header ile:** Host `<TUNNEL_HOST>/mcp` (HTTPS) + Header `Authorization: Bearer <MCP_AUTH_KEY>`
* **Gizli Yol ile (Header desteklemeyen istemciler için):** Host `<TUNNEL_HOST>/mcp/<MCP_AUTH_KEY>` (HTTPS)

---

## 📱 KDE Connect İpuçları

* Bilgisayarında ve Android telefonunda **KDE Connect** uygulamasını açıp aynı Wi-Fi ağında bir kez eşleştir.
* AI'a *"Downloads klasöründeki son PDF dosyasını telefonuma gönder"* dediğinde önce `kde_list_devices` ile ulaşılabilir cihaz ID'sini bulur, ardından `kde_send_file` ile doğrudan telefona yollar.
* Uzun bir video dönüştürme (`ffmpeg`) veya indirme (`yt-dlp`) işi bittiğinde `kde_notify_desktop` veya `kde_send_text` (ping modu) ile sana bildirim atmasını isteyebilirsin.

---

## 🔍 Güvenlik ve İzleme

* **Anlık servis durumu:** `systemctl --user status linux-pc-mcp.service`
* **AI ne çalıştırdı? (Denetim günlüğü):** `tail -f ~/.local/share/linux-pc-mcp/audit.log`
* **Acil durdurma:** `systemctl --user stop linux-pc-mcp.service`
