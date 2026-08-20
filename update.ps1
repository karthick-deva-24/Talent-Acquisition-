$htmlFiles = Get-ChildItem -Filter *.html

$emojiMap = @{
    "🚀" = '<i class="fa-solid fa-rocket"></i>'
    "⚡" = '<i class="fa-solid fa-bolt"></i>'
    "🌍" = '<i class="fa-solid fa-earth-americas"></i>'
    "💰" = '<i class="fa-solid fa-sack-dollar"></i>'
    "🏥" = '<i class="fa-solid fa-hospital"></i>'
    "🏖️" = '<i class="fa-solid fa-umbrella-beach"></i>'
    "🏠" = '<i class="fa-solid fa-house"></i>'
    "📚" = '<i class="fa-solid fa-book"></i>'
    "📈" = '<i class="fa-solid fa-chart-line"></i>'
    "💻" = '<i class="fa-solid fa-laptop"></i>'
    "🎯" = '<i class="fa-solid fa-bullseye"></i>'
    "🤝" = '<i class="fa-solid fa-handshake"></i>'
    "🔮" = '<i class="fa-solid fa-crystal-ball"></i>'
    "📊" = '<i class="fa-solid fa-chart-bar"></i>'
    "🧠" = '<i class="fa-solid fa-brain"></i>'
    "📝" = '<i class="fa-solid fa-pen-to-square"></i>'
    "⚙️" = '<i class="fa-solid fa-gear"></i>'
    "💼" = '<i class="fa-solid fa-briefcase"></i>'
    "🔍" = '<i class="fa-solid fa-magnifying-glass"></i>'
    "💡" = '<i class="fa-solid fa-lightbulb"></i>'
    "🏆" = '<i class="fa-solid fa-trophy"></i>'
    "👥" = '<i class="fa-solid fa-users"></i>'
    "⭐" = '<i class="fa-solid fa-star"></i>'
    "🛡️" = '<i class="fa-solid fa-shield-halved"></i>'
    "🔒" = '<i class="fa-solid fa-lock"></i>'
    "⏱️" = '<i class="fa-solid fa-stopwatch"></i>'
    "📱" = '<i class="fa-solid fa-mobile-screen"></i>'
}

foreach ($file in $htmlFiles) {
    $content = Get-Content -Path $file.FullName -Raw -Encoding UTF8
    
    # Add FontAwesome if not present
    if ($content -notmatch "font-awesome") {
        $content = $content -replace '</head>', "    <link rel=`"stylesheet`" href=`"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css`">`n</head>"
    }

    # Replace logo link
    $content = $content -replace '<a href="#" class="logo">', '<a href="index.html" class="logo">'

    # Replace emojis
    foreach ($key in $emojiMap.Keys) {
        $content = $content.Replace($key, $emojiMap[$key])
    }

    Set-Content -Path $file.FullName -Value $content -Encoding UTF8
}
