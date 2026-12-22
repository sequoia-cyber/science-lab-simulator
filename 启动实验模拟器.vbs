' Science Lab Simulator - silent launcher
' Double-click to start without a console window
Option Explicit

Dim fso, shell, scriptDir, nodePath, wsh, userNode

Set fso = CreateObject("Scripting.FileSystemObject")
Set shell = CreateObject("WScript.Shell")
Set wsh = WScript

' Get the directory where this script lives
scriptDir = fso.GetParentFolderName(WScript.ScriptFullName)

' 1) Try the bundled WorkBuddy node (per-user install)
userNode = Environ$("USERPROFILE") & "\.workbuddy\binaries\node\versions\22.23.4-6\node.exe"
If fso.FileExists(userNode) Then
    nodePath = userNode
Else
    ' 2) Try to resolve node from PATH
    On Error Resume Next
    nodePath = shell.Exec("where node").StdOut.ReadLine()
    On Error GoTo 0
End If

If Len(nodePath) = 0 Or Not fso.FileExists(nodePath) Then
    MsgBox "Cannot find node.exe. Please install Node.js and try again.", 48, "Science Lab Simulator"
    WScript.Quit 1
End If

shell.CurrentDirectory = scriptDir
' Run launcher.js with hidden window (0), non-blocking (False)
shell.Run """" & nodePath & """ launcher.js", 0, False
