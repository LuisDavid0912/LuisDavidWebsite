---
trigger: always_on
---

> Fuente: AppsLuisDavid/.agent/rules/marca.md. Si cambias una, cambia la otra.

# Marca y diseño

En este sitio web todo es "la casa". Respeta estas reglas en todas las páginas y componentes.

## 1. La "casa" (marca estricta)
Encabezado, navegación, portada, páginas informativas, diagnóstico, recursos, guía, mini apps, contacto, aviso legal y cualquier pantalla del sitio.

- Colores oficiales, idénticos: primario `#012fd6`, secundario `#0efff8`, blanco `#F0EEE9`, negro `#000000`.
- Esos hex solo existen en `src/theme/tokens.ts`. Variaciones solo con `alpha()`, `lighten()` o `darken()` sobre ellos.
- Tipografía Inter. Etiquetas pequeñas en mayúsculas con la fuente monoespaciada **del tema** (nunca escribas `'monospace'` a mano).

## Para todo
- Modo claro y oscuro obligatorios. Móvil primero: 375 px sin scroll horizontal.
- Animaciones solo con `Fade`, `Collapse` o `Grow` de MUI.
- Todo texto visible vive en `src/content/`. Español de México, cercano, sin tecnicismos.

## 2. Sistema de diseño (cómo se construye cada pantalla)

- **Regla de oro del diseño:** ningún componente escribe un color, una fuente, un radio o una sombra. Siempre los pide al tema (`color="primary"`, `theme.palette.*`, `theme.shape`, `variant`, `theme.typography.monoFontFamily`).
- **Imágenes e íconos:** imágenes propias en `public/images/` o `src/assets/`. Íconos solo de `@mui/icons-material`.
- **Componentes compartidos de diseño** en `src/components/ui/` (botón principal, tarjeta, estado vacío, aviso, encabezados): se usan antes de crear uno propio. No llevan colores ni textos fijos; reciben textos por props desde `src/content/`.
- **Una sola acción principal por vista.** Las demás son secundarias (contorno) o terciarias (texto).
- **Menos texto:** encabezado con título y una línea como máximo; ayudas de una línea.
- **Qué evitar siempre** (se ve genérico o "hecho por IA"): emojis en etiquetas, degradados, efecto vidrio, sombras grandes, tarjetas dentro de tarjetas, varios botones principales compitiendo, chips de colores por todas partes, párrafos de ayuda, títulos con dos puntos, frases de relleno ("potencia", "lleva al siguiente nivel", "sin esfuerzo").
