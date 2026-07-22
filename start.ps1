Write-Host "🚀 Starting OmniTask AI Platform (Backend + Frontend)..." -ForegroundColor Cyan

# Launch backend in separate window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; if (-not (Test-Path venv)) { python -m venv venv }; .\venv\Scripts\Activate.ps1; pip install -r requirements.txt; python -m app.main"

# Launch frontend in current window
cd frontend
npm install
npm run dev
