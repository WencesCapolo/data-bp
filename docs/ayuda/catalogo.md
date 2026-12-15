# Analytics — catálogo de ayuda

Analytics (https://analytics.basket-app.com) muestra los números de Basket.tv: suscriptores, pagos e ingresos, audiencia de los contenidos y partidos emitidos. Es de lectura: copia los datos de la plataforma y nunca escribe en ella. Lo único que se carga a mano son los archivos de pagos y de comisiones (ver **Sync** más abajo).

## Ingreso, cierre de sesión y acceso

- Analytics no tiene login propio. Si no iniciaste sesión, te manda al Portal (https://portal.basket-app.com/login) y, después de entrar, te devuelve a la página que habías pedido.
- Si iniciaste sesión pero no tenés acceso a Analytics, te lleva al formulario de solicitud del Portal para esta app. Cuando un admin de Analytics la aprueba, te llega un correo de aviso.
- **Cerrar sesión**: el botón de salir, arriba a la derecha. Cierra la sesión en el Portal, o sea en todas las apps de Basket.tv.
- **Volver / Elegir aplicación**: si tenés acceso a dos o más apps de Basket.tv, aparece **Volver** (flecha, arriba a la izquierda) y **Elegir aplicación** (abajo del menú lateral). Los dos llevan al lanzador del Portal. Con acceso a una sola app no aparecen.

## Roles

El rol sale del acceso que te dieron en el Portal para Analytics. El chip con tu nombre, arriba a la derecha, lo muestra:

- **Lectura** (accesos de lectura o escritura en el Portal): ve los tres dashboards, usa todos los filtros y puede subir el Export de Pagos y el de comisiones.
- **Admin**: todo lo anterior y, además, ve la **campana de Solicitudes** para aprobar o rechazar los pedidos de acceso a Analytics.

Los dos roles ven los mismos datos: no hay dashboards ni cifras reservados para Admin. Subir archivos no es exclusivo de Admin a propósito: cualquiera con acceso puede hacerlo, y cada carga queda registrada con quién la hizo (se ve en **Suscripciones → Calidad de Datos**).

Dar o quitar acceso a alguien que no lo pidió, o cambiarle el rol, no se hace en Analytics: se hace en el Portal.

## Inicio — `/`

- **Cómo llegar**: menú lateral → **Inicio**.
- **Qué hay**: una tarjeta por dashboard (**Suscripciones**, **Partidos**, **Financiero**) con su descripción y **Abrir →**.
- **Quién**: todos.
- En Inicio no aparece el botón **Sync**: está solo dentro de los dashboards.
- Si llegás con el aviso "No tenés permiso para ver …. Pedile acceso a un admin.", es que entraste a un dashboard que tu rol no ve. Hoy los dos roles ven los tres, así que es raro.

## Suscripciones — `/basket`

- **Cómo llegar**: menú lateral → **Suscripciones**.
- **Qué hay**: suscriptores, altas y bajas, churn, equipos y calidad de los datos. Cinco pestañas arriba: **Visión General**, **Evolución Histórica**, **Análisis por Equipo**, **Retención / Churn** y **Calidad de Datos**.
- **Quién**: todos.
- **Filtros** (barra debajo de las pestañas; cambian según la pestaña): **Rango** (Ayer, 7d, 30d, 90d, YTD, Todo, Personalizado con fechas Desde/Hasta), **Granularidad** (Día, Semana, Mes; en Evolución y Retención), **Países**, **Acceso** (Todos, Real, Voucher, Antel) y **Subtipo** (Todos, Free, Mens. Básico, Mens. Total, Anual, Otros). **↺ Reset** limpia país, acceso y subtipo. El rango por defecto es 30d.
- **La URL guarda la pestaña y los filtros** (por ejemplo `/basket?tab=retention&range=90d`): copiá la dirección para compartir exactamente la misma vista.
- Tareas comunes:
  - Ver cuántos activos hay hoy y su reparto por plan, país y acceso: **Visión General**.
  - Ver la curva de activos en el tiempo: **Evolución Histórica**, con la granularidad que quieras.
  - Ver cómo le va a un equipo: **Análisis por Equipo**, buscalo en "Buscar equipo…", ordená por **Altas**, **Bajas** o **Seguidores** y elegilo para ver su detalle.
  - Ver el churn y la retención por período: **Retención / Churn** (por defecto mensual).
  - Ver cuándo fue la última carga o sincronización y si falló: **Calidad de Datos** → registro de abajo (si el estado es error, el motivo aparece al pasar el mouse por la fila).
- **A tener en cuenta**:
  - Los datos llegan **hasta ayer**. Un suscriptor cuenta como activo hasta su vencimiento **más 7 días de gracia**, así que una baja aparece unos 7 días después del vencimiento real.
  - Cada cifra tiene un ícono de información (ⓘ) que explica exactamente qué cuenta. Ante una duda sobre una cifra, leé ese texto.
  - El equipo de un suscriptor es su **equipo favorito actual**.
  - **Calidad de Datos** no usa los filtros: muestra totales de la copia (Usuarios, Pagos, Equipos), los **Issues detectados** con su severidad y el registro de las últimas 60 cargas y sincronizaciones.

## Partidos — `/partidos`

- **Cómo llegar**: menú lateral → **Partidos**.
- **Qué hay**: partidos emitidos por mes y por semana, y su reparto por canal. Dos pestañas: **Nacional** (ligas argentinas) e **Internacional**.
- **Quién**: todos.
- **Filtros**: en Nacional, **Temporadas**, **Ligas**, **Controles**, **Desde mes…** y **Hasta mes…**; en Internacional, **Temporadas**, **Países**, **Ligas**, **Desde mes…** y **Hasta mes…**. **Limpiar** los borra.
- Tareas comunes:
  - Total de una temporada: elegí la temporada en **Temporadas** y mirá **Total temporada**.
  - Cuántos se emitieron el último mes o la última semana: tarjetas **Último mes** y **Última semana** (la flecha compara con el período anterior, en partidos).
  - Cuántos produjo Basket.tv y cuántos terceros (Internacional): **BP Emitido**, **BP Producido** y **Externo Producido**.
- **A tener en cuenta**: estos números salen de las planillas de partidos (hojas "Ligas Argentinas" y "Ligas Internacionales"). Si un partido no está en la planilla, no está acá. A diferencia de Suscripciones, los filtros de Partidos no quedan en la URL.

## Financiero — `/financiero`

- **Cómo llegar**: menú lateral → **Financiero**.
- **Qué hay**: arriba, cinco cifras (**Rango**, **Transacciones**, **Suscriptores únicos**, **Países**, **Datos hasta**). Debajo, dos vistas:
  - **Suscriptores**: ingresos brutos y netos, comisiones de pasarela, planes, altas, bajas, cancelaciones, comparativas por temporada y "Mes en curso — Real vs Plan vs Mes Anterior".
  - **Contenido**: audiencia (views, usuarios únicos, tiempo visto), top contenidos, torneos, equipos, partidos por liga y su relación con las altas y los activos.
- **Quién**: todos.
- **Filtros de Suscriptores**: pestañas de **país** con bandera (los que no entran están en **Más países**), **Tipo de plan**, **Desde** y **Hasta** (día, mes y año), **Tipo de acceso** (Todos, Real, Voucher, Antel), **Filtro rápido** (Ayer, 7 días, 30 días, 90 días, Este año) y **Temporada** (de septiembre a agosto, por ejemplo 24/25).
- Tareas comunes:
  - Cuánto entró en un período: elegí el rango y mirá ingresos brutos y netos.
  - Cuánto se pagó de comisiones: bloque **Comisiones de pasarela**.
  - Comparar temporadas: **Comparativa por temporadas deportivas** y **Comparativa mensual por temporadas**.
  - Qué contenidos rinden más: vista **Contenido**.
- **A tener en cuenta**:
  - **Datos hasta** es el último día con Pagos cargados. Si es viejo, falta subir el Export de Pagos (ver **Sync**).
  - Los montos van por moneda, sin convertir, salvo donde la tarjeta dice USD.
  - Las comisiones de MercadoPago aparecen recién cuando alguien sube su Export de comisiones (ver **Sync**).
  - En **Contenido**, las views son las acumuladas hasta hoy de los contenidos **publicados** en el rango, no el tráfico de ese período. Y la **Audiencia por país de contenido** es el país donde se jugó, no el del suscriptor.
  - El bloque **Asistente de datos** todavía no funciona: no está conectado a los datos.

## Sync: subir el Export de Pagos y el de comisiones

- **Cómo llegar**: botón **↻ Sync**, arriba a la derecha, dentro de cualquier dashboard (no en Inicio).
- **Quién**: todos (Lectura y Admin).
- **Qué hace**: abre la ventana **Subir el Pagos Export**. Desde ahí también se pasa a **Subir un Export de comisiones** con el enlace **Subilo por acá**.
- Al lado del botón, un punto indica qué tan frescos están los datos: verde (sincronizado hace menos de 12 horas), amarillo (más de 12 horas), rojo (nunca sincronizó), y "Sincronizando…" mientras corre.
- **A tener en cuenta**:
  - Casi todo (suscriptores, equipos, contenidos, partidos) se actualiza solo cada 6 horas. **Los Pagos no**: entran solo cuando alguien sube el Export de Pagos. Por eso los ingresos y las altas pueden estar atrasados aunque el punto esté verde.
  - El Export de Pagos tiene que ser **CSV** y de **Pagos** (no de Suscripciones). Máximo 64 MB.
  - Nada se escribe hasta que confirmás. Una carga equivocada no se borra sola: se corrige subiendo el Export correcto del mismo período.
  - Paso a paso: manuales `subir-export-de-pagos` y `subir-export-de-comisiones`.

## Solicitudes de acceso (campana) — solo Admin

- **Cómo llegar**: la campana arriba a la derecha, en cualquier página. Solo la ven los admins de Analytics (y los superadmins de Basket.tv).
- **Qué hace**: lista los pedidos de acceso a Analytics. Para cada uno elegís el **Rol** y tocás **Aprobar**, o **Rechazar**.
- Al aprobar, la persona recibe un correo de aviso. Solo podés dar roles de tu nivel o menor.
- Paso a paso: manual `solicitudes-de-acceso`.
