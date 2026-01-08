cd public\images

# Fix Hero
if (!(Test-Path hero-main.jpg)) { Copy-Item hero-alt.jpg hero-main.jpg }

# Fix Excavators (Use 395 for others)
if (!(Test-Path cat-320.jpg)) { Copy-Item cat-395.jpg cat-320.jpg }
if (!(Test-Path cat-349.jpg)) { Copy-Item cat-395.jpg cat-349.jpg }

# Fix Trucks
if (!(Test-Path cat-793f.jpg)) { Copy-Item cat-777g.jpg cat-793f.jpg }

# Fix Quarry
if (!(Test-Path quarry.jpg)) { Copy-Item mining-site.jpg quarry.jpg }

# Fix Generator (Use generic hero/mining site if strictly needed, or D8)
if (!(Test-Path cat-c175.jpg)) { Copy-Item cat-d8.jpg cat-c175.jpg }

Write-Host "Fixed missing images with fallbacks."
