# Папка для кадровой нарезки Mobile (frames-mobile)

Сюда сохраняются оптимизированные и центрированные кадры для мобильных телефонов (ширина 768px, кроп из центра 16:9 → 9:16):

```powershell
ffmpeg -y -i merged.mp4 -vf "fps=10,crop=ih*9/16:ih:(iw-ih*9/16)/2:0,scale=768:-1" -c:v libwebp -quality 65 "frames-mobile/frame_%06d.webp"
```

⚠️ Наличие мобильных кадров ОБЯЗАТЕЛЬНО для всех сайтов по стандарту Obsidian Pipeline!
