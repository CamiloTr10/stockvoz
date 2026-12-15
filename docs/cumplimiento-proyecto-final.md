# Al Grano (StockVoz) frente a los 23 requisitos del proyecto final

Proyecto Integrador I · Universidad del Valle, sede Tuluá · Docente: Juan Pablo Pinillos Reina
Equipo: Gabriel Burbano, Nicolás González, Camilo López y David Peña
App publicada: <https://stockvoz.onrender.com> · Código: <https://github.com/CamiloTr10/stockvoz>
Actualizado: 15 de diciembre de 2026

**Cómo leer este documento.** Cada punto dice cómo se cumple y dónde se puede comprobar:

- ✅ **En la app**: está construido y se puede mostrar.
- 📄 **Documentado aquí**: plan o análisis escrito en este documento.
- ⚠️ **Falta evidencia del equipo**: depende de trabajo con personas reales (entrevistas, pruebas con usuarios, Figma, tablero), y aquí no se inventaron resultados.

## Resumen

| # | Requisito | Estado | Dónde verlo |
|---|---|---|---|
| 1 | Problema y usuarios objetivo | ✅ 📄 | §1 de este documento, README |
| 2 | Investigación de usuarios | ⚠️ | §2: herramienta en la app y plantilla; faltan respuestas documentadas |
| 3 | Análisis de competencia | 📄 | §3 |
| 4 | Personas y escenarios (mínimo 4) | 📄 ⚠️ | §4: borrador para validar con la investigación |
| 5 | Sitemap y wireframes | ✅ 📄 | §5, `docs/wireframes-v1.pdf` |
| 6 | Prototipo interactivo (Figma o Adobe XD) | ⚠️ | §6: la app funcional va más allá; falta el archivo Figma/XD |
| 7 | Pruebas de usabilidad con 5 usuarios | ⚠️ | §7: guion y formato listos; faltan las sesiones con fotos |
| 8 | Accesibilidad e inclusión | ✅ | §8 |
| 9 | HTML, CSS y JavaScript responsivos | ✅ | §9 |
| 10 | Pruebas funcionales y de rendimiento | ✅ | §10: 201 pruebas automáticas y prueba de carga |
| 11 | Guía de estilo | ✅ 📄 | §11, `identidad.html` del sitio del equipo, `public/app.css` |
| 12 | Plan de marketing | 📄 | §12 |
| 13 | Sostenibilidad | 📄 | §13 |
| 14 | Seguridad básica | ✅ | §14 |
| 15 | Optimización de rendimiento | ✅ | §15 |
| 16 | Monetización | 📄 | §16 |
| 17 | Multiplataforma | ✅ | §17 |
| 18 | Localización e internacionalización | ✅ | §18: botón ES/EN |
| 19 | SEO básico | ✅ | §19 |
| 20 | Metodología ágil | 📄 ⚠️ | §20: justificación; falta mostrar el tablero |
| 21 | API externa | ✅ | §21: Groq (IA y voz) |
| 22 | Notificaciones push | ✅ | §22: alertas de stock bajo |
| 23 | Métricas de éxito (mínimo 3) | ✅ 📄 | §23: panel de Administración |

El objetivo específico de **gestión de usuarios y panel de administración** también está cubierto (§14 y §23).

---

## 1. Problema y usuarios objetivo ✅

**Problema.** En una tienda de barrio, el inventario se lleva de memoria, en cuaderno o no se lleva. Registrar cada venta en una app tradicional exige soltar lo que se está haciendo, buscar el producto y escribir cantidades. El tendero no lo hace, y entonces no sabe qué se le está acabando, cuánto vendió ni cuánto pierde en mermas.

**Solución.** Al Grano permite registrar ventas, entradas y mermas **hablando o escribiendo como se habla en la tienda** («vendí 3 panes y 2 gaseosas»). La IA interpreta la frase, el tendero confirma y el inventario se actualiza. Así obtiene alertas de stock bajo, reportes y el valor de su inventario.

**Usuarios objetivo.**
- **Dueños de tiendas de barrio y pequeños negocios** en Colombia (tienda, papelería, minimercado): administran productos, ven reportes e invitan a su equipo.
- **Encargados o empleados**: registran movimientos desde su propio celular, con permisos limitados.

## 2. Investigación de usuarios ⚠️

**Lo que existe:**
- La pantalla **Recoger frases** (`#/recolectar`, cuenta demo): una herramienta para entrevistar tenderos y guardar cómo dicen realmente sus ventas, con audio transcrito, y descargarlas en JSON.
- Las frases sirven para medir el intérprete (`npm run evaluar`).
- El sitio del equipo (`avances.html`) registra que se hicieron preguntas a posibles usuarios y que faltaba documentar y analizar las respuestas.

**Lo que debe aportar el equipo:** las respuestas reales. Por persona entrevistada: fecha, tipo de negocio, cómo lleva hoy el inventario, qué le cuesta más y frases reales que usa. Luego, un resumen con los hallazgos que cambiaron el diseño. **Este documento no inventa esos resultados.**

## 3. Análisis de competencia 📄

Datos públicos consultados en comparativas del 18 de noviembre de 2026 ([Tiendy](https://www.tiendycolombia.com/blog/mejores-apps-para-tiendas-de-barrio/), [Katuq](https://katuq.com/es/software-pos-colombia-opciones)) y en las páginas oficiales de [Loyverse](https://loyverse.com/es) y [Alegra POS](https://www.alegra.com/colombia/pos/).

| App | Precio publicado | Plan gratis | Cómo se registra una venta |
|---|---|---|---|
| Treinta | Esencial $39.900/mes | No muestra plan gratis | Tocando productos en el celular; requiere internet para vender |
| Alegra POS | Desde $25.900/mes | Prueba de 15 días | Caja POS con factura electrónica |
| Loyverse | Gratis (extras de pago) | Sí | Caja POS en la app |
| Tiendy | Pro $35.000/mes | Sí | Caja en el celular, con fiado |
| **Al Grano** | Gratis (prototipo) | Sí, sin registrarse | **Hablando o escribiendo una frase** |

**Hallazgos:**
- Todas parten de una **caja registradora digital**: el tendero toca productos uno por uno. Ninguna de las comparativas consultadas menciona el registro por voz como forma principal de uso.
- Las de pago incluyen **factura electrónica DIAN**, algo que Al Grano no hace. Al Grano no compite como caja: complementa el control de inventario.

**Diferencial de Al Grano:**
- Registrar con una frase, incluso varias operaciones a la vez.
- Confirmación antes de guardar.
- Probarla en 10 segundos sin crear cuenta.
- Importar el inventario desde Excel o CSV.

## 4. Personas y escenarios 📄 ⚠️

**Importante:** estas cuatro personas son un **borrador de diseño** que sale de los roles que la app ya maneja (dueño, encargado, dueño de varios negocios). Hay que **validarlas o corregirlas con las entrevistas reales** (§2) antes de presentarlas como resultado de la investigación. Los nombres son ficticios.

| Persona | Contexto | Necesidad | Escenario en Al Grano |
|---|---|---|---|
| **Rosa, dueña de tienda de barrio** | Atiende sola, con las manos ocupadas, y lleva cuaderno | Saber qué se le acaba sin dejar de atender | Dicta «vendí dos gaseosas y un pan», confirma, y en la tarde una alerta push le avisa que el pan está bajo el mínimo |
| **Andrés, encargado de mostrador** | Empleado; no debe ver ni cambiar precios | Registrar rápido y que el dueño confíe | Entra con el código de invitación, registra ventas por voz y solo puede anular las suyas del día |
| **Marta, dueña de dos negocios** | Tienda y papelería | Ver cada negocio por separado | Cambia de negocio desde la barra; cada uno tiene su inventario y sus reportes |
| **Julián, emprendedor que ya usa Excel** | Tiene su lista de productos en una hoja | No volver a digitar todo | Crea la cuenta, pega su hoja en **Importar** y dicta su primera venta (guía «Primeros pasos») |

## 5. Sitemap y wireframes ✅

**Wireframes:** 10 pantallas en papel, 5 web y 5 app, del 16 de septiembre de 2026, en `docs/wireframes-v1.pdf`. El sitio del equipo (`identidad.html`) compara los wireframes con la app.

**Sitemap de la app**, rutas reales de `public/app.js`:

```
Al Grano
├── Públicas
│   ├── Ingresar (#/ingresar) ── Probar sin registrarse
│   ├── Crear cuenta (#/registro) ── con código de invitación
│   └── Restablecer contraseña (#/restablecer)
├── Elegir negocio (#/negocio) · Unirme con código (#/unirme)
└── Dentro de un negocio
    ├── Inicio (#/panel): KPIs, ventas 7 días, stock bajo, alertas push, guía de primeros pasos
    ├── Registrar (#/registrar): voz o texto → revisar → confirmar
    ├── Inventario (#/inventario) ── Importar (#/importar)
    ├── Movimientos (#/movimientos): historial, anular, exportar CSV
    ├── Reportes (#/reportes): 7/30/90 días, más vendidos, mermas, PDF
    ├── Equipo (#/equipo): solo dueño; invitaciones y permisos
    └── Administración (#/admin): solo STOCKVOZ_ADMINS; métricas de la plataforma
```

## 6. Prototipo interactivo ⚠️

El enunciado pide un prototipo en **Figma o Adobe XD**. Lo que hay es la **app funcional publicada**, que va más allá de un prototipo: se puede usar de verdad. Si el docente exige el archivo de Figma o XD, el equipo debe aportarlo, por ejemplo pasando los wireframes a Figma y enlazando las pantallas. No se encontró ese archivo en el proyecto.

## 7. Pruebas de usabilidad (mínimo 5 usuarios) ⚠️

**Formato propuesto**, para aplicarlo a 5 personas como mínimo, tenderos o personas cercanas:
1. Abrir <https://stockvoz.onrender.com> en su celular y tocar **Probar gratis**.
2. Tarea A: registrar por voz «vendí tres panes».
3. Tarea B: registrar varias cosas en una frase.
4. Tarea C: encontrar qué producto está bajo de stock.
5. Tarea D: anular un movimiento equivocado.
6. Medir por tarea: si la completó sin ayuda, el tiempo y los errores. Al final, una calificación de 1 a 5 y un comentario.
7. **Tomar una foto de cada sesión** (con permiso) y anotar los cambios que salen de ella.

**Este documento no incluye resultados:** el equipo debe hacer las sesiones y adjuntar las fotos.

## 8. Accesibilidad e inclusión ✅

- **Inclusión por voz:** quien no escribe bien o tiene las manos ocupadas registra hablando. Quien no puede hablar, escribe.
- **Navegación:**
  - Enlace «Saltar al contenido».
  - Navegación completa por teclado con foco visible.
  - `aria-current` en la sección activa.
  - Diálogos nativos `<dialog>`.
- **Lectores de pantalla:**
  - Avisos con `role="status"` y `aria-live`.
  - Etiquetas `<label>` en todos los campos.
  - Íconos decorativos con `aria-hidden`.
  - `lang` correcto según el idioma elegido.
- **Visual:**
  - Contraste alto (tinta `#0d1233` sobre blanco).
  - Botones grandes en el celular y textos que no dependen solo del color: el estado del stock dice «Bajo» o «Agotado».
- **Movimiento:** respeta `prefers-reduced-motion`; las animaciones se apagan.
- **Idioma:** español e inglés (§18).

## 9. HTML, CSS y JavaScript responsivo ✅

- **Sin frameworks:** HTML5 semántico, CSS propio (`public/app.css`) y JavaScript nativo (`public/app.js`). Una sola página con rutas por hash.
- **Servidor:** Node.js sin frameworks, con una sola dependencia (`pg`, para PostgreSQL).
- **Responsivo:**
  - En computador hay barra lateral.
  - En celular, la navegación pasa abajo con el botón de micrófono al centro.
  - Las tarjetas se reacomodan.
  - Se probó en 375 px de ancho sin desbordes.

## 10. Pruebas funcionales y de rendimiento ✅

**Pruebas automáticas.** `npm test` corre **201 pruebas**: el intérprete de frases, las migraciones, el flujo de n8n, el módulo de IA, la API de punta a punta (incluido el aislamiento entre negocios), la importación, las notificaciones push (cifrado y firma), la compresión, el SEO, los idiomas y el panel de administración.

**Precisión de la IA** (`npm run evaluar`): banco de 76 frases, con **88 % de acierto solo con reglas** y **97 % con IA**. Las frases las escribió el equipo; no son de tenderos reales (§2).

**Prueba de carga** (`npm run carga`). Cada usuario virtual abre su tienda y recorre inicio, inventario y reportes.

| Escenario | Peticiones | Errores | Respuesta típica (p50) | p95 | Rendimiento |
|---|---|---|---|---|---|
| Local, 10 usuarios a la vez × 20 recorridos | 1.200 | 0 | 16–31 ms | 26–49 ms | 254 peticiones/s |
| Publicada en Render (plan gratuito, desde Colombia), 3 usuarios × 5 recorridos | 90 | 0 | 163–186 ms | 199–865 ms | 9 peticiones/s |

En Render la mayor parte del tiempo es la distancia de red hasta el servidor. La prueba contra Render se hizo pequeña a propósito: cada usuario virtual crea una tienda de prueba, y hay un tope de 40 por hora.

## 11. Guía de estilo ✅

La guía visual del equipo está en `identidad.html` del sitio informativo (Actividad 2, tipografía y color). Coincide con las variables de `public/app.css`:

| Elemento | Valor | Uso |
|---|---|---|
| Tinta | `#0d1233` | Texto y bordes |
| Cobalto | `#2a3cf5` | Acción principal y enlaces |
| Sol | `#ffd23f` | Botón de registrar y datos destacados |
| Coral | `#ff5a44` | Alertas y el punto «en vivo» |
| Hielo | `#e8ebff` | Fondos suaves |
| Títulos | Archivo condensada (500–900) | Encabezados y cifras |
| Texto | Figtree (400–800) | Párrafos e interfaz |
| Bordes | 2 px sólidos y sombra dura de 3–5 px | Estilo de tarjetas y botones |
| Íconos | Material Icons | Navegación y acciones |

## 12. Plan de marketing básico 📄

Propuesta para revisar con el equipo.

- **Público:** dueños de tiendas de barrio de Tuluá y el Valle del Cauca que hoy anotan en cuaderno.
- **Mensaje:** «Tu inventario, hablando. Dilo y queda anotado.»
- **Canales:**
  1. **WhatsApp:** el enlace con «Probar gratis», que no pide registro.
  2. **Visitas a tiendas** del barrio, con demostración en el celular del tendero.
  3. **Instagram y TikTok:** videos cortos de 15 segundos con un tendero dictando una venta.
  4. **Alianzas** con distribuidores (gaseosas, panaderías) que visitan las tiendas cada semana.
- **Embudo:** ve el video o el enlace → «Probar gratis» → crea cuenta → importa su inventario → registra su primera venta (la guía «Primeros pasos» acompaña este paso) → activa las alertas push.
- **Cómo se mide:** con las métricas del §23, sobre todo tiendas de prueba → negocios registrados → negocios recurrentes.

## 13. Estrategia de sostenibilidad 📄

- **Técnica:**
  - Una sola dependencia de terceros.
  - Base PostgreSQL estándar y contenedor Docker, que se pueden mover a cualquier nube: hoy Render; la guía para AWS está en `docs/despliegue-aws.md`.
  - La IA tiene respaldo: si Groq falla o se acaba la cuota, el intérprete por reglas sigue funcionando.
- **Económica:** costo de operación cercano a cero en la etapa de prototipo (planes gratuitos). Los costos crecen con el uso, y el modelo del §16 los cubre.
- **Ambiental y social:**
  - Reemplaza el cuaderno de papel.
  - Funciona en celulares sencillos y en el navegador, sin instalar nada pesado.
  - El modo PWA abre la interfaz aunque falle la conexión.
  - Ayuda a que la tienda pierda menos por mermas y por productos vencidos o agotados.
- **De datos:** cada negocio tiene sus datos aislados y puede exportarlos a CSV cuando quiera; no queda amarrado a la app.

## 14. Seguridad básica ✅

- **Autenticación:**
  - Registro e ingreso con correo y contraseña.
  - Contraseñas guardadas con **scrypt** y sal, y comparación en tiempo constante.
  - Sesiones con token aleatorio en cookie `HttpOnly`, `SameSite=Strict` y `Secure` en producción.
- **Gestión de usuarios:**
  - Roles **dueño** y **encargado**.
  - Invitaciones con código de un solo uso que vence a los 7 días.
  - Restablecer contraseña con código.
  - Panel de **Administración** solo para los correos de `STOCKVOZ_ADMINS`.
- **Protección de datos:**
  - Cada negocio solo ve sus datos; hay pruebas automáticas de aislamiento.
  - Las claves de API viven en variables de entorno, nunca en el código.
- **Cifrado:**
  - HTTPS en Render.
  - Las notificaciones push viajan **cifradas de punta a punta** (RFC 8291) y firmadas (VAPID, RFC 8292).
- **Defensas:**
  - Content-Security-Policy estricta (sin scripts ni estilos en línea).
  - `X-Frame-Options: DENY`, `nosniff` y `Referrer-Policy`.
  - Límite de intentos de ingreso (429) y de tiendas de prueba por hora.
  - Solo se aceptan cuerpos JSON, lo que protege contra CSRF.
  - Validación de todos los datos en el servidor.
  - Las direcciones de push solo pueden ser de servicios reales, lo que protege contra SSRF.

## 15. Optimización de rendimiento y carga ✅

- **Compresión gzip** de HTML, CSS, JS, SVG, XML y TXT. `app.js` pasa de 97 KB a unos 25 KB y `app.css` de 26 KB a 6,5 KB.
- **Sin frameworks ni librerías en el navegador:** se descarga solo lo propio.
- **Service worker:** la interfaz se guarda y abre aunque falle la conexión. Los datos (stock y ventas) siempre se piden al servidor.
- **Consultas con índices** por negocio y fecha.
- Medido en la prueba de carga del §10.

## 16. Monetización 📄

Propuesta de modelo **freemium**, para que el equipo la valide:
- **Gratis:** un negocio, registro por voz y texto, reportes de 7 días y alertas.
- **Pro:** varios negocios, encargados ilimitados, reportes de 90 días y un año, y exportación. Por precio, se ubicaría por debajo de las cajas POS con factura electrónica del §3 (Alegra POS desde $25.900 al mes), porque Al Grano no factura.
- **Alianzas:** distribuidores que patrocinan el plan Pro a sus tiendas a cambio de reportes agregados y anónimos de rotación de productos, siempre con consentimiento.

## 17. Multiplataforma ✅

- **Web:** cualquier navegador moderno (Chrome, Edge, Firefox, Safari) en Windows, macOS, Linux, Android e iOS.
- **App instalable (PWA):** «Instalar app» en Chrome y Edge (computador y Android) y «Agregar a inicio» en Safari (iPhone).
- **Comprobado:** la instalación en Android funcionó en un celular del equipo, y el computador se probó en Chromium.
- **Sin probar:** iPhone y el dictado por voz en Safari.

## 18. Localización e internacionalización ✅

- Botón **EN / ES** en la barra superior, en todas las pantallas. La elección se guarda en el dispositivo.
- `public/idiomas.js` traduce toda la interfaz al inglés: un diccionario y patrones para los textos con nombres y cifras.
- **Agregar otro idioma** es agregar un diccionario, sin tocar cada pantalla.
- **Formatos:** fechas y días según el idioma (`es-CO` / `en-US`). El dinero se muestra siempre en pesos colombianos (COP).
- **Accesibilidad:** el atributo `lang` del documento cambia con el idioma, para que los lectores de pantalla pronuncien bien.
- **Limitación honesta:** las frases que se **dictan** siguen siendo en español. La IA y el reconocimiento de voz están afinados para el español de Colombia, y la pantalla en inglés lo aclara.

## 19. SEO básico ✅

- Título y descripción con palabras clave: «inventario por voz para tiendas de barrio».
- URL canónica.
- **Open Graph** (vista previa al compartir por WhatsApp o redes) y tarjeta de Twitter/X.
- Datos estructurados **JSON-LD** (`SoftwareApplication`, gratis, en español e inglés).
- `robots.txt`: permite indexar y excluye `/api/`.
- `sitemap.xml`.
- Contenido con `<h1>` para buscadores aun sin JavaScript.
- Rendimiento y diseño adaptable al celular, que también cuentan para el posicionamiento.

## 20. Metodología ágil 📄 ⚠️

**Elegimos Kanban**, por estas razones:
1. El equipo es de cuatro personas con horarios de estudiante: no hay sprints fijos, pero sí un flujo continuo de tareas.
2. El trabajo cambió mucho según lo que se aprendía: varias operaciones en una frase, la IA, la publicación, la importación. Kanban permite repriorizar sin romper un sprint.
3. **Límite de trabajo en curso:** una tarea grande a la vez, cerrada con su prueba antes de seguir. Esa regla se ve en el historial de git, donde cada commit trae su cambio y su prueba.

**Paso a paso del proceso:**
1. Backlog con los requisitos del enunciado y lo que salía de las pruebas.
2. Columnas: Por hacer → En curso → En revisión (pruebas en verde y revisión en el navegador) → Hecho (publicado en Render).
3. Revisión semanal del tablero. El plan por semanas está en `docs/plan-hasta-la-sustentacion.md`.
4. Entrega continua: cada cambio a `main` se publica solo en Render.

**Evidencia:** el plan semanal y el historial de commits en GitHub. **Falta que el equipo muestre el tablero de Trello o Jira**, con capturas, si lo usó. Si no lo usó, hay que crearlo con las tareas reales del historial y explicarlo así.

## 21. API externa ✅

- **Groq** (API compatible con OpenAI):
  - Modelo de lenguaje `openai/gpt-oss-20b` para interpretar las frases.
  - **Whisper** (`whisper-large-v3-turbo`) para pasar la voz a texto.
- **n8n** como orquestador en la versión local (Docker); en la nube, la llamada es directa.
- **Web Push:** los servicios de notificaciones de Google, Mozilla, Apple y Microsoft.
- **Google Fonts** para la tipografía.

## 22. Notificaciones push ✅

- En **Inicio**, el botón **«Avisarme cuando algo se esté acabando»** pide permiso y suscribe el dispositivo. Manda una notificación de prueba al instante.
- **Cuándo llega una alerta:** cuando una venta o una merma deja un producto **en su mínimo o por debajo**, todos los dispositivos suscritos a ese negocio reciben «Stock bajo: Pan tajado — Quedan 4 (mínimo 8)». Se avisa una sola vez al cruzar el mínimo, no en cada venta.
- **Al tocar la alerta** se abre la app con la frase de reposición lista para confirmar.
- **Dónde funciona:**
  - Chrome, Edge y Firefox en computador y Android.
  - En iPhone, con la app agregada a inicio (iOS 16.4 o superior).
- **Implementación:** estándar Web Push con cifrado y firma VAPID, hecha con el módulo `crypto` de Node, sin librerías (`src/push.js`).

## 23. Métricas de éxito ✅ 📄

El panel **Administración** (`#/admin`) calcula estas métricas en vivo. Solo lo ven los correos de `STOCKVOZ_ADMINS`. Las tiendas de «Probar gratis» se cuentan aparte para no inflar los datos.

| Métrica | Qué mide | Cómo se calcula | Meta propuesta (para que el equipo la valide) |
|---|---|---|---|
| **Uso de la voz** | Si la propuesta de valor funciona | % de movimientos de la semana registrados hablando | ≥ 40 % |
| **Retención semanal** | Si la app se vuelve hábito | % de negocios activos que registraron en 2 días distintos o más de la semana | ≥ 50 % |
| **Tasa de anulación** | Si la IA entiende bien (errores que el usuario corrige) | % de movimientos anulados | ≤ 5 % |

**Métricas de apoyo** en el mismo panel:
- Negocios registrados y nuevos de la semana.
- Usuarios.
- Negocios activos.
- Tiendas de prueba (embudo de marketing).
- Movimientos por origen: voz, texto o manual.
- Dispositivos con alertas push.

---

## Cierre: lo que debe aportar el equipo antes de sustentar

1. **Investigación (punto 2):** respuestas reales de las entrevistas y sus hallazgos.
2. **Personas (punto 4):** validar o ajustar el borrador con esas respuestas.
3. **Prototipo en Figma o XD (punto 6):** si el docente lo exige además de la app.
4. **Pruebas de usabilidad (punto 7):** 5 personas como mínimo, con fotos y resultados.
5. **Tablero Trello o Jira (punto 20):** capturas.
6. **Revisar las propuestas** de marketing, monetización y metas: son borradores para que el equipo decida.
