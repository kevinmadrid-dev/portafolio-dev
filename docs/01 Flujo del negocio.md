← [[00 Índice]] · [[00 Índice|Índice]] · [[02 Base de datos]] →

# Flujo del negocio

## Propósito

El portafolio (portfolio) convierte visitas en oportunidades para Kevin. La prioridad es conseguir empleo; los proyectos como independiente (freelance) son secundarios.

```mermaid
pie title "Peso de cada público"
  "Reclutadores" : 70
  "Clientes independientes (freelance)" : 30
```

Cuando un mismo contenido no pueda servir a ambos, manda lo que necesita el reclutador.

## Actores

```mermaid
flowchart LR
  V["Visitante"] --> VD["Reclutador: público principal<br/>Posible cliente: público secundario<br/>Otro desarrollador"]
  K["Dueño: Kevin"] --> KD["Publica su perfil<br/>Actualiza el contenido en este repositorio y vuelve a publicar<br/>Mantiene proyectos<br/>Mantiene el CV en español e inglés<br/>Responde contactos"]
```

## Recorrido del visitante

Lo que se espera del visitante, en orden de importancia:

```mermaid
flowchart LR
  A["1. Descargar el currículum (CV)"] --> B["2. Revisar proyectos"]
  B -.-> C["3. Contactar, si lo necesita"]
```

El CV es la acción principal y debe estar a la mano desde el primer momento. El contacto es opcional: muchos reclutadores escriben por sus propios canales después de leer el CV.

```mermaid
sequenceDiagram
  actor V as Visitante
  participant P as Portafolio
  actor K as Kevin
  V->>P: Llega desde un enlace (LinkedIn, GitHub)
  P-->>V: Presentación con botón para descargar el currículum (CV)
  V->>P: 1. Descarga el CV
  P-->>V: Entrega el archivo del idioma activo a su equipo
  V->>P: 2. Revisa proyectos
  P-->>V: Abre la demo o el código del proyecto
  opt Quiere más contexto
    V->>P: Revisa "Sobre mí" y habilidades
  end
  opt 3. Quiere hablar
  alt Usa el formulario
    V->>P: Envía el formulario de contacto
    P->>K: Entrega el mensaje
    P-->>V: Confirma el envío
  else Prefiere un canal directo
    V->>K: Escribe por chat, correo o LinkedIn
  end
  K-->>V: Responde fuera del portafolio
  end
```

## Currículum (CV)

El CV no se lee dentro del portafolio: solo se descarga, en computadora o celular, y el visitante lo abre con su propio lector. Hay un CV por idioma, y siempre se entrega el del idioma activo.

```mermaid
flowchart LR
  I{"Idioma activo"} -->|Español| ES["CV en español"]
  I -->|"Inglés (English)"| EN["CV en inglés"]
  ES --> A["Se descarga en computadora o celular"]
  EN --> A
```

Si el visitante cambia de idioma, el CV que descarga cambia con él.

## Proyectos

Cada proyecto vive en su propio repositorio, fuera de este. El portafolio solo muestra una ficha por proyecto y enlaza a él.

Las fichas, las habilidades y los CV se actualizan editando este repositorio y volviendo a publicar. No hay panel de administración.

```mermaid
flowchart LR
  P["Ficha en el portafolio"] --> PD["Título<br/>Descripción<br/>Imagen"]
  P --> R["Repositorio del proyecto (código)"]
  P --> D["Demo publicada"]
```

## Canales de contacto

Se mantienen los cuatro canales actuales. El teléfono y el correo personal siguen visibles a través de sus enlaces.

```mermaid
flowchart LR
  V["Visitante"] --> F["Formulario del portafolio"]
  V --> D["Canales directos:<br/>Chat (WhatsApp)<br/>Correo<br/>LinkedIn"]
  F --> K["Kevin"]
  D --> K
```

El formulario es el único canal que pasa por el portafolio. Los canales directos abren la app correspondiente con un mensaje inicial ya escrito.

## Destino de un mensaje del formulario

El mensaje solo llega al correo de Kevin. No se guarda, no hay respuesta automática al visitante ni otros avisos. Antes de entregarlo, el portafolio comprueba que lo envía una persona y no un programa automático.

```mermaid
sequenceDiagram
  actor V as Visitante
  participant P as Portafolio
  participant C as Correo de Kevin
  V->>P: Envía nombre, correo y mensaje
  P->>P: Comprueba que es una persona
  alt Es una persona
    P->>C: Entrega el mensaje
    P-->>V: Confirma el envío en pantalla
    C-->>V: Kevin responde desde su correo
  else Parece automático
    P-->>V: Avisa que no se pudo enviar
  end
```

## Dinero

No hay transacciones dentro del portafolio. El valor está en los contactos que terminan en entrevistas o proyectos.

## Medición

Por ahora no se mide el uso del portafolio: ni visitas, ni origen, ni vistas del CV. Si más adelante se quiere medir, se suma sin cambiar el resto del sitio.

## Datos que guarda el portafolio

```mermaid
flowchart LR
  N["No guarda"] --> ND["Mensajes del formulario<br/>Visitas o métricas<br/>Contenido editable"]
  S["Guarda en el navegador del visitante"] --> SD["Idioma elegido<br/>Tema elegido"]
```

## Estados

Estado de un mensaje de contacto:

```mermaid
stateDiagram-v2
  [*] --> Borrador
  Borrador --> Inválido: "Faltan datos"
  Inválido --> Borrador
  Borrador --> Enviando
  Enviando --> Enviado
  Enviando --> Fallido
  Enviando --> Rechazado: "Parece automático"
  Fallido --> Borrador: "Reintenta"
  Rechazado --> [*]
  Enviado --> [*]
```

Preferencias del visitante: idioma (español o inglés) y tema (claro u oscuro). Se recuerdan entre visitas.

## Idioma

El sitio está en español e inglés. En la primera visita abre en español, sin importar el idioma del navegador. Solo el visitante cambia el idioma, con un botón, y la dirección no cambia. Si vuelve, ve el último idioma que eligió.

```mermaid
stateDiagram-v2
  [*] --> Español: "Primera visita"
  Español --> Inglés: "El visitante cambia"
  Inglés --> Español: "El visitante cambia"
```

Al cambiar el idioma cambian también los textos y el CV.

← [[00 Índice]] · [[00 Índice|Índice]] · [[02 Base de datos]] →
