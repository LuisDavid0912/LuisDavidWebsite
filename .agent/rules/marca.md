---
trigger: always_on
---

> Fuente: AppsLuisDavid/.agent/rules/marca.md. Si cambias una, cambia la otra.

# Marca y diseño

En este sitio web todo es "la casa". Respeta estas reglas en todas las páginas y componentes.

## Modo Interfaz (pantallas de producto)

### 1. La "casa" (marca estricta)
Encabezado, navegación, páginas informativas, diagnóstico, recursos, guía, mini apps, contacto, aviso legal y cualquier pantalla de producto del sitio.

- Colores oficiales, idénticos: primario `#012fd6`, secundario `#85CED1`, blanco `#F0EEE9`, negro `#000000`.
- Esos hex solo existen en `src/theme/tokens.ts`. Variaciones solo con `alpha()`, `lighten()` o `darken()` sobre ellos.
- Tipografía Inter. Etiquetas pequeñas en mayúsculas con la fuente monoespaciada **del tema** (nunca escribas `'monospace'` a mano).

### Para todo
- Modo claro y oscuro obligatorios. Móvil primero: 375 px sin scroll horizontal.
- Animaciones solo con `Fade`, `Collapse` o `Grow` de MUI.
- Todo texto visible vive en `src/content/`. Español de México, cercano, sin tecnicismos.

### 2. Sistema de diseño (cómo se construye cada pantalla)

- **Regla de oro del diseño:** ningún componente escribe un color, una fuente, un radio o una sombra. Siempre los pide al tema (`color="primary"`, `theme.palette.*`, `theme.shape`, `variant`, `theme.typography.monoFontFamily`).
- **Imágenes e íconos:** imágenes propias en `public/images/` o `src/assets/`. Íconos solo de `@mui/icons-material`.
- **Componentes compartidos de diseño** en `src/components/ui/` (botón principal, tarjeta, estado vacío, aviso, encabezados): se usan antes de crear uno propio. No llevan colores ni textos fijos; reciben textos por props desde `src/content/`.
- **Una sola acción principal por vista.** Las demás son secundarias (contorno) o terciarias (texto).
- **Menos texto:** encabezado con título y una línea como máximo; ayudas de una línea.
- **Qué evitar siempre** (se ve genérico o "hecho por IA"): emojis en etiquetas, degradados, efecto vidrio, sombras grandes, tarjetas dentro de tarjetas, varios botones principales compitiendo, chips de colores por todas partes, párrafos de ayuda, títulos con dos puntos, frases de relleno ("potencia", "lleva al siguiente nivel", "sin esfuerzo").

## Modo Contenido (sitio y redes)

Aplica en portada, páginas editoriales de marca, guías y carruseles (`src/components/contenido/`). Vive en componentes propios sin modificar el tema MUI global (`ThemeRegistry.tsx`).

- **Colores:** siguen `#012fd6` (azul), `#85CED1` (secundario Pantone) y `#F0EEE9` (blanco hueso), más 8 colores de apoyo en `contenidoColors` dentro de `src/theme/tokens.ts` (único lugar con hex): `tinta` `#111214`, `oscuro` `#16171A`, `azulNoche` `#0C1944`, `rojoAlerta` `#E5484D`, `grisTexto` `#5E5E5E`, `borde` `#E1E1E1`, `consejo` `#DDDFE7`, `rejilla` `#E4E2DC`. Blanco puro de tarjeta y gris de píldora se derivan con `lighten()` / `darken()`.
- **Fuentes (`next/font/google`):** `Anton` 400 (`display: 'swap'`, `preload: true`) para titulares; `Playfair Display` 700 italic (`preload: false`) para palabra de acento; `JetBrains Mono` 400 y 600 (`preload: false`) para etiquetas y píldoras; `Inter` para texto corrido.
- **Titular (`Titular`):** Anton en MAYÚSCULAS, interlineado ~1.02. Acento de 1–3 palabras en Playfair cursiva azul y en minúscula ("EL DÍA NO TE alcanza"). Sobre fondo oscuro o azul (y en modo oscuro), el acento va en Anton cian (nunca azul sobre oscuro).
- **Palabra estrella (`Resaltado`):** bloque cian con letra `tinta` y esquinas de 14 px (`inline-block`, sin encimarse con la línea de arriba), con punto cian opcional.
- **Etiqueta de sección (`Etiqueta`):** JetBrains Mono 600, mayúsculas, `letter-spacing` ~0.16em, azul en claro y cian sobre oscuro o azul.
- **Tarjeta (`TarjetaContenido`):** blanca, borde 1 px `#E1E1E1`, radio 20 px, sin sombra. Variantes: `destacada` (borde 2 px azul), `alerta` (borde 2 px rojo), `consejo` (fondo `#DDDFE7`).
- **Comparativa (`ComparaManoIA`):** "× A mano" usa `TarjetaContenido` normal (borde 1 px `#E1E1E1`) con etiqueta en `grisTexto`; "✓ Con IA" usa variante `destacada` (borde 2 px azul, etiqueta azul).
- **Bloque oscuro (`BloqueOscuro`):** fondo `tinta`, radio 20 px, etiqueta cian, texto blanco.
- **Píldora (`Pildora`):** JetBrains Mono mayúsculas en cápsula; variantes `azul` (texto blanco), `gris` (derivada de hueso, texto `tinta`) y `negra`.
- **Número de paso (`NumeroPaso`):** cuadro de 72 px (56 px en celular), radio 16 px, Anton blanco; alterna azul y `tinta`.
- **Fondo con cuadrícula (`FondoCuadricula`):** líneas de 1.5 px color `rejilla` cada 64 px. Solo en el inicio (hero) y en la sección de pasos.
- **Contraste y emojis:** cian como texto solo sobre fondo oscuro o azul (sobre blanco no tiene contraste). Rojo solo para avisos (punto rojo en burbujas, variante `alerta`). Emojis solo donde la guía los usa: `"🤖"`, `"⚡ automático"`, `"⏱"`.
- **Modo oscuro:** fondo `tinta`, tarjetas `#16171A` con borde sutil, acentos en cian. Debe verse bien en claro y oscuro.
