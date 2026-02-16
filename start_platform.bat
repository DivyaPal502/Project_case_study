@echo off
echo Starting Agent Mira Platform...

:: Start MongoDB (Optional: assumes it's in PATH or running as service)
echo Starting MongoDB...
start "MongoDB" mongod

:: Start Core API (Node.js)
echo Starting Core API...
start "Core API" cmd /k "cd services\core-api && npm run dev"

:: Start ML Engine (Python)
echo Starting ML Engine...
start "ML Engine" cmd /k "cd services\ml-engine && python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload"

:: Start Frontend (React)
echo Starting Frontend...
start "Frontend" cmd /k "cd frontend && npm run dev"

echo All services started!
pause
