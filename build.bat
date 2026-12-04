@echo off
chcp 65001 >nul
title Burgerini 67 - сборка exe
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo [!] Node.js не найден. Установи LTS-версию: https://nodejs.org  и запусти этот файл снова.
  pause
  exit /b 1
)

echo [1/2] Установка зависимостей (нужен интернет, ~3-5 минут при первом запуске)...
call npm install
if errorlevel 1 ( echo [!] npm install завершился с ошибкой & pause & exit /b 1 )

echo [2/2] Сборка exe...
call npm run dist
if errorlevel 1 ( echo [!] Сборка завершилась с ошибкой & pause & exit /b 1 )

echo.
echo ===== ГОТОВО =====
echo Файлы в папке dist\ :
echo   Burgerini67-portable.exe  - запускается без установки
echo   Burgerini67-Setup.exe     - установщик
start "" "%~dp0dist"
pause
