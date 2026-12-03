import type { Diccionario } from "./types";

/**
 * Português do Brasil.
 *
 * É o idioma de quem atravessa a ponte pra comprar em Encarnación, então as
 * palavras de busca aqui são as brasileiras: lembrancinhas, souvenirs,
 * compras no Paraguai — e não a tradução literal do espanhol.
 */
export const pt: Diccionario = {
  htmlLang: "pt-BR",
  ogLocale: "pt_BR",
  nombre: "Português",
  corto: "PT",

  meta: {
    titulo: "Soy Yo · Souvenirs e lembranças do Paraguai em Encarnación",
    descripcion:
      "Camisetas, bonés, chaveiros, cerâmica e artesanato paraguaio. Loja de souvenirs no centro de Encarnación, a um passo de Posadas e da ponte.",
    keywords: [
      "souvenirs Encarnación",
      "lembrancinhas do Paraguai",
      "compras no Paraguai",
      "camisetas paraguaias",
      "artesanato paraguaio",
      "ñandutí",
    ],
  },

  nav: {
    menu: "Menu",
    inicio: "Início",
    dondeEstamos: "Onde estamos",
    contacto: "Contato",
    hacerPedido: "Fazer um pedido",
    pedir: "Pedir",
    abrirMenu: "Abrir menu",
    cerrarMenu: "Fechar menu",
    idioma: "Idioma",
    irAInicio: "{tienda} — início",
  },

  hero: {
    subtitulo: "Loja de souvenirs em {ciudad}",
    frases: [
      "Lembranças que falam da gente.",
      "Leve com você o melhor do nosso país.",
      "Produtos feitos no Paraguai, inspirados na fauna, na flora e na paisagem.",
    ],
    verCategorias: "Ver o que temos",
    escribinos: "Fale com a gente",
    nuestraPuerta: "Nossa porta",
    porDentro: "Por dentro",
    faltaFachada: "Foto da fachada",
    faltaInterior: "Foto do interior",
    altFachada: "{tienda} — a fachada da loja em {ciudad}",
    altInterior: "{tienda} — o interior da loja",
    recorridoInterior: "Passeio pelo interior da {tienda}",
    dondeEstamos: "Onde estamos",
    horario: "Horário",
    seguinos: "Siga a gente",
    horarioCorto: "Seg a sáb · 09–13 / 15–19",
  },

  categorias: {
    eyebrow: "Nossas categorias",
    tituloA: "O que você vai encontrar",
    tituloB: "na loja",
    bajada: "As mesmas oito da fachada. Entre em qualquer uma pra ver fotos.",
  },

  tienda: {
    eyebrow: "Nossa loja",
    tituloA: "Um pedacinho do Paraguai",
    tituloB: "em cada detalhe",
    p1: "A {tienda} é uma loja de souvenirs e lembranças no centro de {ciudad}, {region}. Aqui você encontra camisetas paraguaias, bonés bordados, chaveiros de couro, pins, cerâmica pro tereré, arte ñandutí, bandeiras e aromaterapia paraguaia.",
    p2: "Estamos na {calle}, no centro de {ciudad}, de segunda a sábado. Tudo que temos é feito no Paraguai e inspirado na nossa fauna, na nossa flora e nas nossas paisagens. Se você estiver de passagem pela cidade, passe pra conhecer.",
  },

  visitanos: {
    eyebrow: "Visite a loja",
    titulo: "Estamos no centro de {ciudad}",
    direccion: "Endereço",
    comoLlegar: "Como chegar",
    horarioAtencion: "Horário de atendimento",
    consultar: "Perguntar no WhatsApp",
    mapaTitulo: "Localização da {tienda} em {ciudad}",
    dias: {
      semana: "Segunda a sexta",
      sabado: "Sábado",
      domingo: "Domingo",
      cerrado: "Fechado",
    },
  },

  canales: {
    eyebrow: "Catálogo atualizado",
    titulo: "O que temos hoje está nas nossas redes",
    bajada:
      "As fotos daqui são uma amostra. O estoque muda sempre, então o catálogo completo e atualizado a gente põe nas nossas redes — fale com a gente e contamos o que tem agora.",
    whatsappDetalle: "Mandamos fotos e preços na hora",
    instagramDetalle: "{handle}",
    facebookDetalle: "Catálogo completo",
  },

  contacto: {
    eyebrow: "Contato",
    tituloA: "Fale com a gente por onde for",
    tituloB: "mais fácil pra você",
    bajada:
      "O catálogo atualizado está nas nossas redes — o estoque muda sempre e é lá que a gente posta primeiro.",
    whatsappDetalle: "Respondemos todos os dias",
    facebookDetalle: "{tienda}",
  },

  categoria: {
    migas: "Caminho da página",
    consultarPor: "Perguntar sobre {categoria}",
    seAbreWhatsApp: "Abre o WhatsApp com a mensagem já escrita.",
    seguiMirando: "Veja também",
    sinFotos1:
      "Ainda não subimos fotos de {categoria} no site, mas temos na loja.",
    sinFotos2:
      "Fale com a gente que mandamos fotos do que tem hoje, ou veja nossas redes.",
  },

  galeria: {
    fotoAnterior: "Foto anterior",
    fotoSiguiente: "Próxima foto",
    foto: "Foto {n}",
    altFoto: "{categoria} — foto {n} de {total}",
  },

  footer: {
    escribinosWhatsApp: "Fale com a gente no WhatsApp",
    seguinosInstagram: "Siga a gente no Instagram, {handle}",
    seguinosFacebook: "Siga a gente no Facebook, {tienda}",
    hechoEn: "© {tienda}. Feito no Paraguai 🇵🇾",
  },

  whatsapp: {
    general: "Oi, {tienda}! 👋 Vi o site e queria tirar uma dúvida.",
    categoria: "Oi, {tienda}! 👋 Vi o site e queria saber sobre {categoria}. O que vocês têm?",
  },

  comun: {
    abreWhatsApp: "Abre o WhatsApp em uma aba nova",
    tagline: "Lembranças que falam da gente",
    cambiarTema: "Alternar entre modo claro e escuro",
  },

  categoriasTexto: {
    camisetas: {
      nombre: "Camisetas",
      titulo: "Camisetas paraguaias, para adultos e crianças",
      descripcion:
        "Camisetas estampadas com a bandeira e com desenhos da nossa fauna, e camisetinhas para os pequenos.",
      blurb: "Estampadas, em todos os tamanhos.",
    },
    gorras: {
      nombre: "Bonés",
      titulo: "Bonés do Paraguai, bordados",
      descripcion:
        "Bonés bordados com a bandeira e o nome do Paraguai, em vermelho, azul, azul-marinho e branco.",
      blurb: "Bordados, em quatro cores.",
    },
    llaveros: {
      nombre: "Chaveiros",
      titulo: "Chaveiros de couro do Paraguai",
      descripcion:
        "Chaveiros de couro gravados com Encarnación e com o Paraguai. A lembrança mais fácil de levar.",
      blurb: "De couro, com gravação.",
    },
    pines: {
      nombre: "Pins",
      titulo: "Pins do Paraguai",
      descripcion:
        "Pins com a bandeira e símbolos paraguaios, em vários tamanhos. Para a mochila, o casaco ou o boné.",
      blurb: "Pequenos, pra usar.",
    },
    ceramica: {
      nombre: "Cerâmica",
      titulo: "Cerâmica paraguaia e peças para o tereré",
      descripcion:
        "Moringas, guampas e peças de cerâmica paraguaia, para o tereré e para decorar a casa.",
      blurb: "Para o tereré e para a casa.",
    },
    "arte-nanduti": {
      nombre: "Arte ñandutí",
      titulo: "Arte ñandutí, a renda paraguaia",
      descripcion:
        "Peças em ñandutí, a renda tecida à mão que é a arte mais reconhecível do Paraguai.",
      blurb: "Tecida à mão, fio por fio.",
    },
    banderas: {
      nombre: "Bandeiras",
      titulo: "Bandeiras e bandeirinhas do Paraguai",
      descripcion:
        "Bandeiras e bandeirinhas paraguaias, para a casa, o carro e o estádio.",
      blurb: "Para a casa e para o estádio.",
    },
    aromaterapia: {
      nombre: "Aromaterapia",
      titulo: "Aromaterapia paraguaia",
      descripcion: "Óleos, incensos e aromas paraguaios para perfumar a casa.",
      blurb: "Aromas para a casa.",
    },
  },
};
