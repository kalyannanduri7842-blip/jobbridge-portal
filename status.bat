@echo off
setlocal
echo ========================================================
echo   JobBridge Service Status
echo ========================================================
powershell -NoProfile -Command "$be = Get-NetTCPConnection -LocalPort 8080 -State Listen -ErrorAction SilentlyContinue; $fe = Get-NetTCPConnection -LocalPort 5173 -State Listen -ErrorAction SilentlyContinue; Write-Host ('Backend (8080) : ' + ($(if($be){'RUNNING (PID ' + ($be[0].OwningProcess) + ')'}else{'STOPPED'}))); Write-Host ('Frontend (5173): ' + ($(if($fe){'RUNNING (PID ' + ($fe[0].OwningProcess) + ')'}else{'STOPPED'})))"
exit /b 0
