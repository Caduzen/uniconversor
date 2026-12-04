# Script PowerShell para compilar o APK Oficial do UniConversor Mobile v1.0.2
$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Write-Host "Iniciando compilacao do UniConversor Mobile (Android APK)..." -ForegroundColor Cyan
node "$ScriptDir\build-apk.js" @args
