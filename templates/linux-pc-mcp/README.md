# 🖥️ Controlled Linux PC MCP Starter Template

Sıfır bağımlılıklı (`npm install` gerektirmeyen) güvenli yerel Linux PC MCP sunucusu için güvenlik katmanı (`security.mjs`) ve `systemd --user` kurulum betiği (`install.sh`).

* 🇹🇷 Tam Kurulum Rehberi: [`docs/kontrollu-pc-mcp-rehberi.md`](../../docs/kontrollu-pc-mcp-rehberi.md)
* 🇬🇧 Full Setup Guide: [`docs/en/controlled-pc-mcp-guide.md`](../../docs/en/controlled-pc-mcp-guide.md)

## İçindekiler
* `security.mjs` — Hard-deny hassas yol koruması (`.ssh`, `.env`, tarayıcı profilleri), `execFile` için ikili izin listesi (`ALLOWED_BINARIES`), salt-okunur alt komut filtresi, sabit zamanlı token doğrulama ve `audit.log` kaydı.
* `install.sh` — `openssl rand -hex 32` ile gizli `MCP_AUTH_KEY` üretir (`chmod 600`) ve servisi `systemd --user` altında otomatik başlatır.
