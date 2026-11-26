# Abre o app no navegador do PC, servido em http://localhost:8080 (necessário para a bateria acústica e o modo offline).
# Uso: clique com o botão direito > "Executar com o PowerShell". Feche a janela para parar.
$root = $PSScriptRoot
$port = 8080
$types = @{ '.html'='text/html; charset=utf-8'; '.js'='text/javascript'; '.json'='application/json'; '.wav'='audio/wav'; '.png'='image/png'; '.webmanifest'='application/manifest+json' }
$l = New-Object System.Net.HttpListener
$l.Prefixes.Add("http://localhost:$port/")
$l.Start()
Write-Host "Banda de Apoio rodando em http://localhost:$port  (feche esta janela para parar)"
Start-Process "http://localhost:$port/index.html"
while ($l.IsListening) {
  $ctx = $l.GetContext(); $res = $ctx.Response
  $p = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
  if ($p -eq '') { $p = 'index.html' }
  $f = Join-Path $root $p.Replace('/', '\')
  if ((Test-Path $f -PathType Leaf) -and ([IO.Path]::GetFullPath($f)).StartsWith($root)) {
    $b = [IO.File]::ReadAllBytes($f); $e = [IO.Path]::GetExtension($f)
    if ($types[$e]) { $res.ContentType = $types[$e] }
    $res.OutputStream.Write($b, 0, $b.Length)
  } else { $res.StatusCode = 404 }
  $res.Close()
}
