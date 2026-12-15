'use strict';
/* Al Grano — localización (español / inglés).
   El español es el idioma base: los textos se escriben en español en app.js y este archivo los
   traduce al mostrarse, con un diccionario y unos patrones para los textos con nombres o cifras.
   Así agregar un idioma es agregar un diccionario, sin tocar cada pantalla.
   Las frases que se DICTAN siguen en español: la IA y el reconocimiento de voz están afinados
   para el español de Colombia, y en inglés la pantalla lo aclara. */
(function (global) {
  var EN = {
    // Barra, navegación y generales
    'Al Grano, ir al inicio': 'Al Grano, go to home', 'Saltar al contenido': 'Skip to content', 'Secciones': 'Sections',
    'Inicio': 'Home', 'Inventario': 'Inventory', 'Registrar': 'Record', 'Movimientos': 'Activity', 'Reportes': 'Reports',
    'Equipo': 'Team', 'Salir': 'Sign out', 'Cambiar negocio': 'Switch business', 'Probar gratis': 'Try it free',
    'Cargando…': 'Loading…', 'Confirmar': 'Confirm', 'Cancelar': 'Cancel', 'Guardar': 'Save', 'Volver': 'Back',
    'Editar': 'Edit', 'Quitar': 'Remove', 'Descartar': 'Discard', 'Acciones': 'Actions', 'Ir al inicio': 'Go to home',
    'Dueño': 'Owner', 'Encargado': 'Clerk',

    // Ingreso, registro y contraseña
    'Ingresar a Al Grano': 'Sign in to Al Grano', 'Registra ventas, entradas y mermas hablando o escribiendo.': 'Record sales, restocks and losses by speaking or typing.',
    'Correo': 'Email', 'Contraseña': 'Password', 'Ingresar': 'Sign in', '¿Olvidaste tu contraseña?': 'Forgot your password?',
    '¿Tu negocio aún no tiene cuenta?': 'Your business has no account yet?', 'Crear una cuenta': 'Create an account',
    '¿Solo quieres verla funcionar?': 'Just want to see it work?',
    'Te armamos una tienda de ejemplo con productos y una semana de ventas. Sin correo ni contraseña.': 'We set up a sample store with products and a week of sales. No email or password needed.',
    'Probar sin registrarse': 'Try without signing up', 'Preparando tu tienda…': 'Preparing your store…',
    'Cuentas de demostración': 'Demo accounts', 'Usar la cuenta demo': 'Use the demo account',
    ': dueña de dos negocios.': ': owner of two businesses.', ': encargado de la tienda.': ': store clerk.', 'Contraseña de ambas:': 'Password for both:',
    'Escribe tu correo y tu contraseña.': 'Enter your email and password.',
    'Listo: esta es tu tienda de prueba. Prueba registrar algo hablando.': 'Done: this is your sample store. Try recording something by speaking.',
    'Crear cuenta': 'Create account', 'Nombre del negocio': 'Business name', 'Tu nombre': 'Your name',
    '(mínimo 8 caracteres)': '(at least 8 characters)', 'Código de invitación': 'Invitation code',
    '¿Ya tienes cuenta?': 'Already have an account?', 'Créalo aquí': 'Create it here', 'Entra con el código': 'Join with a code',
    '¿Vas a abrir tu propio negocio?': 'Opening your own business?', '¿Te invitaron a un negocio?': 'Were you invited to a business?',
    'Vas a entrar al negocio que te invitó. El dueño decide qué puedes hacer.': 'You will join the business that invited you. The owner decides what you can do.',
    'Tu negocio tendrá su propio espacio: sus datos no se mezclan con los de otros negocios.': 'Your business gets its own space: its data never mixes with other businesses.',
    'La contraseña debe tener al menos 8 caracteres.': 'The password must be at least 8 characters.',
    'Cuenta creada. Empieza agregando tus productos.': 'Account created. Start by adding your products.',
    'Cambiar la contraseña': 'Change password', 'Contraseña nueva': 'New password', 'Código': 'Code', 'Tu correo': 'Your email',
    'Escribe tu correo y el código que te pasaron.': 'Enter your email and the code you were given.',
    'Listo, tu contraseña cambió.': 'Done, your password was changed.', 'Volver a ingresar': 'Sign in again',
    'Elegir negocio': 'Choose business', '¿En qué negocio vas a trabajar?': 'Which business will you work on?',
    'Todavía no estás en ningún negocio': 'You are not in any business yet', 'Unirme a un negocio': 'Join a business', 'Unirme': 'Join',
    'Tengo un código de invitación para otro negocio': 'I have an invitation code for another business',
    'Escribe el código que te pasó el dueño del negocio.': 'Enter the code the business owner gave you.',
    'Listo, ya haces parte del negocio.': 'Done, you are now part of the business.',

    // Panel
    'Registrar movimiento': 'Record activity', 'Ventas de hoy': 'Sales today', 'Valor del inventario': 'Inventory value',
    'Alertas de stock': 'Stock alerts', 'por debajo del mínimo': 'below minimum', 'todo en orden': 'all good',
    'aún sin ventas hoy': 'no sales yet today', 'ayer no hubo ventas': 'no sales yesterday',
    'Ventas de los últimos 7 días': 'Sales in the last 7 days', 'Stock bajo': 'Low stock', 'Reponer': 'Restock',
    'Todo en orden: ningún producto está por debajo de su mínimo.': 'All good: no product is below its minimum.',
    'Movimientos recientes': 'Recent activity', 'Ver todo el historial': 'See full history', 'Cargando resumen…': 'Loading overview…',
    'Primeros pasos en Al Grano': 'Getting started with Al Grano', 'Tres pasos y tu inventario se maneja con la voz.': 'Three steps and your inventory runs on your voice.',
    'Carga tu inventario': 'Load your inventory', 'Dicta tu primera venta': 'Dictate your first sale', 'Invita a tu equipo (opcional)': 'Invite your team (optional)',
    'Pega tu lista desde Excel o Google Sheets, sube un CSV o tráela de tu base de datos. También puedes crear los productos uno por uno.': 'Paste your list from Excel or Google Sheets, upload a CSV or bring it from your database. You can also create products one by one.',
    'Toca el micrófono y di algo como «vendí 3 panes y 2 gaseosas». Revisas lo que entendió y confirmas.': 'Tap the microphone and say something like «vendí 3 panes y 2 gaseosas» (in Spanish). Check what it understood and confirm.',
    'Genera un código para que tu encargado registre desde su propio celular.': 'Generate a code so your clerk can record from their own phone.',
    'Importar inventario': 'Import inventory', 'Usar datos de ejemplo': 'Use sample data', 'Registrar hablando': 'Record by voice', 'Ir a Equipo': 'Go to Team',
    'listo': 'done', 'Aún no hay productos': 'No products yet',
    'El dueño del negocio debe cargar el inventario. Cuando lo haga, aquí podrás registrar ventas hablando.': 'The business owner must load the inventory. Then you can record sales here by speaking.',

    // Notificaciones push
    'Avisarme cuando algo se esté acabando': 'Notify me when something is running low', 'Alertas activas en este dispositivo': 'Alerts on for this device',
    'Enviar prueba': 'Send a test', 'Desactivar': 'Turn off', 'Listo: revisa la notificación.': 'Done: check the notification.',
    'No se pudo enviar. Desactiva y vuelve a activar las alertas.': 'Could not send. Turn alerts off and on again.',
    'Alertas desactivadas en este dispositivo.': 'Alerts turned off for this device.',
    'Listo: te avisaremos cuando un producto quede por debajo de su mínimo.': 'Done: we will notify you when a product falls below its minimum.',
    'Sin permiso no podemos avisarte. Puedes activarlo después en los ajustes del navegador.': 'Without permission we cannot notify you. You can allow it later in your browser settings.',
    'Para recibir alertas de stock en el celular, instala la app (en iPhone: Compartir → Agregar a inicio).': 'To get stock alerts on your phone, install the app (on iPhone: Share → Add to Home Screen).',
    'Las notificaciones están bloqueadas para Al Grano. Actívalas en los ajustes del sitio del navegador.': 'Notifications are blocked for Al Grano. Allow them in your browser site settings.',
    'Este navegador no permite notificaciones. Prueba con la app instalada o con Chrome.': 'This browser does not support notifications. Try the installed app or Chrome.',

    // Registrar
    'Di o escribe lo que pasó, revisa lo que entendió el sistema y confirma.': 'Say or type what happened, check what the system understood and confirm. Phrases are in Spanish.',
    'Toca y habla': 'Tap and speak', 'Di lo que pasó en tu tienda. Toca otra vez para terminar.': 'Say what happened in your store (in Spanish). Tap again to finish.',
    'Instrucción': 'Instruction', 'Interpretar': 'Interpret', 'O escribe lo que pasó': 'Or type what happened', 'Ejemplos': 'Examples',
    'Escribe o dicta una instrucción.': 'Type or dictate an instruction.', 'Ver qué entendió': 'See what it understood',
    'Este navegador no permite dictar. Escribe la instrucción.': 'This browser cannot dictate. Type the instruction.',
    'No te escuché. Inténtalo de nuevo o escribe la instrucción.': 'I did not hear you. Try again or type the instruction.',
    'Permite el uso del micrófono en el navegador para dictar.': 'Allow microphone access in your browser to dictate.',
    'Interpretado con IA': 'Interpreted by AI', 'Revísalas y confirma. Puedes corregir o quitar cualquiera antes de guardar.': 'Review and confirm. You can fix or remove any of them before saving.',
    'Lo que falló no se guardó. Vuelve a dictarlo corrigiendo el dato.': 'What failed was not saved. Dictate it again with the right data.',
    'Registrar otro': 'Record another', 'Coinciden varios productos:': 'Several products match:', 'Elige un producto': 'Choose a product',
    'Cantidad': 'Quantity', 'Tipo': 'Type', 'Producto': 'Product', 'Lo que dijo': 'What was said',
    '(corrígelo si Whisper se equivocó)': '(fix it if Whisper got it wrong)',

    // Inventario e importar
    'El stock cambia solo con movimientos; así el historial siempre cuadra.': 'Stock only changes through activity, so the history always adds up.',
    'Nuevo producto': 'New product', 'Importar': 'Import', 'Buscar producto': 'Search product', 'Buscar producto…': 'Search product…',
    'Mostrar desactivados': 'Show deactivated', 'Cargando productos…': 'Loading products…', 'Precio': 'Price', 'Stock': 'Stock',
    'Mínimo': 'Minimum', 'Estado': 'Status', '(desactivado)': '(deactivated)', 'Nombre': 'Name', 'Precio de venta (COP)': 'Sale price (COP)',
    'Stock inicial': 'Initial stock', 'Stock mínimo': 'Minimum stock', '(debajo de este número se genera alerta)': '(an alert is raised below this number)',
    'Ej.: Gaseosa 1,5 L': 'E.g.: Gaseosa 1,5 L', 'Activar': 'Activate',
    'Trae tus productos de una vez. Los que ya existen no se tocan.': 'Bring all your products at once. Existing ones are left untouched.',
    'Desde Excel o Google Sheets': 'From Excel or Google Sheets', 'Desde un archivo CSV': 'From a CSV file', 'Desde PostgreSQL u otra base': 'From PostgreSQL or another database',
    'Selecciona las columnas en tu hoja (con los títulos), copia y pega aquí.': 'Select the columns in your sheet (with headers), copy and paste here.',
    'Pega aquí tu inventario': 'Paste your inventory here', 'Elegir archivo': 'Choose file', 'Descargar plantilla de ejemplo': 'Download sample template',
    'En Excel:': 'In Excel:', 'Archivo → Guardar como → CSV UTF-8': 'File → Save as → CSV UTF-8',
    '. También sirve el CSV que exporta otro programa de inventario.': '. A CSV exported by another inventory program also works.',
    'Exporta la tabla de productos a CSV y súbela arriba. En PostgreSQL, desde': 'Export the products table to CSV and upload it above. In PostgreSQL, from',
    'Cambia los nombres por los de tus columnas. En MySQL o SQL Server, usa «Exportar resultados a CSV».': 'Use your own column names. In MySQL or SQL Server, use «Export results to CSV».',
    'No encontré productos. Revisa que la primera columna sea el nombre.': 'No products found. Check that the first column is the name.',
    'No vi títulos de columna; tomé el orden nombre, precio, stock, mínimo.': 'No column headers found; I used the order name, price, stock, minimum.',
    'Dictar mi primera venta': 'Dictate my first sale', 'Ver inventario': 'See inventory',

    // Movimientos y reportes
    'Historial de ventas, entradas y mermas, con la frase original de cada registro.': 'History of sales, restocks and losses, with the original phrase of each record.',
    'Aún no hay movimientos.': 'No activity yet.', 'Filtrar por tipo': 'Filter by type', 'Fecha': 'Date', 'Usuario': 'User', 'Persona': 'Person',
    'Origen': 'Source', 'Frase original': 'Original phrase', 'Anular': 'Void', 'Anulado': 'Voided', 'Movimiento anulado.': 'Activity voided.',
    'Exportar CSV': 'Export CSV', 'Exportar PDF': 'Export PDF', 'Periodo': 'Period', 'Periodo a exportar': 'Period to export',
    'Últimos 7 días': 'Last 7 days', 'Últimos 30 días': 'Last 30 days', 'Últimos 90 días': 'Last 90 days', 'Último año': 'Last year',
    'Total vendido': 'Total sold', 'Unidades vendidas': 'Units sold', 'Producto que más se dañó': 'Most damaged product', 'Mermas': 'Losses',
    'Más vendidos': 'Best sellers', 'Más mermas': 'Most losses', 'Sin datos en este periodo.': 'No data in this period.', 'Calculando…': 'Calculating…',
    'Los valores se calculan con el precio vigente al momento de cada movimiento. Las mermas se valoran al precio de venta.': 'Values use the price in effect at each activity. Losses are valued at sale price.',
    'Venta': 'Sale', 'Entrada': 'Restock', 'Merma': 'Loss', 'OK': 'OK', 'Bajo': 'Low', 'Agotado': 'Out of stock',
    'Voz': 'Voice', 'Texto': 'Text', 'Manual': 'Manual',

    // Equipo
    'Quién puede entrar a este negocio y con qué permisos.': 'Who can access this business and with what permissions.',
    'Invitar a alguien': 'Invite someone', 'Generar código': 'Generate code', 'Copiar código': 'Copy code', 'Copiar enlace': 'Copy link',
    'Genera un código y pásaselo por WhatsApp o dictándoselo. Sirve una sola vez y vence a los 7 días.': 'Generate a code and share it by WhatsApp or read it out. It works once and expires in 7 days.',
    'Permisos': 'Permissions', 'Permisos de la persona invitada': 'Permissions of the invited person',
    'Encargado: registra ventas, entradas y mermas': 'Clerk: records sales, restocks and losses', 'Dueño: además administra productos y el equipo': 'Owner: also manages products and the team',
    'Quién tiene acceso': 'Who has access', 'Invitaciones pendientes': 'Pending invitations', 'No hay invitaciones pendientes.': 'No pending invitations.',
    'Invitación cancelada: ese código ya no sirve.': 'Invitation cancelled: that code no longer works.', 'Vence': 'Expires', 'Creada': 'Created', 'Quitar esta': 'Remove this one',
    'No se pudo copiar. Selecciónalo y cópialo a mano.': 'Could not copy. Select it and copy it by hand.',

    // Administración
    'Administración': 'Administration', 'Uso de Al Grano en todos los negocios. Las tiendas de prueba se cuentan aparte.': 'Al Grano usage across all businesses. Sample stores are counted separately.',
    'Métricas de éxito (últimos 7 días)': 'Success metrics (last 7 days)', 'Uso de la voz': 'Voice usage', 'Retención semanal': 'Weekly retention',
    'Tasa de anulación': 'Void rate', 'de los movimientos se registraron hablando': 'of activity was recorded by voice',
    'de los negocios activos volvieron otro día': 'of active businesses came back another day', 'de los movimientos se anularon (errores)': 'of activity was voided (errors)',
    'Plataforma': 'Platform', 'Negocios registrados': 'Registered businesses', 'Usuarios': 'Users', 'Negocios activos': 'Active businesses',
    'Tiendas de prueba': 'Sample stores', 'Alertas push activas': 'Active push alerts', 'dispositivos suscritos': 'subscribed devices', 'Actualizado:': 'Updated:',
    'Solo quien administra Al Grano puede ver estas métricas.': 'Only Al Grano administrators can see these metrics.'
  };

  // Textos que llevan nombres o cifras.
  var PATRONES = [
    [/^Hola, (.+)$/, 'Hi, $1'],
    [/^¡Bienvenido, (.+)!$/, 'Welcome, $1!'],
    [/^Resumen de (.+)$/, '$1 overview'],
    [/^(.+) ya está creado\. Empecemos\.$/, '$1 is ready. Let’s get started.'],
    [/^(\d+) productos? activos?$/, '$1 active products'],
    [/^([+-]?\d+) % frente a ayer \((.+)\)$/, '$1 % vs. yesterday ($2)'],
    [/^(\d+) uds · mínimo (\d+)$/, '$1 units · minimum $2'],
    [/^Vista previa: (\d+) productos?$/, 'Preview: $1 products'],
    [/^Importar (\d+) productos?$/, 'Import $1 products'],
    [/^(\d+) productos? importados?$/, '$1 products imported'],
    [/^Listo: cargamos (\d+) productos y una semana de ventas de ejemplo\.$/, 'Done: we loaded $1 products and a week of sample sales.'],
    [/^Del (.+) al (.+)$/, 'From $1 to $2'],
    [/^\+(\d+) esta semana$/, '+$1 this week'],
    [/^(\d+) recurrentes$/, '$1 returning'],
    [/^(\d+) voz · (\d+) texto · (\d+) manual$/, '$1 voice · $2 text · $3 manual']
  ];

  function traducirTexto(texto, idioma) {
    if (idioma !== 'en' || typeof texto !== 'string') { return texto; }
    var limpio = texto.trim();
    if (!limpio) { return texto; }
    if (Object.prototype.hasOwnProperty.call(EN, limpio)) { return texto.replace(limpio, EN[limpio]); }
    for (var i = 0; i < PATRONES.length; i++) {
      if (PATRONES[i][0].test(limpio)) { return texto.replace(limpio, limpio.replace(PATRONES[i][0], PATRONES[i][1])); }
    }
    return texto;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { traducirTexto: traducirTexto, EN: EN };
    return;
  }

  var idioma = 'es';
  try { idioma = localStorage.getItem('al-grano-idioma') === 'en' ? 'en' : 'es'; } catch (e) { /* sin almacenamiento: español */ }

  // Los íconos de Material Icons se escriben con su nombre en inglés ("mic"): nunca se traducen.
  var NO_TRADUCIR = 'script, style, textarea, code, pre, .material-icons, [data-no-traducir]';
  var ATRIBUTOS = ['placeholder', 'aria-label', 'title', 'alt'];

  function traducirNodo(nodo) {
    if (nodo.nodeType === 3) {
      if (nodo.parentElement && nodo.parentElement.closest(NO_TRADUCIR)) { return; }
      var nuevo = traducirTexto(nodo.nodeValue, idioma);
      if (nuevo !== nodo.nodeValue) { nodo.nodeValue = nuevo; }
      return;
    }
    if (nodo.nodeType !== 1 || nodo.closest(NO_TRADUCIR)) { return; }
    ATRIBUTOS.forEach(function (a) {
      if (nodo.hasAttribute(a)) {
        var v = traducirTexto(nodo.getAttribute(a), idioma);
        if (v !== nodo.getAttribute(a)) { nodo.setAttribute(a, v); }
      }
    });
    for (var h = nodo.firstChild; h; h = h.nextSibling) { traducirNodo(h); }
  }

  function iniciar() {
    document.documentElement.lang = idioma;
    if (idioma !== 'en') { return; }
    traducirNodo(document.body);
    // Lo que las pantallas pinten después (vistas, avisos, diálogos) se traduce al aparecer.
    new MutationObserver(function (cambios) {
      cambios.forEach(function (c) {
        if (c.type === 'characterData') { traducirNodo(c.target); }
        c.addedNodes.forEach(traducirNodo);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  global.Idioma = {
    actual: idioma,
    // Fechas y días en el idioma elegido; el dinero siempre en pesos colombianos.
    locale: idioma === 'en' ? 'en-US' : 'es-CO',
    t: function (texto) { return traducirTexto(texto, idioma); },
    cambiar: function (nuevo) {
      try { localStorage.setItem('al-grano-idioma', nuevo); } catch (e) { /* sin almacenamiento */ }
      location.reload();
    },
    iniciar: iniciar
  };
})(this);
