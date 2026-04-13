# Arquitectura final

## Uso de genéricos

El componente `DataTable<T>` permite reutilizar la misma tabla con diferentes entidades sin perder seguridad de tipos. Las columnas se definen usando claves reales de `T`, evitando errores de acceso a propiedades inexistentes.

## Uso de Partial<T>

El estado temporal de edición utiliza `Partial<T>`, lo que permite editar una fila sin exigir que todos los campos estén completos desde el primer momento.

## Uso de uniones discriminadas y never

En el módulo 2, la función `generarReporte` utiliza una unión discriminada para modelar estados válidos de matrícula. El uso de `never` en el caso por defecto obliga a actualizar la función si en el futuro se añade un nuevo estado.

## Reducción de errores runtime

Frente a JavaScript estándar, el uso de TypeScript reduce errores en tiempo de ejecución porque:
- valida contratos antes de ejecutar
- evita accesos inválidos a propiedades
- controla mejor estados de UI y datos
- mejora la mantenibilidad y la escalabilidad
