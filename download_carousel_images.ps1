$baseUrl = "https://images.unsplash.com"
$images = @{
    # Distinct Excavators
    "cat-320-v2.jpg"   = "photo-1595085377543-986c7217db4b?auto=format&fit=crop&w=800&q=80"  # Orange excavator
    "cat-349-v2.jpg"   = "photo-1629814484083-d9d3000676b6?auto=format&fit=crop&w=800&q=80"  # Yellow excavator construction
    
    # Carousel Slides
    "hero-slide-1.jpg" = "photo-1616787947118-208a55d47565?auto=format&fit=crop&w=1920&q=80" # Existing (Main)
    "hero-slide-2.jpg" = "photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80" # Construction sunset
    "hero-slide-3.jpg" = "photo-1581093583449-82558db6083e?auto=format&fit=crop&w=1920&q=80" # Mining truck closeup
    "hero-slide-4.jpg" = "photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1920&q=80" # Architect/Blueprint mix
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
    }
    catch {
        Write-Host "Failed to download $key : $_"
    }
}
