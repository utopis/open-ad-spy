#!/usr/bin/env bash
set -euo pipefail

echo "🚀 Starting AI Commerce Open Ad Spy (Free Foreplay Alternative)..."

if ! command -v docker >/dev/null 2>&1; then
  echo "❌ Docker is not installed. Grab Docker Desktop free at https://www.docker.com/products/docker-desktop/"
  exit 1
fi

if [ ! -f .env ]; then
  echo "⚙️  First-time setup detected — generating secure .env..."
  chmod +x ./setup.sh
  ./setup.sh
fi

echo "🐳 Booting Postgres, local S3 media mirror, worker, and web UI..."
docker compose up -d --build

PORT=$(grep -E '^WEB_PORT=' .env 2>/dev/null | cut -d'=' -f2 || true)
PORT=${PORT:-8765}

echo ""
echo "✅ Open Ad Spy is starting up!"
echo "👉 Open http://localhost:${PORT} in your browser"
echo "💡 Need your first-run setup token? Run: docker compose logs web | grep -i setup"
