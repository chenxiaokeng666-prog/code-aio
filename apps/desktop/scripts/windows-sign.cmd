@echo off
setlocal DisableDelayedExpansion
set "signTool=%CODE_AIO_DESKTOP_WINDOWS_SIGNTOOL%"
set "certificateFile=%CODE_AIO_DESKTOP_WINDOWS_CER_FILE%"
set "tokenPin=%CODE_AIO_DESKTOP_WINDOWS_TOKEN_PIN%"
set "keyContainer=%CODE_AIO_DESKTOP_WINDOWS_KEY_CONTAINER%"
set "targetFile=%CODE_AIO_DESKTOP_WINDOWS_SIGN_TARGET%"
set "appendSignature="
if "%CODE_AIO_DESKTOP_WINDOWS_SIGN_APPEND%"=="1" set "appendSignature=/as"
set "CODE_AIO_DESKTOP_WINDOWS_SIGNTOOL="
set "CODE_AIO_DESKTOP_WINDOWS_CER_FILE="
set "CODE_AIO_DESKTOP_WINDOWS_TOKEN_PIN="
set "CODE_AIO_DESKTOP_WINDOWS_KEY_CONTAINER="
set "CODE_AIO_DESKTOP_WINDOWS_SIGN_TARGET="
set "CODE_AIO_DESKTOP_WINDOWS_SIGN_APPEND="
set "signTool=" & set "certificateFile=" & set "tokenPin=" & set "keyContainer=" & set "targetFile=" & set "appendSignature=" & "%signTool%" sign /v /fd sha256 /f "%certificateFile%" /kc "[{{%tokenPin%}}]=%keyContainer%" /csp "eToken Base Cryptographic Provider" %appendSignature% "%targetFile%"
exit /b %errorlevel%
