@echo off
echo ========================================
echo   HospiceConnect System Startup
echo ========================================
echo.

echo [1/4] Starting Backend Server...
cd backend
start "Backend Server" cmd /k "npm run dev"
timeout /t 3 /nobreak > nul

echo [2/4] Starting Frontend Development Server...
cd ..
start "Frontend Server" cmd /k "npm run dev"
timeout /t 3 /nobreak > nul

echo [3/4] Opening Browser...
timeout /t 5 /nobreak > nul
start http://localhost:5173

echo [4/4] System Started Successfully!
echo.
echo ========================================
echo   System Information
echo ========================================
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:3001
echo Database: PostgreSQL (hospice_connect)
echo Admin Email: theajey001@gmail.com
echo ========================================
echo.
echo Press any key to close this window...
pause > nul

