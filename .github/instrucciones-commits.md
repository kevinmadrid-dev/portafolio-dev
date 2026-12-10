# Instrucciones para mensajes de commit

## Formato

```
(tipo): descripción
```

Ejemplo: `(feat): add contact form`

## Tipos

Siempre en minúsculas y entre paréntesis.

| Tipo | Uso |
| --- | --- |
| `feat` | Nueva funcionalidad |
| `fix` | Corrección de un error |
| `docs` | Solo documentación |
| `style` | Formato, sin cambio de lógica |
| `refactor` | Cambio de código que no agrega funcionalidad ni corrige errores |
| `test` | Agregar o corregir pruebas |
| `chore` | Mantenimiento: dependencias, configuración, build |

## Descripción

- En inglés.
- En presente e impersonal: "add", "fix", "update".
- Con minúscula inicial.
- Sin punto final.

## Reglas

- Máximo 72 caracteres en total.
- Una sola línea, sin cuerpo ni pies.
- Un commit por cambio lógico.

## Ejemplos

```
(feat): add project filter by technology
(fix): fix menu not closing on mobile
(docs): add business flow diagram
(chore): update angular to latest stable
```
