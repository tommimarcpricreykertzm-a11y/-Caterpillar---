$baseUrl = "https://images.unsplash.com"
$images = @{
    "hero-main.jpg" = "photo-1616787947118-208a55d47565?auto=format&fit=crop&w=1920&q=80"
    "hero-alt.jpg" = "photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80"
    "cat-395.jpg" = "photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80"
    "cat-320.jpg" = "photo-1626262808089-63304561d563?auto=format&fit=crop&w=800&q=80"
    "cat-349.jpg" = "photo-1547472304-a9572d42eb78?auto=format&fit=crop&w=800&q=80"
    "cat-793f.jpg" = "photo-1591788226955-b4e877026771?auto=format&fit=crop&w=800&q=80"
    "cat-777g.jpg" = "photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=800&q=80"
    "cat-d11.jpg" = "photo-1519074069444-1ba4fff66d16?auto=format&fit=crop&w=800&q=80"
    "cat-d8.jpg" = "photo-1520697830682-bbb6e85e2b0b?auto=format&fit=crop&w=800&q=80"
    "cat-994k.jpg" = "photo-1579847641267-5445b760b991?auto=format&fit=crop&w=800&q=80"
    "cat-md6250.jpg" = "photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
    "cat-c175.jpg" = "photo-1563815042455-87588b398a58?auto=format&fit=crop&w=800&q=80"
    "about-hero.jpg" = "photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80"
    "history.jpg" = "photo-1498084393753-b411b2d26b34?auto=format&fit=crop&w=800&q=80"
    "mining-site.jpg" = "photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1920&q=80"
    "quarry.jpg" = "photo-1533069151740-1a13e5472855?auto=format&fit=crop&w=1920&q=80"
    "testimonial-1.jpg" = "photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
    "testimonial-2.jpg" = "photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
    "testimonial-3.jpg" = "photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
}

$destDir = "public\images"
if (!(Test-Path $destDir)) {
    New-Item -ItemType Directory -Force -Path $destDir
}

foreach ($key in $images.Keys) {
    $url = "$baseUrl/$($images[$key])"
    $output = "$destDir\$key"
    Write-Host "Downloading $key..."
    try {
        Invoke-WebRequest -Uri $url -OutFile $output
        Write-Host "Success."
    } catch {
        Write-Host "Failed to download $key : $_"
    }
}
