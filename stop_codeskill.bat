@echo off
setlocal
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='SilentlyContinue'; $ids=@(Get-NetTCPConnection -LocalPort 8787 -State Listen | Select-Object -ExpandProperty OwningProcess -Unique); if (-not $ids.Count) { $lines=netstat -ano -p tcp | Select-String ':8787\s+.*LISTENING'; foreach ($line in $lines) { $parts=($line.ToString() -split '\s+') | Where-Object { $_ }; if ($parts.Count -gt 0) { $ids += [int]$parts[-1] } }; $ids=@($ids | Select-Object -Unique) }; if (-not $ids.Count) { Write-Output 'No listener found on port 8787.' } else { foreach ($id in $ids) { if ($id -gt 0) { Stop-Process -Id $id -Force -ErrorAction SilentlyContinue } }; Write-Output 'Stopped listener(s) on port 8787.' }"
endlocal
