@echo off
setlocal
cd /d "%~dp0"

echo Building latest desktop pet...
call npm.cmd run build
if errorlevel 1 (
  echo Build failed. The app was not started.
  pause
  exit /b 1
)

if not exist "%~dp0node_modules\electron\dist\electron.exe" (
  echo Electron executable was not found in node_modules.
  echo Run npm.cmd install first, then try this script again.
  pause
  exit /b 1
)

start "" "%~dp0node_modules\electron\dist\electron.exe" .
endlocal
