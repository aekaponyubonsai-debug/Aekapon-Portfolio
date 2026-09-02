# FIX-IMAGES.ps1 — จัดชื่อไฟล์รูปทั้งหมดให้ปลอดภัยสำหรับ Vite + ตั้งชื่อโลโก้
$ErrorActionPreference = "Stop"
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch {}
$a = Join-Path (Get-Location) "src\assets"
if (-not (Test-Path $a)) {
  Write-Host "ERROR: ไม่พบ src\assets" -ForegroundColor Red
  Write-Host "ต้องรันสคริปต์นี้จากในโฟลเดอร์ portfolio (ที่มี package.json)"
  Read-Host "กด Enter เพื่อปิด"; exit
}
$ext = @(".png",".jpg",".jpeg",".webp",".gif",".svg")
function Safe($n) { return $n -match '^[A-Za-z0-9._-]+$' }
function Kw($s) {
  foreach ($w in ($s.ToLower() -split '[^a-z0-9]+')) {
    if ($w -eq "hero") { return "hero" }
    if ($w -eq "research" -or $w -eq "journey") { return "research" }
    if ($w -eq "solution" -or $w -eq "flow") { return "solution" }
  }
  return $null
}
$tot = 0

Write-Host "`n[tools] ตั้งชื่อโลโก้โปรแกรม"
$td = Join-Path $a "tools"
if (Test-Path $td) {
  Get-ChildItem $td -File | Where-Object { $ext -contains $_.Extension.ToLower() } | ForEach-Object {
    $lo = $_.BaseName.ToLower(); $e = $_.Extension.ToLower(); $t = $null
    if ($lo -match "figma") { $t = "figma" }
    elseif ($lo -match "photoshop") { $t = "photoshop" }
    elseif ($lo -match "illustrat") { $t = "illustrator" }
    elseif ($lo -match "after") { $t = "after-effects" }
    elseif ($lo -match "premiere") { $t = "premiere" }
    elseif ($lo -match "glide") { $t = "glide" }
    elseif ($lo -match "blender") { $t = "blender" }
    elseif ($lo -match "visual|javascript") { $t = "js" }
    if ($t) {
      $nn = "$t$e"
      if ($_.Name -ne $nn) { Rename-Item $_.FullName $nn -Force; Write-Host "  $($_.Name) -> $nn"; $script:tot++ }
    } elseif (-not (Safe $_.Name)) {
      $sn = ($_.BaseName -replace '[^A-Za-z0-9_-]+','-').Trim('-'); if (-not $sn) { $sn = "logo" }
      Rename-Item $_.FullName "$sn$e"; Write-Host "  $($_.Name) -> $sn$e"; $script:tot++
    }
  }
}

Write-Host "[profile] ตั้งชื่อรูปโปรไฟล์"
$pd = Join-Path $a "profile"
if (Test-Path $pd) {
  Get-ChildItem $pd -File | Where-Object { $ext -contains $_.Extension.ToLower() } | ForEach-Object {
    $e = $_.Extension.ToLower()
    if (-not (Safe $_.Name)) { Rename-Item $_.FullName "me$e" -Force; Write-Host "  $($_.Name) -> me$e"; $script:tot++ }
  }
}

Write-Host "[certificates] เรียงเลข"
$cd = Join-Path $a "certificates"
if (Test-Path $cd) {
  $i = 0
  Get-ChildItem $cd -File | Where-Object { $ext -contains $_.Extension.ToLower() } | Sort-Object Name | ForEach-Object {
    $i++; $e = $_.Extension.ToLower(); $nn = "{0:D2}{1}" -f $i,$e
    if ($_.Name -ne $nn) { Rename-Item $_.FullName $nn -Force; Write-Host "  $($_.Name) -> $nn"; $script:tot++ }
  }
}

Write-Host "[covers] แก้ชื่อถ้าไม่ปลอดภัย"
$cov = Join-Path $a "covers"
if (Test-Path $cov) {
  Get-ChildItem $cov -File | Where-Object { $ext -contains $_.Extension.ToLower() } | ForEach-Object {
    if (-not (Safe $_.Name)) {
      $sn = ($_.BaseName -replace '[^A-Za-z0-9_-]+','-').Trim('-'); if (-not $sn) { $sn = "cover" }
      $e = $_.Extension.ToLower(); Rename-Item $_.FullName "$sn$e"; Write-Host "  $($_.Name) -> $sn$e"; $script:tot++
    }
  }
}

Write-Host "[works] แก้ชื่อรูป detail"
Get-ChildItem (Join-Path $a "works") -Directory | ForEach-Object {
  $d = $_
  $fs = Get-ChildItem $d.FullName -File | Where-Object { $ext -contains $_.Extension.ToLower() } |
        Sort-Object -Property { [regex]::Replace($_.Name,'\d+',{ $args[0].Value.PadLeft(6,'0') }) }
  $c = 0
  foreach ($f in $fs) {
    if (Safe $f.Name) { continue }
    $st = $f.BaseName; $e = $f.Extension.ToLower(); $num = $null
    if ($st -match '^(\d{1,3})') { $num = "{0:D2}" -f [int]$matches[1] }
    $k = Kw $st
    if ($num -and $k) { $ns = "$num-$k" } elseif ($num) { $ns = $num } elseif ($k) { $ns = $k }
    else { $ns = ($st -replace '[^A-Za-z0-9_-]+','-').Trim('-'); if (-not $ns) { $ns = "img" } }
    $nn = "$ns$e"; $tg = Join-Path $d.FullName $nn; $sf = 98
    while ((Test-Path $tg) -and ($f.FullName -ne $tg)) { $nn = "$ns-$([char]$sf)$e"; $tg = Join-Path $d.FullName $nn; $sf++ }
    Rename-Item $f.FullName $nn; $c++; $script:tot++
  }
  if ($c -gt 0) { Write-Host "  [$($d.Name): $c]" }
}

Write-Host "`n=== เสร็จ! จัดการ $tot ไฟล์ ===" -ForegroundColor Green
Write-Host "กลับไป terminal กด Ctrl+C แล้วพิมพ์ npm run dev"
Read-Host "`nกด Enter เพื่อปิด"
