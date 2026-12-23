> 🇬🇧 **English** | 🇹🇷 [Türkçe](./README.md)

# ☁️ Ready-to-Deploy Remote GitHub MCP Template (Cloudflare Workers)

A **zero-dependency** (no `npm install` needed) Remote GitHub MCP server that runs 24/7 on Cloudflare Workers. The AI reads and writes plain UTF-8 text while the Worker automatically handles GitHub's Base64 encoding and file version hashes (SHA) behind the scenes.

## 🚀 Deploy in 5 Minutes

### Option 1: Zero-PC Setup (Browser Only)
1. Open **Cloudflare Dashboard → Workers & Pages → Create → Create Worker**.
2. Name your Worker (e.g., `my-github-mcp`) and click **Deploy**.
3. Click **Edit code**, replace the default code with [`index.js`](./index.js), and click **Deploy**.
4. Go back to **Settings → Variables and Secrets → Add** and add two **Secrets**:
   * `GITHUB_TOKEN`: Your GitHub Personal Access Token (`repo` + `workflow` scopes).
   * `MCP_AUTH_KEY`: A long, random secret Bearer token of your choice.

### Option 2: Terminal (Wrangler CLI)
```bash
npx wrangler deploy
npx wrangler secret put GITHUB_TOKEN
npx wrangler secret put MCP_AUTH_KEY
```

---

## 🔧 Build Your Own Custom MCP Tools

You are not restricted to GitHub. To add any custom tool:
1. Add its schema to the `TOOLS` array in `index.js`.
2. Add its `fetch` handler inside `runTool`.

Examples you can build with the exact same Worker pattern:
* **Cloudflare API MCP:** Manage DNS records or inspect Pages deployments from chat.
* **Discord / Telegram Webhook MCP:** Auto-announce new releases to your community.
* **Cloud Notes / Database MCP (Cloudflare KV / D1):** Give your AI persistent cloud memory.
* **Custom Backend API MCP:** Connect your own REST API directly to your AI assistant.

---

[← Back to Main Guide](../../README.md) | [Cloudflare MCP Setup Guide](../../docs/en/cloudflare-mcp-setup.md)
