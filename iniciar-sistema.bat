@echo off
chcp 65001 >nul
title UniConversor - Local
taskkill /F /IM electron.exe >nul 2>&1
cd /d "%~dp0"
echo Iniciando UniConversor (100%% Offline)...
call npm start
