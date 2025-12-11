# Setup script to install all dependencies
# Run this from the root directory

Write-Host "Healthcare System - Dependency Installation" -ForegroundColor Green
Write-Host "==========================================`n" -ForegroundColor Green

# Check Node.js
try {
    $nodeVersion = node --version 2>&1
    Write-Host "Node.js version: $nodeVersion" -ForegroundColor Cyan
} catch {
    Write-Host "ERROR: Node.js is not installed!" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

# Install Client dependencies
Write-Host "`n[1/4] Installing Client dependencies..." -ForegroundColor Yellow
Push-Location client
if (Test-Path package.json) {
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Failed to install client dependencies" -ForegroundColor Red
        Pop-Location
        exit 1
    }
    Write-Host "✓ Client dependencies installed" -ForegroundColor Green
} else {
    Write-Host "WARNING: package.json not found in client directory" -ForegroundColor Yellow
}
Pop-Location

# Install Auth Service dependencies
Write-Host "`n[2/4] Installing Auth Service dependencies..." -ForegroundColor Yellow
Push-Location auth-service
if (Test-Path package.json) {
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Failed to install auth-service dependencies" -ForegroundColor Red
        Pop-Location
        exit 1
    }
    Write-Host "✓ Auth Service dependencies installed" -ForegroundColor Green
} else {
    Write-Host "WARNING: package.json not found in auth-service directory" -ForegroundColor Yellow
}
Pop-Location

# Install Appointment Service dependencies
Write-Host "`n[3/4] Installing Appointment Service dependencies..." -ForegroundColor Yellow
Push-Location appointment-service
if (Test-Path package.json) {
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Failed to install appointment-service dependencies" -ForegroundColor Red
        Pop-Location
        exit 1
    }
    Write-Host "✓ Appointment Service dependencies installed" -ForegroundColor Green
} else {
    Write-Host "WARNING: package.json not found in appointment-service directory" -ForegroundColor Yellow
}
Pop-Location

# Install Notification Service dependencies
Write-Host "`n[4/4] Installing Notification Service dependencies..." -ForegroundColor Yellow
Push-Location notification-service
if (Test-Path package.json) {
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Failed to install notification-service dependencies" -ForegroundColor Red
        Pop-Location
        exit 1
    }
    Write-Host "✓ Notification Service dependencies installed" -ForegroundColor Green
} else {
    Write-Host "WARNING: package.json not found in notification-service directory" -ForegroundColor Yellow
}
Pop-Location

# Check for Vercel CLI
Write-Host "`nChecking for Vercel CLI..." -ForegroundColor Yellow
$vercelInstalled = Get-Command vercel -ErrorAction SilentlyContinue
if (-not $vercelInstalled) {
    Write-Host "Vercel CLI not found. Installing globally..." -ForegroundColor Yellow
    npm install -g vercel
    if ($LASTEXITCODE -ne 0) {
        Write-Host "WARNING: Failed to install Vercel CLI. You can install it manually with: npm install -g vercel" -ForegroundColor Yellow
    } else {
        Write-Host "✓ Vercel CLI installed" -ForegroundColor Green
    }
} else {
    Write-Host "✓ Vercel CLI already installed" -ForegroundColor Green
}

Write-Host "`n==========================================" -ForegroundColor Green
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "==========================================`n" -ForegroundColor Green

Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Create .env files in each service directory (see SETUP.md)" -ForegroundColor White
Write-Host "2. Run all services with: .\run-all.ps1" -ForegroundColor White
Write-Host "   Or manually start each service in separate terminals" -ForegroundColor White
Write-Host "3. Access the app at http://localhost:3000" -ForegroundColor White
