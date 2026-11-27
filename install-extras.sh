#!/usr/bin/env bash
# Instala no Antigravity as skills que este repositório não pode redistribuir
# (o repositório de origem não tem licença). Tudo vem direto da fonte oficial.
# Uso:  bash install-extras.sh
# Destino: ~/.gemini/config/skills/<nome> (global do Antigravity). Precisa de Node (npx).
set -u
F=(-a antigravity -g -y --copy)

echo "==> Remotion (14 skills)";            npx -y skills add remotion-dev/skills --skill '*' "${F[@]}"
echo "==> better-portuguese";               npx -y skills add rafaelquintanilha/skills --skill better-portuguese "${F[@]}"
echo "==> video-trimming";                  npx -y skills add eachlabs/skills --skill video-trimming "${F[@]}"
echo "==> web-design-guidelines";           npx -y skills add vercel-labs/agent-skills --skill web-design-guidelines "${F[@]}"
echo "==> plan-screen, to-wireframe, to-img, img-to-html, openrouter-img"
npx -y skills add rtadewald/skills --skill plan-screen to-wireframe to-img img-to-html openrouter-img "${F[@]}"
echo "==> extract-ds (Antigravity)";        npx -y skills add mbello1998/extract-ds-antigravity "${F[@]}"

echo
echo "Pronto. Confira com: ls ~/.gemini/config/skills"
echo "Figma: plugin oficial pelo Marketplace do Antigravity ou 'agy plugin install https://github.com/figma/mcp-server-guide'."
