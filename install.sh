#!/usr/bin/env bash
# Atalho macOS/Linux para o instalador seletivo. Exemplos:
#   ./install.sh                       (menu)
#   ./install.sh --group audio-video
#   ./install.sh --list design
command -v node >/dev/null || { echo "Instale o Node.js primeiro." >&2; exit 1; }
exec node "$(dirname "$0")/install.mjs" "$@"
