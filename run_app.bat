@echo off
setlocal
echo ==============================================
echo   Pneumonia Detection AI - One-Click Launcher
echo ==============================================

REM Defines absolute python path as fallback
SET "FALLBACK_PYTHON=C:\Users\rugve\AppData\Local\Python\pythoncore-3.14-64\python.exe"

REM Check for python in PATH
python --version >nul 2>&1
IF %ERRORLEVEL% EQU 0 (
    SET "PYTHON_CMD=python"
) ELSE (
    IF EXIST "%FALLBACK_PYTHON%" (
        echo System Python not found. Using fallback path...
        SET "PYTHON_CMD=%FALLBACK_PYTHON%"
    ) ELSE (
        echo CRITICAL ERROR: Python not found in PATH or at %FALLBACK_PYTHON%
        echo Please install Python 3.10+ and add to PATH.
        pause
        exit /b
    )
)

echo Using Python interpreter: %PYTHON_CMD%
echo.

echo [1/4] Installing Backend Dependencies...
"%PYTHON_CMD%" -m pip install -r backend/requirements.txt
IF %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install backend dependencies. 
    echo Please check if pip is installed. Use 'python -m ensurepip' if needed.
    pause
    exit /b
)

echo.
echo [2/4] Starting Backend Server (New Window)...
start "Pneumonia Backend" "%PYTHON_CMD%" backend/main.py

echo.
echo [3/4] Preparing Frontend...
cd frontend
REM Check if npm exists
call npm -v >nul 2>&1
IF %ERRORLEVEL% NEQ 0 (
    echo [ERROR] NPM (Node.js) is not found.
    echo Please install Node.js from https://nodejs.org/ and restart.
    pause
    exit /b
)

IF NOT EXIST node_modules (
    echo Installing npm packages...
    call npm install
)

echo.
echo [4/4] Starting Frontend UI...
echo The browser should open automatically, or go to http://localhost:5173
call npm run dev
