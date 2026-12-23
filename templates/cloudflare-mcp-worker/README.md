# ☁️ Hazır Remote GitHub MCP Şablonu (Cloudflare Workers)

Bu klasörde, **hiçbir ekstra paket (`npm install` bile!) gerektirmeden** doğrudan Cloudflare Workers üzerinde çalışan sade ve güvenli bir Remote GitHub MCP sunucusu bulunur.

## 🚀 5 Dakikada Canlıya Alma

### Yöntem 1: Bilgisayar Olmadan (Sadece Tarayıcıdan)
1. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Create Worker** de.
2. Worker'a bir isim ver (örneğin `benim-github-mcp`) ve **Deploy** butonuna bas.
3. Sağ üstten **Edit code** butonuna tıkla, editördeki varsayılan kodu sil ve bu klasördeki `index.js` içeriğini olduğu gibi yapıştır → **Deploy**.
4. Geri dönüp **Settings → Variables and Secrets → Add** yolundan şu iki gizli değişkeni **Secret** olarak ekle:
   * `GITHUB_TOKEN`: GitHub'dan aldığın `repo` + `workflow` yetkili Personal Access Token.
   * `MCP_AUTH_KEY`: Kendin belirlediğin uzun, tahmin edilemez gizli şifre.

### Yöntem 2: Terminalden (Wrangler CLI ile)
```bash
npx wrangler deploy
npx wrangler secret put GITHUB_TOKEN
npx wrangler secret put MCP_AUTH_KEY
```

---

## 🔧 Kendi Farklı MCP Araçlarını Nasıl Eklersin?

Bu şablonun en güzel tarafı **tamamen senin kontrolünde olmasıdır**. Sadece GitHub ile sınırlı değilsin:
* `TOOLS` dizisine yeni bir araç tanımı ekle.
* `runTool` içindeki `switch` bloğuna o aracın yapacağı `fetch` isteğini yaz.

Örneğin aynı mantıkla kendi Cloudflare Worker MCP'ne şunları da ekleyebilir veya ayrı Worker'lar açabilirsin:
* **Cloudflare API MCP:** Domain DNS kayıtlarını veya Pages deploy durumunu AI'a kontrol ettirmek.
* **Discord / Telegram Webhook MCP:** Yeni sürüm çıktığında AI'ın kendi kendine duyuru göndermesi.
* **Not / Veritabanı MCP (Cloudflare KV / D1):** Yapay zekanın proje notlarını veya görev listesini bulutta saklayıp okuması.
* **Özel REST API MCP:** Kendi yazdığın bir backend'i veya sevdiğin herhangi bir web servisinin API'sini yapay zekaya araç olarak bağlamak.

---

[← Ana Rehbere Dön](../../README.md) | [Cloudflare MCP Kurulum Rehberi](../../docs/cloudflare-mcp-kurulumu.md)
