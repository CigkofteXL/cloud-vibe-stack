# 💻 Safe Local PC MCP Starter Template (Zero-Dependency Node.js)

Sıfır bağımlılıklı (`npm install` gerektirmeyen), sadece `127.0.0.1` üzerinde dinleyen, **izinli şablon araçları + `gio trash` + KDE Connect** destekli örnek yerel MCP sunucusu.

* 🇹🇷 Detaylı Türkçe Rehber: [`docs/guvenli-pc-mcp-ve-kde-connect.md`](../../docs/guvenli-pc-mcp-ve-kde-connect.md)
* 🇬🇧 Detailed English Guide: [`docs/en/safe-local-pc-mcp-and-kde-connect.md`](../../docs/en/safe-local-pc-mcp-and-kde-connect.md)

## İçerik
* `server.mjs` — MCP JSON-RPC HTTP sunucusu (`127.0.0.1:8787`, `initialize`, `tools/list`, `tools/call`)
* `security.mjs` — Sabit zamanlı Bearer/path doğrulama, hassas klasör/dosya engelleme (Hard-Deny), izinli komut doğrulayıcı ve `audit.log` yazıcısı
* `tools.mjs` — Örnek güvenli araçlar: `fs_list_dir`, `fs_trash` (`gio trash`), `sys_overview`, `kde_list_devices`, `kde_send_text`, `kde_notify_desktop`
* `install-systemd.sh` — Otomatik token üreten ve `systemd --user` servisi kuran tek komutluk kurulum script'i
* `.env.example` — Örnek ortam değişkenleri

## Hızlı Başlangıç

```bash
chmod +x install-systemd.sh
./install-systemd.sh
```
