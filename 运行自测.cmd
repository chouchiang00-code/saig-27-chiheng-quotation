@echo off
setlocal
where node.exe >nul 2>nul
if errorlevel 1 (
  echo Optional engine checks require Node.js 20 or newer.
  echo The local web app does not require Node.js.
  pause
  exit /b 1
)
node --test --test-reporter=spec "%~dp0tests\engine.test.cjs"
set "code=%errorlevel%"
pause
exit /b %code%
