# EventUdeA — Next.js

Aplicación de gestión de eventos universitarios migrada a **Next.js 15, React 19, TypeScript y Tailwind CSS 4**. La interfaz original de Figma Make se conserva como aplicación cliente y se sirve mediante Next.js App Router.

## Requisitos

- Node.js 20 o superior.
- pnpm 10 (recomendado; el repositorio incluye `pnpm-lock.yaml`).
- Acceso al proyecto Supabase existente de EventUdeA.

## Ejecutar localmente

1. Instala las dependencias: `pnpm install`.
2. (Opcional) Copia `.env.example` a `.env.local` para definir explícitamente la URL y la clave pública de Supabase.
3. Inicia el servidor: `pnpm dev`.
4. Abre `http://localhost:3000`.

El proyecto incluye los metadatos públicos de conexión generados por Figma Make para el proyecto Supabase que se conectó durante la migración. Las variables de entorno, cuando se definen, tienen prioridad sobre esos valores. La clave anon/publishable es una clave pública de cliente: la seguridad debe estar garantizada mediante RLS. Nunca agregues una clave `service_role` a variables `NEXT_PUBLIC_*` ni al repositorio.

## Scripts

- `pnpm dev`: servidor de desarrollo Next.js.
- `pnpm build`: compilación de producción.
- `pnpm start`: servidor de producción.
- `pnpm typecheck`: verificación de TypeScript.

## Supabase: precaución con la migración SQL

El archivo `supabase/migrations/20260318000000_eventudea.sql` describe tablas, tipos, funciones y políticas para EventUdeA. **No lo ejecutes directamente sobre el proyecto existente**: podría encontrar objetos ya creados o producir conflictos. Primero compara el esquema actual de Supabase (tablas, enums, funciones, triggers y políticas RLS) y aplica solo los cambios que falten.

## Despliegue en Vercel

1. Importa este repositorio en Vercel.
2. Configura, como mínimo, `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` con los valores públicos del proyecto EventUdeA existente (o la clave `NEXT_PUBLIC_SUPABASE_ANON_KEY` si ese proyecto todavía utiliza la clave anon).
3. Despliega usando `pnpm build`.

## Estado de validación

La exportación contiene una estructura real de Next.js App Router (`src/app`), no una configuración de Vite. Aun así, la compilación de producción debe ejecutarse y verificarse antes de considerar el despliegue listo.
