/*
 * Escuela Sabática · datos del trimestre.
 * Para un trimestre nuevo: cambia TRIMESTRE y la lista SEMANAS.
 * "juego" es el nombre de la carpeta dentro de juegos/.
 * "pasaje" y "preguntas" (preguntas de asombro) los usa la guía para maestros (maestros/).
 * Materiales con derechos de terceros: enlaza a la descarga oficial (URL), no subas el archivo.
 */
window.TRIMESTRE = {
  titulo: "Mi Biblia, mi tesoro",
  periodo: "4.º trimestre 2026",
  grupo: "Menores · 9 a 12 años · Año C",
  desde: "2026-10-03",
  hasta: "2026-12-26",
  descargas: {
    lecciones: { archivo: "mailto:infantil.aula7activa@gmail.com?subject=Lecciones%20Mi%20Biblia%2C%20mi%20tesoro%20%C2%B7%209-12%20a%C3%B1os%20%C2%B7%20A%C3%B1o%20C%20%C2%B7%204.%C2%BA%20trimestre", formato: "PDF", peso: "", detalles: "Pídelo a tu iglesia o a Aula7activa", fuente: "Aula7activa", portada: "../assets/img/es-lecciones.webp" },
    mision:    { archivo: "https://www.adventistmission.org/", formato: "PDF", peso: "", detalles: "Se reparte en tu iglesia cada trimestre", fuente: "Misión Adventista", portada: "../assets/img/es-mision.webp" },
    presentacion: { archivo: "misioneros/Aventura_Misionera_en_Croacia.pptx", formato: "PPTX", peso: "25 MB", detalles: "15 diapositivas", portada: "../assets/img/es-croacia.webp" }
  }
};

/* Numeración del libro «Mi Biblia, mi tesoro»: 14 lecciones; el sábado N del trimestre toca la lección N.
   La lección 1, «Misioneros de Jesús», no tiene juego (juego: null). La 14 queda pendiente de fecha. */
window.SEMANAS = [
  {
    "semana": 1,
    "fecha": "2026-10-03",
    "leccion": {
      "numero": 1,
      "titulo": "Misioneros de Jesús",
      "juego": null,
      "juegoTitulo": "",
      "juegoDesc": ""
    },
    "mision": {
      "pais": "Finlandia",
      "titulo": "Solo un amigo",
      "juego": "mision-3-oct",
      "juegoTitulo": "Solo un amigo",
      "juegoDesc": "Con la linterna por el invierno de Helsinki · Katarina"
    }
  },
  {
    "semana": 2,
    "fecha": "2026-10-10",
    "leccion": {
      "numero": 2,
      "titulo": "Debate en Jerusalén",
      "pasaje": "Hechos 15",
      "preguntas": [
        "Me pregunto cómo se sentían los creyentes que no eran judíos mientras esperaban la carta de Jerusalén.",
        "Me pregunto qué parte del concilio te parece la más importante.",
        "Me pregunto cuándo has tenido que escuchar a alguien que pensaba distinto que tú."
      ],
      "juego": "leccion-1",
      "juegoTitulo": "Debate en Jerusalén",
      "juegoDesc": "La balanza del concilio y una carta sellada para Antioquía"
    },
    "mision": {
      "pais": "Croacia",
      "titulo": "Valiente por Jesús",
      "juego": "mision-10-oct",
      "juegoTitulo": "Valiente por Jesús",
      "juegoDesc": "Lucjica y el rosco de letras: la única adventista de su clase"
    }
  },
  {
    "semana": 3,
    "fecha": "2026-10-17",
    "leccion": {
      "numero": 3,
      "titulo": "El evangelio en Europa",
      "pasaje": "Hechos 16",
      "preguntas": [
        "Me pregunto por qué Pablo y Silas cantaban a medianoche en la cárcel.",
        "Me pregunto dónde te habría gustado estar: con Lidia junto al río o en la cárcel de Filipos.",
        "Me pregunto qué pensó el carcelero cuando vio las puertas abiertas."
      ],
      "juego": "leccion-2",
      "juegoTitulo": "El evangelio en Europa",
      "juegoDesc": "El canto de medianoche: la visión, Lidia y la cárcel que se abrió"
    },
    "mision": {
      "pais": "Croacia",
      "titulo": "Una maleta llena de biblias",
      "juego": "mision-17-oct",
      "juegoTitulo": "Una maleta llena de biblias",
      "juegoDesc": "Nana: encajad las biblias en la maleta"
    }
  },
  {
    "semana": 4,
    "fecha": "2026-10-24",
    "leccion": {
      "numero": 4,
      "titulo": "En Macedonia y Grecia",
      "pasaje": "Hechos 17",
      "preguntas": [
        "Me pregunto qué buscaban los de Berea cuando comparaban lo que oían con las Escrituras.",
        "Me pregunto cómo se puede hablar de Dios a alguien que no lo conoce.",
        "Me pregunto qué parte de esta historia te hace pensar más."
      ],
      "juego": "leccion-3",
      "juegoTitulo": "Los detectives de Berea",
      "juegoDesc": "La lupa de Berea compara lo que dice la Escritura con lo que alguien cuenta"
    },
    "mision": {
      "pais": "Croacia",
      "titulo": "Milagro en medio de la calle",
      "juego": "mision-24-oct",
      "juegoTitulo": "Milagro en medio de la calle",
      "juegoDesc": "El dominó de la historia de Teodor"
    }
  },
  {
    "semana": 5,
    "fecha": "2026-10-31",
    "leccion": {
      "numero": 5,
      "titulo": "Pablo en Corinto y Éfeso",
      "pasaje": "Hechos 18 y 19",
      "preguntas": [
        "Me pregunto cómo era para Pablo fabricar tiendas mientras contaba la historia de Jesús.",
        "Me pregunto qué aprendieron Aquila y Priscila de Pablo, y qué aprendió Pablo de ellos.",
        "Me pregunto en qué parte de esta historia estás tú."
      ],
      "juego": "leccion-4",
      "juegoTitulo": "Pablo en Corinto y Éfeso",
      "juegoDesc": "Cose la historia puntada a puntada y levanta la tienda en 3D"
    },
    "mision": {
      "pais": "Croacia",
      "titulo": "La vida de un hijo de pastor",
      "juego": "croacia",
      "juegoTitulo": "El misterio de los planos perdidos",
      "juegoDesc": "Teodor y Anastasia"
    }
  },
  {
    "semana": 6,
    "fecha": "2026-11-07",
    "leccion": {
      "numero": 6,
      "titulo": "Alboroto en Éfeso",
      "pasaje": "Hechos 19",
      "preguntas": [
        "Me pregunto por qué tanta gente gritaba en el teatro sin saber para qué se había reunido.",
        "Me pregunto cómo se sentían los amigos de Pablo en medio del alboroto.",
        "Me pregunto qué hace hoy que alguien se enfade con quien sigue a Jesús."
      ],
      "juego": "leccion-5",
      "juegoTitulo": "Alboroto en Éfeso",
      "juegoDesc": "La caja del platero"
    },
    "mision": {
      "pais": "Polonia",
      "titulo": "Cinco años orando",
      "juego": "mision-kompas",
      "juegoTitulo": "Cinco años orando",
      "juegoDesc": "El árbol de oración de Filip"
    }
  },
  {
    "semana": 7,
    "fecha": "2026-11-14",
    "leccion": {
      "numero": 7,
      "titulo": "De vuelta a Jerusalén",
      "pasaje": "Hechos 20 y 21",
      "preguntas": [
        "Me pregunto qué sintieron los amigos de Pablo al despedirse de él junto al mar.",
        "Me pregunto por qué Pablo siguió hacia Jerusalén aunque le avisaron del peligro.",
        "Me pregunto a quién te cuesta más decir adiós."
      ],
      "juego": "leccion-6",
      "juegoTitulo": "La bitácora del Egeo",
      "juegoDesc": "Viaje en 3D: de Filipos a Jerusalén"
    },
    "mision": {
      "pais": "Polonia",
      "titulo": "Cómo multiplicar el dinero",
      "juego": "mision-14-nov",
      "juegoTitulo": "Cómo multiplicar el dinero",
      "juegoDesc": "Las monedas que se multiplicaron"
    }
  },
  {
    "semana": 8,
    "fecha": "2026-11-21",
    "leccion": {
      "numero": 8,
      "titulo": "Prisionero",
      "pasaje": "Hechos 21 a 23",
      "preguntas": [
        "Me pregunto qué pensaba Pablo mientras se lo llevaban preso.",
        "Me pregunto cómo pudo contar su historia delante de gente tan enfadada.",
        "Me pregunto quién ayudó a Pablo cuando estaba en peligro."
      ],
      "juego": "leccion-7",
      "juegoTitulo": "Prisionero",
      "juegoDesc": "El mensaje de la noche"
    },
    "mision": {
      "pais": "Polonia",
      "titulo": "La oración pidiendo una amiga",
      "juego": "mision-21-nov",
      "juegoTitulo": "La amiga misteriosa",
      "juegoDesc": "La oración de Miriam"
    }
  },
  {
    "semana": 9,
    "fecha": "2026-11-28",
    "leccion": {
      "numero": 9,
      "titulo": "Predicando a gobernantes",
      "pasaje": "Hechos 24 a 26",
      "preguntas": [
        "Me pregunto por qué Félix y Agripa escuchaban a Pablo y no terminaban de decidirse.",
        "Me pregunto qué le dirías tú sobre Jesús a un gobernante.",
        "Me pregunto qué parte de lo que contó Pablo es la más importante."
      ],
      "juego": "leccion-8",
      "juegoTitulo": "El preso inocente",
      "juegoDesc": "Predicando a gobernantes"
    },
    "mision": {
      "pais": "Polonia",
      "titulo": "La oración de Natan",
      "juego": "mision-28-nov",
      "juegoTitulo": "La oración de Natan",
      "juegoDesc": "La plaza misteriosa · De Ucrania a Kompas"
    }
  },
  {
    "semana": 10,
    "fecha": "2026-12-05",
    "leccion": {
      "numero": 10,
      "titulo": "Pablo en Roma",
      "pasaje": "Hechos 27 y 28",
      "preguntas": [
        "Me pregunto cómo se sentían los que iban en el barco durante la tormenta.",
        "Me pregunto por qué Pablo podía estar tranquilo cuando todos tenían miedo.",
        "Me pregunto qué hizo Pablo en Roma mientras esperaba."
      ],
      "juego": "leccion-9",
      "juegoTitulo": "Pablo en Roma",
      "juegoDesc": "El barco perdido · Hechos 27–28"
    },
    "mision": {
      "pais": "Polonia",
      "titulo": "Una mejor amiga",
      "juego": "mision-5-dic",
      "juegoTitulo": "Una mejor amiga",
      "juegoDesc": "Recompón las fotos rotas de Hanna y Polianna"
    }
  },
  {
    "semana": 11,
    "fecha": "2026-12-12",
    "leccion": {
      "numero": 11,
      "titulo": "El día que esperamos",
      "pasaje": "Hechos 1:9-11; Juan 14:1-3; 1 Tesalonicenses 4:16-17",
      "preguntas": [
        "Me pregunto cómo será el día en que Jesús vuelva.",
        "Me pregunto qué pensaban los discípulos mirando al cielo cuando Jesús se fue.",
        "Me pregunto qué parte de la promesa de Jesús te gusta más."
      ],
      "juego": "leccion-10",
      "juegoTitulo": "El día que esperamos",
      "juegoDesc": "Vigías del horizonte: ¿cómo volverá Jesús?"
    },
    "mision": {
      "pais": "Polonia",
      "titulo": "La «Biblia grande»",
      "juego": "mision-12-dic",
      "juegoTitulo": "La «Biblia grande»",
      "juegoDesc": "Estantería bíblica 3D y carrera de búsqueda en la Biblia"
    }
  },
  {
    "semana": 12,
    "fecha": "2026-12-19",
    "leccion": {
      "numero": 12,
      "titulo": "¿Quién vivirá eternamente?",
      "pasaje": "Juan 3:16; Romanos 3:23; Juan 6:47",
      "preguntas": [
        "Me pregunto qué significa para ti que Dios amó tanto al mundo.",
        "Me pregunto por qué la vida eterna es un regalo y no un premio.",
        "Me pregunto en qué parte de Juan 3:16 estás tú."
      ],
      "juego": "leccion-11",
      "juegoTitulo": "¿Quién vivirá eternamente?",
      "juegoDesc": "Un tablero 3D por equipos hasta la puerta de la ciudad de Dios"
    },
    "mision": {
      "pais": "Reino Unido",
      "titulo": "Cómo funciona la música",
      "juego": "mision-19-dic",
      "juegoTitulo": "La melodía misteriosa",
      "juegoDesc": "Amarissa y la música"
    }
  },
  {
    "semana": 13,
    "fecha": "2026-12-26",
    "leccion": {
      "numero": 13,
      "titulo": "Un hermoso nuevo mundo",
      "pasaje": "Isaías 11:6-9; Apocalipsis 21:1-4",
      "preguntas": [
        "Me pregunto qué será lo primero que quieras ver en la tierra nueva.",
        "Me pregunto cómo será un lugar donde ya no haya lágrimas.",
        "Me pregunto qué cosa de este mundo te gustaría que Dios hiciera nueva."
      ],
      "juego": "leccion-12",
      "juegoTitulo": "Un hermoso nuevo mundo",
      "juegoDesc": "El lugar que nadie ha imaginado"
    },
    "mision": {
      "pais": "13.er sábado",
      "titulo": "Tocar música para Jesús",
      "juego": "mision-26-dic",
      "juegoTitulo": "Tocar música para Jesús",
      "juegoDesc": "La partitura perdida: el gran concierto y el termómetro de la ofrenda"
    }
  }
];

window.LECCIONES_PENDIENTES = [
  {
    "numero": 14,
    "titulo": "Y mientras esperamos… amor",
    "pasaje": "1 Corintios 13:4-7; Juan 13:34-35",
    "preguntas": [
      "Me pregunto cuál de las formas del amor de 1 Corintios 13 es la más difícil.",
      "Me pregunto cómo sabrá la gente que somos amigos de Jesús.",
      "Me pregunto a quién podrías mostrar amor esta semana."
    ],
    "juego": "leccion-13",
    "juegoTitulo": "Y mientras esperamos… amor",
    "juegoDesc": "El mensaje sin vocales: la ruleta del amor"
  }
];
