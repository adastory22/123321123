
# Read base64 images
$aria = [Convert]::ToBase64String([System.IO.File]::ReadAllBytes("C:\Users\User\Desktop\95959595\public\avatars\aria.png"))
$leo = [Convert]::ToBase64String([System.IO.File]::ReadAllBytes("C:\Users\User\Desktop\95959595\public\avatars\leo.png"))
$dafu = [Convert]::ToBase64String([System.IO.File]::ReadAllBytes("C:\Users\User\Desktop\95959595\public\avatars\dafu.png"))
$sebastian = [Convert]::ToBase64String([System.IO.File]::ReadAllBytes("C:\Users\User\Desktop\95959595\public\avatars\sebastian.png"))

# Read the HTML template
$template = Get-Content "C:\Users\User\Desktop\95959595\template.html" -Raw -Encoding UTF8

# Replace placeholders
$html = $template `
    -replace '%%ARIA_B64%%', $aria `
    -replace '%%LEO_B64%%', $leo `
    -replace '%%DAFU_B64%%', $dafu `
    -replace '%%SEBASTIAN_B64%%', $sebastian

# Write output using StreamWriter for better Unicode support
$outPath = "C:\Users\User\Desktop\95959595\roleplay-chat.html"
$sw = [System.IO.StreamWriter]::new($outPath, $false, [System.Text.Encoding]::UTF8)
$sw.Write($html)
$sw.Close()

$size = (Get-Item $outPath).Length
Write-Output "Done! File size: $([math]::Round($size/1MB, 2)) MB at $outPath"
