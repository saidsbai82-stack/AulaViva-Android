$ErrorActionPreference = 'Stop'
$root = (Get-Location).Path
$apiFile = Join-Path $root 'src\utils\apiFetch.ts'
if (-not (Test-Path (Join-Path $root 'src\utils\apiUrl.ts'))) { throw 'Run this script from the AulaViva-Android project root.' }
if (Test-Path $apiFile) { Copy-Item $apiFile ($apiFile + '.backup-' + (Get-Date -Format 'yyyyMMdd-HHmmss')) }
$source = @'
import { Capacitor, CapacitorHttp } from "@capacitor/core";

/** Uses native HTTP only for AulaViva Render API calls on Android.
 * Firestore and all unrelated browser fetch requests remain untouched.
 */
export async function apiFetch(input: string, init: RequestInit = {}): Promise<Response> {
  const url = typeof input === "string" ? input : String(input);
  const isRenderApi = url.startsWith("https://aulaviva.onrender.com/api/");

  if (!Capacitor.isNativePlatform() || !isRenderApi) {
    return fetch(input, init);
  }

  // CapacitorHttp's native bridge accepts string/JSON bodies. Keep complex
  // bodies on the normal fetch path; video-file upload is handled separately.
  if (init.body != null && typeof init.body !== "string") {
    return fetch(input, init);
  }

  const headers: Record<string, string> = {};
  new Headers(init.headers).forEach((value, key) => { headers[key] = value; });
  const result = await CapacitorHttp.request({
    url,
    method: (init.method || (init.body == null ? "GET" : "POST")).toUpperCase(),
    headers,
    data: init.body == null ? undefined : init.body,
    responseType: "text",
    connectTimeout: 30000,
    readTimeout: 120000,
  });

  const responseHeaders = new Headers();
  Object.entries(result.headers || {}).forEach(([key, value]) => {
    if (typeof value === "string") responseHeaders.set(key, value);
    else if (Array.isArray(value)) responseHeaders.set(key, value.join(", "));
  });
  const responseBody = result.status === 204 || result.status === 205 || result.status === 304
    ? null
    : typeof result.data === "string" ? result.data : JSON.stringify(result.data ?? "");
  return new Response(responseBody, {
    status: result.status,
    headers: responseHeaders,
  });
}
'@
[System.IO.File]::WriteAllText($apiFile, $source, (New-Object System.Text.UTF8Encoding($false)))
$changed = @()
Get-ChildItem (Join-Path $root 'src') -Recurse -Include *.ts,*.tsx | ForEach-Object {
  $file = $_.FullName
  $content = Get-Content $file -Raw
  if ($content -notmatch 'fetch\s*\((?=\s*apiUrl\s*\()') { return }
  $original = $content
  $count = 0
  $content = [regex]::Replace($content, 'fetch\s*\((?=\s*apiUrl\s*\()', {
    param($m)
    $script:unused = $null
    $count++
    if ($file.EndsWith('VideoLearningView.tsx') -and $count -eq 1) { return $m.Value }
    return 'apiFetch('
  })
  if ($content -ne $original) {
    $relative = $file.Substring($root.Length).TrimStart('\')
    if ($relative.StartsWith('src\components\') -or $relative.StartsWith('src\services\')) {
      $import = 'import { apiFetch } from "../utils/apiFetch";' + [Environment]::NewLine
      if ($content -notmatch 'import\s+\{\s*apiFetch\s*\}') { $content = $import + $content }
    }
    [System.IO.File]::WriteAllText($file, $content, (New-Object System.Text.UTF8Encoding($false)))
    $changed += $relative
  }
}
Write-Host 'SUCCESS: Native HTTP is now used only for JSON/text Render API requests.' -ForegroundColor Green
Write-Host 'CapacitorHttp global patch remains disabled; Firestore is untouched.'
Write-Host 'Video file upload remains on fetch for separate handling.'
Write-Host 'Updated files:'
$changed | ForEach-Object { Write-Host " - $_" }
