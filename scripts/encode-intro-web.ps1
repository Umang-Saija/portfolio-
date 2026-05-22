# Encode Umang_Intro.mp4 (4K master) into web-optimized derivatives.
#
# Run once after every new master export:
#   .\scripts\encode-intro-web.ps1
#
# Outputs (committed to git, served at https://umangsaija.in):
#   assets/intro/poster.webp     ~80-150 KB
#   assets/intro/intro-1080.mp4  ~8-12 MB
#   assets/intro/intro-720.mp4   ~4-6 MB

param(
    [string]$Source = "Umang_Intro.mp4",
    [int]$Crf1080 = 23,
    [int]$Crf720  = 24
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
Set-Location $Root

if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
    Write-Host "ffmpeg not found. Install ffmpeg and add it to PATH." -ForegroundColor Red
    exit 1
}

if (-not (Test-Path $Source)) {
    Write-Host "Source '$Source' not found in repo root." -ForegroundColor Red
    exit 1
}

$OutDir = Join-Path $Root "assets\intro"
if (-not (Test-Path $OutDir)) {
    New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
}

$Poster   = Join-Path $OutDir "poster.webp"
$HD       = Join-Path $OutDir "intro-1080.mp4"
$Mobile   = Join-Path $OutDir "intro-720.mp4"

Write-Host ""
Write-Host "Encoding $Source -> web derivatives" -ForegroundColor Cyan
Write-Host ""

# Poster (frame at 2s, 1920 wide, WebP)
Write-Host "[1/3] poster.webp"
ffmpeg -y -hide_banner -loglevel error -ss 00:00:02 -i $Source `
    -vframes 1 -vf "scale=1920:-2" -q:v 80 $Poster

# 1080p main
Write-Host "[2/3] intro-1080.mp4 (CRF $Crf1080, slow preset)"
ffmpeg -y -hide_banner -loglevel error -i $Source `
    -vf "scale=1920:-2" `
    -c:v libx264 -crf $Crf1080 -preset slow -pix_fmt yuv420p `
    -c:a aac -b:a 128k -ac 2 `
    -movflags +faststart $HD

# 720p mobile
Write-Host "[3/3] intro-720.mp4 (CRF $Crf720, slow preset)"
ffmpeg -y -hide_banner -loglevel error -i $Source `
    -vf "scale=1280:-2" `
    -c:v libx264 -crf $Crf720 -preset slow -pix_fmt yuv420p `
    -c:a aac -b:a 96k -ac 2 `
    -movflags +faststart $Mobile

Write-Host ""
Write-Host "Done. Output sizes:" -ForegroundColor Green
Get-ChildItem $Poster, $HD, $Mobile | ForEach-Object {
    $kb = [math]::Round($_.Length / 1KB, 0)
    Write-Host ("  {0,-30} {1,8} KB" -f $_.Name, $kb)
}
Write-Host ""
Write-Host "Commit: assets/intro/poster.webp, intro-1080.mp4, intro-720.mp4"
Write-Host "Do NOT commit Umang_Intro.mp4 (gitignored)."
