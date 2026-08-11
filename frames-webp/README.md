# Папка для кадровой нарезки Desktop (frames-webp)

Сюда сохраняются кадры из склеенного видео VEO 3.1 по команде ffmpeg:

```powershell
ffmpeg -y -i merged.mp4 -vf fps=10 -c:v libwebp -quality 80 "frames-webp/frame_%06d.webp"
```

⚠️ После нарезки проверьте точное число кадров:
```powershell
(Get-ChildItem "frames-webp").Count
```
И установите это значение в константу `TOTAL_FRAMES` в файле `app.js`!
