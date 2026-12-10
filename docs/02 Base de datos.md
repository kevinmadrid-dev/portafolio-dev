← [[01 Flujo del negocio]] · [[00 Índice|Índice]] · [[03 Backend]] →

# 1. Base de datos

El portafolio no tiene base de datos (database).

```mermaid
flowchart LR
  N["Sin base de datos (database)"] --> R["Los mensajes van directo al correo<br/>El contenido vive en el repositorio<br/>No hay métricas"]
```

El idioma y el tema elegidos se guardan en el navegador del visitante, no en una base.

## Cuándo haría falta

```mermaid
flowchart LR
  G["Se agrega una base si se decide:"] --> GD["Medir visitas o contactos<br/>Guardar los mensajes<br/>Editar contenido desde un panel"]
```

Se sumaría sin cambiar el resto: el backend de la [[03 Backend|sección 2]] sería el único que la usa.

← [[01 Flujo del negocio]] · [[00 Índice|Índice]] · [[03 Backend]] →
