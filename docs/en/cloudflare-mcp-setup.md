> 🇬🇧 **English** | 🇹🇷 [Türkçe](../cloudflare-mcp-kurulumu.md)

# ☁️ Deploying GitHub MCP on Cloudflare Workers (24/7 Remote MCP)

Standard local MCP setups require your computer to stay powered on with a terminal running a local server. What if you want to build and ship code **from your phone, on the bus, or from any browser**?

That's where **Cloudflare Workers** comes in. Hosting your own GitHub MCP server on Cloudflare Workers gives you a **free, 24/7 online Remote MCP endpoint** that you fully control.

---

## ❓ Why Build Your Own MCP Instead of Using a Store GitHub MCP?

A fair question: *"There are already pre-built GitHub MCPs in web stores (like Gemini's web store). Why bother deploying our own Cloudflare Worker?"*

From real-world daily usage, here is why switching to a custom Worker makes a massive difference:

1. **Reliability Issues in Pre-built Store MCPs:** In practice, pre-built store GitHub MCPs (such as the one in Gemini's web store) can run into version-conflict errors when updating files, bloated or inconsistent tool outputs, and unexpected auth/connection drops. Hitting random walls mid-project breaks your flow.
2. **Plain-Text Simplicity, Zero Technical Hassle:** With your own Worker, the AI reads and writes everything as **plain UTF-8 text**. Technical GitHub API requirements like Base64 encoding/decoding and fetching the current file's version hash (SHA) are handled automatically in the background by your Worker—drastically cutting down errors.
3. **Only the Tools You Actually Need:** Store MCPs often expose 40+ tool schemas that eat up the AI's context window. Keeping only 7–8 focused tools makes the model faster, sharper, and less confused.
4. **Full Freedom & Extensibility:** You control permissions, error formatting, and can easily add custom tools beyond GitHub.

---

## ⚡ Why Cloudflare Workers?

* **No PC Required:** Runs globally on Cloudflare's edge network; connect directly from your phone or web browser.
* **Generous Free Tier:** Cloudflare Workers includes up to **100,000 requests/day** on the free plan—more than enough for solo vibe coding.
* **No Cold-Start Sleep:** Unlike free container hosts that spin down after 15 minutes of inactivity, Workers respond instantly.
* **Encrypted Secrets:** Your GitHub Personal Access Token (PAT) is never hardcoded; it lives safely as an encrypted Cloudflare Secret.

---

## 🚀 5-Minute Setup (Zero-Dependency Starter Template)

You don't need to write the server from scratch. Use the ready-to-deploy template included in this repo:

👉 **[Cloudflare Worker Remote MCP Template (`templates/cloudflare-mcp-worker/`)](../../templates/cloudflare-mcp-worker/README.en.md)**

### Quick Steps
1. Create a free **Cloudflare** account.
2. Go to **Workers & Pages → Create → Create Worker**.
3. Open **Edit code**, paste the contents of [`templates/cloudflare-mcp-worker/index.js`](../../templates/cloudflare-mcp-worker/index.js), and click **Deploy**.
4. Go to **Settings → Variables and Secrets → Add** and add two **Secrets**:

| Variable Name | Type | Value |
| :--- | :--- | :--- |
| `GITHUB_TOKEN` | **Secret** | Your GitHub PAT with `repo` and `workflow` scopes |
| `MCP_AUTH_KEY` | **Secret** | A long, random secret password only your AI client will know |

> **⚠️ Security Warning:** Never leave your Worker public without `MCP_AUTH_KEY` authentication. Anyone who guesses your `.workers.dev` URL could modify your GitHub repos.

5. Add your Worker URL and `Authorization: Bearer <MCP_AUTH_KEY>` (or your client's auth field) into your AI client's **Remote MCP / Custom Connector** settings.

---

## 🌍 Beyond GitHub: Build Your Own Custom MCPs

Once you see how clean this pattern is, you are not limited to GitHub. Using the exact same Cloudflare Workers template, you can connect your AI to almost anything:

* **Your Own Backend / REST API MCP:** Let AI publish posts, update product data, or read analytics from your own API.
* **Cloudflare Management MCP:** Inspect DNS records, Pages deployments, or R2 storage straight from chat.
* **Discord / Telegram Notification MCP:** Automatically post release notes to your server or channel after a new build.
* **Cloud Notes / Memory MCP (Cloudflare KV / D1):** Give your AI a persistent cloud notepad or task tracker.

Just add a new entry to the `TOOLS` array and handle its `fetch` call inside `runTool`—and yes, you can ask AI to write that too.

---

[← Back to Main Guide](../../README.md) | [Full Ecosystem & $0 Hosting Tactics →](./ecosystem-and-hosting-tactics.md)
