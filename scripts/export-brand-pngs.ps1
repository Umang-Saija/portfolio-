# Regenerate social PNGs from SVG (run after editing URL/text in assets/*.svg)
# Requires: npx @resvg/resvg-js-cli

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

$exports = @(
    @{ Svg = 'assets/og-card.svg'; Png = 'assets/og-card.png'; Width = 1200 },
    @{ Svg = 'assets/linkedin-banner.svg'; Png = 'assets/linkedin-banner.png'; Width = 1584 },
    @{ Svg = 'assets/linkedin-post.svg'; Png = 'assets/linkedin-post.png'; Width = 1080 }
)

foreach ($e in $exports) {
    Write-Host "Export $($e.Svg) -> $($e.Png) ($($e.Width)px wide)"
    npx --yes @resvg/resvg-js-cli --fit-width $e.Width $e.Svg $e.Png
}

Write-Host 'Done. Bump ?v= on og:image in index.html / services.html after deploy.'
