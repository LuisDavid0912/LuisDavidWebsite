---
description: Deploy seguro a producción
---

# /deploy — Deploy seguro a producción (luisdavidmag.com)

Flujo para revisar, hacer commit y publicar cambios del sitio.
Respeta `AGENTS.md` y `.agent/rules/git.md`.

**Proyecto:** `/Users/luisdavid/Documents/Sitio Web/LuisDavid`
(todos los comandos se ejecutan con ese directorio como `Cwd`).

## Reglas que no se rompen

- **Nunca** `git add .`, `git add -A` ni `git add --all`. Siempre por nombre de archivo.
- **Nunca** `--force`, `-f`, `--force-with-lease` ni `--no-verify`.
- **Nunca** hacer commit ni push sin la confirmación explícita del usuario
  en los puntos marcados con 🛑.
- Si algo falla o es ambiguo: **detenerse y avisar**. No improvisar arreglos.

---

## 1. Contexto

Mostrar al usuario:

```bash
git branch --show-current
git status --short
```

Lista de archivos modificados, nuevos y ya preparados (staged):

```bash
git diff --name-only
git diff --cached --name-only
git ls-files --others --exclude-standard
```

Si no hay cambios, avisar y terminar.

## 2. Revisión de seguridad

Confirmar que **ningún** archivo de la lista del paso 1 coincide con:

- `.env` o variantes (`.env.local`, `.env.production`, etc.)
- `*.key`
- `*.pem`
- `out/`
- `.next/`
- `node_modules/`

```bash
{ git diff --name-only; git diff --cached --name-only; git ls-files --others --exclude-standard; } \
  | sort -u \
  | grep -E '(^|/)\.env($|\.)|\.key$|\.pem$|(^|/)out/|(^|/)\.next/|(^|/)node_modules/'
```

- Si el comando **no devuelve nada** → continuar.
- Si aparece **cualquier** archivo → 🛑 **detenerse**, mostrar la lista y avisar.
  No continuar hasta que el usuario lo resuelva.
  (Si es `.env.example`, pedir al usuario que confirme que no contiene valores reales).
- Si se detecta un secreto real en el código, aplicar `AGENTS.md` §2.6:
  detenerse y pedir que se rote la credencial antes de seguir.

## 3. Build

```bash
npm run build
```

- Debe terminar con código 0 y generar `out/`.
- Si hay un servidor de desarrollo corriendo (`npm run dev`), detenerlo antes
  (ambos usan `.next/`).
- Si el build falla → 🛑 **detenerse**, mostrar el error y no continuar.

## 4. Propuesta

Mostrar al usuario:

1. **Archivos que se van a agregar**, uno por uno, por nombre.
2. **Mensaje de commit en inglés** con formato convencional:
   `feat:`, `fix:`, `chore:`, `docs:`, `style:`, `refactor:`.
3. Si hay cambios de distinta naturaleza (por ejemplo, una función nueva y un ajuste
   de documentación), **proponer commits separados**, cada uno con sus archivos
   y su mensaje.

Ejemplo:

```text
Commit 1 — feat: add "choose your path" section to home hero
  - src/app/page.tsx
  - src/content/site.ts

Commit 2 — docs: rewrite deploy workflow with confirmation steps
  - .agent/workflows/deploy.md
  - .agents/workflows/deploy.md
```

🛑 **DETENERSE.** Preguntar: *"¿Confirmas estos archivos y mensaje(s) de commit?"*
No continuar sin un "sí" explícito. Si el usuario pide cambios, ajustar y volver a preguntar.

## 5. Commit (solo tras el primer "sí")

Agregar los archivos **por nombre** y hacer commit en la **rama actual**:

```bash
git add -- "ruta/archivo1" "ruta/archivo2"
git commit -m "feat: mensaje aprobado"
```

Repetir por cada commit aprobado. Después, mostrar `git status --short` para confirmar
qué quedó fuera (si algo).

## 6. Publicación

Explicar al usuario:

> Hacer push a `main` **publica el sitio en Hostinger** automáticamente a través
> de GitHub Actions (`.github/workflows/deploy.yml`).

**Si la rama actual NO es `main`**, proponer:

```bash
git checkout main
git pull origin main
git merge <rama-de-trabajo>
```

- Sin `--force` en ningún paso.
- Si `git checkout main` falla por cambios sin commit → 🛑 detenerse y avisar.
- Si `git pull` o `git merge` generan **conflictos** → 🛑 **detenerse**, mostrar los
  archivos en conflicto y avisar. No resolverlos automáticamente.

**Si la rama actual ya es `main`**, no hace falta merge.

🛑 **DETENERSE.** Pedir una **segunda confirmación explícita**:
*"¿Confirmas el push a `main`? Esto publicará el sitio en producción."*
No continuar sin un "sí" explícito.

## 7. Push (solo tras el segundo "sí")

```bash
git push origin main
```

- Nunca `--force` ni `--no-verify`.
- Si el push es rechazado (por ejemplo, porque `origin/main` tiene commits nuevos)
  → 🛑 detenerse y avisar. No forzar.

## 8. Cierre

Mostrar el hash del commit publicado:

```bash
git log -1 --oneline
```

Recordar al usuario:

- Revisar la pestaña **Actions** del repositorio en GitHub para confirmar que el
  workflow "🚀 Deploy a Hostinger" terminó en verde.
- Abrir **https://luisdavidmag.com** y verificar los cambios en vivo
  (si no se ven, probar con recarga forzada o en ventana privada por la caché).