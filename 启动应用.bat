@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js 18 or newer is required.
    pause
    exit /b 1
)

echo.
echo Personal Management System
echo http://localhost:3000
echo Keep this window open. Press Ctrl+C to stop the server.
echo.
node server.js
if errorlevel 1 pause
