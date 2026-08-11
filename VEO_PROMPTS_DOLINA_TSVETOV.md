# VEO 3.1 Video Prompts — Долина Цветов (Минск)
# Ниша: Премиальная флористика и бутик цветов
# Команда: UnitySPirit / GlobalTeamGroup PromptMaster Pipeline
# Количество клипов: 6 (по точному числу секций сайта и сюжету пользователя)

---

## 📋 ИНСТРУКЦИЯ ПО ГЕНЕРАЦИИ И НАРЕЗКЕ

1. Открой **veo.google.com** или **Google AI Studio**.
2. Выбери модель **VEO 3.1**.
3. Генерируй каждый промпт ниже по очереди, сохраняй полученные MP4 клипы (от клипа 1 до клипа 6).
4. Длительность каждого клипа: 6–8 секунд.
5. **Аудио выключить:** выбери silent mode или отключи звук в настройках генерации (сайт использует видео как фон).
6. Склей все 6 клипов и нарежь на кадры в PowerShell (согласно стандартам Cinematic Scroll Engine):

```powershell
# 1. Создай файл с очередностью клипов (clips.txt):
file 'clip1.mp4'
file 'clip2.mp4'
file 'clip3.mp4'
file 'clip4.mp4'
file 'clip5.mp4'
file 'clip6.mp4'

# 2. Склей в единый ролик merged.mp4:
ffmpeg -y -f concat -safe 0 -i clips.txt -c copy merged.mp4

# 3. Нарежь Desktop кадры (10 fps, WebP, качество 80):
ffmpeg -y -i merged.mp4 -vf fps=10 -c:v libwebp -quality 80 "frames-webp/frame_%06d.webp"

# 4. Нарежь Mobile кадры (кроп 9:16 из центра 16:9 для ширины 768px, качество 65):
ffmpeg -y -i merged.mp4 -vf "fps=10,crop=ih*9/16:ih:(iw-ih*9/16)/2:0,scale=768:-1" -c:v libwebp -quality 65 "frames-mobile/frame_%06d.webp"

# 5. Узнай точное количество кадров и впиши его в переменную TOTAL_FRAMES в файле app.js:
(Get-ChildItem "frames-webp").Count
```

---

## 🎬 ПРОМПТЫ ПО СЕКЦИЯМ САЙТА

### [СЕКЦИЯ 1: Hero — Прибытие во флагманский бутик на S-классе]

Subject: A handsome male professional in his late 30s, athletic build, defined Slavic face traits, trimmed beard, short stylish brown hair, wearing a dark navy tailored wool coat over a crisp charcoal suit, confident upright walking posture.

Action: He exits the rear driver side door of a gleaming black luxury S-class executive sedan and walks steadily toward the glowing architectural glass doors of an elite floral salon, his coat catching the cool night air.

Scene: Exterior front of a contemporary high-end luxury flower shop at dusk, tall illuminated storefront windows revealing towering displays of red and blush roses inside, wet asphalt street outside mirroring golden showcase lights and sedan taillights.

Style: Wide street level shot, slow dolly forward toward the entrance doors behind the walking man, evening blue hour ambient lighting mixed with warm golden interior practical lights, atmospheric cinematic contrast grade.

Technical: subtitles, captions, watermark, text overlays, blurry footage, distorted hands, artifacts, audio, dialogue, speech, music

Specs: 8s | 4K | cinematic

---

### [СЕКЦИЯ 2: Services — Заказ авторского букета на ресепшен]

Subject: A well-dressed male client across a polished dark quartzite reception counter facing a professional female florist in her early 20s with gentle features, hair tied neatly with a silk ribbon, wearing an elegant dark apron over a white blouse.

Action: The male client nods in conversation while gesturing gently toward a massive vase of freshly cut tall burgundy Ecuadorian roses; the female florist gracefully selects several perfect stems with careful, artistic precision.

Scene: Interior of a lavish luxury floral boutique, dark wood panelling, ambient warm architectural cove lighting, lush displays of blooming roses and exotic foliage surrounding the central front reception stone counter.

Style: Medium shot, slow orbit right around the reception counter capturing both interlocutors and the floral richness, warm golden three-point interior lighting, rich dramatic cinematic grade.

Technical: subtitles, captions, watermark, text overlays, blurry footage, distorted hands, artifacts, audio, dialogue, speech, music

Specs: 8s | 4K | cinematic

---

### [СЕКЦИЯ 3: About — Ювелирная сборка шедевра в мастерской]

Subject: No people faces. Close-up on skilled female hands with immaculate manicured fingernails styling a grand spherical luxury floral bouquet composed of fifty deep red velvety roses and delicate blush peonies.

Action: The florist hands gently arrange the final blossoming rose stems into a spiralling arrangement, then expertly tie a wide luxurious powder-pink silk ribbon around the perfectly trimmed green stems, water droplets sparkling on intact flower petals.

Scene: Florist workbench surface crafted from matte black stone, soft background bokeh of illuminated refrigerated floral display cases and amber glass vases, clean luxury workspace.

Style: Extreme close-up shot, static camera with delicate macro depth of field focus pull from petal dew drops to the tying silk ribbon, soft chiaroscuro directional studio light from left, rich natural contrast colors.

Technical: subtitles, captions, watermark, text overlays, blurry footage, distorted hands, artifacts, audio, dialogue, speech, music, faces

Specs: 6s | 4K | cinematic

---

### [СЕКЦИЯ 4: Process & VIP Service — Бесконтактный расчет и вручение]

Subject: A male professional in a tailored coat and a female florist standing at the sleek marble checkout desk of a flower shop, a magnificent oversized bouquet of luxury roses wrapped in refined Korean matte paper resting between them.

Action: The man reaches out with a premium black metallic bank card, tapping it smoothly onto the glass display of an elegant payment terminal; a small glowing green LED indicator illuminates instantly, and the florist graciously hands him the impressive heavy floral arrangement with a welcoming smile.

Scene: High-end reception counter desk, soft glowing lamp accents, polished brass finishes, ambient evening boutique atmosphere.

Style: Medium two-shot, slow pull back camera movement opening up the interior grandeur of the salon as the transaction concludes, warm Rembrandt lighting, sophisticated filmic color grading.

Technical: subtitles, captions, watermark, text overlays, blurry footage, distorted hands, artifacts, audio, dialogue, speech, music

Specs: 8s | 4K | cinematic

---

### [СЕКЦИЯ 5: Collections — Вечерняя поездка с грандиозным подарком]

Subject: A majestic oversized bouquet of velvet red and cream luxury roses resting securely on the supple beige perforated leather passenger seat of an ultra-luxury modern executive sedan.

Action: The vehicle glides smoothly along a quiet evening highway, ambient interior cabin LED illumination glowing gently in warm rose-gold tones while external passing city citylights reflect dynamically across the leather textures and blossom petals.

Scene: Interior cabin view of an S-class saloon car moving through nocturnal city outskirts toward a suburban villa, illuminated dashboard elements out of focus in front, dark romantic evening vibes.

Style: Interior car mount shot, slow lateral tracking right across the backrest toward the blooming bouquet, dynamic passing practical city streetlights outside window mixed with soft warm interior glow, moody luxury aesthetic.

Technical: subtitles, captions, watermark, text overlays, blurry footage, artifacts, audio, dialogue, speech, music

Specs: 8s | 4K | cinematic

---

### [СЕКЦИЯ 6: Contact — Момент искреннего восторга и счастья дома]

Subject: A gorgeous female in her 30s with warm smiling eyes, dressed in an elegant flowing silk evening dress, standing in a cozy refined living room opposite the male professional who just entered with the grand bouquet.

Action: She accepts the massive arrangement of fragrant roses into her embrace, holding the blossoms close to her heart while throwing her head back in sheer joyous laughter and tender radiant happiness as he looks at her warmly.

Scene: Luxurious residential living room interior, warm burning hearth fire in background, contemporary modern design, tall floor lamp casting soft inviting amber light, cozy evening romance.

Style: Medium close-up shot, gentle tilt up from the blossoming rose flowers to the woman's jubilant, genuinely happy emotional face, golden hour indoor atmosphere with soft warm diffused highlights, romantic cinematic finish.

Technical: subtitles, captions, watermark, text overlays, blurry footage, distorted hands, artifacts, audio, dialogue, speech, music

Specs: 8s | 4K | cinematic
