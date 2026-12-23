// Navidad 2026 · único lugar para cambiar precios, fechas y enlaces.
// Journal y Kit cobran siempre en Impultienda, desde cualquier país (pedido de Romi, 22/12); los otros tres, en Hotmart.
// Cupones de Hotmart: NAVIDAD26 vence solo el 24/12 a las 23:59 y NAVIDAD25 el 25/12 a las 5:00 (Hotmart no deja editar la fecha). Desde CAMBIO se usa el segundo. En Impultienda es NAVIDAD26 y hay que pausarlo.
// LISTO=true desde el 22/12: cupones NAVIDAD26 de Hotmart creados y probados. En false, los tres de Hotmart quedan «Muy pronto».
const LISTO=true, CUPON='NAVIDAD26';
const INICIO=new Date('2026-12-23T03:00:00Z'); // miércoles 23/12 00:00 de Uruguay: antes, no se puede comprar; a esa hora se habilita sola
const FIN=new Date('2026-12-25T08:00:00Z'); // viernes 25/12 5:00 de Uruguay (pedido de Romi, 22/12)
const CAMBIO=new Date('2026-12-25T02:30:00Z'); // jueves 24/12 23:30 de Uruguay
const HOT=(id,off)=>()=>`https://pay.hotmart.com/${id}?off=${off}&offDiscount=${Date.now()<CAMBIO?'NAVIDAD26':'NAVIDAD25'}&checkoutMode=10&src=navidad2026`;
const PRODS=[
// Girls Board (23/12, pedido de Romi: «ponelo como lanzamiento», 15 solo hoy y mañana). Cupón NAVIDAD26 del 25 % en su tienda: 14,99. No vence solo.
{s:'girls',n:'Girls Board 2027',c:'Girls',ico:'🎀',nuevo:'✨ Lanzamiento',para:'la que quiere cumplir sus metas',tapa:0,antes:19.99,precio:14.99,web:'https://girlsboard.romimanfiesta.com/',
 imp:`https://girlsboard.romimanfiesta.com/checkout?cupon=${CUPON}`,
 gancho:'Un tablero para el celu y la compu que te dice qué hacer hoy con tus metas. Lo armás con tus fotos y el año te encuentra en movimiento.',
 app:{v:'img/app-girls',d:'Entrás con el mail de tu compra, desde el celu o la compu, y armás tu año ahí mismo.',
  l:['🎯 Tus metas bajadas a pasitos','🖼️ Vision board con tus fotos','💰 Tus finanzas con gráficas','🌸 Tus fases del ciclo','✅ Tus hábitos','🎡 Tu rueda de la vida','🗺️ Tu mapa 2027','📚 Tus libros y pelis']},
 mas:[],
 si:['Tu vision board quedó hermoso y un martes no sabés qué hacer','Dejás la agenda vacía en febrero','Querés ver que avanzás, aunque sea de a poquito']},
{s:'journal',n:'Journal de Escritura Terapéutica y Creativa',c:'Journal',ico:'✍️',para:'la que tiene la cabeza a mil',tapa:2,antes:17.46,precio:14,web:'https://jounalterapeutico.romimanfiesta.com/',
 imp:`https://compra.romimanfiesta.com/o/journal?cupon=${CUPON}`,
 gancho:'Una biblioteca para escribir, pintar y poner en palabras eso que te da vueltas a las dos de la mañana.',
 app:{v:'img/app-journal',d:'Entrás con tu mail, desde el celu o la compu, y escribís ahí mismo. Lo tuyo queda guardado.',
  l:['📔 Cuadernos para escribir en pantalla','🌿 «Mi momento de hoy»: te arma el recorrido','🔮 Tu carta del día','🎨 Láminas para pintar con el dedo','🎡 La rueda de tu mes','🗓️ Agenda 2027','🫧 Respiraciones y sonidos para calmarte','☀️ Reto de 7 días','🃏 Tarjetas somáticas y afirmaciones']},
 mas:[{t:'Las tarjetas del Journal',d:'Sacás una y abrís la página que la acompaña.',f:'img/mas-tarjetas.webp'},{t:'Tarjetas somáticas',d:'Ejercicios cortitos para tu cuerpo, para recortar.',f:'img/mas-somaticas.webp'},{t:'Tarjetas de regulación somática',d:'Para los momentos más difíciles.'},{t:'Afirmaciones',d:'Frases para volver cuando las necesites.'},{t:'Registro y tracker de hábitos',d:'Para marcar día por día, con tus metas y tu plan de acción.'},{t:'Journal para sanar tu relación con el dinero',d:'Otro cuaderno para escribir.'},{t:'Meditación guiada',d:'Para escuchar cuando quieras.'},{t:'Reto en audios',d:'«Despertá a la mujer que ya sos».'},{t:'LIA',d:'Tu compañera de inteligencia artificial para el Journal.'}],
 si:['Te sentás frente a la hoja y no sabés qué escribir','Querés entender lo que sentís','Necesitás un ratito tuyo todos los días']},
{s:'kit',n:'Kit de Manifestación 2027',c:'Kit 2027',ico:'🌙',para:'la que ya está pensando en 2027',tapa:3,antes:18.99,precio:14,web:'https://manifestacion.romimanfiesta.com/',
 imp:`https://pago.romimanfiesta.com/checkout/kit-de-manifestacion-2027?cupon=${CUPON}`,
 gancho:'Tus diarios, tu calendario lunar y tu carta para abrir en diciembre. Lo empezás esta semana y el año te encuentra escribiendo.',
 app:{v:'img/app-kit',d:'Se llama «Mi Año Magnético 2027». Entrás con tu mail y te lleva paso a paso.',
  l:['🌱 Tu rueda de la vida','👑 Tu alter ego 2027','🖼️ Tu tablero de visión y evidencias','🔢 Ritual del día con contador 369','🌬️ Respiración guiada','🗺️ Tu mapa 2027','🎬 Las clases en video','🧘 Las meditaciones','💌 Calendario Glow Up: 30 cartas, una por día']},
 mas:[{t:'Meditaciones guiadas',d:'Unos minutos para bajar el ruido antes de escribir o empezar el día.'},{t:'Clase «Cómo escucharte cuando la mente no para»',d:'Casi 2 horas para distinguir el ruido de lo que de verdad deseás.'},{t:'Resumen y guía de «Deja de ser tú»',d:'Las ideas clave del libro de Joe Dispenza, simples, con ejercicios para tu rutina.'},{t:'Minicurso «Tu identidad ya está lista para liderar»',d:'Para reconocer las etiquetas que te limitan. Con cuaderno de trabajo.'}],
 si:['Querés arrancar el año sabiendo qué querés','Te gusta escribir tus deseos y ver cómo llegan','Te encantan las agendas lindas']},
{s:'evidencias',n:'Diario de Evidencias',c:'Evidencias',ico:'🔎',para:'la que no ve todo lo que avanzó',tapa:1,antes:15,precio:14,web:'https://diariodeevidencias.romimanfiesta.com/',
 hot:HOT('B106105767R','ypv8im2y'),
 gancho:'Tu mente cree lo que puede comprobar. Acá le juntás las pruebas, una hoja por vez.',
 mas:[{t:'6 clases grabadas',d:'Para mirar a tu ritmo.'},{t:'Experimento de evidencias',d:'3 audios cortos (emociones, hábitos y energía) con su journal.'}],
 si:['Lográs cosas y a la semana ya te parecen normales','Querés confiar más en vos','Necesitás ver que vas avanzando']},
{s:'club',n:'El Club de las Emociones',c:'Peques',ico:'🧸',para:'tu peque',tapa:5,antes:15,precio:12,web:'https://jounalingparapeques.romimanfiesta.com/',
 hot:HOT('I106186292J','uudlui5p'),
 gancho:'Más de 100 actividades para dibujar, pintar y contar lo que siente. Ideal para las vacaciones, lejos de la pantalla.',
 app:{v:'img/app-club',d:'Entrás con tu mail y ahí están todos sus cuadernos, para abrirlos o imprimirlos cuando quieras.',
  l:['📚 Los cuadernos del Club, uno por uno','🎁 Un estante con más bonos','🔮 Para vos: tu carta del día, con una frase y una pregunta','📱 Desde el celu o la compu']},
 mas:[],
 si:['Siente mucho y no sabe cómo decirlo','Querés más mesa y menos tablet','Buscás un regalo que use todo el verano']},
{s:'citas',n:'30 Citas Conmigo',c:'Citas',ico:'💐',para:'la que siempre se deja para después',tapa:3,antes:9.99,precio:5.99,web:'https://citasconmigo.romimanfiesta.com/',
 hot:HOT('X106487863Y','pz3tr3ap'),
 gancho:'Treinta planes con vos: comprarte flores, llevarte al cine, caminar sin apuro. Recortás las tarjetas y sacás una.',
 app:{v:'img/app-citas',d:'Entrás con tu mail y tenés tus citas siempre a mano.',
  l:['💐 Tus 30 citas y sus tarjetas','🗺️ Tu mapa de citas','🧰 Tu caja de herramientas','💌 «Carta para cuando…»','🧘 Las meditaciones','🔮 Tu carta del día, con una frase y una pregunta']},
 mas:[{t:'Mi caja de evidencias',d:'Un journal para guardar el ticket, la foto o la flor de cada cita.',f:'img/mas-caja.webp'},{t:'Cartas para hablarme bonito después de cada cita',d:'Para cuando aparece la vergüenza, la culpa o la duda.',f:'img/mas-cartas.webp'},{t:'Mi mapa de citas según lo que necesito hoy',d:'Elegís la cita desde lo que sentís: calma, cuerpo, disfrute, creatividad.'},{t:'2 meditaciones y 1 visualización',d:'«Me suelto para ser yo», «Que no se te olvide quién sos» y «Activa tu GPS interno».',f:'img/mas-meditaciones.webp'}],
 si:['Te cuesta darte un lugar sin culpa','Te da vergüenza hacer planes sola','Querés empezar por algo chiquito']}
];
