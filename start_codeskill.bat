@echo off
setlocal
set "CS_ROOT=%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; $port=8787; $root=$env:CS_ROOT.TrimEnd('\'); $client=New-Object Net.Sockets.TcpClient; $running=$false; try { $client.Connect('127.0.0.1',$port); $running=$true } catch {} finally { $client.Dispose() }; if (-not $running) { $python=Get-Command python -ErrorAction SilentlyContinue; if (-not $python) { throw 'Python was not found on PATH.' }; $logs=Join-Path $root 'logs'; New-Item -ItemType Directory -Force -Path $logs | Out-Null; Start-Process -FilePath $python.Source -ArgumentList @('server/server.py','--host','127.0.0.1','--port','8787') -WorkingDirectory $root -WindowStyle Hidden -RedirectStandardOutput (Join-Path $logs 'codeskill-server.out.log') -RedirectStandardError (Join-Path $logs 'codeskill-server.err.log'); for ($i=0; $i -lt 60; $i++) { Start-Sleep -Milliseconds 500; $check=New-Object Net.Sockets.TcpClient; try { $check.Connect('127.0.0.1',$port); $running=$true } catch {} finally { $check.Dispose() }; if ($running) { break } } }; if (-not $running) { throw 'CodeSkill did not start. Check the logs folder.' }; Start-Process 'http://127.0.0.1:8787/home.html'"
if errorlevel 1 (
  echo Could not start CodeSkill. Check Python and the logs folder.
  pause
  exit /b 1
)
endlocal
