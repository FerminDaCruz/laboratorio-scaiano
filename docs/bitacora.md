# Bitácora

Registro de avance del proyecto. **Se agrega una entrada al terminar cada tarea con
resultado visible**, no una por sesión. Las entradas nuevas van al final.

## Formato

```
### [AAAA-MM-DD] Etapa EN · Título corto de lo hecho

**Hecho**
- qué quedó funcionando, en una línea por cosa

**Archivos**
- ruta/del/archivo.ts — qué hace

**Decisiones**
- cualquier cosa que se resolvió de una manera y podría haberse resuelto de otra,
  con el porqué en una línea

**Pendiente / bloqueado**
- lo que quedó sin hacer y por qué

**Para el usuario**
- lo que necesita que alguien haga a mano: correr una migración, cargar una variable
  de entorno, revisar algo, commitear
```

Reglas:
- Si no hubo decisiones o pendientes, borrá esa sección en vez de escribir "ninguno".
- No copies código en la bitácora, solo rutas y descripciones.
- Si una tarea se abandonó a la mitad, registrala igual diciendo dónde quedó.

---

### [2026-09-15] Etapa E0 · Arranque del proyecto

**Hecho**
- Proyecto creado con `create-next-app`
- Documentación inicial: `CLAUDE.md`, `design-system.md`, `etapas.md`,
  `pendientes-externos.md`

**Pendiente / bloqueado**
- Todo E0: tokens, layout, cliente de Supabase, helpers, login

**Para el usuario**
- Crear el proyecto en Supabase (región São Paulo) y cargar las claves en `.env.local`

---

### [2026-09-15] Etapa E0 · Fundaciones

**Hecho**
- `npm run build` genera el sitio estático en `out/` (`/`, `/login`, `/tokens`) sin errores
- Tokens del design system en `globals.css`, en modo claro y oscuro
- Layout de §9: sidebar de 200px que debajo de 1024px colapsa a iconos con tooltip, y
  barra superior con el título y el menú de usuario (tema y cerrar sesión)
- Login con email y contraseña, y guard de rutas en el cliente que redirige a `/login?next=...`
- Helpers de §8 en `money.ts` y `format.ts` (salvo `formatPieza`), verificados con 27 casos
- Los 20 componentes de §4 instalados y ajustados al design system
- Página de muestra `/tokens`: colores, tipografía, espaciado, radios, botones, badges,
  tabla, campos con error y estados
- Probado en el navegador con credenciales falsas de Supabase: redirección al login,
  validación con Ctrl+Enter, Enter que avanza de campo, toast de error que no se cierra
  solo, `/tokens` con una sesión simulada, modo oscuro, y sidebar a 958px y a 1440px

**Archivos**
- `next.config.ts` — export estático e imágenes sin optimizar
- `src/app/globals.css` — tokens claros y oscuros, nombres de shadcn apuntados a los tokens, foco visible
- `src/app/layout.tsx` — fuentes Inter e IBM Plex Mono, providers y layout
- `src/app/page.tsx` — redirige a `/tokens` hasta que E11 haga el tablero
- `src/app/login/page.tsx` — formulario de inicio de sesión
- `src/app/tokens/page.tsx` — página de muestra de los tokens
- `src/components/layout/providers.tsx` — tema, sesión, tooltips y toasts
- `src/components/layout/session.tsx` — estado de la sesión de Supabase (`useSesion`)
- `src/components/layout/app-shell.tsx` — layout de §9 y guard de rutas
- `src/components/layout/sidebar.tsx` · `topbar.tsx` · `nav.ts` — navegación, barra superior y título por ruta
- `src/lib/supabase.ts` — cliente único, creado al primer uso
- `src/lib/money.ts` — `formatARS`, `centavosDesdeNumeric`, `centavosANumeric`
- `src/lib/format.ts` — fechas, hora, `formatOT`, `formatRemito`
- `src/components/ui/**` — componentes de shadcn ajustados (más `input-group`, que lo usa `command`)
- `docs/design-system.md` — modo oscuro, tokens del sidebar, componentes ajustados, tooltip del sidebar colapsado

**Decisiones**
- Los componentes de shadcn se modificaron para cumplir el design system, a pedido del
  usuario: radios, 32px en `sm`, foco de 2px en accent, espaciado en escala de 4px,
  sin clases `dark:` y textos en español
- `bg-accent` es el cyan sólido; el resaltado en menús y en `command` usa `accent-soft`
- Button quedó con las cuatro variantes de §4. Badge usa una variante por color de estado
  (`neutral`, `ok`, `warn`, `danger`, `info`) en lugar de las variantes de shadcn
- Se sumó el modo oscuro, con la paleta aprobada por el usuario; el tema predeterminado es el claro
- Tokens nuevos `sidebar*`: §9 pinta el sidebar con `ink`, que en modo oscuro es un color claro
- El body usa 13px (`text-sm`, "texto por defecto"); los campos usan 14px (`text-base`)
- Las sombras del modo oscuro se aplican sobre las utilidades `shadow-sm` y `shadow-md`,
  porque Tailwind copia el valor del token dentro de la utilidad al compilar
- El cliente de Supabase se crea al primer uso, así el build no falla sin `.env.local`;
  sin las variables, la app muestra un mensaje de configuración en vez de romperse
- Las fechas sin hora se leen con `parseISO`, para que no se corran un día por la zona UTC
- `numeric` de Postgres pasa a centavos a través del texto, sin multiplicar floats
- Login: credenciales incorrectas debajo del campo de contraseña; un fallo de red va en
  un toast danger que no se cierra solo
- Iconos del sidebar (lucide): ClipboardList, Truck, BookOpenText, Banknote, FileText,
  Stethoscope, Tags, ShieldCheck
- Dependencias nuevas, con aprobación: `sonner`, `cmdk`, `next-themes`. Aprobadas después
  de instaladas: `@base-ui/react`, `class-variance-authority`, `cn`, `shadcn`,
  `tw-animate-css` y la CLI `supabase`

**Pendiente / bloqueado**
- `formatPieza` queda como `TODO(E4)`: depende de la serialización FDI que define E4
- El tipado del cliente con `database.types.ts` queda como `TODO(E1)`
- El inicio de sesión contra Supabase real no se probó porque no hay proyecto ni `.env.local`

**Para el usuario**
- Crear el proyecto de Supabase, cargar `.env.local` y crear un usuario desde el panel
  para probar el login real
- `CLAUDE.md` quedó desactualizado en tres puntos: perdió la línea `@AGENTS.md`, dice
  Next.js 15 (está instalado 16.3.5) y dice que `ui/` es "shadcn, sin modificar"
- Revisar el diff y commitear

---

### [2026-09-15] Etapa E0 · CLAUDE.md al día

**Hecho**
- `CLAUDE.md` refleja cómo quedó el proyecto después de E0

**Archivos**
- `CLAUDE.md` — vuelve la línea `@AGENTS.md`, Next.js 16, `ui/` ajustados al design system,
  lista de dependencias aprobadas ampliada

**Decisiones**
- Las dependencias que se aprobaron durante E0 pasan a la lista de aprobadas, para que
  las próximas etapas no vuelvan a preguntar por ellas

**Para el usuario**
- Commitear junto con el resto de E0

---

### [2026-10-01] Etapa E1 · Esquema de base de datos

**Hecho**
- Las 12 tablas, con RLS activa y políticas explícitas en todas
- Índices sobre doctor, fecha, estado, número de OT y paciente; secuencias de OT y remito
- Montos en `numeric(12,2)`; `movimientos_cc` protegida contra UPDATE y DELETE por trigger
- Vista `v_precios_vigentes` con el precio del día de cada trabajo
- Seeds: 5 obras sociales, 15 trabajos con 30 precios (uno inicial y un aumento) y 20 doctores
- Verificado con Supabase local: `supabase db reset` aplica migraciones y seeds limpio
- `src/lib/database.types.ts` generado, y el cliente de Supabase ya va tipado

**Archivos**
- `supabase/migrations/20261001090000_esquema.sql` — tablas, índices, secuencias y triggers
- `supabase/migrations/20261001090100_rls.sql` — `es_staff()`, `es_admin()` y políticas
- `supabase/seed.sql` — datos de prueba
- `supabase/crear-usuario-local.sh` — crea un usuario en la base local y su fila en `usuarios`
- `src/lib/tipos.ts` — tipos de dominio y etiquetas de estado
- `src/lib/database.types.ts` — generado, no editar

**Decisiones**
- El personal del laboratorio es quien tiene fila en `usuarios` con `activo = true`, y ve todo.
  `es_staff()` y `es_admin()` son SECURITY DEFINER para que la política de `usuarios` no se recurse
- Las tablas que mueven plata solo tienen política de lectura: se escriben desde las funciones
  SECURITY DEFINER de las etapas siguientes. `ordenes` suma update para el cambio de estado (E6),
  con un trigger que protege número, doctor y total
- No hay políticas de DELETE en ninguna tabla: las bajas son lógicas (`activo = false`)
- `movimientos_cc` usa importe con signo: positivo es deuda, negativo es pago o crédito
- `periodo_saldos` no se creó todavía: va con `cerrar_periodo` en E10

**Para el usuario**
- Aplicar las dos migraciones y los seeds en el proyecto de Supabase (`supabase db push`
  o pegando el SQL en el editor del panel), y crear tu fila en `usuarios` con rol `admin`

---

### [2026-10-01] Etapa E2 · Doctores y obras sociales

**Hecho**
- Listado de doctores con el patrón §5A: buscador por nombre o ficha (atajo `/`), filtros de
  estado y obra social, paginado de 50 y navegación con ↑ ↓ y Enter
- Panel lateral con la ficha del doctor y edición en el mismo panel
- Alta de doctores con ficha única, piso y departamento como parte del domicilio
- ABM de obras sociales con el mismo patrón
- Probado en el navegador contra la base local: login, listado de los 20 doctores, búsqueda y panel

**Archivos**
- `src/app/doctores/page.tsx` · `src/app/obras-sociales/page.tsx` — listados
- `src/components/doctores/datos.ts` — consultas y alta/edición
- `src/components/doctores/panel-doctor.tsx` · `src/components/obras-sociales/panel-obra-social.tsx`
- `src/components/listado/pagina-listado.tsx` · `tabla-navegable.tsx` — patrón §5A y §5B reutilizables
- `src/components/formulario/campo.tsx` · `select-simple.tsx` · `combobox.tsx` — piezas de §5C y §6
- `src/hooks/use-consulta.ts` · `use-atajos.ts` · `use-debounce.ts`
- `src/lib/texto.ts` — normalización para buscar

**Decisiones**
- El título de la página lo muestra la barra superior (§9), así que el encabezado del listado
  solo lleva la acción primaria y los filtros, para no repetirlo
- El buscador espera 250 ms antes de consultar, así no se pide una consulta por tecla
- La ficha duplicada se detecta por el código 23505 de Postgres y se muestra debajo del campo

---

### [2026-10-01] Etapa E3 · Catálogo de trabajos

**Hecho**
- Listado de trabajos con código, título, descripción y precio vigente
- Alta y edición de trabajos, con precio inicial opcional al crear
- Historial de precios en el panel, y alta de un precio nuevo con su fecha de vigencia
- Pantalla de actualización masiva: porcentaje y fecha, vista previa de los 15 precios y
  confirmación con `alert-dialog` antes de aplicar
- Probado en el navegador: +12,5% sobre $93.600 da $105.300

**Archivos**
- `src/app/trabajos/page.tsx` · `src/app/trabajos/precios/page.tsx`
- `src/components/trabajos/datos.ts` · `panel-trabajo.tsx`

**Decisiones**
- Los porcentajes se aplican con aritmética entera (puntos básicos) en `aplicarPorcentaje`,
  nunca multiplicando floats
- Los montos viajan a Postgres como texto a través de `numericParaPostgres`, porque los tipos
  generados declaran `number` y no se quiere pasar por un float
- Cambiar un precio siempre agrega una fila: `precios_trabajo` no tiene política de update

---

### [2026-10-01] Etapa E4 · Odontograma

**Hecho**
- `src/lib/fdi.ts`: notación FDI completa, con temporales, tramos que cruzan la línea media,
  serialización a un solo campo y `formatPieza` de §8
- Componente de odontograma con los cuatro modos: sin pieza, sueltas, tramo y arcada
- Se opera clickeando o tipeando: `2.4-2.6`, `18 24`, `arcada sup`
- Página de prueba `/odontograma` que muestra el valor serializado y el formateado
- 39 casos de prueba de `fdi.ts` (ida y vuelta de la serialización, tramos imposibles, formatos)
- Probado en el navegador: los cuatro modos, con mouse y con teclado

**Archivos**
- `src/lib/fdi.ts` · `src/components/odontograma/odontograma.tsx` · `src/app/odontograma/page.tsx`
- `src/lib/format.ts` — ahora reexporta `formatPieza` desde `fdi`

**Decisiones**
- Formato guardado: `null` · `"1.8,2.4"` · `"2.4-2.6"` · `"arcada:sup"`. Un solo campo de texto,
  legible a simple vista en la base
- Los cuatro modos son excluyentes: una pieza suelta no se mezcla con un tramo
- Varias piezas sueltas se muestran separadas por `·`, que §8 no define para ese caso
- El componente tiene modo compacto (solo el campo tipeable) para las filas de la orden

**Pendiente / bloqueado**
- Un bug encontrado y corregido durante la prueba: al cambiar de modo, el componente se
  reseteaba solo porque el efecto de sincronización pisaba el modo elegido

---

### [2026-10-01] Etapa E5 · Carga de órdenes

**Hecho**
- Función `crear_orden`: asigna el correlativo, congela los precios leyendo el catálogo y
  arma orden e ítems en una sola transacción
- Pantalla de carga en una sola página, con doctor y trabajos precargados (tipear no toca la red)
- Varios ítems por orden, con cantidad y piezas; total estimado en vivo
- Un solo viaje al servidor al guardar; después queda listo para la orden siguiente, con el
  mismo doctor y el foco en Paciente
- Al elegir el doctor se propone su obra social habitual
- 10 pruebas en SQL: numeración, precios congelados, aumento posterior que no afecta a la
  orden ya cargada, total que el cliente no puede tocar, orden sin ítems, trabajo sin precio
  (no deja la orden a medias) y libro mayor que no se deja editar
- Probado en el navegador de punta a punta: la orden quedó en la base con el precio congelado

**Archivos**
- `supabase/migrations/20261001100000_crear_orden.sql`
- `src/app/ordenes/nueva/page.tsx` · `src/components/ordenes/formulario-orden.tsx` · `datos.ts`

**Decisiones**
- El trigger de campos inmutables ahora solo aplica al rol `authenticated`: las funciones que
  mueven plata corren como dueñas de la base y sí recalculan el total
- Los ítems viajan como un `jsonb` con `trabajo_id`, `cantidad` y `piezas`; el precio nunca
- El formulario usa 640px de ancho para los campos, pero la tabla de trabajos ocupa el ancho
  completo: con tres columnas y el odontograma no entra en una columna angosta
- Si falla por falta de precio vigente, el mensaje lo dice con nombre propio en vez del error crudo

**Para el usuario**
- Aplicar también la migración de `crear_orden` cuando pongas el esquema en tu proyecto

---

### [2026-10-01] Etapa E6 · Listado y estados de órdenes

**Hecho**
- Listado de órdenes con filtros de doctor, estado, rango de fechas y buscador por OT o paciente
- Panel lateral con el detalle completo: datos del paciente, trabajos con sus precios congelados y total
- Cambio de estado: ingresada → en proceso → terminada (la entrega la hace el remito en E8)
- Las órdenes atrasadas se marcan con un badge `danger` y la fecha de entrega en rojo
- El filtro de estado incluye una vista "En curso" (ingresadas, en proceso y terminadas) y
  vistas separadas de entregadas y anuladas

**Archivos**
- `src/app/ordenes/page.tsx` · `src/components/ordenes/consultas.ts` · `panel-orden.tsx`

**Decisiones**
- Las consultas traen el doctor y la obra social embebidos (`doctores(...)`, `obras_sociales(...)`),
  así el listado se arma con una sola consulta
- "Atrasada" se calcula en el cliente comparando la fecha comprometida con el momento actual

---

### [2026-10-01] Etapa E7 · Comanda

**Hecho**
- Documento de comanda con el formato del papel: OT, código de barras, dr/a, paci, caso, cant y Ctl
- Código de barras Code 128 con JsBarcode, contenido `OT-000003`
- Vista previa en pantalla y botón para imprimir o guardar en PDF
- Estilos de impresión en el mismo archivo, con `@page` y el ancho de ticket parametrizado
- Probado en el navegador con una orden real

**Archivos**
- `src/components/documentos/comanda.tsx` · `src/app/ordenes/comanda/page.tsx` · `src/lib/impresion.ts`

**Decisiones**
- Una comanda por orden, con una línea `caso:`/`cant:` por trabajo, en vez de una comanda por trabajo
- El ancho del ticket es una sola constante (`ANCHO_TICKET_MM`), para que E13 lo cambie en un solo lugar
- El detalle se direcciona con query param (`?ot=3`), porque el sitio es estático y no hay rutas dinámicas

**Pendiente / bloqueado**
- 🔒 El ancho real (58 u 80 mm) y el corte de papel dependen de la impresora, que es E13

---

### [2026-10-01] Etapa E8 · Escaneo y remitos

**Hecho**
- `emitir_remito`: remito, líneas, asiento contable, OT marcadas como entregadas e imputación
  del saldo a favor, todo en una transacción
- `anular_remito`: contra-asiento por el mismo importe, el remito queda marcado como anulado y
  las órdenes vuelven a estado terminada. No se borra ni se edita ningún asiento
- Bandeja de escaneo: campo con foco permanente que lee lo que manda la lectora, acumula las
  OT y valida que sean todas del mismo doctor, sin remitir y no anuladas
- Intérprete de escaneos con prefijos `OT-` y `CMD-` (CMD-EMITIR, CMD-LIMPIAR)
- Listado de remitos con panel de detalle y anulación con `alert-dialog` y motivo
- Documento de remito con el bloque de cuenta corriente y la leyenda "documento no válido como factura"
- 8 pruebas en SQL y prueba de punta a punta en el navegador: escaneo, emisión y documento

**Archivos**
- `supabase/migrations/20261001110000_emitir_remito.sql` — funciones y vistas de saldos
- `src/lib/scanner.ts` · `src/app/remitos/**` · `src/components/remitos/**`
- `src/components/documentos/remito.tsx`

**Decisiones**
- Vistas `v_saldos_doctor`, `v_deudas_pendientes` y `v_creditos_disponibles`: el saldo sale de
  sumar el libro mayor, nunca de un campo que haya que mantener al día
- Al anular se borran las imputaciones de esa deuda, para que los pagos vuelvan a quedar
  disponibles. Las imputaciones son una asignación, no el libro mayor
- El bloque de cuenta corriente del remito toma "saldo anterior" como el cierre del mes anterior,
  y "este ticket" aparte del "saldo cta cte"

**Pendiente / bloqueado**
- 🔒 Falta confirmar si la lectora agrega prefijo o sufijo propio (E13). Mientras tanto se prueba
  tipeando los códigos, que es equivalente

---

### [2026-10-01] Etapa E9 · Cuenta corriente

**Hecho**
- `registrar_pago`: asiento del pago e imputación FIFO, o a las deudas que se elijan a mano
- Lo que sobra de un pago queda como saldo a favor y se imputa solo al remito siguiente
- Listado de cuentas con saldo, estado (a favor, al día, con deuda, vencida +60) y el reporte
  de antigüedad 0-30 / 31-60 / 61-90 / +90 en columnas
- Vista por doctor: deudas impagas con los pacientes de cada remito y el libro mayor con saldo acumulado
- Pantalla de pagos con imputación automática o manual, y lista de los últimos pagos
- 6 pruebas en SQL y prueba en el navegador: pago de $100.000 imputado al remito y saldo actualizado

**Archivos**
- `supabase/migrations/20261001120000_registrar_pago.sql` — función y vista de antigüedad
- `src/app/cuenta-corriente/page.tsx` · `src/app/pagos/page.tsx` · `src/components/cc/consultas.ts`

**Decisiones**
- El importe del pago viaja como texto (`numericParaPostgres`), nunca como float
- La vista por doctor usa query param (`?doctor=12`) en vez de ruta dinámica, por el export estático
- "Vencida" se decide por la deuda más vieja con más de 60 días, no por el saldo total

---

### [2026-10-01] Etapa E10 · Cierre mensual y liquidación

**Hecho**
- `cerrar_periodo`: congela por doctor el saldo anterior, lo facturado, lo pagado y el saldo
  final del mes en `periodo_saldos`. Solo lo puede correr un administrador
- Un movimiento con fecha dentro de un período cerrado se rechaza salvo que sea un ajuste
  (trigger `movimientos_cc_periodo_cerrado`)
- Documento de liquidación en hoja A4 por doctor: fecha, ticket, OT, artículo, paciente,
  obra social, cantidad, precio y total, más el bloque de saldos
- Generación en lote: se arman todas las liquidaciones del mes y se imprimen juntas,
  una hoja por doctor
- 6 pruebas en SQL (permisos, congelado, bloqueo del período, ajuste permitido, doble cierre)

**Archivos**
- `supabase/migrations/20261001130000_cerrar_periodo.sql` — tabla `periodo_saldos`, trigger y función
- `src/app/liquidaciones/page.tsx` · `src/components/liquidaciones/consultas.ts`
- `src/components/documentos/liquidacion.tsx`

**Decisiones**
- `periodo_saldos` se creó recién acá y no en E1, porque es parte del cierre
- Los remitos anulados no entran en la liquidación, pero sí quedan sus dos asientos en el libro mayor
- El cierre informa cuántas órdenes del mes quedaron sin entregar, sin bloquear por eso

---

### [2026-10-01] Etapa E11 · Tablero y reportes

**Hecho**
- Tablero de inicio con facturación del mes y comparación contra el mes anterior, deuda total,
  órdenes en curso y órdenes atrasadas
- Ranking de doctores con más deuda, con enlace a su cuenta corriente
- Órdenes por estado
- Reportes del mes: totales por obra social, trabajos más vendidos y antigüedad de la deuda
- Probado en el navegador con los datos reales de la base local

**Archivos**
- `src/app/page.tsx` — tablero de inicio (antes redirigía a la página de tokens)
- `src/app/reportes/page.tsx` · `src/components/reportes/consultas.ts`

**Decisiones**
- Las tarjetas del tablero siguen el patrón aprobado: etiqueta de 11px, cifra en `text-2xl`
  y una línea de comparación de 12px
- Los totales por obra social y por trabajo se agrupan en el cliente: PostgREST no agrupa y
  el volumen de un mes es chico
- El nombre del laboratorio en el sidebar ahora lleva al tablero

---

### [2026-10-01] MVP · Pruebas guardadas y estado general

**Hecho**
- Las cuatro suites de prueba en SQL quedaron en `supabase/tests/`, en vez de en un directorio
  temporal. Se corren contra la base local así:
  `docker exec -i supabase_db_laboratorio-scaiano psql -U postgres < supabase/tests/remitos.sql`
  Cada una abre una transacción, crea su propio usuario y termina en `rollback`: no dejan datos
- `supabase db reset` aplica las seis migraciones y los seeds limpio, y las cuatro suites pasan
  sobre esa base recién creada
- `npm run build` genera las 21 páginas estáticas sin errores

**Para el usuario**
- Aplicar las seis migraciones en el proyecto de Supabase y crear tu fila en `usuarios` con rol
  `admin`, si no la app muestra "Tu usuario todavía no está habilitado"
- El Supabase local sigue corriendo; se apaga con `npx supabase stop`

---

### [2026-10-03] Interfaz · Separador de miles en los campos de monto

**Hecho**
- Campo de monto reutilizable que formatea mientras se escribe: `1234567,894` queda
  `1.234.567,89`, alineado a la derecha y con `tabular-nums`
- El cursor se mantiene donde estaba al editar en el medio del número, no salta al final
- Se usa en los tres lugares donde se carga plata: precio nuevo de un trabajo, precio inicial
  al crear un trabajo e importe del pago
- Los conteos grandes (resultados del paginado, órdenes y cantidades de los reportes, cifras
  del tablero) ahora también separan miles con `formatNumero`
- 16 casos de prueba del formateo, incluido el ida y vuelta a centavos
- Probado en el navegador en el precio de un trabajo y en el importe de un pago

**Archivos**
- `src/components/formulario/input-monto.tsx` — el campo
- `src/lib/money.ts` — `formatearEntradaMonto`
- `src/lib/format.ts` — `formatNumero`
- `src/components/trabajos/panel-trabajo.tsx` · `src/app/pagos/page.tsx` — pasan a usarlo
- `src/components/listado/pagina-listado.tsx` · `src/app/reportes/page.tsx` ·
  `src/app/page.tsx` · `src/app/remitos/page.tsx` — conteos con separador

**Decisiones**
- Los códigos siguen sin separador: número de OT, de remito y ficha del doctor. Son
  identificadores, no cantidades, y van en monoespaciada con ceros a la izquierda
- La edad, la cantidad de un ítem y el porcentaje del aumento tampoco se formatean: son
  números de dos o tres dígitos y el punto solo confundiría
- El valor del campo sigue siendo texto; el paso a centavos lo sigue haciendo
  `centavosDesdeTexto`, que ya aceptaba el formato con puntos

---

### [2026-10-03] Etapa E2 · Campos obligatorios y ficha con formato

**Hecho**
- Los campos obligatorios del formulario de doctor (ficha, nombre y fecha de alta) llevan
  asterisco, y al pie está la aclaración "* Campos obligatorios"
- La ficha de un doctor nuevo tiene que empezar con 100 y tener seis dígitos (100102, 100304):
  se valida al guardar, con un mensaje que muestra el formato
- Botón **Generar automático** en el alta: toma la última ficha con ese formato y suma uno.
  Si todavía no hay ninguna, arranca en 100101
- Los seeds pasaron a usar fichas 100101 a 100120, y las pruebas SQL se actualizaron
- Probado en el navegador: el botón genera 100101, una ficha `55` se rechaza con el mensaje
  del formato, y editar un doctor viejo (ficha 101) sigue guardando sin pedir renumerar

**Archivos**
- `src/components/formulario/campo.tsx` — `requerido` y `NotaCamposRequeridos`
- `src/components/doctores/panel-doctor.tsx` · `src/components/doctores/datos.ts`
- `supabase/seed.sql` · `supabase/tests/*.sql` · `docs/design-system.md` (§5C)

**Decisiones**
- El formato se valida **solo cuando la ficha cambia**: las fichas viejas, y las que traiga la
  migración de E12 desde el Denture System, se editan sin tener que renumerarlas
- La validación vive en el formulario y no como `check` en la base, justamente para no
  bloquear la importación de E12. Si se quiere la garantía en la base, es una migración más
- El generador no reserva el número: si dos personas lo piden a la vez, la segunda recibe el
  error de ficha duplicada al guardar y vuelve a generar

---

### [2026-10-03] Etapa E3 · Corregir un precio ya cargado

**Hecho**
- Cargar un precio con una fecha que ya tiene precio ahora pregunta si se corrige, mostrando
  el precio actual y el nuevo, en vez de fallar
- Al confirmar, se corrige esa fila del historial: no se duplica ni se tocan las otras fechas
- Los errores de Supabase se traducen a mensajes legibles (permisos, valor duplicado, sin
  conexión) en vez del "revisá la conexión" genérico para todo

**Archivos**
- `supabase/migrations/20261003090000_precios_corregibles.sql` — política de update en `precios_trabajo`
- `src/lib/errores.ts` — traducción de errores
- `src/components/trabajos/datos.ts` · `panel-trabajo.tsx`

**Decisiones**
- Se mantiene una sola fila por fecha de vigencia: dos precios para el mismo día no significan
  nada y romperían la pregunta "¿cuál era el precio ese día?"
- Corregir el precio de una fecha no cambia ninguna orden ya cargada, porque la orden guarda
  su propio precio congelado. Por eso es seguro permitirlo
- `precios_trabajo` pasa a tener update, pero sigue sin delete: una fila cargada con la fecha
  equivocada se corrige cargando la fecha correcta, no borrando

**Pendiente**
- Si hace falta borrar una fila de precio cargada con la fecha equivocada, hoy no se puede
  desde la app

---

### [2026-10-03] Etapa E5 · Aviso cuando la cantidad no coincide con las piezas

**Hecho**
- En cada ítem de la orden, debajo de la fila, se muestra cuántas piezas quedaron elegidas
- Si el trabajo tiene piezas sueltas o un tramo y la cantidad no coincide con esas piezas,
  aparece un aviso en `warn`: "La cantidad dice 4 y elegiste 3 piezas…"
- Probado en el navegador: 4 coronas con el tramo 2.4-2.6 muestran el aviso

**Archivos**
- `src/components/ordenes/formulario-orden.tsx`

**Decisiones**
- Es un aviso y no un error que bloquee: la regla "una pieza por unidad" vale para coronas,
  incrustaciones y puente por elemento, pero no para una prótesis completa (cantidad 1 y una
  arcada entera) ni para un modelo o una cubeta, que no llevan pieza
- No se controla nada cuando la selección es una arcada completa o cuando no hay piezas
- El aviso usa `warn` (estado, no decoración); el rojo de §5C queda para los errores que
  impiden guardar

**Pendiente**
- Para que sea un error duro habría que marcar en el catálogo qué trabajos se hacen pieza por
  pieza (una columna `por_pieza` en `trabajos`). Queda a decisión del usuario

---

### [2026-11-02] Etapa E14 · Se va el circuito de producción

Pedido de Fer: el laboratorio no usa "en proceso" ni "terminada". Marcarlas era trabajo de
carga que no cambiaba ninguna decisión. Ahora una comanda recién creada ya se puede facturar.

**Hecho**
- Una OT tiene tres estados: `ingresada` (cargada y lista para facturar), `entregada` (la
  pone `emitir_remito`) y `anulada` (la pone `anular_orden`)
- Se fueron los botones de "Pasar a en proceso", "Marcar terminada" y la vuelta atrás, del
  listado y del panel de la orden, junto con la función `cambiarEstadoOrden`
- El botón **Facturar** aparece en cuanto la orden existe, en el listado y en el panel, en
  lugar de esperar a que estuviera terminada
- Filtros del listado: Sin facturar (el que se abre por defecto), Entregadas, Anuladas,
  Todas. Se fue la vista "En curso", que ya no distinguía nada
- El tablero cambió la tarjeta "Órdenes en curso" por "Órdenes a facturar"
- `anular_remito` devuelve las OT a `ingresada`, y el trigger de campos inmutables ahora
  bloquea **cualquier** cambio de estado hecho desde la pantalla

**Archivos**
- `supabase/migrations/20261102090000_sin_circuito_de_produccion.sql` · `src/lib/tipos.ts` ·
  `src/components/ordenes/consultas.ts` · `src/app/ordenes/page.tsx` ·
  `src/components/ordenes/panel-orden.tsx` · `src/app/page.tsx` ·
  `src/components/reportes/consultas.ts` · `supabase/tests/crear-orden.sql` ·
  `supabase/tests/remitos.sql` · `CLAUDE.md` · `docs/design-system.md` · `docs/etapas.md`

**Decisiones**
- El valor en la base sigue siendo `ingresada` y la etiqueta del badge sigue diciendo
  "Ingresada": describe lo que pasó con la orden. El "a facturar" quedó donde se decide algo
  —el filtro del listado y la tarjeta del tablero—, para no renombrar un valor que está en
  índices y funciones
- Las órdenes que estuvieran en los estados viejos pasan a `ingresada`. En la base de la nube
  no había ninguna: las cuatro que hay están entregadas
- La prueba 6 de `crear-orden.sql` estaba escrita al revés de lo que ahora corresponde (daba
  por bueno que el cliente cambiara el estado); ahora verifica que esté bloqueado

**Aplicado**
- Corrida contra la base de la nube el 02/11/2026 con
  `supabase db query --linked -f supabase/migrations/20261102090000_sin_circuito_de_produccion.sql`.
  El primer intento lo frenó el entorno de la sesión por ser la base de producción; Fer lo
  autorizó y salió en el segundo
- Cinco controles en verde: el check de estado con tres valores y sin los viejos,
  `anular_remito` devolviendo las OT a `ingresada`, el trigger bloqueando cualquier cambio de
  estado, el índice de entregas mirando solo `ingresada`, y ninguna orden en `en_proceso` ni
  `terminada` (no había ninguna antes de correrla tampoco)
- Queda registrada en `supabase_migrations.schema_migrations`, así que un `db push` no la repite

**Para el usuario**
- Redeploy en Cloudflare Pages, para que la pantalla acompañe a la base

---

### [2026-11-02] Etapa E8 · Las comandas a facturar se eligen de una lista

Pedido de Fer: para armar un remito no hace falta saberse el número de OT. La lectora sigue
siendo el camino rápido, pero ahora se puede elegir con el mouse.

**Hecho**
- En Nuevo remito, arriba de la bandeja, una sección "Comandas sin facturar" con las órdenes
  cargadas que no entraron en ningún remito: OT, fecha, doctor, paciente e importe
- Un botón `+` por fila la suma a la bandeja, y "Agregar todas" suma las del doctor de una vez
- Combobox de doctor para filtrar la lista; vacío muestra las de todos, con la columna Doctor
- Cuando la bandeja ya tiene algo, el doctor queda fijo y la lista se limita a sus órdenes:
  un remito lleva órdenes de un solo doctor
- Lo que ya está en la bandeja no se vuelve a ofrecer, y al vaciarla reaparece
- El campo de escaneo sigue igual, ahora aclarando que elegir de la lista es la alternativa

**Archivos**
- `src/app/remitos/nuevo/page.tsx` · `src/components/ordenes/consultas.ts`

**Decisiones**
- La lista se arma con una consulta nueva, `listarOrdenesSinFacturar`, que trae la orden
  completa: al elegirla se agrega sin volver a pedirla al servidor, como sí hace el escaneo
  (que solo tiene el número)
- `agregarOT` (escaneo) y la lista comparten las validaciones en `agregarOrden`: duplicada y
  doctor distinto se controlan en un solo lugar
- Sin paginado: son las órdenes sin facturar de un doctor, no un listado histórico. Si el
  volumen real lo pide, se agrega

---

### [2026-11-02] Interfaz · Asteriscos en el resto de los formularios

Lo que quedó pendiente de la entrada del 23/10: ahí se marcaron los campos obligatorios de
la orden y los otros formularios quedaron sin marcar.

**Hecho**
- Pagos: Doctor, Importe y Fecha con asterisco. Medio tiene un valor por defecto y no se
  puede dejar vacío, así que no lleva
- Aumento general de precios: Porcentaje y Vigente desde
- Trabajo: Código y Título. Descripción y Precio inicial siguen siendo opcionales, y el
  precio inicial ya lo decía en su ayuda
- Precio de un trabajo: Precio y Vigente desde
- Obra social: Código y Nombre
- Los cinco formularios cierran con `<NotaCamposRequeridos />`, el mismo componente de la
  orden y de la ficha del doctor

**Archivos**
- `src/app/pagos/page.tsx` · `src/app/trabajos/precios/page.tsx` ·
  `src/components/trabajos/panel-trabajo.tsx` ·
  `src/components/obras-sociales/panel-obra-social.tsx`

**Decisiones**
- El asterisco va donde el usuario puede dejar el campo vacío y no debe. Un select con valor
  por defecto (Medio de pago, el switch de activo) no lo lleva: no hay forma de vaciarlo
- La fecha del pago no tenía validación, así que marcarla con asterisco habría sido mentira:
  se agregó el control de que no esté vacía, con el mensaje debajo del campo como el resto

---

### [2026-11-02] Etapa E7 · El cartel de "orden creada" lleva a la comanda

**Hecho**
- Al guardar una orden, el cartel verde que muestra el número de OT ahora trae el botón
  "Imprimir comanda", que abre `/ordenes/comanda?ot=N`
- Se fue el `TODO(E7)` que marcaba ese hueco desde que se armó la pantalla

**Archivos**
- `src/app/ordenes/nueva/page.tsx`

**Decisiones**
- Botón `ghost`, que es la variante de §4 para una acción dentro de una barra, y enlace de
  verdad (`render={<Link />}`) en lugar de un `router.push`: así se puede abrir en otra
  pestaña y seguir cargando órdenes
- La comanda no se imprime sola al guardar. Primero se mira en pantalla; la impresión real
  se ajusta en E13, con la impresora de 80 mm delante

---

### [2026-11-02] Etapa E14 · Un solo archivo para aplicar E14 en la base

Las dos migraciones de E14 son incómodas de aplicar a mano: la 19 usa `add column` sin
`if not exists`, así que si ya se corrió, repetirla falla y deja la 20 sin aplicar. Había
que acordarse de cuál ya estaba.

**Hecho**
- `supabase/e14-aplicar-en-el-panel.sql`: las dos migraciones juntas, reescritas para poder
  correrse de nuevo sin romper nada (columnas con `if not exists`, funciones con
  `create or replace`, y `drop function if exists` de las firmas viejas de `crear_orden`,
  `editar_orden` y `emitir_remito` para que no queden dos sobrecargas)
- Termina con `notify pgrst, 'reload schema'` y una tabla de control de ocho filas que tienen
  que decir "ok": las columnas nuevas, las firmas de las cinco funciones y que no haya
  sobrecargas duplicadas
- También marca las dos migraciones como aplicadas en `supabase_migrations.schema_migrations`,
  si esa tabla existe, para que un `supabase db push` futuro no intente repetirlas

**Archivos**
- `supabase/e14-aplicar-en-el-panel.sql` · `docs/pendientes-externos.md`

**Decisiones**
- No va en `supabase/migrations/`: no es una migración nueva, es la misma cosa en formato
  para pegar. Las migraciones quedan como están, que son el historial real
- Tampoco en `supabase/snippets/`, que está en `.gitignore`

**Aplicado**
- Se corrió contra la base de la nube el 02/11/2026, a pedido de Fer, con
  `supabase db query --linked -f supabase/e14-aplicar-en-el-panel.sql`
- La base tenía la migración 19 aplicada y la 20 no (`ordenes.motivo_anulacion` y
  `remitos.ajuste` existían, `ordenes.ajuste` no), que es exactamente el caso incómodo para
  el que se escribió el archivo
- Las ocho filas de control dieron "ok": columnas nuevas, `crear_orden` con 13 argumentos,
  `editar_orden` con 12, `emitir_remito` con 5, `anular_orden` y `ajuste_de_orden`, sin
  sobrecargas duplicadas
- Las tres órdenes que ya existían quedaron con `ajuste = 0.00` y el total sin cambios
- Las cuatro funciones responden por la API con su firma nueva, así que PostgREST recargó el
  esquema; y las cuatro rechazan al anónimo con `42501` antes de escribir nada

**Pendiente / bloqueado**
- Las funciones quedan con `execute` para `anon`, no solo para `authenticated`: las
  migraciones revocan de `public`, pero Supabase tiene default privileges que se lo dan a
  `anon` igual. No es un agujero —`es_staff()` y `es_admin()` cortan antes de tocar datos,
  se probó— pero convendría revocarlo. Viene de las migraciones originales, no de E14
- La suite `supabase/tests/ajustes.sql` sigue sin correrse: necesita una base local y Docker
  está apagado

**Para el usuario**
- Falta el redeploy en Cloudflare Pages
- Ahora que la base tiene el esquema nuevo se pueden regenerar los tipos
  (`supabase gen types typescript --linked > src/lib/database.types.ts`) y borrar el helper
  `rpcNueva` de `src/lib/supabase.ts` con los casts que lo acompañan

---

### [2026-10-23] Etapa E14 · El color se escribe, no se elige de una lista

El laboratorio trabaja con varias guías de color y no todas son Vita Classic: atar el campo
a una lista cerrada le impedía cargar lo que le dicta el odontólogo.

**Hecho**
- El campo Color del formulario de orden pasó de combobox a input de texto libre, con
  `A2, 3M2, BL3…` como ejemplo en el placeholder
- Se borró la constante `COLORES_VITA` de `src/lib/tipos.ts`: era su único uso

**Archivos**
- `src/components/ordenes/formulario-orden.tsx` · `src/lib/tipos.ts`

**Decisiones**
- Sin lista de sugerencias ni validación: el laboratorio escribe lo que necesita. La columna
  `ordenes.color` ya era `text`, así que no hubo cambios en la base

---

### [2026-10-23] Etapa E14 · Asteriscos en los campos obligatorios de la orden

**Hecho**
- Llevan asterisco en el formulario de orden: Doctor, Paciente, Fecha de la orden, Trabajo,
  Cantidad, Piezas, Arcada y, cuando hay un descuento o un plus, su importe y su motivo
- La grilla de piezas pasó a ser un `Campo` como cualquier otro: etiqueta con asterisco,
  el detalle de lo elegido como ayuda y el error debajo, en lugar del párrafo suelto
- Al pie del formulario, `<NotaCamposRequeridos />`: "* Campos obligatorios. El resto se
  puede completar después." Es el mismo componente que usa la ficha del doctor

**Archivos**
- `src/components/ordenes/formulario-orden.tsx`

**Pendiente**
- Los formularios de pagos, precios, trabajos y obras sociales todavía no marcan sus
  campos obligatorios. Quedó fuera de este pedido

---

### [2026-10-23] Etapa E14 · La cantidad sale de las piezas

Pedido de Fer: en un ítem no se carga la cantidad y las piezas por separado. O se escribe
una cantidad fija, o se eligen las piezas en el diagrama y la cantidad se deduce.

**Hecho**
- Cada trabajo de la orden tiene ahora **Se cobra por**: Cantidad, Piezas o Arcada
  - Cantidad: un número escrito, sin piezas
  - Piezas: la grilla clickeable, sin teclado, y la cantidad es el número de piezas
  - Arcada: superior, inferior o ambas, con cantidad escrita (no son piezas exactas)
- `agruparEnPartes` en `src/lib/fdi.ts`: las corridas de tres o más piezas contiguas se
  vuelven un tramo y el resto queda suelto. `3.3 3.4 3.5 3.6 3.7 4.4 4.7` → `3.3-3.7,4.4,4.7`
- Las partes se ordenan por número de pieza, no por el orden del dibujo: `3.3-3.7,4.3-4.7`
  y no `4.3-4.7,3.3-3.7`. Es como se dicta y como se lee en la comanda
- El odontograma acepta dos props nuevas: `mostrarModos` (oculta pestañas y arcada) y
  `agruparAlClickear` (clickear suma o saca una pieza y los tramos se arman solos)
- Se fue el input de texto de piezas de la fila, y con él la advertencia de cantidad que no
  coincidía: ya no puede pasar
- Probado con node sobre el módulo compilado: 11 casos de agrupado, todos pasan, incluidos
  los dos ejemplos que dio Fer

**Archivos**
- `src/lib/fdi.ts` · `src/components/odontograma/odontograma.tsx` ·
  `src/components/ordenes/formulario-orden.tsx`
- `docs/design-system.md` (§8) · `CLAUDE.md` (regla de dominio nueva)

**Decisiones**
- El umbral del tramo es tres piezas: con dos se muestran sueltas. Es lo que pidió Fer y es
  como se dicta un puente
- Un tramo puede cruzar la línea media (4.1 y 3.1 son vecinos) pero nunca mezcla arcadas ni
  permanentes con temporales
- La arcada completa sigue existiendo como tercer modo: la cantidad ahí se escribe, porque
  no son piezas exactas
- Sin cambios en la base: `orden_items.piezas` guarda el mismo texto de siempre

**Pendiente**
- Sigue sin probarse en el navegador: Docker apagado, y las dos migraciones de E14 sin aplicar

---

### [2026-10-20] Etapa E14 · El descuento es una línea, no otro precio

Devolución de Fer sobre la primera versión: el input de precio por ítem desalineaba la fila
(el texto "Catálogo: $X" empujaba el campo hacia arriba) y, sobre todo, mezclaba dos cosas
distintas: lo que vale el trabajo y lo que se acordó cobrar por esa orden.

**Hecho**
- Se fue el precio por ítem. El precio sale del catálogo, siempre, congelado a la fecha
  de la orden
- La orden tiene un **ajuste**: descuento o plus, en porcentaje o en monto fijo, con motivo
  obligatorio. Columnas nuevas `ajuste`, `ajuste_pct` y `ajuste_motivo`
- `crear_orden` y `editar_orden` reciben el ajuste y recalculan el total; el trigger de
  campos inmutables ahora también protege esas tres columnas
- El formulario muestra el desglose en vivo: Trabajos, Descuento o Plus, Total estimado
- El panel de la orden y el remito imprimen el desglose por orden: el trabajo, la línea de
  descuento o plus con su motivo, y el subtotal
- Pruebas reescritas: `supabase/tests/ajustes.sql`, 15 comprobaciones

**Archivos**
- `supabase/migrations/20261020090000_ajuste_en_la_orden.sql`
- `src/components/ordenes/formulario-orden.tsx` · `datos.ts` · `consultas.ts` ·
  `panel-orden.tsx` · `src/app/ordenes/editar/page.tsx`
- `src/components/remitos/consultas.ts` · `src/components/documentos/remito.tsx`
- `src/lib/tipos.ts` · `CLAUDE.md` · `docs/etapas.md`

**Decisiones**
- El ajuste se guarda resuelto en pesos y, si se pactó en porcentaje, también se guarda el
  porcentaje: así el ticket puede decir "descuento 10%" sin recalcular nada
- El signo lleva la intención: negativo descuenta, positivo suma. Una sola columna
- La fila del ajuste usa `items-start`, no `items-end`: un campo con error o ayuda ya no
  corre a los demás de lugar. Era el origen de lo que se veía feo
- La regla de `CLAUDE.md` volvió a "el precio sale del catálogo", con el ajuste como la
  única forma de mover plata en una orden

**Pendiente / bloqueado**
- Docker sigue apagado: ni esta migración ni la anterior se aplicaron, y las pruebas no
  corrieron
- Falta regenerar `database.types.ts` y borrar `rpcNueva` de `src/lib/supabase.ts`
- Falta probar las pantallas en el navegador

---

### [2026-10-19] Etapa E8 · El remito lleva el domicilio del doctor

**Hecho**
- El remito imprime, debajo del nombre del doctor, su domicilio con piso y departamento y
  la localidad. Es el papel que lleva el cadete al entregar
- Las consultas de remitos traen esos campos; si el doctor no tiene domicilio cargado, no
  se imprime ninguna línea vacía

**Archivos**
- `src/components/documentos/remito.tsx` · `src/components/remitos/consultas.ts`

**Decisiones**
- El domicilio va con sangría debajo del nombre, para que se lea como un bloque de entrega
  y no se confunda con los trabajos
- La comanda no cambia: es el papel que acompaña al trabajo dentro del laboratorio

**Pendiente**
- Sin probar en pantalla: Docker sigue apagado

---

### [2026-10-19] Etapa E14 · Ajustes, correcciones y acciones visibles

Nace de la devolución de Damián después de probar la aplicación desplegada: no encontraba
cómo facturar ni los botones de estado, y necesitaba poder cambiar importes.

**Hecho**
- Precio por ítem editable en la orden: el catálogo lo propone y se puede pisar con el
  precio acordado (un descuento o un plus). Si se cambia, el campo muestra el de catálogo
- `editar_orden`: cambia trabajos, cantidades, piezas, precios y datos del paciente mientras
  la orden no esté facturada. Pantalla nueva en `/ordenes/editar?ot=N`
- `anular_orden`: solo administradores, solo si la orden no entró en un remito, con motivo
- La pantalla ya no puede poner una orden en "entregada" ni "anulada" a mano: eso lo hacen
  las funciones
- `emitir_remito` acepta un descuento o un recargo con motivo; el documento lo imprime como
  subtotal, descuento y total
- **Facturar** desde el panel de la orden y desde el listado, además de la bandeja de escaneo
- Acciones visibles en cada fila del listado, con tooltip, y vuelta atrás de estado en el panel
- **Corregir remito**: lo anula (contra-asiento) y vuelve a la bandeja con las mismas OT
- Suite de pruebas nueva en `supabase/tests/ajustes.sql`, con 12 comprobaciones

**Archivos**
- `supabase/migrations/20261019090000_ajustes_y_correcciones.sql`
- `src/app/ordenes/editar/page.tsx` · `src/components/ordenes/formulario-orden.tsx` ·
  `panel-orden.tsx` · `datos.ts` · `src/app/ordenes/page.tsx`
- `src/app/remitos/nuevo/page.tsx` · `src/components/remitos/consultas.ts` ·
  `panel-remito.tsx` · `src/components/documentos/remito.tsx`
- `src/lib/supabase.ts` — `rpcNueva`, temporal
- `CLAUDE.md` y `docs/etapas.md` — la regla del precio y la etapa nueva

**Decisiones**
- El precio del catálogo pasa a ser el valor por defecto y no una imposición: si quien carga
  escribe otro, se congela ese. La regla de CLAUDE.md se actualizó para decir eso
- Corregir un remito emitido es anularlo y rehacerlo, no editarlo: es lo que el laboratorio
  ya hacía a mano y lo único que deja los saldos cerrados
- Anular órdenes queda para administradores; cambiar el estado de producción, para todos
- El descuento o recargo exige un motivo: sin eso, un número suelto en el ticket no se explica

**Pendiente / bloqueado**
- Docker estaba apagado: la migración no se aplicó y `supabase/tests/ajustes.sql` no se corrió
- Falta regenerar `database.types.ts` y borrar el ayudante `rpcNueva` de `src/lib/supabase.ts`
- Falta probar las pantallas nuevas en el navegador

---

### [2026-10-05] Etapa E0 · Modo demo: entrar sin pantalla de login

**Hecho**
- Si están cargadas `NEXT_PUBLIC_DEMO_EMAIL` y `NEXT_PUBLIC_DEMO_PASSWORD`, la app inicia
  sesión sola con esa cuenta y nadie ve la pantalla de login
- Si el ingreso automático falla, se muestra el login normal: no queda en un bucle
- La barra superior muestra un badge **Modo demo** para que no se confunda con una sesión propia
- Sin esas variables, todo sigue exactamente igual que antes

**Archivos**
- `src/components/layout/session.tsx` · `src/components/layout/topbar.tsx`

**Decisiones**
- Se hace con una cuenta real y no abriendo RLS a anónimos: los datos siguen protegidos por
  la base, y el corte es desactivar ese usuario o sacar las variables
- La contraseña de la cuenta demo queda dentro del JavaScript que descarga el navegador: es
  pública para cualquiera que tenga el link. Por eso va una cuenta hecha para eso, con rol
  `operador`, y no una cuenta de una persona

**Pendiente**
- Falta probarlo: Docker estaba apagado y la base local no respondía. Se prueba creando la
  cuenta demo en el proyecto de Supabase y cargando las dos variables

---

### [2026-10-05] Etapa E0 · El login dejaba al usuario sin habilitar en silencio

**Hecho**
- Si alguien entraba con datos correctos pero no tenía fila en `usuarios`, la pantalla de
  login se quedaba quieta, sin error y sin pasar a la aplicación: la sesión existía, pero
  el guard no redirige hasta que el usuario está habilitado
- Ahora el login muestra qué pasó, con el email de la cuenta, y ofrece salir para probar con otra

**Archivos**
- `src/app/login/page.tsx`

**Decisiones**
- El mensaje va en el login y no en un toast: es una condición permanente de esa cuenta,
  no un error pasajero
- El caso se descubrió al conectar la app al proyecto de Supabase de producción, donde el
  usuario estaba creado en Auth pero faltaba el alta en `usuarios`

---

### [2026-10-03] Etapa E9 · Un doctor dado de baja no esconde su deuda

**Hecho**
- Cuenta corriente dejaba afuera a los doctores inactivos, así que dar de baja a un doctor
  hacía desaparecer su deuda de la pantalla donde se la busca. Ahora se muestran siempre que
  su saldo no esté en cero, con la aclaración "· inactivo" al lado del nombre
- Al apagar "Doctor activo" en la ficha, si el doctor tiene saldo aparece un aviso que dice
  cuánto debe (o cuánto tiene a favor) y qué implica la baja. Es un aviso, no un bloqueo
- Probado en el navegador con un saldo de prueba, que después se borró

**Archivos**
- `src/components/cc/consultas.ts` · `src/app/cuenta-corriente/page.tsx`
- `src/components/doctores/datos.ts` — `saldoDeDoctor`
- `src/components/doctores/panel-doctor.tsx` — el aviso

**Decisiones**
- La baja sigue siendo lógica y sin bloqueos: lo que cambia es que la información no se
  esconde. Un doctor inactivo con saldo cero sí desaparece de Cuenta corriente
- Lo que la baja sigue haciendo: el doctor no aparece en los combos, así que no se le pueden
  cargar órdenes, remitos ni pagos nuevos

---

### [2026-10-03] Datos reales · El reset carga el catálogo y los doctores de verdad

**Hecho**
- `supabase/seed.sql` pasó a tener los datos reales: 64 trabajos con los códigos cortos
  asignados a partir del nombre (CMC, BAN4, FRZR25…) y 52 precios de la lista de marzo de 2026
- Los importes del papel estaban en miles: 150 se cargó como $ 150.000
- Los 66 odontólogos del listado quedaron en `supabase/seed.doctores.local.sql`, que **no se
  versiona**, y `config.toml` carga `./seed.*.local.sql` en cada `db reset`
- `supabase db reset` deja la base siempre igual: 66 doctores, 64 trabajos, 52 con precio,
  5 obras sociales. Verificado, y las cuatro suites SQL pasan sobre esa base
- Las pruebas pasaron a usar fichas y códigos que existen de verdad (100101, 100103, CMC, CZRM)
- El script de usuario local ahora también actualiza la contraseña si el usuario ya existía
- Probado en el navegador: el listado muestra los doctores reales con sus fichas 100xxx

**Archivos**
- `supabase/seed.sql` — catálogo real, sin datos personales, va a git
- `supabase/seed.doctores.local.sql` — odontólogos, fuera de git
- `supabase/config.toml` · `.gitignore` · `supabase/tests/*.sql` · `supabase/crear-usuario-local.sh`

**Decisiones**
- Los datos personales de los odontólogos no viajan en el repositorio: van en un seed aparte
  que el reset carga igual. Si se prefiere tener todo en git, se mueve el contenido a `seed.sql`
- Como el listado no trae fecha de alta, se usa la del reporte (25/02/2026) para que el reset
  sea siempre idéntico
- Las localidades quedan como en el papel: "Bariloche" y "San Carlos de Bariloche" conviven
- El piso y el departamento quedan dentro del domicilio, porque las columnas Ps y Dto del
  listado están vacías
- Los trabajos sin precio en el papel se cargan igual, sin precio: aparecen en el catálogo pero
  el sistema no deja usarlos en una orden hasta que se les cargue uno
- OPAM, Puridént y Dental Bariloche son clínicas: no se cargaron como doctores

**Pendiente**
- Falta la columna de precios que quedó cortada a la derecha de las fotos (parece otro mes)
- Las obras sociales siguen siendo las cinco de prueba: el listado en papel no trae esa columna
- Tres odontólogos anotados a mano (Iturrieta, Volpi y Painemil) no se cargaron: no tienen ficha
- Hay teléfonos y apellidos marcados con ⚠️ en la transcripción, para verificar contra el papel

---

### [2026-10-03] Fuentes · Fotos del laboratorio leídas

**Hecho**
- Se leyeron las cinco fotos de `docs/fuentes/`: la etiqueta de la impresora, dos páginas del
  listado de odontólogos y dos de la lista de precios
- **La impresora ya está**: 3nStar RPT005, papel de **80 mm**, 200 mm/s, RS232 + USB, ESC/POS
  y cajón de dinero. El sistema ya estaba configurado en 80 mm, así que no hubo que cambiar nada
- La transcripción del listado de odontólogos (67 fichas, de 100089 a 100308) quedó en
  `docs/fuentes/transcripcion-odontologos.md`
- La transcripción de la lista de precios de marzo de 2026 quedó en
  `docs/fuentes/transcripcion-precios.md`
- El listado confirma el formato de ficha: todas son 100xxx, igual que la regla que se cargó
  en el formulario de doctores

**Archivos**
- `docs/fuentes/transcripcion-odontologos.md` · `transcripcion-precios.md` — fuera de git
- `docs/pendientes-externos.md` — la impresora pasa de bloqueante a resuelta, con sus datos
- `docs/etapas.md` — E13 ya solo espera la lectora de códigos
- `src/lib/impresion.ts` — el comentario deja de decir que falta saber el modelo

**Decisiones**
- Las transcripciones viven en `docs/fuentes/`, que está fuera de git, porque tienen nombres,
  domicilios y teléfonos de gente real
- No se cargó todavía nada en los seeds: las dos listas están incompletas y los importes
  escritos a mano necesitan confirmación

**Pendiente / bloqueado**
- Falta la parte del listado entre la H y la K (al menos Iturrieta, que figura a mano)
- De la lista de precios faltan las letras D a M, la columna de la derecha que quedó cortada
  y lo que siga después de "Teflón"
- Hay que confirmar si los precios están en miles de pesos
- Los trabajos del papel no tienen código corto y el sistema necesita uno por trabajo
- Sigue faltando la lectora de códigos de barras para cerrar E13

---

### [2026-10-03] Etapa E4 · Sueltas y tramos combinados

**Hecho**
- Una selección ahora puede tener piezas sueltas y tramos a la vez: `1.1,2.4-2.6`
- El campo acepta cualquier orden y con o sin espacios (`2.4-2.6, 1.1`), y lo deja ordenado
  como se ve en la boca
- En la grilla, elegir un tramo se suma a lo que ya estaba; clickear una pieza que está
  dentro de un tramo saca ese tramo entero
- Cambiar de modo (sueltas ↔ tramo) ya no borra lo elegido
- 47 casos de prueba, incluidos los valores viejos: `1.8,2.4` y `2.4-2.6` se siguen leyendo igual
- Probado en el navegador: `2.4-2.6, 1.1` queda `1.1, 2.4-2.6` con cuatro piezas resaltadas,
  y agregando el tramo 4.4-4.6 con el mouse queda `1.1,2.4-2.6,4.4-4.6`

**Archivos**
- `src/lib/fdi.ts` — el valor pasa a ser una lista de partes (pieza o tramo)
- `src/components/odontograma/odontograma.tsx` — el modo es de edición, no del valor
- `src/components/ordenes/formulario-orden.tsx` — el conteo de piezas usa las partes
- `CLAUDE.md` y `docs/etapas.md` — la regla de dominio dice que se pueden combinar

**Decisiones**
- El formato guardado no cambió para los valores que ya existían: `1.8,2.4` ahora se lee como
  dos partes sueltas y `2.4-2.6` como un tramo, sin migrar nada
- Las puntas de un tramo se guardan ordenadas por número de pieza ("4.5-4.7"), que es como se
  dicta, aunque en la arcada inferior el dibujo vaya al revés (4.8 → 4.1)
- Una pieza suelta que queda adentro de un tramo se descarta: la selección no repite piezas
- La arcada completa sigue siendo excluyente: ya incluye todas las piezas de esa arcada

---

### [2026-10-03] Etapa E4 · Un solo campo de piezas por ítem

**Hecho**
- Al desplegar el odontograma dentro de una orden ya no aparece un segundo campo de piezas:
  queda el de la fila, y abajo solo los modos, la grilla y la casilla de temporales
- El componente tiene una prop `mostrarCampo` para eso; en la página de prueba y en cualquier
  uso suelto sigue trayendo su propio campo
- Probado en el navegador: se tipea `2.4-2.6` en la fila, se despliega la grilla y quedan
  resaltadas 24, 25 y 26, con un único campo de texto

**Archivos**
- `src/components/odontograma/odontograma.tsx` · `src/components/ordenes/formulario-orden.tsx`

**Decisiones**
- Era un error de armado, no una función: el campo compacto de la fila y el odontograma
  completo escriben el mismo valor, así que se veían dos campos iguales uno encima del otro
- Se dejó el campo en la fila (y no el del odontograma) para que no cambie de lugar al
  desplegar y el foco del teclado quede siempre en el mismo sitio

---

### [2026-10-03] Design system · La ficha del doctor usa monoespaciada

**Hecho**
- §2 suma la ficha del doctor a la lista de lo que va en `--font-mono`, que ya era lo que
  hacía el código en el formulario, los listados de doctores y cuenta corriente, el panel
  del doctor y el ranking del tablero

**Decisiones**
- La ficha es un identificador que se lee y se dicta, igual que la OT y el remito: el cero
  con punto de IBM Plex Mono evita confundirlo con la letra O, y las columnas de códigos
  quedan alineadas entre sí

---

### [2026-11-03] Etapa E9 · El pago se descuenta del total, no de cada trabajo

Pedido de Fer: elegir a qué remito se imputa un pago dejaba trabajos "a medio pagar", y el
laboratorio no trabaja así. El pago baja la deuda total del doctor.

**Hecho**
- En Pagos se fue la casilla "Elegir a mano a qué remitos se aplica" y la tabla de deudas
  con su columna Pendiente
- En su lugar, en Pagos y en el detalle de Cuenta corriente, la sección **Trabajos del mes**:
  las órdenes entregadas al doctor en el mes en curso (fecha, remito, OT, paciente,
  trabajos) con su **importe completo**, y debajo "Facturado este mes" y la deuda total
  (o el saldo a favor)
- `deudasPendientes` y el parámetro `deudaIds` de `registrarPago` se borraron del front

**Archivos**
- `src/components/cc/consultas.ts` — `trabajosDelMes`, `registrarPago` sin imputación manual
- `src/components/cc/tabla-trabajos-del-mes.tsx` — la tabla compartida
- `src/app/pagos/page.tsx` · `src/app/cuenta-corriente/page.tsx`
- `CLAUDE.md` — regla de dominio de los pagos

**Decisiones**
- La función `registrar_pago` no se tocó: por dentro sigue imputando de lo más viejo a lo
  más nuevo, que es lo que alimenta las columnas 0-30 / 31-60 / 61-90 / +90 del listado de
  cuentas. Lo que se fue es la imputación elegida a mano y el "pendiente" por trabajo en
  pantalla. El parámetro `p_deuda_ids` queda en la base sin uso
- "Trabajos del mes" lista lo **entregado** (con remito no anulado), que es lo que entra en
  la cuenta corriente. Una orden cargada sin facturar todavía no es deuda
- El cierre del mes no necesitó cambios: `cerrar_periodo` ya congela, por doctor, el saldo
  anterior, lo facturado, lo pagado y el saldo final. Nunca guardó deudas por trabajo

---

### [2026-11-03] Etapa E14 · El precio se modifica por trabajo, no sobre el total

Pedido de Fer: el descuento o plus sobre el total de la orden se va. Cada trabajo arranca
con su precio de catálogo × cantidad y sobre ese subtotal se puede escribir el precio final,
o sumar o restar un porcentaje o un monto fijo. El motivo es opcional.

**Hecho**
- Migración `20261103090000_ajuste_por_trabajo.sql`: `orden_items` suma `ajuste_tipo`
  (`precio` · `porcentaje` · `monto`), `ajuste_valor`, `ajuste`, `ajuste_motivo` y la
  columna generada `importe` (subtotal + ajuste, nunca negativa). `subtotal` sigue siendo el
  de catálogo, así el ítem guarda cuánto valía y cuánto se cobró
- `crear_orden` y `editar_orden` vuelven a la firma sin ajuste de la orden: la modificación
  viaja dentro de cada ítem. Las dos usan `cargar_items_de_orden`, que congela el precio y
  resuelve la modificación en un solo lugar (no se puede llamar desde la API)
- Formulario de orden: el subtotal de cada trabajo es un botón; al clickearlo se abre
  "Modificar precio" con **Precio final** ya cargado con el subtotal, y se puede cambiar a
  Descuento o Plus en % o en $. Debajo del importe queda "catálogo $ X" cuando difieren.
  El pie muestra Precio de catálogo, Modificaciones y Total estimado
- Panel de la orden: cada ítem muestra lo que se cobra y, si se modificó, el subtotal de
  catálogo, cómo se modificó y el motivo
- Liquidación y reportes suman lo cobrado (`importe`), no el catálogo
- Pruebas 1 a 7 de `supabase/tests/ajustes.sql` reescritas para la modificación por ítem

**Archivos**
- `supabase/migrations/20261103090000_ajuste_por_trabajo.sql`
- `src/components/ordenes/formulario-orden.tsx` · `datos.ts` · `consultas.ts` · `panel-orden.tsx`
- `src/app/ordenes/nueva/page.tsx` · `src/app/ordenes/editar/page.tsx`
- `src/components/liquidaciones/consultas.ts` · `src/components/reportes/consultas.ts`
- `src/lib/tipos.ts` · `supabase/tests/ajustes.sql` · `CLAUDE.md` · `docs/etapas.md`

**Decisiones**
- Las columnas de ajuste de `ordenes` se quedan: las órdenes ya facturadas con un ajuste
  sobre el total lo siguen mostrando en el panel y en el remito. Las nuevas lo dejan en cero
- Si se edita una orden abierta que tenía ajuste sobre el total, el formulario avisa que al
  guardar se quita y que, si corresponde, se cargue en el trabajo. Pasarlo solo a un
  trabajo habría sido adivinar a cuál correspondía
- El precio final queda fijo aunque después cambie la cantidad: es "esto se cobra por este
  trabajo". El porcentaje y el monto sí acompañan a la cantidad
- El descuento o recargo **del remito** no cambió: sigue sobre el total y con motivo
  obligatorio
- El remito impreso no detalla la modificación de cada trabajo: muestra el importe de cada
  OT, que ya la incluye. El detalle está en el panel de la orden

**Pendiente / bloqueado**
- La migración **no está aplicada** en la base: hasta que se aplique, guardar una orden falla
- `supabase/tests/ajustes.sql` no se corrió: Docker estaba apagado
- Falta regenerar `database.types.ts`; mientras tanto `rpcNueva` sigue haciendo falta
- No se probó en el navegador: sin la migración no se puede guardar una orden

**Para el usuario**
- Aplicar la migración (pedirlo y se corre con `supabase db query --linked -f …`)
- Redeploy en Cloudflare Pages después de aplicarla, no antes

---

### [2026-11-03] Etapa E3 · El código del trabajo se arma solo

**Hecho**
- Al crear un trabajo, el Título va primero y el Código se completa solo a partir de él: la
  inicial de cada palabra con los números tal cual ("Corona ZR monolítica" → `CZM`,
  "Bandeja s/ 4 implantes" → `B4I`); una sola palabra da sus cuatro primeras letras
- Antes de proponerlo se mira en la base que no esté usado; si lo está, se le agrega un
  número (`CZM2`, `CZM3`…)
- El campo se puede cambiar a mano, y en cuanto se toca deja de proponerse

**Archivos**
- `src/components/trabajos/datos.ts` — `codigoDesdeTitulo`, `codigoLibre`
- `src/components/trabajos/panel-trabajo.tsx`

**Decisiones**
- Se descartan las palabras de relleno ("de", "con", "s/", "p/"…) para que el código se
  parezca a los que ya tiene el catálogo
- Si dos personas crean a la vez un trabajo con el mismo código, la restricción única de la
  tabla lo frena y el error aparece debajo del campo, como antes

---

### [2026-11-03] Etapa E5 · El combo de trabajos carga de a tandas

**Hecho**
- Nueva y Editar orden ya no precargan el catálogo entero de trabajos
- El combo de trabajo trae 20, y al llegar al final de la lista (con la rueda o con las
  flechas) trae los 20 siguientes, y así
- Busca en la base al tipear **dos** letras, por título o código, sin que importen los
  acentos ("protesis" encuentra "Prótesis")
- Cada opción muestra el código y el precio vigente; los trabajos sin precio aparecen pero
  no se pueden elegir

**Archivos**
- `src/components/ordenes/combobox-trabajo.tsx` — el combo nuevo
- `src/components/trabajos/datos.ts` — `buscarTrabajosParaOrden`
- `src/lib/texto.ts` — `patronSinAcentos`, para buscar con `imatch`
- `docs/design-system.md` — §6, cómo se comporta el combo de trabajo

**Decisiones**
- Se pide una fila de más por tanda para saber si hay otra, sin contar toda la tabla
- El combo de doctor sigue igual (precargado, filtra a las tres letras): el pedido era el
  de trabajos
- Al editar una orden, el título y el precio de cada ítem salen de la propia orden, así que
  no hace falta pedir el catálogo para mostrarla

---

### [2026-11-03] Datos · "Modelo impreso" y "Envío" en el catálogo

**Hecho**
- Dos trabajos nuevos: **Modelo impreso** (`MODI`) y **Envío** (`ENV`), en el seed y en la
  migración del 03/11 (se insertan solo si no hay uno con ese código o título)
- Envío arranca con precio $ 0: el importe de cada envío se escribe en la orden con
  "Modificar precio" → Precio final

**Archivos**
- `supabase/seed.sql` · `supabase/migrations/20261103090000_ajuste_por_trabajo.sql` ·
  `docs/pendientes-externos.md`

**Pendiente / bloqueado**
- Falta el precio del Modelo impreso: sin precio no se puede usar en una orden. Se carga
  desde Trabajos cuando se sepa

---

### [2026-11-04] Datos · Página que faltaba de la lista de precios, y migraciones aplicadas

**Hecho**
- Se transcribió la hoja del medio de la lista de precios (de "Corona ZR UEC/Ang" a "Núcleo
  disilicato/zirconio"), que no estaba en las fotos anteriores. Se renombró a
  `docs/fuentes/precios-3.jpeg`
- 34 trabajos nuevos con sus precios de "Marzo 26" (vigentes desde 01/03/2026); los
  renglones con guion quedan sin precio, como el resto. "Muñón epoxi" está tachado y no se
  cargó
- Modelo impreso: $ 25.000. En la nube ya estaba cargado a mano como `MOD`, así que el código
  quedó `MOD` en todos lados (antes decía `MODI`)
- "Diferencia error facturación" y "Diferencia piezas" arrancan en $ 0, como Envío: el
  importe se escribe en la orden
- Se aplicaron en la nube las migraciones `20261103090000_ajuste_por_trabajo.sql` y
  `20261104090000_catalogo_pagina_c_n.sql` (con permiso del usuario). Prueba en una
  transacción deshecha: `crear_orden` con precio final, envío y descuento por porcentaje
  dio el total esperado; la numeración de OT quedó donde estaba
- Se regeneró `src/lib/database.types.ts`. `tsc` y `npm run build` pasan

**Archivos**
- `supabase/migrations/20261104090000_catalogo_pagina_c_n.sql` (nuevo) ·
  `supabase/migrations/20261103090000_ajuste_por_trabajo.sql` · `supabase/seed.sql` ·
  `src/lib/database.types.ts` · `docs/fuentes/transcripcion-precios.md` ·
  `docs/pendientes-externos.md`

**Decisiones**
- La página nueva, Envío y Modelo impreso se cargan solo desde las migraciones, no desde el
  seed: las migraciones corren antes y el seed chocaría con los mismos códigos
- La columna cortada en las fotos anteriores resultó ser una lista anterior a marzo: no se
  cargó como historial

**Pendiente / bloqueado**
- Confirmar Guía quirúrgica (se lee 138, la columna anterior dice 45) y Maryland Zr (275,
  anotado a mano)
- Redeploy en Cloudflare Pages y prueba en el navegador

---

### [2026-11-13] E9 · Pagos en dólares

**Hecho**
- Al registrar un pago se elige **Pagó en: Pesos / Dólares**. El importe se escribe siempre
  en pesos (es lo que baja de la deuda); si fue en dólares, la **Referencia** pasa a ser
  obligatoria y lleva la cotización a la que se tomó el dólar
- "Últimos pagos" muestra la columna "Pagó en"; en el libro mayor el pago dice "· en dólares"
- `movimientos_cc` suma la columna `moneda` (`pesos` por defecto, `dolares` solo en pagos).
  Los asientos existentes no se tocan: quedan en pesos por el valor por defecto
- `registrar_pago` recibe `p_moneda` y rechaza un pago en dólares sin referencia
- Tests 7 a 9 en `supabase/tests/pagos.sql`

**Archivos**
- `supabase/migrations/20261113090000_pago_en_dolares.sql` (nuevo) · `supabase/tests/pagos.sql`
- `src/lib/tipos.ts` · `src/components/cc/consultas.ts` · `src/app/pagos/page.tsx` ·
  `src/app/cuenta-corriente/page.tsx` · `CLAUDE.md`

**Decisiones**
- La cotización no es un campo aparte ni se hace cuenta con ella: va como texto en la
  referencia, como pidió el usuario. Saldos, antigüedad, cierre y reportes siguen en pesos
  sin cambios
- El front manda `p_moneda` solo cuando es en dólares, así los pagos en pesos siguen
  andando aunque la migración no esté aplicada

**Pendiente / bloqueado**
- Redeploy en Cloudflare Pages
- Los tests SQL no se corrieron (Docker apagado)

**Aplicado** (con permiso del usuario): migración corrida en la nube, los 13 asientos
existentes quedaron en pesos. Prueba en una transacción deshecha: un pago en dólares con
referencia se guarda en pesos con `moneda = dolares`, y sin referencia se rechaza.
`database.types.ts` regenerado; `tsc` y `npm run build` pasan.

---

### [2026-11-13] Datos · Limpieza de los registros de prueba en la nube

**Hecho**
- A pedido del usuario se borraron de la base de la nube todos los registros de prueba:
  órdenes (8) con sus ítems, remitos (9) con sus líneas, movimientos de cuenta corriente (13)
  con sus imputaciones, y el cierre de noviembre de 2026 (que se había cerrado el 03/11, a
  mitad de mes, y trababa remitos y pagos con fecha de noviembre)
- Se hizo con `TRUNCATE ... RESTART IDENTITY` en una sola transacción: no dispara los
  triggers por fila que protegen el libro mayor y las órdenes, y no se tocó ninguna función
- Los números de OT y de remito vuelven a empezar en 1
- Se conservan doctores (66), obras sociales (5), trabajos (100), precios (82) y usuarios
- Prueba en una transacción deshecha: orden → remito → pago en dólares con fecha de hoy
  funcionan; no quedó nada guardado y los contadores siguen en 1

**Pendiente / bloqueado**
- `cerrar_periodo` todavía deja cerrar el mes en curso y no hay forma de reabrir un período
  desde la app (propuesto, no hecho)
- Si hay que seguir la numeración del sistema viejo, falta el número de OT y de remito en
  el que quedó (ya figura en `docs/pendientes-externos.md`)

---

### [2026-11-16] Comanda · El código de barras lleva solo el número de orden

**Hecho**
- La comanda codificaba `OT-0000002`. La lectora se comporta como un teclado y, con la
  distribución en español, el `-` llega como `'` (`OT'0000002`), así que la búsqueda por
  número de orden no lo encontraba
- `codigoDeBarrasDeOT` (`src/lib/impresion.ts`) ahora devuelve solo el número formateado
  (`0000002`); se quitó `PREFIJO_OT`
- `interpretarEscaneo` (`src/lib/scanner.ts`) sigue aceptando las comandas ya impresas:
  `OT` + cualquier separador + número (`OT-…`, `OT'…`) se toma como esa OT
- `tsc` pasa

**Pendiente / bloqueado**
- Probar con la lectora real que una comanda nueva se encuentra al escanearla en la búsqueda

---

### [2026-11-16] UI · Opción resaltada más visible en select y combobox

**Hecho**
- La encargada del laboratorio no distinguía la opción resaltada (mouse o flechas) en los
  desplegables: el fondo `accent-soft` era demasiado suave
- `SelectItem` (`src/components/ui/select.tsx`) y `CommandItem` / `CommandShortcut`
  (`src/components/ui/command.tsx`) ahora usan fondo `accent` con texto `accent-ink`, el
  mismo par que el ítem activo del sidebar. No se agregó ningún color nuevo
- El texto secundario dentro de la opción (por ejemplo el código del trabajo) también pasa
  a `accent-ink` mientras está resaltada, para que no quede gris sobre el teal
- Documentado en `docs/design-system.md` (§ accesibilidad)

**Pendiente / bloqueado**
- Que la encargada confirme que ahora se distingue bien
- Los menús `dropdown-menu` siguen con `accent-soft`: no son selects y no se tocaron

---

### [2026-11-16] Remitos · Un remito por comanda, impresos seguidos

**Hecho**
- Regla nueva pedida por el usuario: comandas distintas se tratan por separado. Al emitir
  con varias comandas en la bandeja sale **un remito por OT** (su número, su asiento y su
  ticket), en el orden de la bandeja
- La bandeja ya no se limita a un doctor: se pueden mezclar comandas de doctores distintos
  y cada remito queda a nombre del doctor de su comanda. La bandeja muestra la columna Doctor
- Se sacó el descuento o recargo del remito: los ajustes van en cada trabajo de la orden.
  Los remitos viejos que lo tienen lo siguen mostrando en el ticket
- `/remitos/documento` acepta `?remitos=12,13,14` (y sigue aceptando `?remito=12`): muestra
  todos los tickets y los imprime en una sola impresión, con un corte de página entre uno
  y otro (sin hoja en blanco al final), como las liquidaciones
- Cada emisión es su propia transacción (`emitir_remito` con una OT). Si una falla a mitad,
  las ya emitidas quedan hechas y salen de la bandeja, y el aviso dice cuáles se emitieron
- El placeholder del campo de escaneo pasa a `0000003` (el código de barras ya no lleva `OT-`)
- `CLAUDE.md` actualizado: "un remito por comanda" y ajustes solo por trabajo
- `tsc` pasa

**Pendiente / bloqueado**
- Probar en la impresora térmica que cada remito sale cortado en su propio ticket
- `docs/etapas.md` (E8 y E10) sigue describiendo la regla vieja como plan histórico; no se tocó
- `emitir_remito` sigue aceptando ajuste y varias OT; la pantalla ya no los usa

---

### [2026-11-16] Documentos · Logo y contacto del laboratorio en remito y liquidación

**Hecho**
- Logo del laboratorio en `public/logo-scaiano.png` (la imagen que pasó el usuario, recortada
  al contenido para que no gaste papel en el ticket)
- Remito: logo arriba a todo el ancho del ticket y, debajo, teléfono y mail centrados
- Liquidación: logo arriba a la izquierda (70 mm) y teléfono y mail a la derecha, con una
  línea que separa el membrete del resto
- Logo, teléfono y mail viven en `src/lib/impresion.ts`: se cambian en un solo lugar
- `tsc` pasa

**Pendiente / bloqueado**
- El mail se escribió como `laboratorioscaianodigital@gmail.com` (el pedido venía sin `@`):
  confirmar con el usuario
- Ver cómo sale el logo en la térmica: imprime en blanco y negro, el celeste sale gris

---

### [2026-11-16] Remitos · Cuenta corriente reducida en el ticket

**Hecho**
- El bloque "CUENTA CORRIENTE" del remito muestra solo saldo anterior, pagos del mes, este
  ticket y saldo total. Se quitaron fact/mes, saldo cta cte y OT entregadas
  (`src/components/documentos/remito.tsx`). El cálculo (`resumenDeCuenta`) no cambió
- `tsc` pasa

**Pendiente / bloqueado**
- Con los renglones que quedan, la cuenta no cierra a la vista cuando el doctor ya tuvo
  remitos en el mes: "saldo anterior" es el saldo al cierre del mes pasado y lo facturado
  en el mes ya no aparece. Consultado al usuario si "saldo anterior" debe incluir lo
  facturado en el mes

---

### [2026-11-16] Remitos · El bloque de cuenta corriente cierra a la vista

**Hecho**
- "Saldo anterior" del remito pasa a ser el cierre del mes pasado **más lo facturado en el
  mes en otros remitos**. Así siempre se cumple: saldo anterior − pagos del mes + este
  ticket = saldo total (antes, desde el segundo remito del mes, faltaba lo facturado)
- `resumenDeCuenta` (`src/components/remitos/consultas.ts`) devuelve solo los cuatro valores
  que imprime el ticket; se sacaron `facturadoMes` y `saldoCuenta` del tipo
- El saldo total no cambia: es el mismo número que antes
- Resuelve el pendiente de la entrada anterior. `tsc` pasa

---

### [2026-11-16] Liquidaciones · Sin la URL del programa al imprimir

**Hecho**
- La URL al pie de la hoja (y la fecha y el título arriba) los agrega el navegador en el
  margen de la página. La liquidación ahora usa `@page { margin: 0 10mm }`: sin margen arriba
  y abajo el navegador no los imprime
- El margen de 10 mm arriba y abajo pasa a ser padding de la liquidación, con
  `box-decoration-break: clone` para que se repita en cada hoja si ocupa más de una
- `tsc` pasa

**Pendiente / bloqueado**
- Probar la impresión en el navegador del laboratorio. Si igual aparece la URL, se saca
  destildando "Encabezados y pies de página" en el diálogo de impresión
- El remito no se tocó (no se pidió)

---

### [2026-11-16] Sesión · Vence al mes

**Hecho**
- La sesión dura 30 días desde que se inició en ese navegador; después se cierra sola y se
  vuelve a pedir la contraseña (`src/components/layout/session.tsx`)
- Supabase renueva la sesión sin límite y ponerle uno desde el panel es del plan pago, así
  que el plazo lo controla la app: anota el inicio en `localStorage` (`lab:inicio-sesion`),
  lo borra al cerrar sesión y lo revisa al abrir la app y en cada renovación del token (cada hora)
- Las sesiones que ya estaban abiertas empiezan a contar desde hoy
- Es comodidad, no seguridad: la protección sigue siendo la contraseña y RLS
- `CLAUDE.md`: el hosting pasa a figurar como Vercel
- `tsc` pasa

**Decisiones**
- El usuario propuso guardar las credenciales en variables de entorno de Vercel sin
  `NEXT_PUBLIC_`. No sirve: el sitio es estático (`output: 'export'`) y esas variables solo
  llegan a código de servidor, que no hay; y si la app entrara sola, cualquiera con el link
  entraría. Las credenciales van en Supabase Auth y se escriben en el login

**Pendiente / bloqueado**
- Crear el usuario del laboratorio en Supabase (Authentication → Add user) y su fila en `usuarios`
- Borrar `NEXT_PUBLIC_DEMO_EMAIL` y `NEXT_PUBLIC_DEMO_PASSWORD` en Vercel y volver a desplegar
- Probar en el navegador

---

### [2026-11-16] Usuarios · Script para dar de alta al laboratorio y borrar los de prueba

**Hecho**
- Diagnóstico del "Database error" al borrar un usuario de prueba desde el panel: al borrarlo
  de Auth se borra su fila en `usuarios` (cascade), pero `precios_trabajo`, `ordenes`,
  `remitos`, `periodos` y `movimientos_cc` lo referencian (`creado_por`, `anulado_por`,
  `cerrado_por`) sin `on delete`, así que la base frena el borrado
- `supabase/snippets/usuarios-alta-y-baja.sql`, para pegar en el SQL Editor paso por paso:
  1. lista los usuarios y cuántos registros tiene cada uno
  2. habilita en `usuarios` al usuario del laboratorio (`laboratorioscaianodigital@gmail.com`, rol `admin`)
  3. desvincula los registros del usuario de prueba (quedan sin autor, no se borran) y lo
     borra de Auth. Si tiene asientos en `movimientos_cc` no lo borra (el libro mayor no se
     toca): lo desactiva
- No se corrió nada contra la base: lo corre el usuario desde el panel

**Pendiente / bloqueado**
- Que el usuario corra el script y confirme

---

### [2026-11-17] Usuarios · Laboratorio habilitado, usuario de prueba desactivado

**Hecho** (en la base de la nube, a pedido del usuario, con `supabase db query --linked`)
- `laboratorioscaianodigital@gmail.com` habilitado en `usuarios`: "Laboratorio Scaiano", rol `admin`, activo
- `prueba@gmail.com` **no se pudo borrar**: tiene 7 asientos en `movimientos_cc` (además de
  4 órdenes y 5 remitos), y el libro mayor no se toca. El script lo desactivó
  (`usuarios.activo = false`): puede iniciar sesión pero queda "sin habilitar" y RLS no le
  muestra nada
- Verificado con el paso 1 del script después de correrlo

**Pendiente / bloqueado**
- Para que `prueba@gmail.com` ni siquiera pueda iniciar sesión: bloquearlo en el panel o
  cambiarle la contraseña
- Esos 7 asientos, 4 órdenes y 5 remitos son posteriores a la limpieza del 13/11: confirmar
  si son de prueba. Si lo son, se corrigen anulando (contra-asiento), no borrando

---

### [2026-11-17] Datos · Segunda limpieza de prueba y baja de `prueba@gmail.com`

**Hecho** (en la base de la nube, a pedido del usuario: "son todos de prueba")
- Antes de borrar se verificó que todo lo que había era de `prueba@gmail.com`: 4 órdenes
  (8 ítems), 5 remitos (6 líneas), 7 asientos, 2 imputaciones, ningún período
- `TRUNCATE ... RESTART IDENTITY` en una sola transacción sobre `imputaciones`,
  `movimientos_cc`, `remito_lineas`, `orden_items`, `ordenes`, `remitos`, `periodo_saldos`
  y `periodos`, igual que la limpieza del 13/11
- En la misma transacción se borró `prueba@gmail.com` de Auth (y por cascade de `usuarios`)
- `ordenes_numero_seq` y `remitos_numero_seq` no son de identidad y no se reinician con
  `RESTART IDENTITY`: se reiniciaron con `setval(..., 1, false)`. La próxima OT es la 1 y el
  próximo remito el 1
- Se conservan doctores (66), obras sociales (5), trabajos (100), precios (82)
- Queda un solo usuario: `laboratorioscaianodigital@gmail.com`, admin, activo. Verificado

**Pendiente / bloqueado**
- Si hay que seguir la numeración del sistema viejo, falta el número de OT y de remito en
  el que quedó (ya figura en `docs/pendientes-externos.md`)

---

### [2026-11-17] Cuenta corriente · La antigüedad de la deuda coincide con el saldo después de anular

**Hecho**
- Error: en Cuenta corriente, la columna 0-30 no coincidía con el saldo aunque no hubiera
  pagos. Causa: `anular_remito` creaba el contra-asiento pero no lo imputaba contra el
  remito anulado. El saldo daba bien (los dos asientos se cancelan), pero el remito anulado
  seguía en `v_deudas_pendientes` (y en la antigüedad), y la nota de crédito quedaba como
  crédito suelto que se aplicaba solo al próximo remito. Además, los pagos que se liberaban
  al anular no se volvían a aplicar hasta el próximo remito o pago
- Migración `20261117090000_anular_remito_cancela_la_deuda.sql`: `anular_remito` ahora imputa
  el contra-asiento contra el remito anulado y aplica los créditos liberados a las deudas
  pendientes del doctor, de la más vieja a la más nueva. No se edita ni se borra ningún
  asiento: solo cambian imputaciones, como ya hacía la función
- Test nuevo `supabase/tests/antiguedad.sql` (SQL plano): en cada paso verifica que deuda
  pendiente − crédito disponible = saldo, que no queden deuda y crédito suelto a la vez y
  que la antigüedad sume lo mismo que la deuda pendiente. Casos: anular un remito pagado,
  reemitir después de anular, anular sin reemplazo y anular todo

**Aplicado** (en la nube, a pedido del usuario)
- Con la función vieja el test falló: "quedó deuda 450000.00 y crédito suelto 600000.00 a la vez"
- Con la migración, dentro de una transacción deshecha, pasó; después se aplicó de verdad y se
  registró en `supabase_migrations.schema_migrations`; el test vuelve a pasar contra la nube
- No hacía falta corregir datos: la base se había limpiado hoy

**Pendiente / bloqueado**
- Los tests locales no se corrieron (Docker apagado)
- `schema_migrations` de la nube no tiene registradas `20261103090000`, `20261104090000` ni
  `20261113090000`, aunque esos cambios están aplicados. Un `supabase db push` intentaría
  repetirlas: registrarlas a mano antes de usar `db push`

---

### [2026-11-20] Layout · Logo en el sidebar e ícono de pestaña

**Hecho**
- Dos versiones del logo para el sidebar, que es oscuro en los dos temas, generadas a partir
  de `public/logo-scaiano.png`, sin colores nuevos: fondo transparente, el celeste de la
  marca tal cual y el azul marino pasado a `sidebar-ink` (sobre el fondo oscuro no se veía)
  - `public/logo-scaiano-sidebar.png`: logo completo, en el sidebar abierto (≥1024px)
  - `public/isotipo-scaiano-sidebar.png`: solo el diente, en el sidebar colapsado
- `src/components/layout/sidebar.tsx`: el texto "Laboratorio Scaiano" del encabezado pasa a
  ser el logo, que sigue llevando al inicio
- Ícono de pestaña: `src/app/icon.png` (el diente con sus colores originales, 512×512,
  transparente). Se borró `src/app/favicon.ico`, que era el ícono por defecto de Next
- `tsc` y `npm run build` pasan; el export trae `<link rel="icon" href="/icon.png…">`

**Pendiente / bloqueado**
- Verlo en el navegador. A 16px el diente se ve chico y las líneas finas se pierden
- `docs/design-system.md` no documenta el logo: agregarlo si se aprueba cómo quedó

---

### [2026-12-05] Inicio y Liquidaciones · Clave para ver la facturación

**Hecho**
- Inicio (facturación del mes) y Liquidaciones piden una clave aparte del login. Hasta
  ingresarla no se consulta nada; una vez abierta, queda abierta en esa pestaña
  (`sessionStorage`) y sirve para las dos páginas
- Migración `20261205090000_clave_reservada.sql`: tabla `clave_reservada` (una fila, solo el
  hash bcrypt de pgcrypto, RLS activa sin políticas), `verificar_clave_reservada(clave)`
  para usuarios habilitados y `fijar_clave_reservada(clave)`, que solo se puede llamar desde
  el panel. La clave no viaja en el JavaScript
- `src/components/layout/clave-reservada.tsx`: el formulario, con el mismo armado que el login.
  Las dos páginas quedan envueltas en `<ClaveReservada>`
- Ayudante para el panel: `supabase/snippets/clave-reservada.sql`
- `tsc` y `npm run build` pasan

**Pendiente / bloqueado**
- Aplicar la migración en la nube y fijar la clave con el snippet. Hasta entonces las dos
  páginas muestran "No se pudo verificar la clave"
- Regenerar `database.types.ts` y pasar la llamada de `rpcNueva` a `rpc`
- Es una cortina, no RLS: un usuario habilitado puede leer esos datos por la API. Reportes
  también muestra lo facturado y no tiene clave

---

### [2026-12-05] Inicio y Liquidaciones · La clave se pide en cada entrada

**Hecho**
- A pedido del usuario, la clave de Inicio y Liquidaciones ya no queda recordada en la
  pestaña: se pide cada vez que se entra a una de las dos páginas (al recargar, o al ir a
  otra pantalla y volver), aunque se haya ingresado hace un momento
- `src/components/layout/clave-reservada.tsx`: se sacó el `sessionStorage`; lo abierto vive
  solo mientras la página está en pantalla
- `tsc` y `npm run build` pasan

---

### [2026-12-05] Liquidaciones · Doctor y saldo final en negrita

**Hecho**
- En la liquidación impresa (`src/components/documentos/liquidacion.tsx`), la línea
  "dr/a: nombre (ficha N)" va en negrita
- La fila "saldo final" del resumen va en negrita y en mayúsculas ("SALDO FINAL"), con el
  importe también en negrita
- `tsc` y `npm run build` pasan

---

### [2026-12-05] Doctores · El listado muestra el domicilio

**Hecho**
- `/doctores`: columna nueva "Domicilio" entre Nombre y Localidad, con calle, piso y
  departamento ("Calle 123 · Piso 2 · Dto. B"), o "—" si no hay nada cargado
- `domicilioCompleto()` en `src/components/doctores/datos.ts` arma ese texto; el panel del
  doctor ahora usa la misma función
- `tsc` y `npm run build` pasan

---

### [2026-12-05] Doctores · Sin columna de obra social en el listado

**Hecho**
- `/doctores`: se quitó la columna "Obra social" de la tabla. El filtro por obra social y
  el campo en la ficha del doctor siguen igual
- `tsc` y `npm run build` pasan

---

### [2026-12-17] Pagos · Botones debajo de Referencia

**Hecho**
- `/pagos`: la nota de campos obligatorios y los botones "Cancelar" y "Registrar pago"
  pasan a estar dentro del bloque "Pago", debajo de Referencia y antes de "Trabajos del
  mes", alineados con el ancho de los campos
- `tsc` pasa

---

### [2026-12-17] Remitos · El remito describe los trabajos de cada orden

**Hecho**
- El remito sólo mostraba número de OT, paciente e importe. Ahora, debajo de cada OT,
  lista sus trabajos: cantidad × trabajo, piezas (notación FDI), la modificación de
  precio si la hay ("descuento 10%", "precio acordado") con su motivo, y el color
- Si la OT tiene más de un trabajo, cada uno lleva su importe; con uno solo, el importe
  queda en la fila de la OT
- `listarLineasDeRemito` (`src/components/remitos/consultas.ts`) trae el color de la orden
  y sus `orden_items` con el trabajo del catálogo
- Cambia el ticket impreso (`src/components/documentos/remito.tsx`) y el panel del
  remito en `/remitos` (`src/components/remitos/panel-remito.tsx`)
- Sin cambios de base: los datos ya estaban, sólo no se consultaban
- `tsc` y `npm run build` pasan

---

### [2026-12-17] Pagos · Corrección de un pago por diferencia

**Hecho**
- Un pago cargado con el importe equivocado se corrige sin editarlo: en `/pagos`,
  "Últimos pagos" tiene la acción **Corregir** (botón `ghost` en la fila). Se escribe el
  importe correcto y el motivo (obligatorio), y queda un asiento de **ajuste** por la
  diferencia atado al pago. La ayuda del campo dice si la deuda sube o baja y cuánto
- Migración `20261217090000_corregir_pago.sql`:
  - columna `movimientos_cc.corrige_movimiento_id` (solo en ajustes, con índice)
  - función `corregir_pago(pago, importe_correcto, motivo)`, `SECURITY DEFINER`. Parte
    del importe vigente (pago + correcciones anteriores), así que se puede corregir más de
    una vez, y también llevar a cero (pago cargado al doctor equivocado)
  - si se cargó de más: suelta lo que el pago había cancelado y cancela el ajuste contra
    el propio pago, para que las deudas vuelvan a figurar con su fecha original; después
    reaplica los créditos libres de lo más viejo a lo más nuevo, como `anular_remito`
  - es un ajuste, así que entra aunque el mes del pago ya esté cerrado
  - `cerrar_periodo` cuenta la corrección dentro de "pagos", no de "facturado"
- La corrección cuenta como pago en el ticket del remito ("pagos del mes") y en la
  liquidación. En cuenta corriente figura como "Corrección de pago", con el motivo
- En "Últimos pagos" el importe es el vigente; si se corrigió, debajo dice lo cargado
  y cada corrección con su fecha y motivo
- Test nuevo `supabase/tests/corregir-pago.sql`: corregir para abajo, para arriba, a cero
  y por encima de la deuda; verifica saldo, deuda − crédito = saldo, antigüedad y que el
  pago original no cambió; rechaza sin motivo y sin diferencia
- `CLAUDE.md`: `corregir_pago` pasa a la lista de funciones que mueven plata
- `tsc` y `npm run build` pasan

**Pendiente / bloqueado**
- Aplicar la migración en la nube y correr el test (no se corrió: no se aplicó nada).
  Hasta entonces "Corregir" falla con "No se pudo corregir el pago" y "Últimos pagos"
  no carga, porque consulta `corrige_movimiento_id`
- Regenerar `database.types.ts` y pasar `corregirPago` de `rpcNueva` a `rpc`
- Verlo en el navegador

---
