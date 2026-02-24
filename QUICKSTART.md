# 🚀 Quick Start - Animaciones de Marca

## ✅ Error Corregido

El proyecto está listo para usar. Se corrigió el error del entry point:
- ❌ Antes: `src/Root.tsx` (incorrecto)
- ✅ Ahora: `src/index.ts` (correcto)

## 🎬 Comandos Principales

### 1. Previsualizar en Remotion Studio
```bash
npm run dev
```
Abre `http://localhost:3000` y verás todas las composiciones disponibles.

### 2. Renderizar un Video Individual
```bash
# Leo Transforma completo (10 segundos)
npx remotion render src/index.ts lt-full out/lt-full.mp4

# Diario Para Emprendedores logo (4 segundos)
npx remotion render src/index.ts dpe-logo out/dpe-logo.mp4

# Crea Cosas CTA (5 segundos)
npx remotion render src/index.ts cc-cta out/cc-cta.mp4
```

### 3. Renderizar TODOS los Videos
```bash
./render-all.sh
```
Genera 9 archivos MP4 en la carpeta `out/`:
- Leo Transforma: lt-logo.mp4, lt-cta.mp4, lt-full.mp4
- Diario Para Emprendedores: dpe-logo.mp4, dpe-cta.mp4, dpe-full.mp4
- Crea Cosas: cc-logo.mp4, cc-cta.mp4, cc-full.mp4

### 4. Renderizar con Transparencia (Overlays)
```bash
./render-alpha-example.sh
```
Genera el logo de Leo Transforma en 3 formatos con transparencia:
- `out/alpha/prores/lt-logo-alpha.mov` (ProRes 4444 - para editores profesionales)
- `out/alpha/webm/lt-logo-alpha.webm` (WebM VP9 - para web)
- `out/alpha/png-sequences/lt-logo/` (Secuencia PNG - frame por frame)

## 📋 Composiciones Disponibles

| ID | Marca | Duración | Uso Recomendado |
|---|---|---|---|
| `lt-logo` | Leo Transforma | 5s | Intro elegante para videos corporativos |
| `lt-cta` | Leo Transforma | 5s | CTA para landing page o ad |
| `lt-full` | Leo Transforma | 10s | Intro completa para conferencias/webinars |
| `dpe-logo` | Diario Para Emprendedores | 4s | Intro energética para YouTube |
| `dpe-cta` | Diario Para Emprendedores | 4s | CTA motivacional para videos |
| `dpe-full` | Diario Para Emprendedores | 8s | Intro completa para canal |
| `cc-logo` | Crea Cosas | 5s | Intro creativa para tutoriales |
| `cc-cta` | Crea Cosas | 5s | CTA para blog/newsletter |
| `cc-full` | Crea Cosas | 10s | Intro completa para videos de proyectos |
| `lt-logo-alpha` | Leo Transforma | 5s | Overlay transparente para editores |

## 💡 Tips de Renderizado

### Renderizado Rápido (para pruebas)
```bash
# Renderizar en 720p (más rápido)
npx remotion render src/index.ts lt-logo out/test.mp4 --height=720

# Renderizar primeros 3 segundos (90 frames)
npx remotion render src/index.ts lt-logo out/test.mp4 --frames=0-89
```

### Renderizado de Alta Calidad
```bash
# 4K (3840x2160)
npx remotion render src/index.ts lt-logo out/lt-logo-4k.mp4 --height=2160

# 60fps
npx remotion render src/index.ts lt-logo out/lt-logo-60fps.mp4 --override-fps=60
```

### Formato Cuadrado para Redes Sociales
```bash
# 1080x1080 (Instagram, Facebook)
npx remotion render src/index.ts cc-cta out/cc-cta-square.mp4 \
  --width=1080 --height=1080

# 1080x1920 (Stories, Reels, TikTok)
npx remotion render src/index.ts dpe-cta out/dpe-cta-vertical.mp4 \
  --width=1080 --height=1920
```

## ⚠️ Warnings Esperados

Al renderizar verás warnings sobre las fuentes:
```
Made 24 network requests to load fonts for Crimson Pro...
```

**Esto es normal** - Las fuentes de Google se cargan dinámicamente. Para optimizar:
1. Especifica solo los pesos que necesitas en `src/shared/fonts.ts`
2. O ignora el warning pasando `ignoreTooManyRequestsWarning: true`

## 🎨 Personalización Rápida

### Cambiar Colores
Edita los colores al inicio de cada componente:
- [src/LeoTransforma/LTLogoAnimation.tsx](src/LeoTransforma/LTLogoAnimation.tsx:9) - Leo Transforma
- [src/DiarioParaEmprendedores/DPELogoAnimation.tsx](src/DiarioParaEmprendedores/DPELogoAnimation.tsx:10) - Diario
- [src/CreaCosas/CCLogoAnimation.tsx](src/CreaCosas/CCLogoAnimation.tsx:10) - Crea Cosas

### Cambiar Duraciones
Edita `durationInFrames` en [src/Root.tsx](src/Root.tsx:1)
```tsx
// 30fps → 1 segundo = 30 frames
durationInFrames={150}  // 5 segundos
durationInFrames={180}  // 6 segundos
```

## 📚 Más Información

- [README.md](README.md) - Documentación completa
- [PROYECTO-COMPLETADO.md](PROYECTO-COMPLETADO.md) - Resumen del proyecto
- [Documentación de Remotion](https://remotion.dev/docs)

---

**¿Problemas?** Ejecuta `npm run lint` para verificar errores de TypeScript.
