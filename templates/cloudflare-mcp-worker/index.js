/**
 * Minimal Remote GitHub MCP Server (Cloudflare Workers)
 * Sıfır dış bağımlılık (zero-dependency) — doğrudan Cloudflare Workers'a yüklenip çalışır.
 *
 * Gerekli Secrets (Cloudflare Dashboard -> Settings -> Variables and Secrets):
 *  - GITHUB_TOKEN : repo + workflow yetkili GitHub Personal Access Token (PAT)
 *  - MCP_AUTH_KEY : Sadece senin AI istemcinin erişebilmesi için gizli Bearer anahtarı
 */

const GITHUB_API = "https://api.github.com";

const TOOLS = [
  {
    name: "list_repos",
    description: "Hesaptaki public ve private repolari son guncellenme sirasina gore listeler.",
    inputSchema: {
      type: "object",
      properties: {
        per_page: { type: "number", description: "Listelenecek repo sayisi (varsayilan: 30)" }
      }
    }
  },
  {
    name: "create_repository",
    description: "Kisisel GitHub hesabinda yeni bir repository olusturur.",
    inputSchema: {
      type: "object",
      required: ["name"],
      properties: {
        name: { type: "string", description: "Yeni repo adi" },
        description: { type: "string", description: "Opsiyonel repo aciklamasi" },
        private: { type: "boolean", description: "Gizli repo olsun mu? (varsayilan: true)" },
        auto_init: { type: "boolean", description: "README ile baslatilsin mi? (varsayilan: true)" }
      }
    }
  },
  {
    name: "list_dir",
    description: "Repodaki bir klasorun icindeki dosya ve alt klasorleri listeler.",
    inputSchema: {
      type: "object",
      required: ["owner", "repo"],
      properties: {
        owner: { type: "string" },
        repo: { type: "string" },
        path: { type: "string", description: "Kok dizin icin bos birak" },
        ref: { type: "string", description: "Opsiyonel branch adi" }
      }
    }
  },
  {
    name: "read_file",
    description: "Repodaki tek bir dosyanin icerigini UTF-8 metin ve SHA bilgisiyle okur.",
    inputSchema: {
      type: "object",
      required: ["owner", "repo", "path"],
      properties: {
        owner: { type: "string" },
        repo: { type: "string" },
        path: { type: "string" },
        ref: { type: "string" }
      }
    }
  },
  {
    name: "create_branch",
    description: "Mevcut bir branchten yeni bir branch olusturur.",
    inputSchema: {
      type: "object",
      required: ["owner", "repo", "branch"],
      properties: {
        owner: { type: "string" },
        repo: { type: "string" },
        branch: { type: "string", description: "Yeni branch adi" },
        from_branch: { type: "string", description: "Kaynak branch (varsayilan: main)" }
      }
    }
  },
  {
    name: "create_or_update_file",
    description: "Belirtilen branch uzerinde dosya olusturur veya mevcut dosyayi gunceller (SHA otomatik bulunur).",
    inputSchema: {
      type: "object",
      required: ["owner", "repo", "path", "content", "message", "branch"],
      properties: {
        owner: { type: "string" },
        repo: { type: "string" },
        path: { type: "string" },
        content: { type: "string", description: "Dosyanin tam UTF-8 icerigi" },
        message: { type: "string", description: "Commit mesaji" },
        branch: { type: "string", description: "Hedef branch" }
      }
    }
  },
  {
    name: "create_pull_request",
    description: "Bir branchten digerine Pull Request acar.",
    inputSchema: {
      type: "object",
      required: ["owner", "repo", "title", "head", "base"],
      properties: {
        owner: { type: "string" },
        repo: { type: "string" },
        title: { type: "string" },
        head: { type: "string" },
        base: { type: "string" },
        body: { type: "string" }
      }
    }
  }
];

function encodeBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function decodeBase64Utf8(b64) {
  const binary = atob(b64.replace(/\n/g, ""));
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

async function ghFetch(env, endpoint, options = {}) {
  const res = await fetch(`${GITHUB_API}${endpoint}`, {
    ...options,
    headers: {
      "Authorization": `Bearer ${env.GITHUB_TOKEN}`,
      "Accept": "application/vnd.github+json",
      "User-Agent": "cloud-vibe-stack-mcp",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(options.headers || {})
    }
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status}: ${typeof data === "string" ? data : JSON.stringify(data)}`);
  }
  return data;
}

async function runTool(env, name, args = {}) {
  switch (name) {
    case "list_repos": {
      const perPage = args.per_page || 30;
      const repos = await ghFetch(env, `/user/repos?sort=updated&per_page=${perPage}`);
      return repos
        .map((r) => `- ${r.full_name} [${r.private ? "private" : "public"}] (branch: ${r.default_branch})`)
        .join("\n");
    }

    case "create_repository": {
      const repo = await ghFetch(env, `/user/repos`, {
        method: "POST",
        body: JSON.stringify({
          name: args.name,
          description: args.description || "",
          private: args.private !== undefined ? args.private : true,
          auto_init: args.auto_init !== undefined ? args.auto_init : true
        })
      });
      return `Olusturuldu: ${repo.full_name} (${repo.private ? "private" : "public"})`;
    }

    case "list_dir": {
      const path = args.path ? `/${args.path.replace(/^\/+/, "")}` : "";
      const ref = args.ref ? `?ref=${encodeURIComponent(args.ref)}` : "";
      const items = await ghFetch(env, `/repos/${args.owner}/${args.repo}/contents${path}${ref}`);
      if (!Array.isArray(items)) return `[FILE] ${items.path} (${items.size} B)`;
      return items
        .map((i) => (i.type === "dir" ? `[DIR]  ${i.path}` : `[FILE] ${i.path} (${i.size} B)`))
        .join("\n");
    }

    case "read_file": {
      const ref = args.ref ? `?ref=${encodeURIComponent(args.ref)}` : "";
      const file = await ghFetch(env, `/repos/${args.owner}/${args.repo}/contents/${args.path}${ref}`);
      const content = decodeBase64Utf8(file.content || "");
      return `PATH: ${file.path}\nSHA: ${file.sha}\n---\n${content}`;
    }

    case "create_branch": {
      const base = args.from_branch || "main";
      const refData = await ghFetch(env, `/repos/${args.owner}/${args.repo}/git/ref/heads/${base}`);
      await ghFetch(env, `/repos/${args.owner}/${args.repo}/git/refs`, {
        method: "POST",
        body: JSON.stringify({
          ref: `refs/heads/${args.branch}`,
          sha: refData.object.sha
        })
      });
      return `Branch olusturuldu: ${args.branch} (kaynak: ${base})`;
    }

    case "create_or_update_file": {
      let existingSha;
      try {
        const existing = await ghFetch(
          env,
          `/repos/${args.owner}/${args.repo}/contents/${args.path}?ref=${encodeURIComponent(args.branch)}`
        );
        existingSha = existing.sha;
      } catch {
        // Dosya henuz yok, sifirdan olusturulacak
      }

      const payload = {
        message: args.message,
        content: encodeBase64Utf8(args.content),
        branch: args.branch,
        ...(existingSha ? { sha: existingSha } : {})
      };

      const res = await ghFetch(env, `/repos/${args.owner}/${args.repo}/contents/${args.path}`, {
        method: "PUT",
        body: JSON.stringify(payload)
      });
      return `Kaydedildi: ${args.path}\nBranch: ${args.branch}\nCommit: ${res.commit.sha}`;
    }

    case "create_pull_request": {
      const pr = await ghFetch(env, `/repos/${args.owner}/${args.repo}/pulls`, {
        method: "POST",
        body: JSON.stringify({
          title: args.title,
          head: args.head,
          base: args.base,
          body: args.body || ""
        })
      });
      return `PR Acildi: #${pr.number} - ${pr.title}`;
    }

    default:
      throw new Error(`Bilinmeyen arac: ${name}`);
  }
}

function jsonRpcResponse(id, result) {
  return new Response(JSON.stringify({ jsonrpc: "2.0", id, result }), {
    headers: { "Content-Type": "application/json" }
  });
}

function jsonRpcError(id, code, message) {
  return new Response(JSON.stringify({ jsonrpc: "2.0", id, error: { code, message } }), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
}

export default {
  async fetch(request, env) {
    // Basit saglik kontrolu (GET)
    if (request.method === "GET") {
      return new Response("Cloud Vibe Stack - Remote GitHub MCP Server aktif.", { status: 200 });
    }

    if (request.method !== "POST") {
      return new Response("Method Not Allowed", { status: 405 });
    }

    // Guvenlik kontrolu: MCP_AUTH_KEY zorunlu
    if (!env.MCP_AUTH_KEY) {
      return new Response("Server misconfigured: MCP_AUTH_KEY eksik.", { status: 500 });
    }

    const authHeader = request.headers.get("Authorization") || "";
    const expected = `Bearer ${env.MCP_AUTH_KEY}`;
    if (authHeader !== expected) {
      return new Response("Unauthorized", { status: 401 });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonRpcError(null, -32700, "Gecersiz JSON");
    }

    const { id, method, params } = body;

    try {
      if (method === "initialize") {
        return jsonRpcResponse(id, {
          protocolVersion: "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: { name: "cloud-vibe-stack-github-mcp", version: "1.0.0" }
        });
      }

      if (method === "notifications/initialized") {
        return new Response(null, { status: 204 });
      }

      if (method === "tools/list") {
        return jsonRpcResponse(id, { tools: TOOLS });
      }

      if (method === "tools/call") {
        const output = await runTool(env, params?.name, params?.arguments || {});
        return jsonRpcResponse(id, {
          content: [{ type: "text", text: output }]
        });
      }

      return jsonRpcError(id, -32601, `Desteklenmeyen metot: ${method}`);
    } catch (err) {
      return jsonRpcResponse(id, {
        isError: true,
        content: [{ type: "text", text: `Hata: ${err.message}` }]
      });
    }
  }
};
