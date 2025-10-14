# Ghid pentru Imagini

## 📸 Imagini Disponibile

Următoarele imagini au fost incluse în proiect:

1. **hero-image.jpg** - Imagine principală pentru secțiunea Hero
   - Dimensiune recomandată: 1200x800px
   - Folosit în: Hero Section
   - Descriere: Cuplu fericit în casă nouă cu cutii de mutare

2. **consultation-image.jpg** - Imagine pentru secțiunea Mission
   - Dimensiune recomandată: 800x600px
   - Folosit în: Mission Section
   - Descriere: Consultanță personalizată cu clienți

3. **derya-elmas.jpg** - Fotografie consultant
   - Dimensiune recomandată: 400x400px (pătrat)
   - Folosit în: Consultant Section
   - Descriere: Fotografie profesională Derya Elmas

4. **process-section.jpg** - Referință design pentru procesul în 3 pași
   - Folosit ca: Referință vizuală pentru implementare

5. **projects-section.jpg** - Referință design pentru secțiunea de proiecte
   - Folosit ca: Referință vizuală pentru implementare

## 🎨 Imagini Lipsă (De Adăugat)

### euro-logo.png
- **Descriere**: Logo-ul "Euro Vermittler" afișat în badge-ul din Hero Section
- **Dimensiune**: 120x40px (aproximativ)
- **Format**: PNG cu fundal transparent
- **Locație**: `images/euro-logo.png`
- **Cum să adaugi**: 
  1. Exportează logo-ul din designul original
  2. Salvează ca PNG transparent
  3. Optimizează cu TinyPNG
  4. Plasează în folderul `images/`

## 🔄 Înlocuirea Imaginilor

### Pentru a înlocui o imagine:

1. **Pregătește imaginea nouă**:
   - Redimensionează la dimensiunea recomandată
   - Optimizează pentru web (max 200KB per imagine)
   - Folosește format JPG pentru fotografii, PNG pentru logo-uri

2. **Înlocuiește fișierul**:
   ```bash
   # Șterge imaginea veche
   rm images/hero-image.jpg
   
   # Copiază imaginea nouă
   cp /path/to/new-image.jpg images/hero-image.jpg
   ```

3. **Sau păstrează ambele**:
   - Redenumește imaginea nouă
   - Actualizează path-ul în `index.html`

## 📐 Dimensiuni Recomandate

| Secțiune | Imagine | Dimensiune Optimă | Format | Max Size |
|----------|---------|-------------------|--------|----------|
| Hero | hero-image.jpg | 1200x800px | JPG | 200KB |
| Mission | consultation-image.jpg | 800x600px | JPG | 150KB |
| Consultant | derya-elmas.jpg | 400x400px | JPG | 80KB |
| Badge | euro-logo.png | 120x40px | PNG | 20KB |

## 🛠️ Instrumente de Optimizare

### Online:
- **TinyPNG**: https://tinypng.com/ (PNG și JPG)
- **Squoosh**: https://squoosh.app/ (toate formatele)
- **Compressor.io**: https://compressor.io/

### Desktop:
- **ImageOptim** (Mac)
- **RIOT** (Windows)
- **GIMP** (Linux/Mac/Windows)

### Command Line:
```bash
# Instalează ImageMagick
sudo apt-get install imagemagick

# Redimensionează imagine
convert input.jpg -resize 1200x800 output.jpg

# Optimizează calitate
convert input.jpg -quality 85 output.jpg

# Ambele
convert input.jpg -resize 1200x800 -quality 85 output.jpg
```

## 🎯 Best Practices

### 1. Nume Fișiere
- Folosește nume descriptive: `hero-image.jpg` nu `img1.jpg`
- Folosește lowercase și hyphens: `consultation-image.jpg`
- Evită spații și caractere speciale

### 2. Format
- **JPG**: Pentru fotografii și imagini cu multe culori
- **PNG**: Pentru logo-uri, iconuri, imagini cu transparență
- **WebP**: Pentru performanță maximă (cu fallback JPG/PNG)

### 3. Responsive Images

Pentru a adăuga imagini responsive, folosește:

```html
<picture>
  <source media="(max-width: 768px)" srcset="images/hero-mobile.jpg">
  <source media="(max-width: 1200px)" srcset="images/hero-tablet.jpg">
  <img src="images/hero-desktop.jpg" alt="Description">
</picture>
```

### 4. Lazy Loading

Toate imaginile (exceptând hero) folosesc lazy loading:

```html
<img src="images/consultation-image.jpg" alt="Description" loading="lazy">
```

### 5. Alt Text

Întotdeauna adaugă text alternativ descriptiv:

```html
<!-- Bun -->
<img src="hero-image.jpg" alt="Glückliches Paar in neuem Zuhause mit Umzugskartons">

<!-- Rău -->
<img src="hero-image.jpg" alt="Imagine">
```

## 📱 Imagini pentru Social Media

Pentru a optimiza sharing pe social media, adaugă imagini specifice:

### Open Graph Image
- **Dimensiune**: 1200x630px
- **Format**: JPG
- **Nume**: `og-image.jpg`
- **Adaugă în HTML**:
```html
<meta property="og:image" content="https://yoursite.com/images/og-image.jpg">
```

### Twitter Card
- **Dimensiune**: 1200x600px
- **Format**: JPG
- **Nume**: `twitter-card.jpg`
- **Adaugă în HTML**:
```html
<meta name="twitter:image" content="https://yoursite.com/images/twitter-card.jpg">
```

## 🔍 Verificare Imagini

### Checklist înainte de publicare:

- [ ] Toate imaginile sunt optimizate (< 200KB)
- [ ] Dimensiunile sunt corecte
- [ ] Alt text este adăugat pentru toate imaginile
- [ ] Lazy loading este activat (exceptând hero)
- [ ] Imaginile sunt responsive
- [ ] Logo-ul Euro Vermittler este adăugat
- [ ] OG image pentru social media este setat
- [ ] Imaginile se încarcă corect pe toate device-urile

## 📞 Suport

Pentru probleme cu imaginile:
1. Verifică path-urile în `index.html`
2. Verifică permisiunile fișierelor (chmod 644)
3. Verifică că imaginile există în folderul `images/`
4. Testează în browser diferite (Chrome, Firefox, Safari)

---

**Ultima actualizare: 2025-10-06**
