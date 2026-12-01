# Only the container name is needed; the caller removes inherited signing credentials.
$ErrorActionPreference = 'Stop'
Add-Type -Path (Join-Path $PSScriptRoot 'windows-token-public-key.cs')
[CodeAioTokenPublicKey]::Read([CodeAioTokenPublicKey+NativeApi]::new(), $env:CODE_AIO_TOKEN_PUBLIC_CONTAINER) | ConvertTo-Json -Compress
