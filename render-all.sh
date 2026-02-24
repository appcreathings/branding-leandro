#!/bin/bash

# Script para renderizar todas las composiciones principales
# Uso: ./render-all.sh

echo "🎬 Renderizando todas las composiciones de marca..."
echo ""

# Crear directorio de salida
mkdir -p out

# Leo Transforma
echo "📹 Renderizando Leo Transforma..."
npx remotion render src/index.ts lt-logo out/lt-logo.mp4
npx remotion render src/index.ts lt-cta out/lt-cta.mp4
npx remotion render src/index.ts lt-full out/lt-full.mp4

# Diario Para Emprendedores
echo "📹 Renderizando Diario Para Emprendedores..."
npx remotion render src/index.ts dpe-logo out/dpe-logo.mp4
npx remotion render src/index.ts dpe-cta out/dpe-cta.mp4
npx remotion render src/index.ts dpe-full out/dpe-full.mp4

# Crea Cosas
echo "📹 Renderizando Crea Cosas..."
npx remotion render src/index.ts cc-logo out/cc-logo.mp4
npx remotion render src/index.ts cc-cta out/cc-cta.mp4
npx remotion render src/index.ts cc-full out/cc-full.mp4

echo ""
echo "✅ ¡Renderizado completo! Los archivos están en la carpeta 'out/'"
echo ""
echo "Archivos generados:"
ls -lh out/*.mp4
