# Rewrites the version + file list at the top of sw.js.
# Run:  powershell -ExecutionPolicy Bypass -File make-sw.ps1
# (Claude runs this for you on every "update now".)
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root
$skip = '^(\.claude|Guide|Easy Presentation|\.git)(\\|$)|^(sw\.js|make-sw\.ps1|README\.md|start\.bat)$|\.pptx$'
$files = Get-ChildItem -Recurse -File | ForEach-Object { $_.FullName.Substring($root.Length + 1) } |
  Where-Object { $_ -notmatch $skip } | ForEach-Object { $_ -replace '\\', '/' } | Sort-Object
$ver = ([regex]::Match((Get-Content index.html -Raw), 'app\.js\?v=(\d+)')).Groups[1].Value
if (-not $ver) { throw 'Could not find the ?v= number in index.html' }
$list = ($files | ForEach-Object { "  '$_'" }) -join ",`n"
$head = "const VERSION = '$ver';`nconst FILES = [`n  './',`n$list`n];"
$sw = Get-Content sw.js -Raw
$new = [regex]::Replace($sw, "(?s)const VERSION = .*?\r?\nconst FILES = \[.*?\r?\n\];", { param($m) $head })
[IO.File]::WriteAllText("$root\sw.js", $new, (New-Object Text.UTF8Encoding $false))
"sw.js: version $ver, $($files.Count) files cached"
