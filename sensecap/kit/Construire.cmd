@echo off
setlocal
cd /d "%~dp0" || exit /b 1
where py >nul 2>nul
if errorlevel 1 (
  python -B construire.py
) else (
  py -3 -B construire.py
)
set "result=%errorlevel%"
if not "%result%"=="0" echo Echec de la construction. Verifiez Python, Git et la connexion.
pause
exit /b %result%
