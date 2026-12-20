@echo off
REM Double-click this file to start Easy Presenter.
REM It runs a tiny local web server (needs Python) and opens the app in your browser.
cd /d "%~dp0"
start "" http://localhost:8765/index.html
python -m http.server 8765
