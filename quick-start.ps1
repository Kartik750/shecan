# Start Backend Server
Write-Host "🚀 Starting Backend Server..." -ForegroundColor Green
Set-Location "backend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev" -PassThru

# Wait a moment
Start-Sleep 2

# Return to root and start frontend
Set-Location ".."
Write-Host "🌐 Starting Frontend Server..." -ForegroundColor Green
Set-Location "frontend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm start" -PassThru

# Return to root
Set-Location ".."

Write-Host ""
Write-Host "✅ Both servers are starting!" -ForegroundColor Green
Write-Host "Backend: http://localhost:5000" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Cyan
