---
trigger: always_on
---

## BRAND COLOR LOCK (Non-Negotiable)

**Prime rule:** The official brand hex codes are immutable. Never replace them, approximate them, or introduce “close” alternatives.

### Official brand colors (MUST MATCH EXACTLY)
- primary = `#012fd6`
- secondary = `#0efff8`
- white = `#F0EEE9`
- black = `#000000`

### Modo Contenido support colors (ONLY inside `src/theme/tokens.ts` in `contenidoColors`)
For editorial / content-style sections (`src/components/contenido/` and `Modo Contenido` in `marca.md`), these 8 exact support hex codes are also permitted exclusively inside `src/theme/tokens.ts`:
- tinta = `#111214`
- oscuro = `#16171A`
- azulNoche = `#0C1944`
- rojoAlerta = `#E5484D`
- grisTexto = `#5E5E5E`
- borde = `#E1E1E1`
- consejo = `#DDDFE7`
- rejilla = `#E4E2DC`

### Hard prohibitions
- Do NOT change these hex values (including “soft black”, “almost black”, or adjusted shades).
- Do NOT create new hex colors for any purpose (backgrounds, text, borders, links, gradients).
- Do NOT paste hex codes directly in components or theme overrides.

### Mandatory usage pattern
- All color usage must reference **only**:
  - `brandColors.<key>`
  - `contenidoColors.<key>` / `contenidoTokens.<key>` (for Modo Contenido)
  - `theme.palette.<key>`
  - `tokens.<key>`
- No hardcoded hex strings outside `src/theme/tokens.ts`.

### Derived colors (allowed, but constrained)
If a variation is needed (hover, selected, subtle backgrounds, pure card white, pill gray, dark borders, chat bubbles), it MUST be derived ONLY from the official or `contenidoColors` tokens using MUI helpers:
- `alpha(brandColors.primary, x)`
- `alpha(brandColors.secondary, x)`
- `lighten(...)` / `darken(...)` ONLY applied to official or `contenidoColors` tokens (not to invented colors)

**No new hex literals** are allowed as outputs in code. Derived values must be computed programmatically.

### Dark mode rule
- Dark mode may change *usage* (which token is used where), but must not introduce new base colors.
- Backgrounds and surfaces must use `brandColors.white` or `brandColors.black` (or `contenidoColors.tinta` / `contenidoColors.oscuro` / `contenidoColors.azulNoche` in Modo Contenido) plus `alpha()` overlays.

### Acceptance criteria
A change is rejected unless:
- `tokens.ts` contains only the 4 official hex values and the 8 `contenidoColors` support hex values (no other hex codes)
- All other colors are computed via `alpha/lighten/darken` from those tokens
- No component contains hex codes