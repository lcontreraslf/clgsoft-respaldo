# Puertas de Calidad (Quality Gates)

Comandos de validación estándar para asegurar la calidad y consistencia del código.

## Comandos de Cumplimiento

Ejecuta estos comandos antes de abrir un PR o realizar un merge:

### 1. Verificación de Formato

Asegura que el código siga los estándares de Prettier.

```bash
npm run format:check
```

### 2. Verificación de Lint (Estilos y Errores)

Ejecuta ESLint con reglas estrictas de Next.js y TypeScript.

```bash
npm run lint
```

### 3. Verificación de Tipos (Type Check)

Verifica el cumplimiento estricto de TypeScript.

```bash
npm run typecheck
```

### 4. Verificación de Construcción (Build)

Asegura que el proyecto compile correctamente para producción.

```bash
npm run build
```

---

## Hooks de Pre-commit

El proyecto utiliza Husky y lint-staged para ejecutar `lint` y `format:check` automáticamente en los archivos preparados para commit.
