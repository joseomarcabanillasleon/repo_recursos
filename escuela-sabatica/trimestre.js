/*
 * Escuela Sabática · datos del trimestre.
 * Para un trimestre nuevo: cambia TRIMESTRE y la lista SEMANAS.
 * "juego" es el nombre de la carpeta dentro de juegos/.
 * Materiales con derechos de terceros: enlaza a la descarga oficial (URL), no subas el archivo.
 */
window.TRIMESTRE = {
  titulo: "Mi Biblia, mi tesoro",
  periodo: "4.º trimestre 2026",
  grupo: "Menores · 9 a 12 años · Año C",
  desde: "2026-10-03",
  hasta: "2026-12-26",
  descargas: {
    lecciones: { archivo: "https://a7activa.blogspot.com/2026/09/mi-biblia-mi-tesoro-c4.html", formato: "PDF", peso: "", detalles: "Descárgalo en el blog de Aula7activa", fuente: "Aula7activa", portada: "../assets/img/es-lecciones.webp" },
    mision:    { archivo: "https://www.adventistmission.org/", formato: "PDF", peso: "", detalles: "Se reparte en tu iglesia cada trimestre", fuente: "Misión Adventista", portada: "../assets/img/es-mision.webp" },
    presentacion: { archivo: "misioneros/Aventura_Misionera_en_Croacia.pptx", formato: "PPTX", peso: "25 MB", detalles: "15 diapositivas", portada: "../assets/img/es-croacia.webp" }
  }
};

/* Numeración del folleto oficial «Mi Biblia, mi tesoro» (Aula7activa, MBMT 9 a 12, 4.º trimestre): 13 lecciones.
   Las semanas ya pasadas se dejan como se dieron en clase; la 13 (26 dic) es la lección 13 del folleto. La lección 1, «Misioneros de Jesús», no tiene juego (juego: null).
   "extra" es un juego de más para esa semana que no corresponde a ninguna lección del folleto. */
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
      "juego": "leccion-11",
      "juegoTitulo": "¿Quién vivirá eternamente?",
      "juegoDesc": "Un tablero 3D por equipos hasta la puerta de la ciudad de Dios",
      "extra": {
        "juego": "leccion-12",
        "juegoTitulo": "Un hermoso nuevo mundo",
        "juegoDesc": "El lugar que nadie ha imaginado"
      }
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
      "titulo": "Y mientras esperamos… amor",
      "juego": "leccion-13",
      "juegoTitulo": "Y mientras esperamos… amor",
      "juegoDesc": "El mensaje sin vocales: la ruleta del amor"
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

window.LECCIONES_PENDIENTES = [];
