# React Typed UI Lab

Aplicacion React + TypeScript enfocada en construir componentes reutilizables con contratos de tipos estrictos.

## Problema que resuelve

En interfaces complejas, los errores frecuentes suelen venir de props ambiguas y estados parciales mal modelados. Este proyecto demuestra un enfoque tipado para reducir esos fallos.

## Arquitectura y decisiones clave

- componente generico `DataTable<T>` para reutilizacion sin perder seguridad de tipos,
- columnas basadas en `keyof T` para evitar claves invalidas,
- estado de edicion con `Partial<T>` para formularios incompletos,
- utilidad de fechas aislada en `utils` (`date-fns`).

## Estructura

```text
react/
  src/
    App.tsx
    components/
      DataTable.tsx
    utils/
      date-utils.ts
  docs/
    arquitectura-final.md
```

## Quick Start

Requisitos: `Node.js 18+` y `npm 9+`.

```bash
npm install
npm run dev
npx tsc --noEmit
```

## Calidad tecnica

- tipado explicito en props, estado y utilidades,
- validacion de tipos con `tsc --noEmit`,
- separacion de responsabilidades entre UI, logica auxiliar y documentacion.

## Documentacion tecnica

- `docs/arquitectura-final.md`

## Mejoras futuras

- normalizar edicion por tipo de campo (number, boolean, date) en `DataTable<T>`,
- tests de componentes con React Testing Library,
- soporte de ordenacion y paginacion tipada.
