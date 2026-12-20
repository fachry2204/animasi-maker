$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
New-Item -ItemType Directory -Force -Path (Join-Path $PSScriptRoot 'data\private') | Out-Null
$voiceNode = (Get-Command node.exe -ErrorAction Stop).Source
Start-Process -FilePath $voiceNode -ArgumentList ('"' + (Join-Path $PSScriptRoot 'tools\playwright-worker.mjs') + '"') -WorkingDirectory $PSScriptRoot -WindowStyle Hidden
Start-Process -FilePath $voiceNode -ArgumentList ('"' + (Join-Path $PSScriptRoot 'tools\ltx-worker.mjs') + '"') -WorkingDirectory $PSScriptRoot -WindowStyle Hidden
& 'D:\xampp\php\php.exe' -S 127.0.0.1:8088 router.php 2>> (Join-Path $PSScriptRoot 'data\private\php-server.log')
