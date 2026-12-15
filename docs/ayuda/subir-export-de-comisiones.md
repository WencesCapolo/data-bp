# Subir un Export de comisiones de MercadoPago

El Export de comisiones lo entrega **MercadoPago**, no el Control Panel de la plataforma: dice lo que MercadoPago **nos cobró** (comisión) y lo que retuvo (retención) en cada operación. Con él, **Financiero** muestra los ingresos netos y el bloque **Comisiones de pasarela**. No dispara una sincronización: escribe las comisiones y actualiza la vista que las lee. Lo puede subir cualquiera con acceso a Analytics, Lectura o Admin.

## Qué archivo subir

Hay dos tipos; elegí el que corresponda en la ventana:

- **Cobros de MercadoPago**: comisiones y retenciones, un mes por archivo. El panel de MercadoPago lo entrega en .xlsx (también se acepta .csv).
- **Todas las transacciones de MercadoPago**: cobros, reembolsos y contracargos. Solo .csv.

Reglas para los dos:

- **Un archivo por mes**: el panel de MercadoPago limita el rango de cada reporte, así que los meses van de a uno.
- Máximo 64 MB.
- Si las columnas de importes no cierran contra el neto, el archivo se rechaza antes de escribir nada.
- Podés volver a subir un mes ya cargado: las operaciones que ya tenían comisión se reemplazan por lo que diga el archivo nuevo, no se suman.

## Paso a paso

1. Entrá a cualquier dashboard y tocá **↻ Sync**, arriba a la derecha.
2. En la ventana **Subir el Pagos Export**, abajo, tocá **Subilo por acá** (en "¿Es el Export de comisiones de un Provider…?"). Se abre **Subir un Export de comisiones** (paso 1 de 3).
3. Elegí el tipo: **Cobros de MercadoPago** o **Todas las transacciones de MercadoPago**.
4. Arrastrá el archivo a "Arrastrá el archivo acá", o hacé clic para buscarlo.
5. Tocá **Analizar Export**.
6. En **Revisar el Export de comisiones** (paso 2 de 3) todavía no se escribió nada. Revisá **Operaciones**, **Comisión** (%), **Retención** (%), **Con Pago en el espejo**, los **Importes** (Bruto, Comisión, Retención, Neto), el **Window** (fechas que cubre) y **Por estado**.
7. Tocá **Confirmar y cargar** ("Cargando…").
8. En **Comisiones cargadas** (paso 3 de 3) ves las **Filas escritas** y el **Window**. Para cargar el mes siguiente, tocá **Subir otro mes**; si no, **Cerrar**.

Si en el paso 3 dice "Vista de netos diarios reconstruida…", los netos de Financiero ya incluyen ese mes. Si dice "Las comisiones quedaron guardadas, pero la vista no se pudo reconstruir ahora…", no hay que volver a subir nada: los números aparecen en la próxima actualización automática.

Para volver a la carga de Pagos, en el paso 1 tocá **Subirlo por acá** (en "¿Buscabas el Export de Pagos del Control Panel?").

La comisión y la retención se muestran separadas a propósito: la comisión es un gasto; la retención vuelve como crédito fiscal.

## Avisos del paso 2

No impiden confirmar:

- "N operaciones del archivo no tienen Pago en el espejo…": la comisión se guarda igual y se une sola cuando llegue ese Pago (con el próximo Export de Pagos).
- "N operaciones ya tienen comisión cargada. Se sobrescriben…": ese mes, o parte, ya se había subido.
- "N ids repetidos dentro del mismo archivo; queda la última fila de cada uno."
- "La comisión da X% del bruto, fuera del …% que cobra …": revisá que sea el Export y el mes que esperabas.
- "Ninguna fila declara retención…": suele significar que el archivo no es el de Cobros.
- "El archivo cubre N días…": no está mal, pero lo normal es un mes por archivo.

## Si algo falla

- "El archivo pesa … y el máximo es 64 MB…": pedile al panel de MercadoPago un período más corto.
- "Es un libro de Excel viejo (.xls)…" o "El archivo no es ni un .xlsx ni un CSV de texto.": volvé a exportarlo desde el panel en .xlsx o CSV.
- "Al archivo le faltan columnas del Export de …": casi siempre es otro Export, o elegiste el tipo equivocado en el paso 3. Probá con el otro tipo.
- "No cierra la aritmética del archivo…" o "El archivo no declara ni cobros ni reembolsos…": alguna columna de importes se movió o cambió de nombre. Descargá el archivo de nuevo sin editarlo; si sigue, avisale al equipo.
- "El archivo ya no está en el servidor. Las cargas sin confirmar se borran a la media hora: volvé a subirlo.": empezá de nuevo desde el paso 1.
- "Ya hay una carga de comisiones en curso.": esperá un momento y volvé a subir el archivo.
- "Tu sesión expiró. Recargá la página para volver a iniciar sesión y reintentá.": recargá la página e iniciá sesión.
- Si falla al confirmar, el archivo se descarta: hay que subirlo otra vez.
