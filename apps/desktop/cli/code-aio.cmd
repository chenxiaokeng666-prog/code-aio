@echo off
setlocal DisableDelayedExpansion
set "ELECTRON_RUN_AS_NODE=1"
"%~dp0..\..\..\..\Code AIO.exe" --expose-internals "%~dp0..\..\..\app.asar\code-aio\node_modules\@code-aio\code-aio-desktop-host\lib\cli.js" %*
exit /b %errorlevel%
