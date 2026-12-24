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
    { label: "Programa", img: "estudio-1-clique-resultado.png", size: [1260, 860], alt: "Janela do Estúdio 1-Clique com as quatro ações marcadas e concluídas", caption: "Quatro ações marcadas e um comando: o programa terminou em 21 segundos, sem enviar o vídeo a nenhum serviço." },
    { label: "Vídeo de entrada", video: "estudio-1-clique-video.mp4", thumb: "estudio-1-clique-video.jpg", size: [1280, 720], alt: "Vídeo de uma reunião de trabalho com uma pessoa falando para a equipe", caption: "O vídeo usado no teste. Reunião fictícia, gerada por IA." },
    { label: "Pasta gerada", img: "estudio-1-clique-pasta.png", size: [1045, 482], alt: "Pasta com o vídeo, o áudio, a voz limpa, duas legendas, a transcrição e o último quadro", caption: "Na mesma pasta do vídeo: áudio, voz limpa, duas legendas, transcrição e último quadro." }
  ],
  process: () => [
    { caption: "Exemplo montado com dados fictícios.", html: flow([
        ["Notion", "Estado atual: versão que vale, decisões, pendências e próxima ação."],
        ["GitHub", "Procedimentos, prompts e o CHANGELOG, com o histórico de cada mudança."],
        ["Google Drive", "Entradas que não se editam, versões fechadas e evidências de teste."],
        ["Agente de IA", "Lê as três fontes por conectores, executa e registra só o que mudou."]])
      + fileBox("prompts/prompt-retomada-conectores.md", "Antes de executar qualquer alteração nesta frente:\n1. Consulte o Checkpoint Ativo no Notion.\n2. Verifique o último commit e os arquivos vigentes no GitHub.\n3. Confira se há evidências ou bases novas no Google Drive.\n4. Execute somente a próxima ação pendente, valide o resultado e registre o delta no Notion e no CHANGELOG.md.\nRegra de segurança: nunca sobrescreva originais em 01_Entradas/ nem invente números não observados.") }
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
    { label: "Projetos", img: "estudio-local-home.png", size: [1280, 800], alt: "Tela inicial do Estúdio Local com projetos fictícios", caption: "Cada projeto da lista guarda arquivos, tarefas e resultados no mesmo banco local." }
  ]
};
