$ErrorActionPreference = "Stop"
$logFile = "C:\Users\estud\simpsons-api-app\gh-auth.log"
$doneFile = "C:\Users\estud\simpsons-api-app\gh-auth.done"

# Start gh auth login, capture output to log
& "C:\Program Files\GitHub CLI\gh.exe" auth login --web 2>&1 | ForEach-Object {
    $_ | Out-File -FilePath $logFile -Append
    Write-Host $_
}

# When done, write marker
"done" | Out-File -FilePath $doneFile
