Write-Host "Starting local web server..." -ForegroundColor Green
Write-Host ""
Write-Host "Your portfolio is available at: http://localhost:8000" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Cyan
Write-Host ""

# Check if Python is available
if (Get-Command python -ErrorAction SilentlyContinue) {
    python -m http.server 8000
} elseif (Get-Command python3 -ErrorAction SilentlyContinue) {
    python3 -m http.server 8000
} else {
    Write-Host "Python not found. Using Node.js http-server instead..." -ForegroundColor Yellow
    if (Get-Command npx -ErrorAction SilentlyContinue) {
        npx http-server -p 8000
    } else {
        Write-Host "Error: Neither Python nor Node.js found." -ForegroundColor Red
        Write-Host "Please install Python or Node.js, or simply open index.html directly in your browser." -ForegroundColor Yellow
        pause
    }
}


