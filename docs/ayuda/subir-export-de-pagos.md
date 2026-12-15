# Subir el Export de Pagos

Los Pagos (cobros a suscriptores, aprobados o no) no llegan solos a Analytics: alguien descarga el **Export de Pagos** desde el Control Panel de la plataforma y lo sube acá. Hasta que se sube, ingresos, altas y todo lo que depende de Pagos queda en la fecha de la última carga (mirá **Datos hasta** en Financiero). Lo puede hacer cualquiera con acceso a Analytics, Lectura o Admin.

El resto de los datos (suscriptores, equipos, contenidos, partidos) se actualiza solo cada 6 horas; esta carga no hace falta para eso.

## Antes de empezar

- Descargá el Export en formato **CSV**, no en Excel. Los archivos .xls o .xlsx se rechazan, aunque les cambies la extensión a .csv.
- Tiene que ser el Export de **Pagos**, no el de **Suscripciones**. Tienen las mismas columnas y se confunden fácil.
- Máximo **64 MB**. Si es más grande, descargá un período más corto.
- El período que elijas al descargar decide qué Pagos se actualizan. Podés subir un período que ya subiste: los Pagos se agregan o se actualizan, nunca se borran.

## Paso 1: subir y analizar

1. Entrá a cualquier dashboard (**Suscripciones**, **Partidos** o **Financiero**). En **Inicio** el botón no está.
2. Tocá **↻ Sync**, arriba a la derecha. Se abre **Subir el Pagos Export** (paso 1 de 2).
3. Arrastrá el CSV al recuadro "Arrastrá el CSV acá", o hacé clic para buscarlo en tu equipo. Para cambiarlo, hacé clic de nuevo.
4. Tocá **Analizar Export**. Mientras analiza dice "Analizando…".

Abajo del recuadro aparece el **Último Upload**: fecha, quién lo subió y el nombre del archivo.

## Paso 2: revisar y confirmar

La ventana pasa a **Revisar el Pagos Export** (paso 2 de 2). Todavía no se escribió nada. Revisá:

- **Filas**, **Aprobados**, **Rechazados**, **Pendientes**, **Otros no aprobados** (si hay) y **Se omitirían**.
- **Window**: desde qué fecha hasta cuál cubre el archivo y cuántos días son.
- **Por Provider**: cuántas filas hay de MercadoPago, Stripe, PayPal, Manual, etc.
- El nombre y el tamaño del archivo.

Los **Pendientes** no son fallas: son pagos en efectivo (Rapipago, PagoFácil) que el suscriptor todavía puede ir a pagar, y muchos terminan aprobados.

Si todo está bien:

1. Tocá **Confirmar y sincronizar** ("Iniciando…"). La ventana se cierra y arranca la sincronización.
2. Al lado del botón aparece "Sincronizando…". Cuando termina, los dashboards se actualizan solos y aparece una etiqueta verde "✓ N ingresados · M omitidos" (clic para ocultarla).

Para elegir otro archivo, tocá **Volver**. **Cancelar** cierra sin hacer nada.

## Avisos del paso 2

No impiden confirmar, pero leelos:

- "No hay ningún Pago fallido en el archivo. … es probable que hayas subido el Export de Suscripciones." Casi seguro elegiste la exportación equivocada: tocá **Volver** y subí la de Pagos.
- "N Pagos pertenecen a Suscriptores que el espejo todavía no conoce y se omitirían." Son pagos de cuentas que Analytics todavía no copió. La sincronización trae los suscriptores primero, así que al final suelen omitirse menos.
- "N Pagos mensuales usan monedas sin Tier configurado (…); su tipo de suscripción quedará como "Otros"." Esos pagos van a aparecer con plan **Otros**. Avisale al equipo si es una moneda nueva.

## Si algo falla

- "El archivo es un libro de Excel, no un CSV (aunque la extensión diga .csv)…" o "El contenido del archivo no es texto CSV…": volvé a descargar el Export en formato CSV.
- "Las columnas del archivo no coinciden con el Export de Pagos…": no es el Export de Pagos del Control Panel, o alguien lo abrió y lo guardó con otras columnas. Descargalo de nuevo y subilo sin tocarlo.
- "El archivo no tiene filas de datos, solo el encabezado.": el período elegido no tiene pagos. Descargá otro período.
- "El servidor rechazó el archivo por tamaño… El máximo es 64 MB.": descargá un período más corto. Si el archivo pesa menos de 64 MB y igual sale este error, avisale al equipo.
- "Tu sesión expiró. Recargá la página para volver a iniciar sesión y reintentá.": recargá la página e iniciá sesión de nuevo.
- "Ya hay un Sync en curso. Esperá a que termine y volvé a intentarlo." o "Hay un Sync en curso. Esperá a que termine para confirmar este Upload.": esperá a que el indicador deje de decir "Sincronizando…" y confirmá.
- "El archivo cargado ya no está disponible. Volvé a subirlo.": el archivo analizado ya no está en el servidor. Empezá de nuevo desde el paso 1.
- Si la sincronización termina con error, el botón **Sync** queda marcado y el motivo se ve al pasar el mouse por encima. También queda en **Suscripciones → Calidad de Datos**, en el registro de abajo. Si aparece "⚠ Expiró la Cookie", el problema no es tu archivo: avisale al equipo.
- **Subí un archivo equivocado y ya confirmé**: no se deshace solo. Subí el Export de Pagos correcto del mismo período.
