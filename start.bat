@echo off
setlocal enabledelayedexpansion
cd /d "%~dp0"

if not exist "logs" mkdir "logs"
if not exist ".pids" mkdir ".pids"

if exist ".env" (
  for /f "usebackq tokens=1,* delims==" %%A in (".env") do (
    set "line=%%A"
    if not "!line!"=="" if not "!line:~0,1!"=="#" set "%%A=%%B"
  )
)

set "MVN_CMD=mvn"
where mvn >nul 2>&1
if errorlevel 1 (
  for /f "delims=" %%F in ('dir /s /b "%USERPROFILE%\.m2\wrapper\dists\mvn.cmd" 2^>nul') do set "MVN_CMD=%%F"
)

powershell -NoProfile -Command "if (Get-NetTCPConnection -LocalPort 8080 -State Listen -ErrorAction SilentlyContinue) { exit 1 }"
if errorlevel 1 (
  echo [INFO] Backend already running on port 8080.
) else (
  echo [1/2] Starting JobBridge Backend on port 8080...
  start "JobBridge-Backend" /B cmd /c "cd /d \"%~dp0backend\" && \"%MVN_CMD%\" spring-boot:run > \"%~dp0logs\backend.log\" 2>&1"
)

powershell -NoProfile -Command "if (Get-NetTCPConnection -LocalPort 5173 -State Listen -ErrorAction SilentlyContinue) { exit 1 }"
if errorlevel 1 (
  echo [INFO] Frontend already running on port 5173.
) else (
  echo [2/2] Starting JobBridge Frontend on port 5173...
  start "JobBridge-Frontend" /B cmd /c "cd /d \"%~dp0frontend\" && npm run dev -- --host 0.0.0.0 --port 5173 > \"%~dp0logs\frontend.log\" 2>&1"
)

echo Waiting for JobBridge Backend health check...
set "READY=0"
for /L %%I in (1,1,30) do (
  powershell -NoProfile -Command "try { $r = Invoke-WebRequest -UseBasicParsing -Uri 'http://localhost:8080/api/health' -TimeoutSec 2; if ($r.StatusCode -eq 200) { exit 0 } else { exit 1 } } catch { exit 1 }"
  if not errorlevel 1 (
    set "READY=1"
    goto :done_wait
  )
  timeout /t 2 /nobreak >nul
)

:done_wait
if "!READY!"=="1" (
  echo [OK] Backend healthy at http://localhost:8080/api/health
) else (
  echo [WARN] Backend still starting. Check logs\backend.log
)

echo ========================================================
echo   JobBridge Local URLs:
echo   Frontend : http://localhost:5173
echo   Backend  : http://localhost:8080
echo   Swagger  : http://localhost:8080/swagger-ui/index.html
echo ========================================================
exit /b 0
