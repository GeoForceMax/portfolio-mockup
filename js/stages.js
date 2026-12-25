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
    { label: "Notion", img: "processos-notion.png", size: [2000, 1792], alt: "Página no Notion com a versão vigente, os indicadores do trimestre e um cartão por canal", caption: "Notion guarda o estado: versão vigente, indicadores e um cartão por canal." },
    { label: "GitHub", img: "processos-github.png", size: [2000, 1594], alt: "Repositório no GitHub com as pastas de código, testes e procedimento e o selo de conferência aprovada", caption: "Código, testes e procedimento no repositório, com a conferência automática aprovada." },
    { label: "Drive", img: "processos-drive.png", size: [2000, 874], alt: "Pasta no Google Drive com as doze fichas semanais em PDF", caption: "Drive guarda cada versão fechada, aqui as doze fichas semanais." },
    { label: "IA", img: "processos-conversa.png", size: [2200, 2170], alt: "Conversa no ChatGPT: o pedido para ler Notion, GitHub e Drive e a resposta com o que foi lido e registrado", caption: "A conversa inteira: o pedido à IA e o que ela leu e registrou." },
    { label: "Fechamento", img: "processos-fechamento.png", size: [2000, 2570], alt: "Plano de ação da versão 1.5.0 para Regional RJ e Legislativo, com diagnóstico, responsáveis, prazos e próxima ação", caption: "O documento que a IA entregou na última versão: diagnóstico, plano por canal e próxima ação." }
  ],
  voice: () => [
    { label: "Colar", video: "voz-colar-v53.mp4", thumb: "voz-colar-v53.jpg", size: [1920, 1032], alt: "A cena é copiada do Bloco de Notas e colada no Flow, e as duas vozes entram no comando", caption: "Copiar a cena e colar: as duas vozes entram junto com o texto." },
    { label: "Falas", img: "voz-falas-v53.jpg", size: [1920, 1032], alt: "Google Flow com o painel do Flow Voice Lab, uma imagem nos Elementos e o roteiro aberto no Bloco de Notas", caption: "O roteiro cita a voz por @nome, direto na frente de cada fala." },
    { label: "Comando", img: "voz-comando-v53.jpg", size: [1920, 1032], alt: "Comando colado no Google Flow com a imagem e as duas vozes anexadas", caption: "Cada @nome vira a voz anexada, no lugar certo do comando." },
    { label: "Ficha da voz", img: "voz-ficha-v54.jpg", size: [1920, 1032], alt: "Ficha vocal aberta no painel, com categoria, idioma, estado, direção vocal, performance e diálogo de amostra", caption: "A ficha guarda a receita da voz: direção, performance e a fala de amostra." }
  ],
  batch: () => [
    { label: "GPT Image Studio", img: "lote-gpt.jpg", size: [1440, 850], alt: "Bancada do GPT Image Studio com doze pedidos em quatro áreas, cada um com a sua imagem", caption: "Doze pedidos, três em cada área, acompanhados na mesma aba." },
    { label: "Flow Studio", img: "lote-flow.jpg", size: [1440, 1010], alt: "Painel do Flow Studio com seis campos preenchidos a partir de uma resposta copiada, cada um com uma referência anexada", caption: "A resposta copiada vira seis campos; em cada um, referência, quantidade e proporção." }
  ],
  local: () => [
    { label: "Projetos", img: "estudio-local-projetos.jpg", size: [1600, 1422], alt: "Lista de projetos do Estúdio Criativo, com capas", caption: "Cada projeto guarda arquivos e resultados no mesmo banco local." },
    { label: "Galeria", img: "estudio-local-galeria.jpg", size: [1280, 800], alt: "Galeria de imagens de um projeto do Estúdio Criativo", caption: "Dentro do projeto: as imagens com nome, busca e seleção em lote." }
  ]
};
