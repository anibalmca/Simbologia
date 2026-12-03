import { CatalogComponentItem, CatalogSection } from '../types/electrical';

export const CATALOG_SECTIONS: CatalogSection[] = [
  {
    id: 'protecciones',
    number: '01',
    title: 'Protecciones Eléctricas',
    subtitle: 'Dispositivos de corte automático frente a sobrecargas, cortocircuitos y fallas a tierra.',
  },
  {
    id: 'maniobra',
    number: '02',
    title: 'Maniobra y Potencia',
    subtitle: 'Elementos electromecánicos de conmutación, retención de mando y temporización industrial.',
  },
  {
    id: 'mando',
    number: '03',
    title: 'Mando y Señalización',
    subtitle: 'Interfaces hombre-máquina para arranque, paro, emergencia, selección y estado visual.',
  },
  {
    id: 'maquinas',
    number: '04',
    title: 'Motores y Alimentación',
    subtitle: 'Motores eléctricos rotativos, conversión de tensión, barras de suministro trifásico y puesta a tierra.',
  },
];

export const CATALOG_COMPONENTS: CatalogComponentItem[] = [
  // SECCIÓN 1: PROTECCIONES ELÉCTRICAS
  {
    id: 'itm-1p',
    sectionId: 'protecciones',
    name: 'Interruptor Termomagnético Monopolar (ITM 1P)',
    shortCode: 'Q / F',
    iecRef: 'IEC 60617 S00284 · IEC 60898',
    terminals: '1 - 2',
    whatIsIt:
      'Dispositivo de protección automática de un solo polo que combina disparo térmico (lámina bimetálica para sobrecargas sostenidas) y disparo magnético (bobina instantánea para cortocircuitos).',
    panelPurpose:
      'Protege la línea de fase del circuito de mando o maniobra (220 VAC / 110 VAC / 24 VDC), alimentaciones de PLC, fuentes conmutadas y pilotos de señalización dentro del tablero eléctrico.',
    technicalNotes: 'Curvas habituales: Curva C para cargas generales y maniobra; Curva D para transformadores.',
  },
  {
    id: 'itm-3p',
    sectionId: 'protecciones',
    name: 'Interruptor Termomagnético Trifásico (ITM 3P)',
    shortCode: 'Q1',
    iecRef: 'IEC 60617 S00284 · IEC 60947-2',
    terminals: '1-2 · 3-4 · 5-6',
    whatIsIt:
      'Interruptor automático tripolar con mecanismo de disparo común en las tres fases (L1, L2, L3), garantizando apertura simultánea ante cualquier sobrecarga o cortocircuito en una o más líneas.',
    panelPurpose:
      'Actúa como protección general de cabecera en circuitos de fuerza trifásicos o alimentadores principales hacia contactores, variadores de frecuencia (VFD) y arrancadores suaves.',
    technicalNotes: 'Montaje en riel DIN de 35 mm o placa base (caja moldeada MCCB para corrientes superiores a 100 A).',
  },
  {
    id: 'id-rcd',
    sectionId: 'protecciones',
    name: 'Interruptor Diferencial (ID / RCD)',
    shortCode: 'F / Q',
    iecRef: 'IEC 60617 · IEC 61008',
    terminals: '1-2 · N-N (o 1-2-3-4-5-6-N)',
    whatIsIt:
      'Aparato de protección contra contactos indirectos y fugas de corriente a tierra. Incorpora un transformador toroidal que compara la corriente entrante con la saliente; si la diferencia supera su sensibilidad (ej. 30 mA o 300 mA), dispara al instante.',
    panelPurpose:
      'Salva vidas humanas y previene incendios eléctricos en tableros de máquinas, tomas de mantenimiento en gabinete y circuitos con riesgo de falla de aislamiento.',
    technicalNotes: 'Clase AC (corriente alterna), Clase A (alterna + continua pulsante) y Clase B (variadores trifásicos).',
  },
  {
    id: 'guardamotor',
    sectionId: 'protecciones',
    name: 'Guardamotor Magnetotérmico',
    shortCode: 'Q1 / QM',
    iecRef: 'IEC 60947-4-1',
    terminals: '1L1-2T1 · 3L2-4T2 · 5L3-6T3',
    whatIsIt:
      'Disyuntor motor específico con relé térmico regulable integrado (dial frontal en amperios) y disparo magnético calibrado a ~12–14×In para tolerar el pico de arranque del motor sin disparos falsos.',
    panelPurpose:
      'Protege integralmente motores trifásicos contra sobrecarga, cortocircuito y pérdida de fase en un solo cuerpo compacto, permitiendo además el seccionamiento manual seguro en cabecera.',
    technicalNotes: 'Admite bloques de contactos auxiliares frontales o laterales (NA/NC) para indicar disparo en PLC o piloto.',
  },
  {
    id: 'rele-termico',
    sectionId: 'protecciones',
    name: 'Relé Térmico de Sobrecarga',
    shortCode: 'F2',
    iecRef: 'IEC 60617 S00265 · IEC 60947-4-1',
    terminals: '1-2 · 3-4 · 5-6 · Aux 95-96 / 97-98',
    whatIsIt:
      'Elemento bimetálico sensible a la sobrecorriente prolongada y al desequilibrio/falta de fase. No corta directamente la corriente de potencia, sino que conmuta sus contactos auxiliares de mando (95-96 NC y 97-98 NA).',
    panelPurpose:
      'Se acopla directamente bajo el contactor principal (KM) para proteger el bobinado del motor contra calentamiento excesivo, abriendo la bobina del contactor (95-96) y encendiendo alarma de falla (97-98).',
    technicalNotes: 'Dispone de selector de rearme Manual/Automático (M/A), botón TEST y botón STOP rojo.',
  },
  {
    id: 'fusible',
    sectionId: 'protecciones',
    name: 'Fusible Industrial / Portafusible',
    shortCode: 'F1',
    iecRef: 'IEC 60617 S00283 · IEC 60269',
    terminals: '1 - 2',
    whatIsIt:
      'Dispositivo de protección por fusión de un hilo o lámina calibrada dentro de un cuerpo cerámico con arena de cuarzo extintora de arco. Ofrece altísimo poder de ruptura ante cortocircuitos severos.',
    panelPurpose:
      'Protege circuitos de mando, transformadores, rectificadores de potencia (fusibles ultrarrápidos) y entradas de medición con coordinación selectiva en tableros de distribución.',
    technicalNotes: 'Curva gG para uso general y curva aM (acompañamiento motor) exclusiva contra cortocircuitos.',
  },
  {
    id: 'seccionador',
    sectionId: 'protecciones',
    name: 'Seccionador Bajo Carga Trifásico',
    shortCode: 'QS',
    iecRef: 'IEC 60617 S00230 · IEC 60947-3',
    terminals: '1-2 · 3-4 · 5-6',
    whatIsIt:
      'Interruptor mecánico de maniobra con distancia de aislamiento certificada capaz de establecer e interrumpir la corriente nominal de carga en seguridad, provisto de mando rotativo bloqueable con candado.',
    panelPurpose:
      'Actúa como interruptor principal en puerta de tablero eléctrico para aislar totalmente la energía durante mantenimiento (bloqueo LOTO), impidiendo la apertura de la puerta cuando está energizado.',
    technicalNotes: 'No posee disparo automático por sobrecorriente; debe combinarse con fusibles o ITM aguas abajo.',
  },

  // SECCIÓN 2: MANIOBRA Y POTENCIA
  {
    id: 'contactor-3p',
    sectionId: 'maniobra',
    name: 'Contactor Electromagnético Trifásico',
    shortCode: 'KM1',
    iecRef: 'IEC 60617 · IEC 60947-4-1',
    terminals: 'A1-A2 · 1-2 · 3-4 · 5-6 · 13-14',
    whatIsIt:
      'Interruptor electromecánico comandado a distancia mediante un electroimán (bobina A1-A2). Al energizarse la bobina, atrae el núcleo móvil cerrando los polos principales de potencia y conmutando los contactos auxiliares.',
    panelPurpose:
      'Es el actuador fundamental de maniobra en tableros de automatización: permite gobernar motores de alta potencia desde pulsadores, relés o salidas de PLC con total aislamiento galvánico.',
    technicalNotes: 'Categorías de empleo IEC: AC-3 para motores jaula de ardilla y AC-1 para cargas resistivas.',
  },
  {
    id: 'contacto-fuerza-na',
    sectionId: 'maniobra',
    name: 'Contactos Principales de Fuerza (NA)',
    shortCode: 'KM (1-2 / 3-4 / 5-6)',
    iecRef: 'IEC 60617 S00229',
    terminals: '1L1-2T1 · 3L2-4T2 · 5L3-6T3',
    whatIsIt:
      'Conjunto tripolar de contactos robustos de aleación plata-óxido de cadmio/estaño dotados de cámaras apagachispas para soportar elevadas corrientes de arranque e interrupción inductiva.',
    panelPurpose:
      'Conducen la energía trifásica hacia los bornes del motor o resistencia industrial únicamente cuando la bobina del contactor asociado está energizada.',
    technicalNotes: 'Numeración normalizada de un solo dígito: impares (1, 3, 5) arriba y pares (2, 4, 6) abajo.',
  },
  {
    id: 'contacto-fuerza-nc',
    sectionId: 'maniobra',
    name: 'Contactos de Fuerza Normalmente Cerrados (NC)',
    shortCode: 'KM (NC Fuerza)',
    iecRef: 'IEC 60617 S00231',
    terminals: '1-2 · 3-4 · 5-6 (R1-R2 / R3-R4)',
    whatIsIt:
      'Polos de potencia diseñados para permanecer cerrados en reposo y abrirse cuando se excita la bobina del contactor.',
    panelPurpose:
      'Se emplean en circuitos de frenado dinámico por cortocircuito estatórico, conmutación de bancos de transferencia de carga o descarga de resistencias en sistemas especiales.',
    technicalNotes: 'Menos frecuentes que los polos NA; en inversores de red suelen acompañarse de enclavamiento mecánico.',
  },
  {
    id: 'contacto-aux-na',
    sectionId: 'maniobra',
    name: 'Contacto Auxiliar Normalmente Abierto (NA)',
    shortCode: 'KM (13-14)',
    iecRef: 'IEC 60617 S00227',
    terminals: '13 - 14 (23-24 · 33-34)',
    whatIsIt:
      'Contacto de baja corriente (típicamente 6 A – 10 A) vinculado mecánicamente al contactor o relé; permanece abierto en reposo y cierra al activarse la bobina.',
    panelPurpose:
      'Fundamental para realizar el enclavamiento o auto-retención eléctrica en paralelo al pulsador de marcha (S1), además de enviar señales de confirmación de estado a pilotos verdes o entradas digitales de PLC.',
    technicalNotes: 'La terminación numérica estándar para contactos auxiliares NA siempre es 3 y 4 (ej. 13-14, 43-44).',
  },
  {
    id: 'contacto-aux-nc',
    sectionId: 'maniobra',
    name: 'Contacto Auxiliar Normalmente Cerrado (NC)',
    shortCode: 'KM (21-22)',
    iecRef: 'IEC 60617 S00228',
    terminals: '21 - 22 (11-12 · 31-32)',
    whatIsIt:
      'Contacto de control que permite el paso de corriente en estado de reposo y se abre instantáneamente al energizarse el contactor o relé al que pertenece.',
    panelPurpose:
      'Imprescindible para el enclavamiento eléctrico cruzado entre contactores opuestos (ej. inversión de giro KM1/KM2 o arranque estrella-triángulo) evitando cortocircuitos entre fases, y para señalización de paro.',
    technicalNotes: 'La terminación numérica normalizada para contactos auxiliares NC siempre es 1 y 2 (ej. 11-12, 21-22).',
  },
  {
    id: 'temporizador-ton',
    sectionId: 'maniobra',
    name: 'Relé Temporizador a la Conexión (TON)',
    shortCode: 'KT (TON)',
    iecRef: 'IEC 60617 S00349 · S00247',
    terminals: 'A1-A2 · 15-16-18 (55-56 / 67-68)',
    whatIsIt:
      'Relé cuyo mecanismo electrónico o neumático inicia un conteo de tiempo ajustable desde el instante en que su bobina A1-A2 recibe tensión; una vez transcurrido el retardo T, conmuta sus contactos.',
    panelPurpose:
      'Gobierna secuencias automáticas como la transición de Estrella a Triángulo en motores de media/alta potencia, arranque escalonado de bombas y retardos de alarma.',
    technicalNotes: 'Al desenergizar la bobina A1-A2, los contactos retornan inmediatamente a su posición de reposo.',
  },
  {
    id: 'temporizador-tof',
    sectionId: 'maniobra',
    name: 'Relé Temporizador a la Desconexión (TOF)',
    shortCode: 'KT (TOF)',
    iecRef: 'IEC 60617 S00350 · S00249',
    terminals: 'A1-A2 · Y1 · 15-16-18',
    whatIsIt:
      'Relé temporizado que conmuta sus contactos instantáneamente al recibir señal de activación y mantiene ese estado durante el tiempo programado T después de retirar la señal de disparo.',
    panelPurpose:
      'Se utiliza en ventilación post-parada de hornos, lubricación auxiliar tras detener una máquina herramienta o temporización de alumbrado en gabinetes.',
    technicalNotes: 'Requiere alimentación permanente en A1-A2 y disparo en borne B1/Y1 (en modelos electrónicos) o reserva capacitiva.',
  },

  // SECCIÓN 3: MANDO Y SEÑALIZACIÓN
  {
    id: 'pulsador-na',
    sectionId: 'mando',
    name: 'Pulsador de Marcha (NA)',
    shortCode: 'S1',
    iecRef: 'IEC 60617 S00237',
    terminals: '3 - 4 (13 - 14)',
    whatIsIt:
      'Mando manual momentáneo con retorno por resorte y cámara de contacto normalmente abierta. Cierra el circuito únicamente mientras el operador mantiene presionado el botón (habitualmente verde).',
    panelPurpose:
      'Genera la orden de arranque o inicio de ciclo en puerta de tablero o botonera de campo, excitando la bobina del contactor o enviando pulso de inicio al PLC.',
    technicalNotes: 'Diámetro estándar de montaje en puerta industrial: 22.5 mm (IP65).',
  },
  {
    id: 'pulsador-nc',
    sectionId: 'mando',
    name: 'Pulsador de Paro (NC)',
    shortCode: 'S0',
    iecRef: 'IEC 60617 S00238',
    terminals: '1 - 2 (11 - 12)',
    whatIsIt:
      'Pulsador momentáneo con retorno por resorte y bloque normalmente cerrado de color rojo o negro. Interrumpe el flujo eléctrico al ser presionado.',
    panelPurpose:
      'Se conecta en serie en la rama principal de mando para detener de forma segura y prioritaria la retención de los contactores y detener la máquina.',
    technicalNotes: 'Por seguridad funcional, los pulsadores de paro siempre utilizan contacto NC de apertura positiva.',
  },
  {
    id: 'pulsador-doble',
    sectionId: 'mando',
    name: 'Pulsador Doble Cámara (NA + NC)',
    shortCode: 'S2 / S3',
    iecRef: 'IEC 60617 S00237 + S00238',
    terminals: '11-12 (NC) · 23-24 (NA)',
    whatIsIt:
      'Actuador mecánico que acciona simultáneamente dos bloques de contacto independientes (uno normalmente cerrado y otro normalmente abierto) desde un único vástago.',
    panelPurpose:
      'Permite realizar enclavamiento directo por pulsador en maniobras de inversión de giro sin pasar por paro previo, abriendo un contactor antes de cerrar el sentido contrario.',
    technicalNotes: 'Disponible también en formato doble tecla Marcha/Paro (I/O) en un solo orificio de 22 mm.',
  },
  {
    id: 'parada-emergencia',
    sectionId: 'mando',
    name: 'Parada de Emergencia Tipo Seta',
    shortCode: 'S0E / PE',
    iecRef: 'IEC 60617 S00241 · ISO 13850',
    terminals: '11 - 12 (21 - 22)',
    whatIsIt:
      'Pulsador cabezal hongo rojo sobre placa amarilla con enclavamiento mecánico retenido y contactos NC de ruptura positiva. Tras pulsarse queda bloqueado hasta ser girado o halado.',
    panelPurpose:
      'Corta de forma inmediata e inequívoca la alimentación de maniobra o relé de seguridad ante peligro inminente para el operario o la maquinaria.',
    technicalNotes: 'Norma ISO 13850 exige accionamiento por golpe de palma, retención mecánica y rearme manual deliberado.',
  },
  {
    id: 'selector-rotativo',
    sectionId: 'mando',
    name: 'Selector Rotativo (2 / 3 Posiciones)',
    shortCode: 'SA',
    iecRef: 'IEC 60617 S00243',
    terminals: '13-14 · 23-24',
    whatIsIt:
      'Conmutador de mando giratorio con maneta de 2 posiciones (0-1) o 3 posiciones (1-0-2), de acción mantenida o con retorno al centro.',
    panelPurpose:
      'Selecciona modos de operación en el tablero industrial: Manual / Automático (MAN-0-AUT), Local / Remoto, o selección directa de bombas Bomba 1 / Bomba 2.',
    technicalNotes: 'Las levas internas permiten programar diagramas de cierre complejos según el ángulo de giro.',
  },
  {
    id: 'piloto-luminoso',
    sectionId: 'mando',
    name: 'Piloto Luminoso / Lámpara de Señalización',
    shortCode: 'H1 / H2',
    iecRef: 'IEC 60617 S00826',
    terminals: 'X1 - X2',
    whatIsIt:
      'Indicador óptico LED industrial de alta luminosidad montado en puerta de gabinete (colores normalizados IEC 60204-1: verde, rojo, ámbar, azul, blanco).',
    panelPurpose:
      'Informa visualmente al operador del estado del proceso: motor en marcha (Verde), falla o sobrecarga térmica (Ámbar/Rojo), tensión presente (Blanco) o rearme requerido (Azul).',
    technicalNotes: 'Tensiones típicas: 24 VAC/DC y 220 VAC con protección contra transitorios.',
  },
  {
    id: 'final-carrera',
    sectionId: 'mando',
    name: 'Final de Carrera (Interruptor de Posición)',
    shortCode: 'FC / SQ',
    iecRef: 'IEC 60617 S00245',
    terminals: '11-12 (NC) · 23-24 (NA)',
    whatIsIt:
      'Sensor electromecánico accionado por contacto físico mediante palanca con rodillo, émbolo o varilla que conmuta contactos internos NA+NC al llegar una pieza móvil a su límite.',
    panelPurpose:
      'Limita recorridos en portones industriales, ascensores, prensas y cintas transportadoras, deteniendo automáticamente el motor al alcanzar el extremo de carrera.',
    technicalNotes: 'Carcasa metálica o termoplástica con grado de protección IP66/IP67 para ambientes severos.',
  },

  // SECCIÓN 4: MÁQUINAS ELÉCTRICAS Y ALIMENTACIÓN
  {
    id: 'motor-trifasico',
    sectionId: 'maquinas',
    name: 'Motor Asíncrono Trifásico',
    shortCode: 'M1',
    iecRef: 'IEC 60617 S00902 · IEC 60034',
    terminals: 'U1-V1-W1 · U2-V2-W2 · PE',
    whatIsIt:
      'Máquina eléctrica rotativa de corriente alterna con rotor jaula de ardilla y tres devanados estatóricos desfasados 120°. Convierte energía eléctrica trifásica en par mecánico.',
    panelPurpose:
      'Es la carga principal accionada desde el tablero de fuerza para mover bombas centrífugas, ventiladores, compresores, mezcladores y fajas transportadoras. Permite invertir giro permutando dos fases.',
    technicalNotes: 'Bornera de 6 bornes permite conexión en Estrella (mayor tensión) o Triángulo (menor tensión).',
  },
  {
    id: 'motor-monofasico',
    sectionId: 'maquinas',
    name: 'Motor Monofásico (Con Condensador)',
    shortCode: 'M2',
    iecRef: 'IEC 60617 S00901',
    terminals: 'U1-U2 (Trabajo) · Z1-Z2 (Arranque) · PE',
    whatIsIt:
      'Motor de inducción alimentado por una fase y neutro (1~) que incorpora un devanado auxiliar en serie con un capacitor de arranque o permanente para generar el campo rotativo inicial.',
    panelPurpose:
      'Acciona cargas de pequeña potencia (0.25 HP a 3 HP) en sistemas auxiliares, extractores, dosificadores y compresores donde solo se dispone de red monofásica.',
    technicalNotes: 'Requiere protección térmica ajustada a su corriente nominal (generalmente superior a un 3~ equivalente).',
  },
  {
    id: 'transformador',
    sectionId: 'maquinas',
    name: 'Transformador de Mando / Potencia',
    shortCode: 'T1',
    iecRef: 'IEC 60617 S00846',
    terminals: 'Primario (0-220-380-440V) · Secundario (0-24V)',
    whatIsIt:
      'Máquina eléctrica estática basada en inducción electromagnética que adapta niveles de tensión alterna proporcionando aislamiento galvánico entre primario y secundario.',
    panelPurpose:
      'Reduce la tensión de barra (ej. 380/440 VAC) a tensión segura de maniobra (24 VAC o 110 VAC) para alimentar bobinas de contactores, pulsadores en puerta y relés de control.',
    technicalNotes: 'Un polo del secundario (0V) suele conectarse a tierra funcional para detectar fallas a masa en mando.',
  },
  {
    id: 'fuente-dc',
    sectionId: 'maquinas',
    name: 'Fuente de Alimentación DC (24 VDC)',
    shortCode: 'G1 / PS1',
    iecRef: 'IEC 60617 S00856',
    terminals: 'Entrada L-N-PE · Salida +24V / 0V (-)',
    whatIsIt:
      'Convertidor electrónico conmutado (SMPS) de montaje en riel DIN que rectifica, filtra y regula corriente alterna (100–240 VAC) en corriente continua estabilizada de 24 VDC.',
    panelPurpose:
      'Alimenta PLC, pantallas HMI, sensores inductivos/fotoeléctricos, electroválvulas DC, relés de seguridad y módulos de comunicación industrial dentro del tablero.',
    technicalNotes: 'Incluye protección interna contra sobrecarga/cortocircuito y ajuste fino de tensión (24–28 VDC).',
  },
  {
    id: 'lineas-trifasicas',
    sectionId: 'maquinas',
    name: 'Líneas Trifásicas de Alimentación (L1, L2, L3)',
    shortCode: 'L1 / L2 / L3',
    iecRef: 'IEC 60617 · IEC 60445',
    terminals: 'L1 (R) · L2 (S) · L3 (T)',
    whatIsIt:
      'Sistema de tres conductores activos (fases) con tensiones sinusoidales de igual amplitud y desfasadas exactamente 120° eléctricos entre sí.',
    panelPurpose:
      'Constituyen las barras principales o repartidores modulares de entrada de potencia en el tablero industrial, desde donde se distribuye energía hacia todos los circuitos derivados.',
    technicalNotes: 'Código de colores IEC habitual: L1 Marrón, L2 Negro, L3 Gris (o Rojo/Negro/Azul según norma local).',
  },
  {
    id: 'neutro-tierra',
    sectionId: 'maquinas',
    name: 'Neutro (N) y Puesta a Tierra (PE)',
    shortCode: 'N / PE',
    iecRef: 'IEC 60617 S00192 · IEC 60445',
    terminals: 'N (Azul) · PE (Verde/Amarillo)',
    whatIsIt:
      'El Neutro (N) es el conductor conectado al punto estrella del transformador para retorno monofásico (220/127 V); la Puesta a Tierra de Protección (PE) une masas metálicas al electrodo de tierra.',
    panelPurpose:
      'La barra de Neutro cierra circuitos de mando a 220 VAC y fuentes monofásicas; la bornera PE protege a los operarios drenando corrientes de falla desde la puerta, chasis y carcasa de motores.',
    technicalNotes: 'Nunca debe interrumpirse el conductor PE mediante fusibles o interruptores unipolares.',
  },
];
