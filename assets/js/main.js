const projetos = [
  {
    id: "bikcraft",
    titulo: "Bikcraft",
    categoria: "Website",
    descricao: "Site responsivo para uma loja de bicicletas personalizadas.",
    imagem: "assets/img/portfolio/bikcraft.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Abril de 2023",
    cliente: "Projeto desenvolvido durante o curso da Origamid.",
    url: "https://andressabenevidees.github.io/projeto-bikcraft/",
  },
  {
    id: "kof",
    titulo: "The King of Fighters",
    categoria: "Landing page",
    descricao:
      "Página temática inspirada no universo do jogo The King of Fighters.",
    imagem: "assets/img/portfolio/the-king-of-fighters.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Agosto de 2023",
    cliente: "Desafio do curso Dev em Dobro.",
    url: "https://andressabenevidees.github.io/projeto-the-king-of-fighters/",
  },
  {
    id: "breakingbad",
    titulo: "Breaking Bad",
    categoria: "Landing page",
    descricao:
      "Projeto de desenvolvimento web inspirado na série Breaking Bad.",
    imagem: "assets/img/portfolio/breaking-bad.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Dezembro de 2023",
    cliente: "Desafio do curso Dev em Dobro.",
    url: "https://andressabenevidees.github.io/projeto-breaking-bad/",
  },
  {
    id: "bookflix",
    titulo: "Alura BookFlix",
    categoria: "Website",
    descricao: "Projeto de catálogo de livros desenvolvido durante os estudos.",
    imagem: "assets/img/portfolio/bookflix.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Abril de 2023",
    cliente: "Projeto de estudos da Alura.",
    url: "https://andressabenevidees.github.io/Alura-BookFlix/",
  },
  {
    id: "aluraflixfilmes",
    titulo: "AluraFlix Filmes Favoritos",
    categoria: "Aplicação",
    descricao: "Aplicação para apresentar e organizar filmes favoritos.",
    imagem: "assets/img/portfolio/alura-flix.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Fevereiro de 2023",
    cliente: "Projeto de estudos da Alura.",
    url: "https://andressabenevidees.github.io/AluraFlix-Filmes-Favoritos/",
  },
  {
    id: "aluraflixseries",
    titulo: "AluraFlix Séries Favoritas",
    categoria: "Aplicação",
    descricao: "Aplicação para apresentar séries favoritas.",
    imagem: "assets/img/portfolio/series-favoritas.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Fevereiro de 2023",
    cliente: "Projeto de estudos da Alura.",
    url: "https://andressabenevidees.github.io/AluraFlix-Series-Favoritas/",
  },
  {
    id: "lastofus",
    titulo: "The Last of Us",
    categoria: "Landing page",
    descricao: "Página inspirada no universo de The Last of Us.",
    imagem: "assets/img/portfolio/the-last-of-us.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Março de 2023",
    cliente: "Desafio do curso Dev em Dobro.",
    url: "https://andressabenevidees.github.io/projeto-the-last-of-us/",
  },
  {
    id: "pokemon",
    titulo: "Pokémon",
    categoria: "Landing page",
    descricao: "Projeto de interface com temática do universo Pokémon.",
    imagem: "assets/img/portfolio/pokemon.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Maio de 2023",
    cliente: "Desafio do curso Dev em Dobro.",
    url: "https://andressabenevidees.github.io/projeto-pokemon/",
  },
  {
    id: "gta",
    titulo: "Site GTA",
    categoria: "Website",
    descricao: "Projeto de desenvolvimento web inspirado no site do jogo GTA.",
    imagem: "assets/img/portfolio/gta-v.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Janeiro de 2024",
    cliente: "Desafio do curso Dev em Dobro.",
    url: "https://andressabenevidees.github.io/projeto-site-gta/",
  },
  {
    id: "miniportfolio",
    titulo: "Mini Portfólio",
    categoria: "Website",
    descricao: "Página pessoal para apresentação de informações e projetos.",
    imagem: "assets/img/portfolio/mini-portfolio.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Abril de 2023",
    cliente: "Projeto pessoal.",
    url: "https://andressabenevidees.github.io/andressabenevidees-mini-porfolio.github.io/",
  },
  {
    id: "spotifyalura",
    titulo: "Spotify Alura",
    categoria: "Website",
    descricao: "Interface inspirada na plataforma Spotify.",
    imagem: "assets/img/portfolio/spotify-alura.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Fevereiro de 2024",
    cliente: "Projeto de estudos.",
    url: "https://andressabenevidees.github.io/spotitfy-alura/",
  },
  {
    id: "curriculo",
    titulo: "Projeto Currículo",
    categoria: "Website",
    descricao: "Página web para apresentação de currículo profissional.",
    imagem: "assets/img/portfolio/projeto-curriculo.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Outubro de 2022",
    cliente: "Projeto pessoal.",
    url: "https://andressabenevidees.github.io/",
  },
  {
    id: "calculadora",
    titulo: "Calculadora Virtual",
    categoria: "Aplicação",
    descricao: "Calculadora virtual com operações matemáticas.",
    imagem: "assets/img/portfolio/calculadora-virtual.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Fevereiro de 2023",
    cliente: "Projeto de estudos.",
    url: "https://andressabenevidees.github.io/calculadora-virtual/",
  },
  {
    id: "frutalicias",
    titulo: "FrutaLicias",
    categoria: "Website",
    descricao: "Template de site com temática de frutas.",
    imagem: "assets/img/portfolio/frutalicias.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Fevereiro de 2024",
    cliente: "Projeto de estudos.",
    url: "https://andressabenevidees.github.io/frutaLicias/",
  },
  {
    id: "mentalista",
    titulo: "Projeto Mentalista",
    categoria: "Aplicação",
    descricao: "Jogo de adivinhação de números desenvolvido com JavaScript.",
    imagem: "assets/img/portfolio/the-mentalist.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Fevereiro de 2023",
    cliente: "Projeto de estudos.",
    url: "https://andressabenevidees.github.io/AndressaBenevidees.github.io-projeto-mentalista/",
  },
  {
    id: "analisador",
    titulo: "Analisador de Números",
    categoria: "Aplicação",
    descricao: "Aplicação para analisar números informados pelo usuário.",
    imagem: "assets/img/portfolio/analisador-numeros.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Maio de 2023",
    cliente: "Projeto de estudos.",
    url: "https://andressabenevidees.github.io/ex18-analisador-de-numeros/",
  },
  {
    id: "contador",
    titulo: "Super Contador",
    categoria: "Aplicação",
    descricao: "Aplicação interativa para realizar contagens personalizadas.",
    imagem: "assets/img/portfolio/vamos-contar.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Abril de 2023",
    cliente: "Projeto de estudos.",
    url: "https://andressabenevidees.github.io/ex16-Super-contador/",
  },
  {
    id: "horadodia",
    titulo: "Hora do Dia",
    categoria: "Aplicação",
    descricao: "Página dinâmica que apresenta uma saudação conforme o horário.",
    imagem: "assets/img/portfolio/hora-do-dia.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Abril de 2023",
    cliente: "Projeto de estudos.",
    url: "https://andressabenevidees.github.io/ex14-Hora-do-dia/",
  },
  {
    id: "tabuada",
    titulo: "Tabuada",
    categoria: "Aplicação",
    descricao:
      "Aplicação para gerar tabuadas de acordo com o número informado.",
    imagem: "assets/img/portfolio/tabuada.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Abril de 2023",
    cliente: "Projeto de estudos.",
    url: "https://andressabenevidees.github.io/ex17-Tabuada/",
  },
  {
    id: "verificadoridade",
    titulo: "Verificador de Idade",
    categoria: "Aplicação",
    descricao:
      "Aplicação que verifica a faixa etária conforme a idade informada.",
    imagem: "assets/img/portfolio/verificador-idade.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Abril de 2023",
    cliente: "Projeto de estudos.",
    url: "https://andressabenevidees.github.io/ex15-Verificador-de-idade/",
  },
  {
    id: "conversormoedas",
    titulo: "Conversor de Moedas",
    categoria: "Aplicação",
    descricao: "Aplicação para conversão de valores entre moedas.",
    imagem: "assets/img/portfolio/conversor-moedas.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Fevereiro de 2023",
    cliente: "Projeto de estudos.",
    url: "https://andressabenevidees.github.io/conversor-de-moedas/",
  },
  {
    id: "donkeykong",
    titulo: "Donkey Kong",
    categoria: "Landing page",
    descricao:
      "Projeto de página temática inspirada no personagem Donkey Kong.",
    imagem: "assets/img/portfolio/donkey-kong.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Abril de 2023",
    cliente: "Desafio do curso Dev em Dobro.",
    url: "https://andressabenevidees.github.io/projeto-donkeykong/",
  },
  {
    id: "horrorgame",
    titulo: "Horror Game of the Year",
    categoria: "Landing page",
    descricao: "Página temática inspirada no universo dos jogos de terror.",
    imagem: "assets/img/portfolio/horror-game-of-the-year.jpg",
    tecnologias: "HTML, CSS e JavaScript",
    data: "Março de 2023",
    cliente: "Desafio do curso Dev em Dobro.",
    url: "https://andressabenevidees.github.io/projeto-horror-game-of-the-year/",
  },
  {
    id: "android",
    titulo: "Projeto Android",
    categoria: "Website",
    descricao: "Página informativa sobre a história do sistema Android.",
    imagem: "assets/img/portfolio/android.jpg",
    tecnologias: "HTML e CSS",
    data: "Fevereiro de 2023",
    cliente: "Projeto de estudos.",
    url: "https://andressabenevidees.github.io/projeto-android-d10/",
  },
  {
    id: "cordel",
    titulo: "Projeto Cordel",
    categoria: "Website",
    descricao:
      "Página desenvolvida com efeitos visuais e conteúdo em estilo cordel.",
    imagem: "assets/img/portfolio/cordel-moderno.jpg",
    tecnologias: "HTML e CSS",
    data: "Março de 2024",
    cliente: "Projeto de estudos.",
    url: "https://andressabenevidees.github.io/projeto-cordel/",
  },
  {
  id: "redessociais",
  titulo: "Projeto Redes Sociais",
  categoria: "Website",
  descricao: "Site desenvolvido para apresentar redes sociais em uma interface interativa.",
  imagem: "assets/img/portfolio/redes-socias.jpg",
  tecnologias: "HTML e CSS",
  data: "28 de janeiro de 2026",
  cliente: "Projeto desenvolvido durante as aulas do Curso em Vídeo.",
  url: "https://andressabenevidees.github.io/projeto-redes-socias/"
},
{
  id: "projetologin",
  titulo: "Projeto Tela de Login",
  categoria: "Website",
  descricao: "Página de login desenvolvida para praticar a criação de formulários e interfaces responsivas.",
  imagem: "assets/img/portfolio/login.jpg",
  tecnologias: "HTML e CSS",
  data: "26 de janeiro de 2026",
  cliente: "Projeto desenvolvido durante as aulas do Curso em Vídeo.",
  url: "https://andressabenevidees.github.io/projeto-login/"
},
{
  id: "tmc",
  titulo: "TMC – Site Institucional",
  categoria: "Website institucional",
  descricao: "Desenvolvimento de site institucional para cliente real, como parte de um projeto de extensão universitária.",
  imagem: "assets/img/portfolio/tmc-adesivos.jpg",
  tecnologias: "WordPress",
  data: "12 de maio de 2026",
  cliente: "Projeto de extensão da faculdade.",
  url: "https://tmc.art.br/"
},
{
  id: "pontoapoio",
  titulo: "Ponto de Apoio",
  categoria: "Website institucional",
  descricao: "Desenvolvimento de site institucional para uma empresa de suporte administrativo e marketing digital, com foco em apresentar seus serviços e facilitar o contato com clientes.",
  imagem: "assets/img/portfolio/ponto-de-apoio.jpg",
  tecnologias: "HTML, CSS, JavaScript e Bootstrap",
  data: "17 de novembro de 2026",
  cliente: "Projeto desenvolvido para cliente real.",
  status: "Publicado, aguardando conteúdo da cliente.",
  url: "https://site-ponto-de-apoio.netlify.app/"
}
];

const listaProjetos = document.querySelector("#lista-projetos");

if (listaProjetos) {
  listaProjetos.innerHTML = projetos
    .map(
      (projeto) => `
    <div class="col-md-6 col-xl-4">
      <article class="project-card">
        <a href="portfolio-details.html?projeto=${projeto.id}" aria-label="Ver detalhes de ${projeto.titulo}">
          <img class="project-image" src="${projeto.imagem}" alt="Imagem do projeto ${projeto.titulo}" loading="lazy">
        </a>
        <div class="project-content">
          <span class="project-category">${projeto.categoria}</span>
          <h3>${projeto.titulo}</h3>
          <p>${projeto.descricao}</p>
          <a class="project-link" href="portfolio-details.html?projeto=${projeto.id}">Ver detalhes <i class="bi bi-arrow-up-right"></i></a>
        </div>
      </article>
    </div>
  `,
    )
    .join("");
}

// Preenche a página de detalhes conforme o parâmetro projeto.
const tituloDetalhe = document.querySelector("#detalhe-titulo");

if (tituloDetalhe) {
  const idProjeto = new URLSearchParams(window.location.search).get("projeto");
  const projeto = projetos.find((item) => item.id === idProjeto);

  if (projeto) {
    document.title = `${projeto.titulo} | Andressa Benevides`;
    tituloDetalhe.textContent = projeto.titulo;
    document.querySelector("#detalhe-resumo").textContent = projeto.descricao;
    const imagemDetalhe = document.querySelector("#detalhe-imagem");
    imagemDetalhe.src = projeto.imagem;
    imagemDetalhe.alt = `Imagem do projeto ${projeto.titulo}`;
    document.querySelector("#detalhe-descricao").textContent =
      `${projeto.descricao} ${projeto.cliente}`;
    document.querySelector("#detalhe-categoria").textContent =
      projeto.categoria;
    document.querySelector("#detalhe-tecnologias").textContent =
      projeto.tecnologias;
    document.querySelector("#detalhe-data").textContent = projeto.data;
    const status = document.getElementById("projeto-status");
    if (status) {
  status.textContent = projeto.status || "Concluído";
  }
    document.querySelector("#detalhe-cliente").textContent = projeto.cliente;
    const linkProjeto = document.querySelector("#detalhe-link");
    linkProjeto.href = projeto.url;
  } else {
    tituloDetalhe.textContent = "Projeto não encontrado";
    document.querySelector("#detalhe-resumo").textContent =
      "Não foi possível identificar este projeto. Volte à galeria e selecione um projeto.";
    document.querySelector(".detail-image-wrap").hidden = true;
    document.querySelector(".detail-info-section").hidden = true;
  }
}
