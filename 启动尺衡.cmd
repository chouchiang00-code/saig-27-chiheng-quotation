@echo off
setlocal
if not exist "%~dp0index.html" (
  echo Please extract all files to a local folder and try again.
  pause
  exit /b 1
)
start "" "%~dp0index.html"
endlocal
