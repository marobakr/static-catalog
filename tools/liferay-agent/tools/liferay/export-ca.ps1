param(
  [string]$Hostname = 'cms-admin.internal.eg.vodafone.com',
  [int]$Port = 443,
  [string]$OutFile = (Join-Path $PSScriptRoot '..\vodafone-ca.pem')
)

# Exports the TLS certificate chain presented by the Liferay host as a PEM bundle
# so Node scripts can validate the connection without disabling verification.

$tcp = [Net.Sockets.TcpClient]::new($Hostname, $Port)
$ssl = [Net.Security.SslStream]::new($tcp.GetStream(), $false, { param($a, $b, $c, $d) $true })
try {
  $ssl.AuthenticateAsClient($Hostname)
  $leaf = [Security.Cryptography.X509Certificates.X509Certificate2]::new($ssl.RemoteCertificate)

  $chain = [Security.Cryptography.X509Certificates.X509Chain]::new()
  $chain.ChainPolicy.RevocationMode = 'NoCheck'
  $chain.ChainPolicy.VerificationFlags = 'AllowUnknownCertificateAuthority'
  $null = $chain.Build($leaf)

  Write-Host "Chain elements: $($chain.ChainElements.Count)"
  $blocks = @()
  foreach ($element in $chain.ChainElements) {
    Write-Host ("  - " + $element.Certificate.Subject)
    $b64 = [Convert]::ToBase64String($element.Certificate.RawData, 'InsertLineBreaks')
    $blocks += "-----BEGIN CERTIFICATE-----`n$b64`n-----END CERTIFICATE-----"
  }

  ($blocks -join "`n") | Set-Content -Path $OutFile -Encoding ascii
  Write-Host "Written to $OutFile"
}
finally {
  $ssl.Dispose()
  $tcp.Dispose()
}
