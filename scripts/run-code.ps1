param(
    [Parameter(Mandatory = $true)]
    [string]$FilePath
)

$resolvedFilePath = (Resolve-Path -LiteralPath $FilePath).Path
$workspaceRoot = Split-Path $PSScriptRoot -Parent

if ($resolvedFilePath -match '\.spec\.ts$') {
    Push-Location $workspaceRoot
    $testPath = (Resolve-Path -LiteralPath $resolvedFilePath -Relative).Replace('\', '/').TrimStart('./')
    Pop-Location
    & npx playwright test $testPath --headed
} else {
    & npx ts-node $resolvedFilePath
}

exit $LASTEXITCODE
