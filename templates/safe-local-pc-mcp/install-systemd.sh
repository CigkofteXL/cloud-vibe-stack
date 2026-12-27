#!/usr/bin/env bash
set -euo pipefail

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CONFIG_DIR="$HOME/.config/local-pc-mcp"
ENV_FILE="$CONFIG_DIR/env"
SERVICE_DIR="$HOME/.config/systemd/user"
SERVICE_FILE="$SERVICE_DIR/local-pc-mcp.service"
NODE_BIN="$(command -v node || true)"
PORT="8787"

if [[ -z "$NODE_BIN" ]]; then
  echo "[ERROR] Node.js not found. Install Node.js 20+ first."
  exit 1
fi

mkdir -p "$CONFIG_DIR" "$SERVICE_DIR"
chmod 700 "$CONFIG_DIR"

if [[ ! -f "$ENV_FILE" ]]; then
  TOKEN="$(openssl rand -hex 32)"
  cat > "$ENV_FILE" <<EOF
MCP_HOST=127.0.0.1
MCP_PORT=$PORT
MCP_AUTH_KEY=$TOKEN
EOF
  chmod 600 "$ENV_FILE"
  echo "[OK] Generated MCP_AUTH_KEY at: $ENV_FILE"
else
  echo "[OK] Preserved existing env file: $ENV_FILE"
fi

cat > "$SERVICE_FILE" <<EOF
[Unit]
Description=Safe Local PC MCP Server
After=graphical-session.target network-online.target

[Service]
Type=simple
WorkingDirectory=$APP_DIR
EnvironmentFile=$ENV_FILE
ExecStart=$NODE_BIN $APP_DIR/server.mjs
Restart=on-failure
RestartSec=3

[Install]
WantedBy=default.target
EOF

systemctl --user daemon-reload
systemctl --user enable --now local-pc-mcp.service

echo ""
echo "=== SETUP COMPLETE ==="
systemctl --user --no-pager -l status local-pc-mcp.service | head -n 10
echo ""
echo "Your Bearer Token (keep secret):"
grep '^MCP_AUTH_KEY=' "$ENV_FILE" | cut -d= -f2-
