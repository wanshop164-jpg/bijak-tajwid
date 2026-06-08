@echo off
echo Starting Tajwid Warrior Game...
echo.
echo Opening game in your default browser...
echo If the game doesn't open automatically, go to: http://localhost:8000
echo.
echo Press Ctrl+C to stop the server when you're done playing.
echo.

REM Start Python HTTP server
python -m http.server 8000

pause 