/* O que a janela mostra de cada projeto: imagens { img, size, alt, label, caption },
   vídeos { video, thumb, size, alt, label, caption }
   ou, enquanto não há captura real, um quadro { html, caption }. */
const flow = (items, extra = "") => `<ol class="flow ${extra}">${items.map(([h, t]) => `<li><h3>${h}</h3><p>${t}</p></li>`).join("")}</ol>`;
const fileBox = (name, text) => `<div class="file panel"><h3>${name}</h3><pre>${esc(text)}</pre></div>`;

const STAGES = {
  dashboard: () => [
    { label: "Painel interativo", live: true, thumb: "cover-painel.png", caption: "" },
    { label: "Power BI", img: "power-bi-painel.png", size: [2360, 1290], alt: "Relatório no Power BI com os quatro totais, gráficos por semana e por canal e a tabela de registros", caption: "Os mesmos dados no Power BI, com medidas em DAX: os totais batem com os do painel." }
  ],
  desktop: () => [
    { label: "Programa", img: "estudio-1-clique-resultado.png", size: [1260, 860], alt: "Janela do Estúdio 1-Clique com as quatro ações marcadas e concluídas", caption: "Quatro ações marcadas e um comando: o programa terminou em 16 segundos, sem enviar o vídeo a nenhum serviço." },
    { label: "Vídeo de entrada", video: "estudio-1-clique-video.mp4", thumb: "estudio-1-clique-video.jpg", size: [1260, 860], alt: "Vídeo de uma pessoa falando para a equipe numa reunião online", caption: "Reunião online: o vídeo que entra no programa." },
    { label: "Pasta gerada", img: "estudio-1-clique-pasta.png", size: [1260, 860], alt: "Pasta com o vídeo, o áudio, a voz limpa, duas legendas, a transcrição e o último quadro", caption: "Na mesma pasta do vídeo: áudio, voz limpa, duas legendas, transcrição e último quadro." }
  ],
  process: () => [
    { label: "Notion", img: "processos-notion.png", size: [1600, 1000], alt: "Página no Notion com a versão vigente, a próxima ação e o quadro de entregas", caption: "Notion guarda o estado: versão vigente, próxima ação e quadro de entregas." },
    { label: "GitHub", img: "processos-github.png", size: [1600, 1000], alt: "Repositório no GitHub com selos de versão e o painel de indicadores no README", caption: "GitHub guarda o código que calcula os números e o histórico das versões." },
    { label: "Drive", img: "processos-drive.png", size: [1600, 1000], alt: "Pasta da versão 1.4.0 no Google Drive com documento, painel, planilha e relatório em PDF", caption: "Drive guarda cada versão fechada com os arquivos dela." },
    { label: "Pedido", img: "processos-pedido.png", size: [1600, 1000], alt: "Pedido no ChatGPT para ler Notion, GitHub e Drive e registrar o fechamento", caption: "O pedido à IA: ler as três fontes, executar a próxima ação e registrar." },
    { label: "Resposta", img: "processos-resposta.png", size: [1600, 1000], alt: "Resposta do ChatGPT com o que foi lido em cada fonte e o que foi registrado", caption: "A resposta: o que a IA leu em cada fonte e o que registrou." },
    { label: "Alertas", img: "processos-alertas.png", size: [1600, 1000], alt: "Documento de fechamento do trimestre, com o resultado e os quatro alertas de SLA", caption: "O documento que a IA entregou: resultado e os quatro alertas." },
    { label: "Ações", img: "processos-acoes.png", size: [1600, 1000], alt: "Segunda parte do fechamento, com uma ação por canal e a próxima ação", caption: "Uma ação por canal, a próxima ação e a fonte dos dados." }
  ],
  voice: () => [
    { caption: "Antes e depois do mesmo passo, em cada cena.", html: fileBox("Sem a extensão", "abrir o menu de vozes\nprocurar a voz certa\nconferir a conta\nrepetir em cada cena")
      + fileBox("Com a extensão", "colar o comando:\n\"@NarradorPrincipal apresenta a rota do dia\"\n\na voz do catálogo é vinculada") }
  ],
  batch: () => [
    { caption: "Saída no computador: Projetos/77/p/A.png, Projetos/97/c/1a.jpg.", html: `<h2>GPT Image Studio</h2>`
      + flow([["Colar a lista", "Cada pedido vira um item, sem digitar um por um."], ["Distribuir", "Os itens vão para áreas livres, sem apagar rascunhos."], ["Acompanhar", "Várias áreas na mesma aba, em grade, lista ou foco."], ["Salvar", "O download grava na pasta do projeto."]])
      + `<h2>Flow Studio</h2>`
      + flow([["Importar o lote", "Prévia do que será enviado antes de começar."], ["Enfileirar", "Envio com confirmação, pausa e retomada."], ["Filtrar", "Por status, com atalhos de teclado."], ["Salvar", "Cada arquivo na subpasta do número do projeto."]]) }
  ],
  local: () => [
    { label: "Projetos", img: "estudio-local-home.png", size: [1280, 800], alt: "Tela inicial do Estúdio Local com projetos da Rota Clara", caption: "Cada projeto da lista guarda arquivos, tarefas e resultados no mesmo banco local." }
  ]
};
