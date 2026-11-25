# PowerPoint로 슬라이드를 PNG로 내보낸다. 사용: render.ps1 <pptx 경로> <출력 폴더> [폭]
param([string]$Deck, [string]$OutDir, [int]$Width = 1600)
$already = Get-Process POWERPNT -ErrorAction SilentlyContinue
$ppt = New-Object -ComObject PowerPoint.Application
try {
    $p = $ppt.Presentations.Open($Deck, -1, 0, 0)
    Get-ChildItem -LiteralPath $OutDir -Filter *.PNG -ErrorAction SilentlyContinue | Remove-Item -Force
    $p.Export($OutDir, 'PNG', $Width, [int]($Width * 9 / 16))
    "slides: $($p.Slides.Count)"
    $p.Close()
} finally {
    # 사용자가 PowerPoint를 열어 둔 경우 닫지 않는다
    if (-not $already) { $ppt.Quit() }
    [void][Runtime.InteropServices.Marshal]::ReleaseComObject($ppt)
}
