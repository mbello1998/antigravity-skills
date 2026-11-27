# Instala no Antigravity as skills que este repositório não pode redistribuir
# (o repositório de origem não tem licença). Tudo vem direto da fonte oficial.
# Uso:  powershell -ExecutionPolicy Bypass -File install-extras.ps1
# Destino: ~/.gemini/config/skills/<nome> (global do Antigravity). Precisa de Node (npx).

$ErrorActionPreference = 'Continue'
$flags = @('-a', 'antigravity', '-g', '-y', '--copy')

function Add-Skills($source, $skills) {
    Write-Host "`n==> $source" -ForegroundColor Cyan
    if ($skills) { npx -y skills add $source --skill @skills @flags }
    else { npx -y skills add $source @flags }
}

# Remotion (14 skills: create, captions, render, studio, maps...)
Add-Skills 'remotion-dev/skills' @('*')
# Português melhor nas respostas
Add-Skills 'rafaelquintanilha/skills' @('better-portuguese')
# Corte de vídeo com IA
Add-Skills 'eachlabs/skills' @('video-trimming')
# Revisão de UI pelas Web Interface Guidelines
Add-Skills 'vercel-labs/agent-skills' @('web-design-guidelines')
# Fluxo de telas: wireframe -> imagem -> HTML
Add-Skills 'rtadewald/skills' @('plan-screen', 'to-wireframe', 'to-img', 'img-to-html', 'openrouter-img')
# extract-ds, edição já convertida para o Antigravity
Add-Skills 'mbello1998/extract-ds-antigravity' $null

Write-Host "`nPronto. Confira com: Get-ChildItem $HOME\.gemini\config\skills" -ForegroundColor Green
Write-Host "Figma: instale o plugin oficial pelo Marketplace do Antigravity ou com 'agy plugin install https://github.com/figma/mcp-server-guide'."
