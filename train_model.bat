@echo off
setlocal
echo ==============================================
echo   Pneumonia AI Trainer - One-Click Start
echo ==============================================

REM Defines absolute python path
SET "PYTHON_EXE=C:\Users\rugve\AppData\Local\Python\pythoncore-3.14-64\python.exe"
SET "PROJECT_DIR=%~dp0"

echo Project Directory: %PROJECT_DIR%
cd /d "%PROJECT_DIR%"

echo.
echo [1/3] Verifying Data...
if exist "data\train" (
    echo    - Data directory found.
) else (
    echo    - ERROR: Data directory missing! 
    echo    - Please ensure 'data' folder exists in %PROJECT_DIR%
    pause
    exit /b
)

echo.
echo [2/3] Checking Python...
if exist "%PYTHON_EXE%" (
    echo    - Python found.
) else (
    echo    - ERROR: Python executable not found at specified path.
    pause
    exit /b
)

echo.
echo [3/3] Starting Training (ResNet18)...
echo    - This might take 15-30 minutes on CPU.
echo    - Please DO NOT close this window.
echo.

"%PYTHON_EXE%" backend/model/train.py

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ==============================================
    echo    TRAINING SUCCESSFUL! 
    echo    Model saved to backend/model/pneumonia_resnet18.pth
    echo ==============================================
    echo.
    echo You can now run the app using run_app.bat
) else (
    echo.
    echoString TRAINING FAILED. Please review the error above.
)

pause
