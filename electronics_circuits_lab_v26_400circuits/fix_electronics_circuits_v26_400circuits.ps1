# Electronics Circuits Lab — Complete 400-Circuit Suite (v26)
$ErrorActionPreference = "Stop"
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$repoRoot  = (git rev-parse --show-toplevel).Trim()
if (-not $repoRoot) { throw "Run this inside your Git repository." }
Set-Location $repoRoot

Write-Host "Repo root: $repoRoot" -ForegroundColor Cyan
Write-Host "Syncing latest origin/main..." -ForegroundColor Cyan
git pull --rebase origin main

$htmlDest = Join-Path $repoRoot "static\electronics-circuits-lab\index.html"
$mdDest   = Join-Path $repoRoot "content\Techlab\electronics-circuits\index.md"
New-Item -ItemType Directory -Force -Path (Split-Path $htmlDest) | Out-Null
New-Item -ItemType Directory -Force -Path (Split-Path $mdDest)   | Out-Null

Copy-Item -Path (Join-Path $scriptDir "static\electronics-circuits-lab\index.html") -Destination $htmlDest -Force
Copy-Item -Path (Join-Path $scriptDir "content\Techlab\electronics-circuits\index.md") -Destination $mdDest -Force

Write-Host "Updated $htmlDest and $mdDest (v26, 400 circuits, numbered 1..400)" -ForegroundColor Green

git add $htmlDest $mdDest
git commit -m "Complete 400-circuit Electronics Circuits Lab with sequential 1-400 numbering (v26)"
git push origin main
Write-Host "Pushed v26 (400 circuits) to origin/main!" -ForegroundColor Green
