export interface Book {
  title: string;
  author: string;
  category: string;
  catClass: string;
  theme: string;
  bg: string;
  readTime: string;
  excerpt: string;
  slug: string | null; // null = modal only, string = dedicated page
  text: string;
  lessons: string[];
}

export const books: Book[] = [
  {
    title: "Hábitos Atómicos",
    author: "James Clear",
    category: "Productividad",
    catClass: "blue",
    theme: "theme-1",
    bg: "bg-1",
    readTime: "30 min",
    slug: "habitos-atomicos",
    excerpt: "El sistema completo para construir buenos hábitos y eliminar los malos. Pequeños cambios que producen resultados extraordinarios.",
    text: "James Clear argumenta que el 1% de mejora diaria parece irrelevante en el momento, pero a lo largo del tiempo produce resultados extraordinarios. El verdadero secreto no está en ponerse metas ambiciosas, sino en construir sistemas sólidos. Las metas son para la dirección; los sistemas son para el progreso.",
    lessons: [
      "Los hábitos son el interés compuesto de la mejora personal: pequeños cambios producen grandes resultados con el tiempo.",
      "No te enfocás en metas, te enfocás en sistemas. La meta da dirección; el sistema da progreso.",
      "Tu identidad moldea tu comportamiento. Actuá desde la identidad de la persona que querés ser.",
      "El ambiente importa más que la motivación. Diseñá tu entorno para que los buenos hábitos sean inevitables."
    ]
  },
  {
    title: "Céntrate (Deep Work)",
    author: "Cal Newport",
    category: "Productividad",
    catClass: "green",
    theme: "theme-2",
    bg: "bg-2",
    readTime: "25 min",
    slug: "centrate",
    excerpt: "Las cuatro reglas para alcanzar el trabajo profundo y triunfar en la era de la distracción. Concentración al máximo nivel.",
    text: "Cal Newport argumenta que la capacidad de concentrarse sin distracciones en una tarea cognitivamente exigente es cada vez más rara y cada vez más valiosa. El trabajo profundo (Deep Work) es la habilidad que te diferencia en la economía del conocimiento.",
    lessons: [
      "El trabajo profundo es raro y valioso: la mayoría trabaja en modo superficial y disperso sin darse cuenta.",
      "La concentración es un músculo: se entrena con práctica deliberada y se atrofia con el uso constante de redes sociales.",
      "El aburrimiento es necesario: si escapás al aburrimiento con el celular, perdés la capacidad de concentrarte.",
      "Eliminá las redes sociales o usálas con criterio: el costo en atención supera casi siempre el beneficio."
    ]
  },
  {
    title: "Pensar Rápido, Pensar Despacio",
    author: "Daniel Kahneman",
    category: "Psicología",
    catClass: "magenta",
    theme: "theme-3",
    bg: "bg-3",
    readTime: "10 min",
    slug: null,
    excerpt: "Premio Nobel explica los dos sistemas de pensamiento que gobiernan nuestras decisiones y los sesgos cognitivos que nos dominan.",
    text: "Premio Nobel de Economía, Kahneman divide la mente en dos sistemas. El Sistema 1 es rápido, intuitivo y emocional. El Sistema 2 es lento, deliberado y lógico. La mayoría de nuestras decisiones las toma el Sistema 1 sin que nos demos cuenta, generando sesgos cognitivos que nos hacen creer que somos más racionales de lo que somos.",
    lessons: [
      "El Sistema 1 domina la mayoría de tus decisiones. Es útil pero propenso a errores y sesgos.",
      "El efecto halo hace que una buena primera impresión distorsione todo lo que percibís después.",
      "Somos más aversos a las pérdidas que atraídos por las ganancias: perder $100 duele más que ganar $100.",
      "La confianza en nuestros juicios suele ser inversa a nuestra precisión real. La humildad es más sabia."
    ]
  },
  {
    title: "El Hombre en Busca de Sentido",
    author: "Viktor Frankl",
    category: "Filosofía",
    catClass: "orange",
    theme: "theme-4",
    bg: "bg-4",
    readTime: "9 min",
    slug: null,
    excerpt: "Frankl, sobreviviente del Holocausto, descubrió que la búsqueda de sentido es el impulso primario del ser humano.",
    text: "Frankl, psiquiatra y sobreviviente de cuatro campos de concentración nazis, observó que los prisioneros que sobrevivían no eran necesariamente los más fuertes, sino quienes tenían una razón para vivir. De esta observación nació la Logoterapia: la búsqueda de sentido como impulso primario del ser humano.",
    lessons: [
      "Entre el estímulo y la respuesta hay un espacio. En ese espacio está tu libertad y tu poder de elegir.",
      "El sufrimiento puede tener sentido si encontramos un propósito en él. El 'para qué' transforma el dolor.",
      "Nadie puede quitarte la última de las libertades humanas: elegir tu actitud ante cualquier circunstancia.",
      "La felicidad no se persigue directamente; es el resultado de vivir con sentido y propósito."
    ]
  },
  {
    title: "Cómo Ganar Amigos e Influir Sobre las Personas",
    author: "Dale Carnegie",
    category: "Negocios",
    catClass: "sky",
    theme: "theme-5",
    bg: "bg-5",
    readTime: "7 min",
    slug: null,
    excerpt: "El libro más influyente sobre habilidades interpersonales. Principios atemporales para conectar con cualquier persona.",
    text: "Carnegie argumenta que el éxito en la vida depende en gran medida de nuestra capacidad para relacionarnos con los demás. No se trata de manipulación, sino de genuino interés en las personas, escucha activa y reconocimiento sincero. Publicado en 1936, sigue siendo uno de los libros más vendidos de la historia.",
    lessons: [
      "Mostrá un interés genuino en los demás. A todos les importa más su propia historia que la tuya.",
      "Recordá el nombre de las personas y úsalo. Para alguien, su nombre es el sonido más dulce.",
      "Nunca critiques, condenes o te quejes. La crítica solo genera resentimiento y defensiva.",
      "Hacé que la otra persona se sienta importante, y hacélo de manera sincera."
    ]
  },
  {
    title: "El Quinto Acuerdo",
    author: "Don Miguel Ruiz",
    category: "Desarrollo personal",
    catClass: "violet",
    theme: "theme-6",
    bg: "bg-6",
    readTime: "8 min",
    slug: null,
    excerpt: "Sabiduría Tolteca para liberarte de creencias limitantes y vivir con más autenticidad y libertad interior.",
    text: "Don Miguel Ruiz retoma los cuatro acuerdos originales y añade uno más: ser escéptico pero aprender a escuchar. El libro explica que desde niños creamos un sistema de creencias que no cuestionamos, y eso nos esclaviza. Los acuerdos son compromisos para liberarnos de creencias limitantes.",
    lessons: [
      "Sé impecable con tus palabras. Lo que decís sobre vos mismo y los demás crea tu realidad.",
      "No tomes nada de manera personal. Lo que otros dicen es una proyección de su propia realidad.",
      "No hagas suposiciones. Preguntá y comunicá para evitar malentendidos.",
      "El quinto acuerdo: sé escéptico pero aprendé a escuchar. Usa la duda para cuestionar creencias."
    ]
  }
];
