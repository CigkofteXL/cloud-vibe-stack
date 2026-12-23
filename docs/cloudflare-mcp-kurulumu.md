# ☁️ GitHub MCP'yi Cloudflare Workers'a Yükleme (7/24 Online Remote MCP)

Standart yerel (local) MCP kurulumlarında bilgisayarının sürekli açık olması ve terminalde bir sunucunun çalışması gerekir. Peki ya **otobüste, okulda veya telefondan** yapay zekaya kod yazdırmak istersen?

İşte burada **Cloudflare Workers** devreye giriyor. Kendi GitHub MCP sunucunu Cloudflare Workers üzerine yüklediğinde, tamamen **ücretsiz** ve **7/24 ayakta duran** bir Remote MCP URL'in olur.

---

## ⚡ Neden Cloudflare Workers?

* **Bilgisayar Gerekmez:** Sunucu Cloudflare'in küresel ağında çalışır; telefonundan bile AI'a bağlayıp GitHub'da işlem yaptırabilirsin.
* **Ücretsiz Kota Çok Geniş:** Cloudflare Workers ücretsiz planında günlük **100.000 istek (request)** hakkı verir. Bireysel vibe coding için bu kotayı doldurmak neredeyse imkansızdır.
* **Sıfır Soğuk Başlatma (Cold Start):** Ücretsiz diğer servisler (Render vb.) gibi 15 dakika sonra uykuya geçmez, anında tepki verir.
* **Güvenli Secret Yönetimi:** GitHub Personal Access Token (PAT) anahtarın kodun içine yazılmaz; Cloudflare panelinde şifreli `Secret` olarak saklanır.

---

## 🧩 Çalışma Mantığı

```mermaid
flowchart LR
    A[📱 Telefon / Web AI İstemcisi] -->|HTTPS + Gizli Anahtar| B[☁️ Cloudflare Worker\nRemote GitHub MCP]
    B -->|GitHub REST API + PAT Secret| C[🐙 GitHub Hesabın]
    C -->|Dosya / Commit / PR Sonucu| B
    B -->|JSON-RPC Yanıtı| A
```

Cloudflare Worker burada güvenli bir **tercüman (köprü)** görevi görür:
1. AI istemcin, Worker URL'ine *"şu dosyayı oku"* veya *"şu branch'e commit at"* isteği yollar.
2. Worker önce gelen isteğin senden geldiğini doğrular (Bearer Token / API Key kontrolü).
3. Ardından kendi içinde şifreli tuttuğu `GITHUB_TOKEN` ile GitHub API'ye güvenli isteği atar ve sonucu AI'a döndürür.

---

## 🚀 Adım Adım Cloudflare Workers Üzerinde Remote MCP Kurulumu

### 1. Hazırlık
* Ücretsiz bir **Cloudflare** hesabı aç.
* GitHub'dan `repo` ve `workflow` yetkili bir **Personal Access Token (PAT)** al.
* Kendine rastgele, kimsenin tahmin edemeyeceği bir **MCP Erişim Şifresi** belirle (örneğin `MCP_AUTH_KEY`).

### 2. Worker Projesini Oluşturma (İki Yol)
* **Yol A — GitHub'dan Otomatik Deploy (Önerilen):**
  1. Kendi Remote GitHub MCP kodunu (TypeScript / JavaScript — Streamable HTTP veya SSE destekli) bir **private** GitHub reposuna koy.
  2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Workers** → **Connect to Git** yolunu izle ve reponu bağla.
  3. Bundan sonra MCP sunucuna yeni bir araç (tool) eklediğinde repo güncellenir güncellenmez Cloudflare otomatik yayınlar.
* **Yol B — Wrangler CLI ile Tek Komutta Yükleme:**
  Bilgisayarında Node.js varsa terminalden `npx wrangler deploy` komutuyla Worker'ı saniyeler içinde canlıya alabilirsin.

### 3. Şifreli Değişkenleri (Secrets) Tanımlama
Worker'ın ayarlarına gir: **Settings → Variables and Secrets → Add**

| Değişken Adı | Tür | Ne Yazılır? |
| :--- | :--- | :--- |
| `GITHUB_TOKEN` | **Secret** (Şifreli) | GitHub'dan aldığın `repo` + `workflow` yetkili PAT anahtarı |
| `MCP_AUTH_KEY` | **Secret** (Şifreli) | Sadece senin AI istemcinin Worker'a erişmesi için belirlediğin gizli şifre |

> **⚠️ Kritik Güvenlik Kuralı:** `MCP_AUTH_KEY` (veya OAuth) koruması koymadan Worker'ını asla herkese açık bırakma. Aksi halde URL'ini bulan herkes senin GitHub hesabında işlem yapabilir.

### 4. AI İstemcisine Bağlama
Worker yayına alındığında sana şuna benzer bir adres verir:
`senin-mcp-adın.kullaniciadin.workers.dev/mcp`

Kullandığın AI istemcisinin **Remote MCP / Custom Connector** ayarlarına bu URL'i ve `Authorization: Bearer <MCP_AUTH_KEY>` bilgisini (veya istemcinin desteklediği kimlik doğrulama yöntemini) gir. Artık telefonundan bile GitHub'ını yönetebilirsin!

---

## 🛠️ Bir GitHub MCP Sunucusunda Olması Gereken Temel Araçlar (Tools)

Kendi Worker'ını yapay zekaya yazdıracaksan şu 8-9 temel aracı ekletmen komple bir vibe coding deneyimi için fazlasıyla yeterlidir:

1. `list_repos` — Hesaptaki repoları listeler.
2. `create_repository` — Yeni repo açar.
3. `list_dir` — Klasör içindeki dosya ve alt klasörleri görür.
4. `read_file` / `read_multiple_files` — Kodları düz metin olarak okur.
5. `list_branches` — Mevcut dalları listeler.
6. `create_branch` — Yeni geliştirme dalı açar.
7. `create_or_update_file` — Dosya oluşturur veya günceller *(SHA değerini otomatik çekerse çok daha az hata verir)*.
8. `create_pull_request` — Değişiklikleri `main`'e almak için PR açar.

---

[← Ana Rehbere Dön](../README.md) | [Ekosistem ve Hosting Taktikleri →](./ekosistem-ve-hosting-taktikleri.md)
