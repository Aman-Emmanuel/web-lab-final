# PowerShell script to run all services
# Run this script from the root directory

Write-Host "Starting Healthcare System Services..." -ForegroundColor Green

# Check if Vercel CLI is installed
$vercelInstalled = Get-Command vercel -ErrorAction SilentlyContinue
if (-not $vercelInstalled) {
    Write-Host "Vercel CLI not found. Installing..." -ForegroundColor Yellow
    npm install -g vercel
}

# Start Auth Service
Write-Host "`nStarting Auth Service on port 4001..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd auth-service; npm run dev"

Start-Sleep -Seconds 2

# Start Appointment Service
Write-Host "Starting Appointment Service on port 4002..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd appointment-service; npm run dev"

Start-Sleep -Seconds 2

# Start Notification Service
Write-Host "Starting Notification Service on port 4003..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd notification-service; npm run dev"

Start-Sleep -Seconds 2

# Start Client
Write-Host "Starting Client on port 3000..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd client; npm run dev"

Write-Host "`nAll services starting!" -ForegroundColor Green
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Yellow
Write-Host "Auth Service: http://localhost:4001" -ForegroundColor Yellow
Write-Host "Appointment Service: http://localhost:4002" -ForegroundColor Yellow
Write-Host "Notification Service: http://localhost:4003" -ForegroundColor Yellow

