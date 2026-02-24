# Remotion Brand Animations

Proyecto completo de animaciones de logo y CTAs para el ecosistema de 3 marcas de Leandro Valencia.

## 🎯 Marcas

1. **Leo Transforma** - Consultoría & Estrategia (leotransforma.co)
2. **Diario Para Emprendedores** - Canal de YouTube motivacional
3. **Crea Cosas** - Blog de metodologías ágiles (creacosas.com)

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
npm install

# Abrir Remotion Studio
npm run dev

# Renderizar una composición
npx remotion render src/index.ts lt-full out/lt-full.mp4
```

## 📁 Estructura del Proyecto

```
src/
├── shared/
│   ├── fonts.ts       # Configuración de Google Fonts
│   └── easings.ts     # Funciones de easing personalizadas
├── LeoTransforma/
│   ├── LTLogoAnimation.tsx    # Animación del logo (5s)
│   ├── LTCta.tsx              # CTA de marca (5s)
│   └── LTComposition.tsx      # Logo + CTA (10s)
├── DiarioParaEmprendedores/
│   ├── DPELogoAnimation.tsx   # Animación del logo (4s)
│   ├── DPECta.tsx             # CTA de marca (4s)
│   └── DPEComposition.tsx     # Logo + CTA (8s)
└── CreaCosas/
    ├── CCLogoAnimation.tsx    # Animación del logo (5s)
    ├── CCCta.tsx              # CTA de marca (5s)
    └── CCComposition.tsx      # Logo + CTA (10s)
```

## 🎬 Composiciones Disponibles

### Leo Transforma (Premium, Elegante, Oro)
- `lt-logo` - Animación del logo (5s)
- `lt-cta` - CTA "De invisible a memorable en 90 días" (5s)
- `lt-full` - Composición completa (10s)

### Diario Para Emprendedores (Energético, Motivador, Rojo/Naranja)
- `dpe-logo` - Animación del logo (4s)
- `dpe-cta` - CTA "Tu dosis diaria de acción" (4s)
- `dpe-full` - Composición completa (8s)

### Crea Cosas (Creativo, Colorido, Maker)
- `cc-logo` - Animación del logo (5s)
- `cc-cta` - CTA "Donde las ideas se vuelven reales" (5s)
- `cc-full` - Composición completa (10s)

## 🎨 Renderizado

### Videos Normales (con fondo)

```bash
# Leo Transforma completo
npx remotion render src/index.ts lt-full out/lt-full.mp4

# Diario Para Emprendedores logo
npx remotion render src/index.ts dpe-logo out/dpe-logo.mp4

# Crea Cosas CTA
npx remotion render src/index.ts cc-cta out/cc-cta.mp4
```

### Versiones con Transparencia (para overlays)

**ProRes 4444 con alpha** (mejor calidad):
```bash
npx remotion render src/index.ts lt-logo out/lt-logo-alpha.mov \
  --codec=prores \
  --prores-profile=4444 \
  --pixel-format=yuva444p10le
```

**WebM VP9 con alpha** (más ligero):
```bash
npx remotion render src/index.ts lt-logo out/lt-logo-alpha.webm \
  --codec=vp9 \
  --pixel-format=yuva420p
```

**Secuencia PNG**:
```bash
npx remotion render src/index.ts lt-logo out/lt-logo-frames/ \
  --image-format=png \
  --sequence
```

## 🎯 Casos de Uso

### 1. Intros para Videos de YouTube
```bash
npx remotion render src/index.ts dpe-full out/intro-dpe.mp4
```

### 2. Overlays para Editores (After Effects, DaVinci, Premiere)
```bash
npx remotion render src/index.ts lt-logo out/lt-logo-overlay.mov \
  --codec=prores \
  --prores-profile=4444 \
  --pixel-format=yuva444p10le
```

### 3. Redes Sociales (Stories, Reels) - Formato Cuadrado
```bash
npx remotion render src/index.ts cc-cta out/cc-cta-square.mp4 \
  --width=1080 \
  --height=1080
```

### 4. Renderizar Todas las Composiciones

```bash
#!/bin/bash
# Renderizar todas las composiciones principales

npx remotion render src/index.ts lt-logo out/lt-logo.mp4
npx remotion render src/index.ts lt-cta out/lt-cta.mp4
npx remotion render src/index.ts lt-full out/lt-full.mp4

npx remotion render src/index.ts dpe-logo out/dpe-logo.mp4
npx remotion render src/index.ts dpe-cta out/dpe-cta.mp4
npx remotion render src/index.ts dpe-full out/dpe-full.mp4

npx remotion render src/index.ts cc-logo out/cc-logo.mp4
npx remotion render src/index.ts cc-cta out/cc-cta.mp4
npx remotion render src/index.ts cc-full out/cc-full.mp4
```

## 🛠️ Personalización

### Modificar Duraciones

Edita `durationInFrames` en cada composición en `src/index.ts`:

```tsx
<Composition
  id="lt-logo"
  component={LTLogoAnimation}
  durationInFrames={150}  // Cambia a 180 para 6 segundos
  fps={30}
  width={1920}
  height={1080}
/>
```

### Cambiar Colores de Marca

Los colores están definidos al inicio de cada componente:

```tsx
// LTLogoAnimation.tsx
const goldMain = '#C9A96E';    // Cambia aquí
const goldLight = '#DBB978';
const background = '#0a0a0a';
```

### Ajustar Timing de Animaciones

Cada animación usa `interpolate()` con frames específicos:

```tsx
const circleProgress = interpolate(
  frame,
  [15, 40],  // Frame de inicio y fin - ajusta estos valores
  [0, 1],
  { easing: Easing.bezier(0.22, 1, 0.36, 1) }
);
```

## 📦 Dependencias

- `remotion` - Framework de video programático
- `@remotion/cli` - CLI tools
- `@remotion/google-fonts` - Google Fonts integration
- `@remotion/media-utils` - Audio/video utilities
- `react` & `react-dom`
- `tailwindcss` & `@remotion/tailwind-v4`

## 🎨 Fuentes

- **Leo Transforma**: Playfair Display (monograma), Sora (textos), Space Mono (URL)
- **Diario Para Emprendedores**: Bebas Neue (títulos), Crimson Pro italic (subtítulos)
- **Crea Cosas**: Outfit (logo), DM Sans (taglines), JetBrains Mono (URL)

Todas se cargan automáticamente desde Google Fonts.

## 🐛 Solución de Problemas

### Error: "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Renderizado muy lento
- Usa `--concurrency=2` para limitar CPU
- Renderiza en menor resolución: `--height=720`
- Usa h264 en lugar de ProRes para pruebas

### Preview no se abre
```bash
npm run dev -- --port=3001
```

## 🎓 Aprender Más

- [Documentación de Remotion](https://remotion.dev/docs)
- [Remotion - Animaciones](https://remotion.dev/docs/animating)
- [Remotion - Transparencia](https://remotion.dev/docs/transparent-videos)

## 📝 To-Do / Próximas Mejoras

- [ ] Implementar versiones alpha (transparentes) para stock assets
- [ ] Agregar composición "Ecosistema" con las 3 marcas en secuencia
- [ ] Crear lower thirds animados para cada marca
- [ ] Agregar efectos de sonido (whoosh, impacts, chimes)
- [ ] Implementar stickers animados para redes sociales
- [ ] Crear variantes verticales (9:16) para Reels/TikTok/Stories

## 🔗 Enlaces

- [Leo Transforma](https://leotransforma.co)
- [Crea Cosas](https://creacosas.com)
- [Diario Para Emprendedores](https://youtube.com/@diarioparaemprendedores)

---

**Última actualización**: Febrero 2026  
**Versión de Remotion**: 4.0.428  
**Node.js requerido**: 18+
