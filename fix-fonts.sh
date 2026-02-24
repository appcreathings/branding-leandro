#!/bin/bash

# Script temporal para actualizar imports de fuentes

# LTCta.tsx
sed -i "s/import { PlayfairDisplay, Sora, SpaceMono } from/import { getPlayfairDisplay, getSora, getSpaceMono } from/g" src/LeoTransforma/LTCta.tsx
sed -i "s/const { fontFamily: playfairFont } = PlayfairDisplay.loadFont('700');/const playfairFont = getPlayfairDisplay('700');/g" src/LeoTransforma/LTCta.tsx
sed -i "s/const { fontFamily: soraFont } = Sora.loadFont();/const soraFont = getSora();/g" src/LeoTransforma/LTCta.tsx
sed -i "s/const { fontFamily: soraLight } = Sora.loadFont('300');/const soraLight = getSora('300');/g" src/LeoTransforma/LTCta.tsx
sed -i "s/const { fontFamily: soraSemiBold } = Sora.loadFont('600');/const soraSemiBold = getSora('600');/g" src/LeoTransforma/LTCta.tsx
sed -i "s/const { fontFamily: spaceMonoFont } = SpaceMono.loadFont();/const spaceMonoFont = getSpaceMono();/g" src/LeoTransforma/LTCta.tsx

# DPELogoAnimation.tsx
sed -i "s/import { BebasNeue, CrimsonPro } from/import { getBebasNeue, getCrimsonPro } from/g" src/DiarioParaEmprendedores/DPELogoAnimation.tsx
sed -i "s/const { fontFamily: bebasFont } = BebasNeue.loadFont();/const bebasFont = getBebasNeue();/g" src/DiarioParaEmprendedores/DPELogoAnimation.tsx
sed -i "s/const { fontFamily: crimsonFont } = CrimsonPro.loadFont('italic');/const crimsonFont = getCrimsonPro('italic');/g" src/DiarioParaEmprendedores/DPELogoAnimation.tsx

# DPECta.tsx
sed -i "s/import { BebasNeue, CrimsonPro } from/import { getBebasNeue, getCrimsonPro } from/g" src/DiarioParaEmprendedores/DPECta.tsx
sed -i "s/const { fontFamily: bebasFont } = BebasNeue.loadFont();/const bebasFont = getBebasNeue();/g" src/DiarioParaEmprendedores/DPECta.tsx
sed -i "s/const { fontFamily: crimsonFont } = CrimsonPro.loadFont('italic');/const crimsonFont = getCrimsonPro('italic');/g" src/DiarioParaEmprendedores/DPECta.tsx

# CCLogoAnimation.tsx
sed -i "s/import { Outfit, DMSans } from/import { getOutfit, getDMSans } from/g" src/CreaCosas/CCLogoAnimation.tsx
sed -i "s/const { fontFamily: outfitExtraBold } = Outfit.loadFont('800');/const outfitExtraBold = getOutfit('800');/g" src/CreaCosas/CCLogoAnimation.tsx
sed -i "s/const { fontFamily: outfitLight } = Outfit.loadFont('300');/const outfitLight = getOutfit('300');/g" src/CreaCosas/CCLogoAnimation.tsx
sed -i "s/const { fontFamily: dmSansFont } = DMSans.loadFont();/const dmSansFont = getDMSans();/g" src/CreaCosas/CCLogoAnimation.tsx

# CCCta.tsx
sed -i "s/import { Outfit, DMSans, JetBrainsMono } from/import { getOutfit, getDMSans, getJetBrainsMono } from/g" src/CreaCosas/CCCta.tsx
sed -i "s/const { fontFamily: outfitExtraBold } = Outfit.loadFont('800');/const outfitExtraBold = getOutfit('800');/g" src/CreaCosas/CCCta.tsx
sed -i "s/const { fontFamily: outfitBold } = Outfit.loadFont('700');/const outfitBold = getOutfit('700');/g" src/CreaCosas/CCCta.tsx
sed -i "s/const { fontFamily: dmSansFont } = DMSans.loadFont();/const dmSansFont = getDMSans();/g" src/CreaCosas/CCCta.tsx
sed -i "s/const { fontFamily: jetBrainsFont } = JetBrainsMono.loadFont();/const jetBrainsFont = getJetBrainsMono();/g" src/CreaCosas/CCCta.tsx

echo "Fonts imports updated!"
