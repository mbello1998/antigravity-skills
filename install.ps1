# Atalho Windows para o instalador seletivo. Exemplos:
#   .\install.ps1                      (menu)
#   .\install.ps1 --group audio-video
#   .\install.ps1 --list design
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { Write-Error "Instale o Node.js (winget install OpenJS.NodeJS.LTS)"; exit 1 }
node "$PSScriptRoot\install.mjs" @args
exit $LASTEXITCODE
