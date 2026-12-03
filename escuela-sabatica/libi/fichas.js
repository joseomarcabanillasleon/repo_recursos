/*
 * Laboratorio LIBI · fichas por lección.
 * La página elige sola la ficha del sábado que toca (la fecha sale de ../trimestre.js).
 * Si un sábado no tiene ficha, la página funciona igual en modo libre: el maestro escribe el pasaje.
 *
 * Para añadir un sábado, copia una ficha y cambia:
 *   fecha     sábado en formato AAAA-MM-DD (igual que en trimestre.js)
 *   pasaje    lo que se lee en clase
 *   tema      "tormenta" o "amanecer" (el decorado de fondo)
 *   escenas   trozos para leer por turnos: versículos, título, en qué fijarse y un resumen corto
 *   clave     texto de un versículo para mostrarlo en pantalla si la clase lo elige (dominio público: Reina-Valera 1909)
 *   reserva   pregunta por si al grupo no se le ocurre ninguna
 *   pistas    preguntas que devuelven al texto mientras responden
 *   ensena    lo que el texto enseña, para que el moderador cierre
 *   vida      los dos cuadros finales: primero «nosotros», después «yo»
 *   reto      comienzo de la frase del compromiso
 */
window.LIBI_FICHAS = [
  {
    fecha: "2026-12-05",
    pasaje: "Hechos 27:13-38",
    tema: "tormenta",
    lema: "Catorce noches de tormenta. 276 personas a bordo. Un preso que no pierde la calma.",
    escenas: [
      { ref: "Hechos 27:13-20", titulo: "El viento huracanado",
        mira: "¿Qué van perdiendo los marineros, paso a paso?",
        resumen: "Sale un viento suave y zarpan confiados. De pronto un huracán arrastra el barco. Tiran la carga y los aparejos. Pasan muchos días sin ver el sol ni las estrellas y pierden toda esperanza de salvarse." },
      { ref: "Hechos 27:21-26", titulo: "Pablo se pone en pie",
        mira: "¿Quién habla con Pablo esa noche y qué le promete?",
        resumen: "Pablo anima a todos: nadie va a morir, solo se perderá el barco. Un ángel de Dios le ha dicho que no tema, que llegará ante César y que Dios le concede la vida de todos los que navegan con él." },
      { ref: "Hechos 27:27-32", titulo: "La noche catorce",
        mira: "¿Qué intentan hacer los marineros a escondidas?",
        resumen: "A medianoche notan que hay tierra cerca. Los marineros quieren escapar en el bote. Pablo avisa: si ellos no se quedan, los demás no podrán salvarse. Los soldados cortan las cuerdas del bote." },
      { ref: "Hechos 27:33-38", titulo: "Pan antes del amanecer",
        mira: "¿Qué hace Pablo delante de todos antes de comer?",
        resumen: "Llevan catorce días casi sin comer. Pablo les pide que coman, toma pan, da gracias a Dios delante de todos y empieza a comer. Los 276 se animan y comen también." }
    ],
    clave: { ref: "Hechos 27:24", version: "Reina-Valera 1909",
      texto: "Pablo, no temas; es menester que seas presentado delante de César; y he aquí, Dios te ha dado todos los que navegan contigo." },
    reserva: "¿Podemos ser de bendición para otras personas en cualquier situación?",
    pistas: [
      { ref: "v. 24", texto: "¿A quién le concede Dios la vida de los demás pasajeros? ¿Por qué será?" },
      { ref: "vv. 22 y 25", texto: "¿De dónde saca Pablo el ánimo que reparte?" },
      { ref: "v. 31", texto: "¿Qué pasaba si no hacían caso de lo que decía Pablo?" },
      { ref: "vv. 35-36", texto: "¿Qué hizo Pablo que cambió el ánimo de 276 personas?" }
    ],
    ensena: "Pablo era un preso, no mandaba en el barco y la tormenta no paró. Aun así, Dios lo usó para cuidar de todos. Pablo creyó lo que Dios le dijo y lo compartió con palabras y con hechos: animó, avisó, dio gracias y repartió pan.",
    vida: [
      { titulo: "¿En qué situaciones somos una bendición?", pregunta: "Nosotros, como grupo, como familia, como iglesia.", ejemplo: "En el cole, en casa, con un vecino…" },
      { titulo: "¿En qué momentos soy yo una bendición?", pregunta: "Cada uno habla de sí mismo: «Cuando yo…».", ejemplo: "Cuando escucho, cuando animo, cuando comparto…" }
    ],
    reto: "Esta semana quiero ser de bendición para…"
  }
];

/* Ficha en blanco para cualquier pasaje (modo libre o sábado sin ficha). */
window.LIBI_LIBRE = {
  tema: "amanecer",
  lema: "Biblias abiertas. Hoy las preguntas las hacéis vosotros.",
  escenas: [
    { ref: "", titulo: "Leemos despacio",
      mira: "¿Quién aparece? ¿Dónde están? ¿Qué pasa primero y qué pasa después?",
      resumen: "Contadlo entre todos con vuestras palabras, sin mirar la Biblia. Después comprobad en el texto si falta algo." }
  ],
  clave: null,
  reserva: "",
  pistas: [
    { ref: "Texto", texto: "¿En qué versículo te apoyas para decir eso?" },
    { ref: "Personas", texto: "¿Qué hace y qué dice cada personaje?" },
    { ref: "Dios", texto: "¿Qué muestra esta historia de cómo es Dios?" }
  ],
  ensena: "",
  vida: [
    { titulo: "¿En qué situaciones pasa esto?", pregunta: "Nosotros, como grupo, como familia, como iglesia.", ejemplo: "En el cole, en casa, con los amigos…" },
    { titulo: "¿En qué momentos lo vivo yo?", pregunta: "Cada uno habla de sí mismo: «Cuando yo…».", ejemplo: "Cuando yo…" }
  ],
  reto: "Esta semana voy a…"
};
