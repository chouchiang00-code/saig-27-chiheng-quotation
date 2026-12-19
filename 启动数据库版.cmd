@echo off
setlocal
cd /d "%~dp0"
node local.cjs 8027 --open
if errorlevel 1 pause
