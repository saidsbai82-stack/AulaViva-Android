$ErrorActionPreference = 'Stop'

# Works when launched from the project root or from its android folder.
$candidates = @(
    (Join-Path (Get-Location).Path 'src\firebase.ts'),
    (Join-Path (Get-Location).Path '..\src\firebase.ts')
)
$firebaseFile = $candidates | ForEach-Object { [System.IO.Path]::GetFullPath($_) } | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $firebaseFile) {
    throw 'Could not find src\firebase.ts. Run this script from AulaViva-Android or AulaViva-Android\android.'
}

$content = Get-Content -LiteralPath $firebaseFile -Raw
if ($content -match 'initializeFirestore\(app') {
    Write-Host 'No change needed: initializeFirestore is already configured.' -ForegroundColor Yellow
    exit 0
}

$importPattern = '(?m)^import\s*\{([^}]+)\}\s*from\s*["'']firebase/firestore["''];'
$importMatch = [regex]::Match($content, $importPattern)
if (-not $importMatch.Success) {
    throw 'Could not locate the firebase/firestore import line. No file was changed.'
}

$imports = $importMatch.Groups[1].Value
if ($imports -notmatch '\bgetFirestore\b') {
    throw 'The Firestore import does not contain getFirestore. No file was changed.'
}
if ($imports -notmatch '\binitializeFirestore\b') {
    $imports = $imports.Trim()
    if ($imports.Length -gt 0 -and $imports[-1] -ne ',') { $imports += ',' }
    $imports += ' initializeFirestore'
}
$newImport = 'import {' + $imports + '} from "firebase/firestore";'
$content = [regex]::Replace($content, $importPattern, [System.Text.RegularExpressions.MatchEvaluator]{ param($m) $newImport }, 1)

$dbPattern = '(?m)^export\s+const\s+db\s*=\s*getFirestore\(app\);\s*$'
if (-not [regex]::IsMatch($content, $dbPattern)) {
    throw 'Could not locate the expected export const db = getFirestore(app); line. No file was changed.'
}
$newDb = "export const db = Capacitor.isNativePlatform()`r`n  ? initializeFirestore(app, { experimentalForceLongPolling: true })`r`n  : getFirestore(app);"
$content = [regex]::Replace($content, $dbPattern, [System.Text.RegularExpressions.MatchEvaluator]{ param($m) $newDb }, 1)

$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$backupFile = "$firebaseFile.backup-$stamp"
Copy-Item -LiteralPath $firebaseFile -Destination $backupFile
Set-Content -LiteralPath $firebaseFile -Value $content -Encoding UTF8

Write-Host 'SUCCESS: Firestore now uses forced Long Polling on Android only.' -ForegroundColor Green
Write-Host "Updated: $firebaseFile"
Write-Host "Backup:  $backupFile"
Write-Host 'Web continues using the normal getFirestore(app) connection.'
