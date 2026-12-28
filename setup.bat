@echo off
setlocal enabledelayedexpansion
cd /d "%~dp0"

echo ========================================================
echo   JobBridge Java Full Stack Portal - Windows Setup
echo ========================================================

where java >nul 2>&1 || (echo [ERROR] Java 17+ is required on PATH. & exit /b 1)
where node >nul 2>&1 || (echo [ERROR] Node.js is required on PATH. & exit /b 1)
where npm >nul 2>&1 || (echo [ERROR] npm is required on PATH. & exit /b 1)

set "MVN_CMD=mvn"
where mvn >nul 2>&1
if errorlevel 1 (
  for /f "delims=" %%F in ('dir /s /b "%USERPROFILE%\.m2\wrapper\dists\mvn.cmd" 2^>nul') do set "MVN_CMD=%%F"
)

where mysql >nul 2>&1 && echo [OK] MySQL CLI available. || echo [WARN] MySQL CLI not on PATH.

if not exist ".env" copy ".env.example" ".env" >nul
if not exist "logs" mkdir "logs"
if not exist ".pids" mkdir ".pids"

echo [1/3] Running Backend Maven Tests and Packaging...
cd /d "%~dp0backend"
call "%MVN_CMD%" test package
if errorlevel 1 (echo [ERROR] Backend build failed. & exit /b 1)

echo [2/3] Installing Frontend Packages...
cd /d "%~dp0frontend"
call npm install --no-fund --no-audit
if errorlevel 1 (echo [ERROR] Frontend install failed. & exit /b 1)

echo [3/3] Running Frontend Tests and Build...
call npm test && call npm run build
if errorlevel 1 (echo [ERROR] Frontend build failed. & exit /b 1)

echo [SUCCESS] JobBridge setup finished. Run start.bat next.
exit /b 0
