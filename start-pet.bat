@echo off
setlocal
cd /d "%~dp0"

set "APP_EXE="
for %%F in ("%~dp0release\win-unpacked\*.exe") do (
  set "APP_EXE=%%~fF"
  goto :found
)

:found
if "%APP_EXE%"=="" (
  echo Desktop pet executable was not found.
  echo Run npm.cmd run package:win first to rebuild the latest code, then try this script again.
  pause
  exit /b 1
)

start "" "%APP_EXE%"
endlocal
