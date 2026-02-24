#!/bin/bash

# Script de ejemplo para renderizar versiones con transparencia (alpha channel)
# Estas versiones son útiles para usar como overlays en editores de video

echo "🎬 Renderizando versiones alpha (con transparencia)..."
echo ""

# Crear directorios
mkdir -p out/alpha/prores
mkdir -p out/alpha/webm
mkdir -p out/alpha/png-sequences

# Ejemplo: Leo Transforma Logo en diferentes formatos

echo "📹 Renderizando lt-logo-alpha en ProRes 4444 (mejor calidad)..."
npx remotion render src/index.ts lt-logo-alpha out/alpha/prores/lt-logo-alpha.mov \
  --codec=prores \
  --prores-profile=4444 \
  --pixel-format=yuva444p10le

echo "📹 Renderizando lt-logo-alpha en WebM VP9 (más ligero)..."
npx remotion render src/index.ts lt-logo-alpha out/alpha/webm/lt-logo-alpha.webm \
  --codec=vp9 \
  --pixel-format=yuva420p

echo "📹 Renderizando lt-logo-alpha como secuencia PNG..."
npx remotion render src/index.ts lt-logo-alpha out/alpha/png-sequences/lt-logo/ \
  --image-format=png \
  --sequence

echo ""
echo "✅ ¡Renderizado alpha completo!"
echo ""
echo "Archivos generados:"
echo "- ProRes 4444 (alta calidad): out/alpha/prores/lt-logo-alpha.mov"
echo "- WebM VP9 (ligero): out/alpha/webm/lt-logo-alpha.webm"
echo "- Secuencia PNG: out/alpha/png-sequences/lt-logo/"
echo ""
echo "💡 Uso en editores:"
echo "- After Effects / Premiere: Importa el archivo .mov ProRes 4444"
echo "- DaVinci Resolve: Importa el archivo .mov ProRes 4444"
echo "- Final Cut Pro: Importa el archivo .mov ProRes 4444"
echo "- Web: Usa el archivo .webm VP9"
echo "- Frame by frame: Usa la secuencia PNG"
