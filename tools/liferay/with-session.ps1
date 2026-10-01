# Prompts for a Liferay session cookie and runs a discover.js subcommand with it.
# Read-Host keeps the value out of PSReadLine history, and it is never written to disk.
#
# Usage:
#   powershell -NoProfile -ExecutionPolicy Bypass -File "tools\liferay\with-session.ps1" headless /o/headless-admin-user/v1.0/my-user-account
#   powershell -NoProfile -ExecutionPolicy Bypass -File "tools\liferay\with-session.ps1" jsonws user/get-current-user

param(
    [Parameter(ValueFromRemainingArguments = $true)]
    [string[]]$Args
)

if (-not $Args -or $Args.Count -eq 0) {
    Write-Host "Usage: with-session.ps1 <discover.js subcommand> [argument]" -ForegroundColor Yellow
    Write-Host "Example: with-session.ps1 headless /o/headless-admin-user/v1.0/my-user-account"
    exit 1
}

Write-Host ""
Write-Host "Log in to the Liferay admin site, then open DevTools (F12):" -ForegroundColor Cyan
Write-Host "  Application  >  Cookies  >  cms-admin.internal.eg.vodafone.com  >  JSESSIONID"
Write-Host "Copy the VALUE only." -ForegroundColor Cyan
Write-Host ""

$value = Read-Host "JSESSIONID"
$value = $value.Trim()

if (-not $value) {
    Write-Host "No value entered, aborting." -ForegroundColor Red
    exit 1
}

# Tolerate a pasted "JSESSIONID=..." or a full cookie string.
if ($value -notmatch '=') {
    $value = "JSESSIONID=$value"
}

$env:LIFERAY_COOKIE = $value

$repoRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
Push-Location $repoRoot
try {
    node tools/liferay/discover.js @Args
}
finally {
    Pop-Location
    Remove-Item Env:LIFERAY_COOKIE -ErrorAction SilentlyContinue
}
