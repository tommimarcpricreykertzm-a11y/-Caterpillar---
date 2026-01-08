@echo off
echo ===========================================
echo   Caterpillar Store - Local Preview Tool
echo ===========================================
echo.
echo [1/2] Checking and installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install dependencies. Please check if Node.js is installed.
    pause
    exit /b %errorlevel%
)
echo.
echo [2/2] Starting local server...
echo The browser should open automatically.
echo Press Ctrl+C in this window to stop the server.
echo.
call npm run dev -- --open
pause
