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
      "titulo": "Y mientras esperamos… amor",
      "juego": "t4-l13",
      "juegoTitulo": "Y mientras esperamos… amor",
      "juegoDesc": "Repaso animado y, después, el juego: Cuatro amores, un corazón (cuatro retos con dibujos para responder en grupo)"
    },
    "mision": {
      "pais": "13.er sábado",
      "titulo": "Tocar música para Jesús",
      "juego": "t4-m13",
      "juegoTitulo": "Tocar música para Jesús",
      "juegoDesc": "Repaso animado de la historia de Yeron y, después, el juego: Concierto para Jesús (cinco retos para encender la orquesta)"
    }
  }
];

window.LECCIONES_PENDIENTES = [];

/* ===== 1.er trimestre 2027 · Año A ===== 
   Lecciones: índice del folleto oficial «Mi Biblia, mi tesoro» 9 a 12 (Aula7activa). 
   Misionero: «Misión Adventista: Niños», División Africana Centro-Occidental.
   Aquí solo van títulos y enlaces a la fuente; los folletos no se suben a esta web.
   La página cambia sola a este trimestre el domingo 27 de diciembre de 2026. */
(function () {
  var T2027_1 = {
    titulo: "Mi Biblia, mi tesoro",
    periodo: "1.er trimestre 2027",
    grupo: "Menores · 9 a 12 años · Año A",
    desde: "2027-01-02",
    hasta: "2027-03-27",
    descargas: {
      lecciones: { archivo: "https://a7activa.blogspot.com/", formato: "PDF", peso: "", detalles: "Descárgalo en el blog de Aula7activa", fuente: "Aula7activa", portada: "../assets/img/es-lecciones.webp" },
      mision:    { archivo: "https://downloads.adventistas.org/es/ministerio-infantil/manuales-y-guias/informativo-mundial-de-las-misiones-2027-ninos/", formato: "PDF", peso: "2 MB", detalles: "División Africana Centro-Occidental · descarga oficial", fuente: "Adventistas.org", portada: "../assets/img/es-mision.webp" }
    }
  };
  var S2027_1 = [
  {
    "semana": 1,
    "fecha": "2027-01-02",
    "leccion": {
      "numero": 1,
      "titulo": "¿Qué es la Biblia?",
      "juego": "t1-l01",
      "juegoTitulo": "La estantería y los escritores",
      "juegoDesc": "Repaso animado y, después, ordena los libros de la Biblia y completa los nombres de sus escritores",
      "imprimibles": {"base": "imprimibles/2027-01-02/", "guia": "0-guia-y-soluciones.pdf", "todo": "leccion-1-todo.pdf", "acts": [
        {"t": "Ficha", "n": "La biblioteca de 66 libros", "f": "1-la-biblioteca-de-66-libros.pdf"},
        {"t": "Ficha", "n": "Mensaje en clave", "f": "2-mensaje-en-clave.pdf"},
        {"t": "Manualidad", "n": "Mi mini Biblia de bolsillo", "f": "3-mi-mini-biblia-de-bolsillo.pdf"},
        {"t": "Dinámica de grupo", "n": "Carrera a la estantería", "f": "4-carrera-a-la-estanteria.pdf"},
        {"t": "Para casa", "n": "7 días con mi Biblia", "f": "5-siete-dias-con-mi-biblia.pdf"}]}
    },
    "mision": {
      "pais": "Guinea Ecuatorial",
      "titulo": "«Soy Conquistador fuerte y fiel»",
      "juego": "t1-m01",
      "juegoTitulo": "Amigos que acercan",
      "juegoDesc": "Repaso animado de la historia de José y, después, ¿qué haría un buen amigo?"
    }
  },
  {
    "semana": 2,
    "fecha": "2027-01-09",
    "leccion": {
      "numero": 2,
      "titulo": "¿Cómo es Dios?",
      "juego": "t1-l02",
      "juegoTitulo": "La constelación",
      "juegoDesc": "Repaso animado y, después, enciende una estrella por cada cualidad de Dios",
      "imprimibles": {"base": "imprimibles/2027-01-09/", "guia": "0-guia-y-soluciones.pdf", "todo": "leccion-2-todo.pdf", "acts": [{"t": "Ficha", "n": "Busca y une: ¿cómo es Dios?", "f": "1-busca-y-une-como-es-dios.pdf"}, {"t": "Ficha", "n": "Mensaje en clave: el poder de Dios", "f": "2-mensaje-en-clave-el-poder-de-dios.pdf"}, {"t": "Manualidad", "n": "El dado «Dios es…»", "f": "3-el-dado-dios-es.pdf"}, {"t": "Dinámica de grupo", "n": "Parejas: ¿cómo es Dios?", "f": "4-parejas-como-es-dios.pdf"}, {"t": "Para casa", "n": "7 días para conocer a Dios", "f": "5-7-dias-para-conocer-a-dios.pdf"}]}
    },
    "mision": {
      "pais": "Costa de Marfil",
      "titulo": "Un Dios muy especial",
      "juego": "t1-m02",
      "juegoTitulo": "Tira de la cuerda",
      "juegoDesc": "Repaso animado de la historia de Naomi y, después, sácala de la arena acertando"
    }
  },
  {
    "semana": 3,
    "fecha": "2027-01-16",
    "leccion": {
      "numero": 3,
      "titulo": "Dios crea un nuevo mundo",
      "juego": "t1-l03",
      "juegoTitulo": "Construye el planeta",
      "juegoDesc": "Repaso animado y, después, coloca cada cosa en su día de la creación",
      "imprimibles": {"base": "imprimibles/2027-01-16/", "guia": "0-guia-y-soluciones.pdf", "todo": "leccion-3-todo.pdf", "acts": [{"t": "Ficha", "n": "Ordena la creación", "f": "1-ordena-la-creacion.pdf"}, {"t": "Ficha", "n": "¿Verdad o no?", "f": "2-verdad-o-no.pdf"}, {"t": "Manualidad", "n": "La guirnalda de la creación", "f": "3-la-guirnalda-de-la-creacion.pdf"}, {"t": "Dinámica de grupo", "n": "Bingo de la creación", "f": "4-bingo-de-la-creacion.pdf"}, {"t": "Para casa", "n": "Explorador de la creación", "f": "5-explorador-de-la-creacion.pdf"}]}
    },
    "mision": {
      "pais": "Costa de Marfil",
      "titulo": "Una vida transformada",
      "juego": "t1-m03",
      "juegoTitulo": "Antes y después",
      "juegoDesc": "Repaso animado de la historia de Saint-Clair y, después, ¿antes o después de conocer a Jesús?"
    }
  },
  {
    "semana": 4,
    "fecha": "2027-01-23",
    "leccion": {
      "numero": 4,
      "titulo": "Los primeros seres humanos",
      "juego": "t1-l04",
      "juegoTitulo": "En el Edén",
      "juegoDesc": "Repaso animado y, después, memoria del sexto día y ponle nombre a los animales",
      "imprimibles": {"base": "imprimibles/2027-01-23/", "guia": "0-guia-y-soluciones.pdf", "todo": "leccion-4-todo.pdf", "acts": [{"t": "Ficha", "n": "A imagen de Dios", "f": "1-a-imagen-de-dios.pdf"}, {"t": "Ficha", "n": "¿Verdad o no? El sexto día", "f": "2-verdad-o-no-el-sexto-dia.pdf"}, {"t": "Manualidad", "n": "Mi librito «Así me hizo Dios»", "f": "3-mi-librito-asi-me-hizo-dios.pdf"}, {"t": "Dinámica de grupo", "n": "Adán pone nombres", "f": "4-adan-pone-nombres.pdf"}, {"t": "Para casa", "n": "7 días cuidando lo que Dios creó", "f": "5-7-dias-cuidando-lo-que-dios-creo.pdf"}]}
    },
    "mision": {
      "pais": "Costa de Marfil",
      "titulo": "Conocer mejor a Jesús",
      "juego": "t1-m04",
      "juegoTitulo": "Sube al árbol",
      "juegoDesc": "Repaso animado de la historia de Favour y, después, sube al árbol de Zaqueo"
    }
  },
  {
    "semana": 5,
    "fecha": "2027-01-30",
    "leccion": {
      "numero": 5,
      "titulo": "El regalo especial de Dios",
      "juego": "t1-l05",
      "juegoTitulo": "La rueda de la semana",
      "juegoDesc": "Repaso animado y, después, gira la rueda de los siete días",
      "imprimibles": {"base": "imprimibles/2027-01-30/", "guia": "0-guia-y-soluciones.pdf", "todo": "leccion-5-todo.pdf", "acts": [{"t": "Ficha", "n": "Busca y une: el sábado en la Biblia", "f": "1-busca-y-une-el-sabado-en-la-biblia.pdf"}, {"t": "Ficha", "n": "De puesta de sol a puesta de sol", "f": "2-de-puesta-de-sol-a-puesta-de-sol.pdf"}, {"t": "Manualidad", "n": "Colgador «¡Bienvenido, sábado!»", "f": "3-colgador-bienvenido-sabado.pdf"}, {"t": "Dinámica de grupo", "n": "¿Seis días o sábado?", "f": "4-seis-dias-o-sabado.pdf"}, {"t": "Para casa", "n": "Mi semana hacia el sábado", "f": "5-mi-semana-hacia-el-sabado.pdf"}]}
    },
    "mision": {
      "pais": "Costa de Marfil",
      "titulo": "No hay por qué discutir",
      "juego": "t1-m05",
      "juegoTitulo": "El chat de Marc",
      "juegoDesc": "Repaso animado de la historia de Marc y, después, responde con respeto"
    }
  },
  {
    "semana": 6,
    "fecha": "2027-02-06",
    "leccion": {
      "numero": 6,
      "titulo": "El primer engaño",
      "juego": null,
      "juegoTitulo": "",
      "juegoDesc": "",
      "imprimibles": {"base": "imprimibles/2027-02-06/", "guia": "0-guia-y-soluciones.pdf", "todo": "leccion-6-todo.pdf", "acts": [{"t": "Ficha", "n": "Ordena la historia", "f": "1-ordena-la-historia.pdf"}, {"t": "Ficha", "n": "¿Quién lo dijo?", "f": "2-quien-lo-dijo.pdf"}, {"t": "Manualidad", "n": "El árbol de las buenas decisiones", "f": "3-el-arbol-de-las-buenas-decisiones.pdf"}, {"t": "Dinámica de grupo", "n": "¿Dónde está la trampa?", "f": "4-donde-esta-la-trampa.pdf"}, {"t": "Para casa", "n": "7 días de buenas decisiones", "f": "5-7-dias-de-buenas-decisiones.pdf"}]}
    },
    "mision": {
      "pais": "Costa de Marfil",
      "titulo": "Rescatados por una anciana",
      "juego": null,
      "juegoTitulo": "",
      "juegoDesc": ""
    }
  },
  {
    "semana": 7,
    "fecha": "2027-02-13",
    "leccion": {
      "numero": 7,
      "titulo": "Dos hermanos muy distintos",
      "juego": null,
      "juegoTitulo": "",
      "juegoDesc": "",
      "imprimibles": {"base": "imprimibles/2027-02-13/", "guia": "0-guia-y-soluciones.pdf", "todo": "leccion-7-todo.pdf", "acts": [{"t": "Ficha", "n": "Busca y une: Caín y Abel", "f": "1-busca-y-une-cain-y-abel.pdf"}, {"t": "Ficha", "n": "Dos hermanos, dos decisiones", "f": "2-dos-hermanos-dos-decisiones.pdf"}, {"t": "Manualidad", "n": "Mi cordero de algodón", "f": "3-mi-cordero-de-algodon.pdf"}, {"t": "Dinámica de grupo", "n": "Otro final", "f": "4-otro-final.pdf"}, {"t": "Para casa", "n": "7 días con el corazón en calma", "f": "5-7-dias-con-el-corazon-en-calma.pdf"}]}
    },
    "mision": {
      "pais": "Costa de Marfil",
      "titulo": "Una invitación a la Escuela Bíblica de Vacaciones",
      "juego": null,
      "juegoTitulo": "",
      "juegoDesc": ""
    }
  },
  {
    "semana": 8,
    "fecha": "2027-02-20",
    "leccion": {
      "numero": 8,
      "titulo": "Noé construye un barco",
      "juego": null,
      "juegoTitulo": "",
      "juegoDesc": "",
      "imprimibles": {"base": "imprimibles/2027-02-20/", "guia": "0-guia-y-soluciones.pdf", "todo": "leccion-8-todo.pdf", "acts": [{"t": "Ficha", "n": "El arca en números", "f": "1-el-arca-en-numeros.pdf"}, {"t": "Ficha", "n": "Busca y une: caminar con Dios", "f": "2-busca-y-une-caminar-con-dios.pdf"}, {"t": "Manualidad", "n": "El diario de Noé", "f": "3-el-diario-de-noe.pdf"}, {"t": "Dinámica de grupo", "n": "Tal como se le dijo", "f": "4-tal-como-se-le-dijo.pdf"}, {"t": "Para casa", "n": "7 días caminando con Dios", "f": "5-7-dias-caminando-con-dios.pdf"}]}
    },
    "mision": {
      "pais": "Costa de Marfil",
      "titulo": "Dios responde las oraciones",
      "juego": null,
      "juegoTitulo": "",
      "juegoDesc": ""
    }
  },
  {
    "semana": 9,
    "fecha": "2027-02-27",
    "leccion": {
      "numero": 9,
      "titulo": "Una promesa de colores",
      "juego": null,
      "juegoTitulo": "",
      "juegoDesc": "",
      "imprimibles": {"base": "imprimibles/2027-02-27/", "guia": "0-guia-y-soluciones.pdf", "todo": "leccion-9-todo.pdf", "acts": [{"t": "Ficha", "n": "Ordena la historia", "f": "1-ordena-la-historia.pdf"}, {"t": "Ficha", "n": "Mensaje en clave: la promesa", "f": "2-mensaje-en-clave-la-promesa.pdf"}, {"t": "Manualidad", "n": "Arco iris de promesas", "f": "3-arco-iris-de-promesas.pdf"}, {"t": "Dinámica de grupo", "n": "Pinta el arco", "f": "4-pinta-el-arco.pdf"}, {"t": "Para casa", "n": "7 días de paciencia y gracias", "f": "5-7-dias-de-paciencia-y-gracias.pdf"}]}
    },
    "mision": {
      "pais": "Costa de Marfil",
      "titulo": "Un milagro de Dios",
      "juego": null,
      "juegoTitulo": "",
      "juegoDesc": ""
    }
  },
  {
    "semana": 10,
    "fecha": "2027-03-06",
    "leccion": {
      "numero": 10,
      "titulo": "Constructores egoístas",
      "juego": null,
      "juegoTitulo": "",
      "juegoDesc": "",
      "imprimibles": {"base": "imprimibles/2027-03-06/", "guia": "0-guia-y-soluciones.pdf", "todo": "leccion-10-todo.pdf", "acts": [{"t": "Ficha", "n": "¿Verdad o no? La torre", "f": "1-verdad-o-no-la-torre.pdf"}, {"t": "Ficha", "n": "Un mensaje, muchos idiomas", "f": "2-un-mensaje-muchos-idiomas.pdf"}, {"t": "Manualidad", "n": "Ladrillos que sí construyen", "f": "3-ladrillos-que-si-construyen.pdf"}, {"t": "Dinámica de grupo", "n": "La torre sin palabras", "f": "4-la-torre-sin-palabras.pdf"}, {"t": "Para casa", "n": "7 días preguntando a Dios primero", "f": "5-7-dias-preguntando-a-dios-primero.pdf"}]}
    },
    "mision": {
      "pais": "Costa de Marfil",
      "titulo": "«No necesito copiar»",
      "juego": null,
      "juegoTitulo": "",
      "juegoDesc": ""
    }
  },
  {
    "semana": 11,
    "fecha": "2027-03-13",
    "leccion": {
      "numero": 11,
      "titulo": "Un viaje muy largo",
      "juego": null,
      "juegoTitulo": "",
      "juegoDesc": "",
      "imprimibles": {"base": "imprimibles/2027-03-13/", "guia": "0-guia-y-soluciones.pdf", "todo": "leccion-11-todo.pdf", "acts": [{"t": "Ficha", "n": "Ordena el viaje", "f": "1-ordena-el-viaje.pdf"}, {"t": "Ficha", "n": "Mensaje en clave: la promesa a Abram", "f": "2-mensaje-en-clave-la-promesa-a-abram.pdf"}, {"t": "Manualidad", "n": "El dado del viajero", "f": "3-el-dado-del-viajero.pdf"}, {"t": "Dinámica de grupo", "n": "Viaje a ciegas", "f": "4-viaje-a-ciegas.pdf"}, {"t": "Para casa", "n": "7 días siguiendo la voz de Dios", "f": "5-7-dias-siguiendo-la-voz-de-dios.pdf"}]}
    },
    "mision": {
      "pais": "Costa de Marfil",
      "titulo": "Orar por los problemas «pequeños»",
      "juego": null,
      "juegoTitulo": "",
      "juegoDesc": ""
    }
  },
  {
    "semana": 12,
    "fecha": "2027-03-20",
    "leccion": {
      "numero": 12,
      "titulo": "De vuelta en Canaán",
      "juego": null,
      "juegoTitulo": "",
      "juegoDesc": "",
      "imprimibles": {"base": "imprimibles/2027-03-20/", "guia": "0-guia-y-soluciones.pdf", "todo": "leccion-12-todo.pdf", "acts": [{"t": "Ficha", "n": "Busca y une: Abram y Lot", "f": "1-busca-y-une-abram-y-lot.pdf"}, {"t": "Ficha", "n": "Estrellas y diezmo", "f": "2-estrellas-y-diezmo.pdf"}, {"t": "Manualidad", "n": "Mi sobre «Lo primero, para Dios»", "f": "3-mi-sobre-lo-primero-para-dios.pdf"}, {"t": "Dinámica de grupo", "n": "Bingo de Canaán", "f": "4-bingo-de-canaan.pdf"}, {"t": "Para casa", "n": "7 días eligiendo como Abram", "f": "5-7-dias-eligiendo-como-abram.pdf"}]}
    },
    "mision": {
      "pais": "Cabo Verde",
      "titulo": "Una escuela como en casa",
      "juego": null,
      "juegoTitulo": "",
      "juegoDesc": ""
    }
  },
  {
    "semana": 13,
    "fecha": "2027-03-27",
    "leccion": {
      "numero": 13,
      "titulo": "Ángeles al rescate",
      "juego": null,
      "juegoTitulo": "",
      "juegoDesc": "",
      "imprimibles": {"base": "imprimibles/2027-03-27/", "guia": "0-guia-y-soluciones.pdf", "todo": "leccion-13-todo.pdf", "acts": [{"t": "Ficha", "n": "¿Quién fue?", "f": "1-quien-fue.pdf"}, {"t": "Ficha", "n": "Mensaje en clave: la pregunta de Dios", "f": "2-mensaje-en-clave-la-pregunta-de-dios.pdf"}, {"t": "Manualidad", "n": "Tarjeta «¡Bienvenido a casa!»", "f": "3-tarjeta-bienvenido-a-casa.pdf"}, {"t": "Dinámica de grupo", "n": "Misión: hospitalidad", "f": "4-mision-hospitalidad.pdf"}, {"t": "Para casa", "n": "7 días con la puerta abierta", "f": "5-7-dias-con-la-puerta-abierta.pdf"}]}
    },
    "mision": {
      "pais": "13.er sábado",
      "titulo": "Un lugar seguro",
      "juego": null,
      "juegoTitulo": "",
      "juegoDesc": ""
    }
  }
];
  var h = new Date(), iso = h.getFullYear() + "-" + String(h.getMonth() + 1).padStart(2, "0") + "-" + String(h.getDate()).padStart(2, "0");
  /* páginas de cada semana dentro de los folletos oficiales (lección: 6 por semana desde la 4; misionero: 2 por semana desde la 5) */
  S2027_1.forEach(function (w, i) { w.leccion.pags = [4 + 6 * i, 9 + 6 * i]; w.mision.pags = [5 + 2 * i, 6 + 2 * i]; });
  window.TRIMESTRES = { "2026-4": { T: window.TRIMESTRE, S: window.SEMANAS }, "2027-1": { T: T2027_1, S: S2027_1 } };
  if (iso >= "2026-12-27" || /[?&]trimestre=2027-1/.test(location.search)) { window.TRIMESTRE = T2027_1; window.SEMANAS = S2027_1; window.LECCIONES_PENDIENTES = []; }
})();
