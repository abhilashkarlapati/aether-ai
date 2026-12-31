param(
    [int]$Port = 8080,
    [string]$Root = $PSScriptRoot
)

$ErrorActionPreference = "Stop"
$resolvedRoot = (Resolve-Path $Root).Path

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".svg"  = "image/svg+xml"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".ico"  = "image/x-icon"
}

$listeners = @()
$boundPort = $null

for ($p = $Port; $p -le ($Port + 10); $p++) {
    try {
        $v4 = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $p)
        $v4.Start()
        $listeners += $v4
        $boundPort = $p
        break
    } catch {
        if ($v4) { try { $v4.Stop() } catch {} }
    }
}

if (-not $boundPort) {
    throw "Could not bind any port in range $Port..$($Port + 10)"
}

try {
    $v6 = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::IPv6Loopback, $boundPort)
    $v6.Start()
    $listeners += $v6
} catch {
    # IPv6 loopback optional
}

Write-Host "Aether live server listening at http://localhost:$boundPort/ (http://127.0.0.1:$boundPort/) root=$resolvedRoot"

function Handle-HttpClient($client) {
    try {
        $client.ReceiveTimeout = 5000
        $client.SendTimeout = 5000
        $stream = $client.GetStream()
        $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::ASCII, $false, 4096, $true)
        $requestLine = $reader.ReadLine()
        while ($true) {
            $line = $reader.ReadLine()
            if ([string]::IsNullOrEmpty($line)) { break }
        }

        if ([string]::IsNullOrWhiteSpace($requestLine)) { return }
        $parts = $requestLine.Split(" ")
        if ($parts.Length -lt 2) { return }

        $rawUrl = $parts[1].Split("?")[0]
        $relPath = [System.Uri]::UnescapeDataString($rawUrl).TrimStart("/")
        if ([string]::IsNullOrEmpty($relPath)) { $relPath = "index.html" }

        $candidate = [System.IO.Path]::GetFullPath((Join-Path $resolvedRoot $relPath))
        if (-not $candidate.StartsWith($resolvedRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
            $status = "403 Forbidden"
            $body = [System.Text.Encoding]::UTF8.GetBytes("Forbidden")
            $contentType = "text/plain; charset=utf-8"
        } elseif (-not (Test-Path -LiteralPath $candidate -PathType Leaf)) {
            $status = "404 Not Found"
            $body = [System.Text.Encoding]::UTF8.GetBytes("Not Found")
            $contentType = "text/plain; charset=utf-8"
        } else {
            $status = "200 OK"
            $body = [System.IO.File]::ReadAllBytes($candidate)
            $ext = [System.IO.Path]::GetExtension($candidate).ToLowerInvariant()
            $contentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
        }

        $headers = @(
            "HTTP/1.1 $status",
            "Content-Type: $contentType",
            "Content-Length: $($body.Length)",
            "Cache-Control: no-cache",
            "Connection: close",
            "",
            ""
        ) -join "`r`n"

        $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($headers)
        $stream.Write($headerBytes, 0, $headerBytes.Length)
        $stream.Write($body, 0, $body.Length)
        $stream.Flush()
    } catch {
        # Ignore per-connection errors cleanly
    } finally {
        $client.Close()
    }
}

try {
    while ($true) {
        $handled = $false
        foreach ($l in $listeners) {
            if ($l.Pending()) {
                $client = $l.AcceptTcpClient()
                Handle-HttpClient $client
                $handled = $true
            }
        }
        if (-not $handled) {
            Start-Sleep -Milliseconds 10
        }
    }
} finally {
    foreach ($l in $listeners) { $l.Stop() }
}
