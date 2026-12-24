# Changelog

Todos los cambios relevantes de este proyecto se documentan en este archivo.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y las versiones siguen [Semantic Versioning](https://semver.org/lang/es/).

## [Unreleased]

### Changed

- **Tailwind CSS 4** con `tw-animate-css` en lugar de `tailwindcss-animate`.
- La tabla de pagos vive en `src/features/payments/`; identidad y SEO en `src/config/site.ts` (`SITE`).
- README con la estructura común de todos los proyectos: logo, insignias, enlaces, qué es, stack, instalación, documentación, apoyo, licencia y autor.
- CI con las acciones fijadas por SHA; plantillas de issues y de PR.
- Dependencias a su última versión exacta. TypeScript sigue en 6.0 porque `typescript-eslint` aún no admite la 7.

## [0.2.0] — 2026-11-09

Actualización a Node.js 26 (LTS), dependencias exactas y migración a Next.js 16, React 19, TanStack Table 9, React Day Picker 10 y Zod 4. Las páginas de la galería mantienen su comportamiento.

### Changed

- **Node.js 26.13.0** (LTS) en `.nvmrc` y CI; **pnpm 12.18.0** como `packageManager`.
- **Next.js 16.4.5** y **React 19.3.1** (antes Next.js 14.2.3 y React 18).
- **TanStack Table 9.3.1**: la tabla de pagos usa `tableFeatures` (`table-features.ts`) y `useTable`. Su componente `DataTable` pasa a tipar los datos de pagos (`Payment`).
- **React Day Picker 10**: el calendario usa las claves de clase de v10 (`month_caption`, `month_grid`, `day_button`, `button_previous`, `button_next`) y el componente `Chevron`.
- **Zod 4** y **@hookform/resolvers 7**: `required_error` pasa a `error`; el formulario tipa entrada y salida del esquema por separado.
- **Dependencias** a su versión exacta más reciente, con saltos de versión mayor en `lucide-react` 1, `date-fns` 4, `sonner` 2, `tailwind-merge` 3, `next-themes` 0.4, `uuid` 14, `react-hook-form` 7.91 y `@types/node` 26.
- **Tailwind CSS 3.4.19** se mantiene. La galería usa `tailwindcss-animate` con la configuración de Tailwind 3.
- **ESLint 10.14.0** con configuración flat (`eslint-config-next`). Se sustituye `next lint` y `.eslintrc.json`. Las reglas `react-hooks/set-state-in-effect` e `incompatible-library` quedan en aviso.
- **TypeScript 6.0.3**.
- **Formato**: `.prettierrc` estándar, `prettier` y `prettier:check`. CI con `check`, `eslint`, `prettier:check` y `build`.
- Scripts `check`, `lint`, `eslint` y `eslint:fix`.

### Fixed

- Los tipos de `next-themes` se importan desde el paquete principal (`next-themes/dist/types` ya no existe).
- `@emnapi/core` y `@emnapi/runtime` fijados a `1.11.3` mediante `overrides` en `pnpm-workspace.yaml`.
