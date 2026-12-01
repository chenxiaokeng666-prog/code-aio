!include "LogicLib.nsh"

Var codeAioFinalDirectory
Var codeAioNewDirectory
Var codeAioOldDirectory
Var codeAioOldMoved
Var codeAioNewMoved
Var codeAioDirectoryError
Var codeAioDirectorySource
Var codeAioDirectoryDestination
Var codeAioRestoreError
Var codeAioDirectoryLogDirectory
Var codeAioRecoveryStopped

; MoveFileEx preserves the destination and exposes the Windows error before rollback changes it.
; Open files inside a directory can make its rename return access denied (5).
!macro codeAioDirectoryOperation SOURCE DESTINATION RESULT PHASE
  Push $0
  Push $1
  Push $2
  StrCpy $0 0
  ${Do}
    ${If} "${DESTINATION}" == ""
      System::Call 'kernel32::RemoveDirectoryW(w "${SOURCE}") i.r1 ?e'
    ${Else}
      System::Call 'kernel32::MoveFileExW(w "${SOURCE}", w "${DESTINATION}", i 0) i.r1 ?e'
    ${EndIf}
    Pop ${RESULT}
    ${If} "${DESTINATION}" == ""
      ${If} ${RESULT} == 2
      ${OrIf} ${RESULT} == 3
        StrCpy $1 1
      ${EndIf}
    ${EndIf}
    ${If} $1 != 0
      StrCpy ${RESULT} 0
      ${ExitDo}
    ${EndIf}
    ClearErrors
    FileOpen $2 "$PLUGINSDIR\directory-operations.log" a
    ${IfNot} ${Errors}
      FileSeek $2 0 END
      FileWrite $2 "${PHASE}: Windows error: ${RESULT}$\r$\n"
      FileClose $2
    ${EndIf}
    ${If} ${RESULT} != 5
    ${AndIf} ${RESULT} != 32
    ${AndIf} ${RESULT} != 33
      ${ExitDo}
    ${EndIf}
    IntOp $0 $0 + 1
    ${If} $0 >= 10
      ${ExitDo}
    ${EndIf}
    IntOp $1 $0 * 250
    Sleep $1
  ${Loop}
  Pop $2
  Pop $1
  Pop $0
!macroend

!macro codeAioReportDirectoryFailure
  ${If} $codeAioRestoreError != 0
    StrCpy $codeAioRecoveryStopped "1"
  ${EndIf}
  !ifmacrodef customInstallerDirectoryFailed
    !insertmacro customInstallerDirectoryFailed
  !else
    DetailPrint "Directory operation failed ($codeAioDirectoryError): $codeAioDirectorySource -> $codeAioDirectoryDestination; restore error: $codeAioRestoreError"
  !endif
!macroend

!macro codeAioExtractPayload FILE
  !ifmacrodef customInstallerExtract
    !insertmacro customInstallerExtract "${FILE}"
  !else
    nsExec::ExecToStack '"$PLUGINSDIR\code-aio-7za.exe" x -y -bd -bb0 "-o$INSTDIR" "${FILE}"'
    Pop $R0
    Pop $R1
  !endif
  ${If} $R0 != 0
    DetailPrint $R1
    Call codeAioRollbackDirectories
    !ifmacrodef customInstallerExtractFailed
      !insertmacro customInstallerExtractFailed "${FILE}"
    !else
      MessageBox MB_OK|MB_ICONEXCLAMATION "$(decompressionFailed)" /SD IDOK
    !endif
    SetErrorLevel 2
    Quit
  ${EndIf}
!macroend

!macro codeAioStageApplication
  !ifdef CODE_AIO_INSTALLER_LOG_DIR
    ; electron-builder defines the cache name after including our function bodies, before this section expands.
    StrCpy $codeAioDirectoryLogDirectory "${CODE_AIO_INSTALLER_LOG_DIR}"
  !endif
  StrCpy $codeAioFinalDirectory $INSTDIR
  System::Call 'ole32::CoCreateGuid(g .r0) i .r1'
  ${If} $1 != 0
    SetErrorLevel 2
    Quit
  ${EndIf}
  StrCpy $codeAioNewDirectory "$INSTDIR.new-$0"
  StrCpy $codeAioOldDirectory "$INSTDIR.old-$0"
  StrCpy $codeAioOldMoved ""
  StrCpy $codeAioNewMoved ""
  StrCpy $codeAioDirectoryError 0
  StrCpy $codeAioRestoreError 0
  StrCpy $codeAioRecoveryStopped ""
  ClearErrors
  CreateDirectory $codeAioNewDirectory
  ${If} ${Errors}
    SetErrorLevel 2
    Quit
  ${EndIf}
  File /oname=$PLUGINSDIR\code-aio-7za.exe "${CODE_AIO_SEVENZIP_PATH}"
  StrCpy $INSTDIR $codeAioNewDirectory
  SetOutPath $INSTDIR
  !insertmacro installApplicationFiles
  !ifdef CODE_AIO_SEVENZIP_LICENSE_DIR
    File /oname=7zip-installer-LICENSE.txt "${CODE_AIO_SEVENZIP_LICENSE_DIR}\LICENSE.txt"
    File /oname=7zip-installer-COPYING.txt "${CODE_AIO_SEVENZIP_LICENSE_DIR}\COPYING"
  !endif
  !ifdef UNINSTALLER_ICON
    File /oname=uninstallerIcon.ico "${UNINSTALLER_ICON}"
  !endif
  StrCpy $INSTDIR $codeAioFinalDirectory
  SetOutPath $PLUGINSDIR
!macroend

Function .onGUIEnd
  Call codeAioCleanupDirectories
FunctionEnd

Function codeAioCleanupDirectories
  ${If} $codeAioRecoveryStopped == "1"
    Return
  ${EndIf}
  ${If} $codeAioFinalDirectory != ""
    Call codeAioRollbackDirectories
  ${EndIf}
FunctionEnd

; Only directories created or renamed by this installer are removed during rollback.
Function codeAioRollbackDirectories
  SetOutPath $PLUGINSDIR
  ${If} $codeAioNewMoved == "1"
    RMDir /r "\\?\$codeAioFinalDirectory"
    StrCpy $codeAioNewMoved ""
  ${EndIf}
  ${If} $codeAioOldMoved == "1"
    !insertmacro codeAioDirectoryOperation "$codeAioOldDirectory" "$codeAioFinalDirectory" $codeAioRestoreError "restore"
    ${If} $codeAioRestoreError != 0
      ; Leave the complete backup in place if another process prevents restoration.
      DetailPrint $codeAioOldDirectory
      RMDir /r "\\?\$codeAioNewDirectory"
      Return
    ${EndIf}
    StrCpy $codeAioOldMoved ""
  ${EndIf}
  ${If} $codeAioNewDirectory != ""
    RMDir /r "\\?\$codeAioNewDirectory"
  ${EndIf}
  StrCpy $INSTDIR $codeAioFinalDirectory
FunctionEnd

Function codeAioPromoteDirectories
  !ifmacrodef InstallerPublishStage
    !insertmacro InstallerPublishStage 2
  !endif
  ; SetOutPath opens a directory handle; release it before either rename.
  SetOutPath $PLUGINSDIR
  ClearErrors
  ${If} ${FileExists} "$codeAioFinalDirectory\*.*"
    StrCpy $codeAioDirectorySource $codeAioFinalDirectory
    StrCpy $codeAioDirectoryDestination $codeAioOldDirectory
    !insertmacro codeAioDirectoryOperation "$codeAioDirectorySource" "$codeAioDirectoryDestination" $codeAioDirectoryError "backup"
    ${If} $codeAioDirectoryError != 0
      Call codeAioRollbackDirectories
      !insertmacro codeAioReportDirectoryFailure
      SetErrors
      Return
    ${EndIf}
    StrCpy $codeAioOldMoved "1"
  ${Else}
    ; NSIS can create the destination before the install section starts.
    StrCpy $codeAioDirectorySource $codeAioFinalDirectory
    StrCpy $codeAioDirectoryDestination ""
    !insertmacro codeAioDirectoryOperation "$codeAioDirectorySource" "" $codeAioDirectoryError "remove-empty"
    ${If} $codeAioDirectoryError != 0
      Call codeAioRollbackDirectories
      !insertmacro codeAioReportDirectoryFailure
      SetErrors
      Return
    ${EndIf}
  ${EndIf}
  ClearErrors
  StrCpy $codeAioDirectorySource $codeAioNewDirectory
  StrCpy $codeAioDirectoryDestination $codeAioFinalDirectory
  !insertmacro codeAioDirectoryOperation "$codeAioDirectorySource" "$codeAioDirectoryDestination" $codeAioDirectoryError "promote"
  ${If} $codeAioDirectoryError != 0
    Call codeAioRollbackDirectories
    !insertmacro codeAioReportDirectoryFailure
    SetErrors
    Return
  ${EndIf}
  StrCpy $codeAioNewMoved "1"
  SetOutPath $codeAioFinalDirectory
  !ifmacrodef InstallerPublishStage
    !insertmacro InstallerPublishStage 3
  !endif
  ClearErrors
FunctionEnd

!macro codeAioFinishDirectories
  StrCpy $codeAioNewMoved ""
  ${If} $codeAioOldMoved == "1"
    RMDir /r "\\?\$codeAioOldDirectory"
    StrCpy $codeAioOldMoved ""
  ${EndIf}
!macroend
