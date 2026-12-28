param([string]$Target, [string]$User)

# Secret arrives on stdin so it never appears in a command line or process list.
$secret = [Console]::In.ReadToEnd()
$secret = $secret -replace "`r", "" -replace "`n", ""
if ([string]::IsNullOrWhiteSpace($secret)) {
    Write-Error "Empty secret."
    exit 1
}

Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public class CredWriter {
    [DllImport("advapi32.dll", SetLastError=true, CharSet=CharSet.Unicode)]
    static extern bool CredWrite(ref CREDENTIAL cred, int flags);

    [StructLayout(LayoutKind.Sequential, CharSet=CharSet.Unicode)]
    public struct CREDENTIAL {
        public int Flags; public int Type; public string TargetName; public string Comment;
        public long LastWritten; public int CredentialBlobSize; public IntPtr CredentialBlob;
        public int Persist; public int AttributeCount; public IntPtr Attributes;
        public string TargetAlias; public string UserName;
    }

    public static void Write(string target, string user, string secret) {
        IntPtr blob = Marshal.StringToCoTaskMemUni(secret);
        try {
            var cred = new CREDENTIAL {
                Type = 1,                       // CRED_TYPE_GENERIC
                TargetName = target,
                UserName = user,
                CredentialBlob = blob,
                CredentialBlobSize = secret.Length * 2,
                Persist = 2                     // CRED_PERSIST_LOCAL_MACHINE
            };
            if (!CredWrite(ref cred, 0))
                throw new Exception("CredWrite failed: " + Marshal.GetLastWin32Error());
        } finally {
            Marshal.ZeroFreeCoTaskMemUnicode(blob);
        }
    }
}
"@

[CredWriter]::Write($Target, $User, $secret)
