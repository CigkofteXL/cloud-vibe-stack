import http from "node:http";
import { verifyRequestAuth } from "./security.mjs";
import { executeTool, TOOLS } from "./tools.mjs";

const HOST = process.env.MCP_HOST || "127.0.0.1";
const PORT = Number(process.env.MCP_PORT || 8787);
const AUTH_KEY = process.env.MCP_AUTH_KEY || "";
const MAX_BODY_BYTES = 1 * 1024 * 1024;

if (!AUTH_KEY) {
  console.error("[ERROR] MCP_AUTH_KEY is not set. Refusing to start.");
  process.exit(1);
}

function sendJson(res, statusCode, payload) {
  const data = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(data)
  });
  res.end(data);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error("Payload too large."));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  if (req.method === "GET" && (urlPath === "/" || urlPath === "/health")) {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Local PC MCP Server active.");
    return;
  }

  if (req.method === "DELETE") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method !== "POST") {
    res.writeHead(405);
    res.end("Method Not Allowed");
    return;
  }

  if (!verifyRequestAuth(req, urlPath, AUTH_KEY)) {
    res.writeHead(401);
    res.end("Unauthorized");
    return;
  }

  let body;
  try {
    body = JSON.parse(await readBody(req));
  } catch {
    sendJson(res, 200, { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Invalid JSON" } });
    return;
  }

  const { id, method, params } = body || {};

  try {
    if (method === "initialize") {
      sendJson(res, 200, {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: { name: "local-pc-mcp", version: "1.0.0" }
        }
      });
      return;
    }

    if (typeof method === "string" && method.startsWith("notifications/")) {
      res.writeHead(202);
      res.end();
      return;
    }

    if (method === "ping") {
      sendJson(res, 200, { jsonrpc: "2.0", id, result: {} });
      return;
    }

    if (method === "tools/list") {
      sendJson(res, 200, { jsonrpc: "2.0", id, result: { tools: TOOLS } });
      return;
    }

    if (method === "tools/call") {
      const output = await executeTool(params?.name, params?.arguments || {});
      sendJson(res, 200, {
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: output }] }
      });
      return;
    }

    sendJson(res, 200, { jsonrpc: "2.0", id, error: { code: -32601, message: `Unsupported method: ${method}` } });
  } catch (err) {
    sendJson(res, 200, {
      jsonrpc: "2.0",
      id,
      result: { isError: true, content: [{ type: "text", text: `Error: ${err.message}` }] }
    });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`[local-pc-mcp] Listening on http://${HOST}:${PORT} (${TOOLS.length} tools loaded)`);
});
