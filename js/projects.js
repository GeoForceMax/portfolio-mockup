/* Conteúdo dos projetos. Os três primeiros são os destaques. */
const REPO = name => "https://github.com/GeoForceMax/" + name;

const PROJECTS = [
  {
    id: "indicadores-bi", area: "Dados e BI", title: "Painel de Indicadores Operacionais",
    desc: "Horários, alterações e falhas de 4 canais de TV num só painel, com filtros e a mesma conta no Power BI.",
    badge: "≈ 3 h/semana estimadas",
    facts: [["48 registros", "4 canais, 12 semanas"], ["CSV", "exporta o filtrado"], ["Power BI", "mesmos totais"]],
    tools: ["Excel", "Power Query", "Power BI", "SQL"], cover: "cover-painel.png", alt: "Totais do painel e gráfico de SLA por semana",
    repo: REPO("indicadores-operacionais-bi"),
    problem: "Consolidar à mão horários, alterações e falhas de 4 canais públicos de TV em 8 relatórios semanais tomava horas e abria margem para erro.",
    done: ["Uma base única com 10 colunas, preenchida no Excel.", "Power Query para definir os tipos e calcular os minutos sem redigitar.", "Consultas SQL sobre um modelo de canal, semana e monitoramento.", "Medidas DAX e relatório no Power BI, conferidos contra os mesmos totais."],
    result: "Mesma lógica de uma integração automatizada no estágio, com economia estimada de 3 horas por semana.",
    stage: "dashboard"
  },
  {
    id: "processos-ia", area: "Processos e IA", title: "Documentação de Processos e Versões",
    desc: "Decisões no Notion, versões no GitHub e cópias no Drive, lidas pela IA antes de retomar um projeto.",
    badge: "Rastreável",
    facts: [["48 registros", "conferidos no trimestre"], ["4 alertas", "com ação por canal"], ["3 fontes", "lidas pela IA"]],
    tools: ["Notion", "GitHub", "Drive", "IA"], cover: "cover-v48-processos.png?v=5", alt: "Página no Notion com a capa Rota Clara e a versão vigente",
    repo: REPO("processos-versoes"),
    problem: "Arquivos locais, versões soltas e conversas isoladas com IA perdem o histórico, e cada retomada vira retrabalho.",
    done: ["Um papel para cada ferramenta, sem duas versões da mesma informação.", "Originais nunca são editados; cada entrega vira uma versão nova.", "Um prompt pronto faz a IA ler as três fontes antes de executar."],
    result: "Cada retomada parte do mesmo ponto: o que foi decidido, qual versão vale e onde está a evidência.",
    stage: "process"
  },
  {
    id: "estudio-1-clique", area: "Automação em Python", title: "Estúdio 1-Clique",
    desc: "Programa para Windows que transforma um vídeo em áudio, voz limpa, legenda e transcrição.",
    badge: "1 clique",
    facts: [["4 etapas", "num comando"], ["16 s", "no vídeo de exemplo"], ["Sem internet", "roda no computador"]],
    tools: ["Python", "Whisper", "Demucs"], cover: "cover-1-clique.png", alt: "Tela principal do Estúdio 1-Clique",
    repo: REPO("1-clique-public"),
    problem: "Preparar um vídeo exigia quatro etapas em programas diferentes: extrair o áudio, isolar a voz, transcrever e organizar os arquivos.",
    done: ["Janela própria em Python, porque o trabalho é local e usa arquivos grandes.", "Whisper no próprio computador.", "Cada ação tem atalho e várias podem rodar em sequência."],
    result: "Uma sequência de tarefas manuais vira uma ação, com arquivos de nomes previsíveis.",
    output: {
      title: "O que saiu do vídeo da reunião",
      name: "reuniao_rota_clara_transcricao.txt",
      text: "Bom dia, equipe. A operação começa às 7. Temos quatro rotas no centro e duas na zona norte.\nOs relatórios fecham às 18 horas.",
      note: "O programa grava o .txt e duas legendas .srt: uma por frase e outra por palavra."
    },
    stage: "desktop"
  },
  {
    id: "flow-voice-lab", area: "Extensão de navegador", title: "Flow Voice Lab",
    desc: "Extensão que aplica a voz salva quando o comando cita @nome.",
    facts: [["@nome", "chama a voz salva"], ["3 navegadores", "Edge, Firefox, Chrome"], ["Por conta", "catálogo separado"]],
    tools: ["JavaScript", "WebExtensions"], cover: "cover-v53-flow-voice.jpg", alt: "Google Flow com o comando colado, as vozes anexadas e o painel do Flow Voice Lab",
    repo: REPO("flow-voice-lab-public"),
    problem: "Procurar a mesma voz no menu e repetir a configuração a cada cena, projeto e conta deixava o trabalho lento e inconsistente.",
    done: ["Extensão, porque a troca precisa acontecer dentro da página do Google Flow.", "Catálogo local separado por conta, com cópia de segurança antes de alterar.", "O atalho é resolvido no momento em que o comando é colado."],
    result: "Em uso pessoal no Edge, Firefox e Chrome.",
    stage: "voice"
  },
  {
    id: "extensoes-lote", area: "Automação em lote", title: "Flow Studio e GPT Image Studio",
    desc: "Extensões que enviam uma lista de pedidos e salvam tudo na pasta.",
    facts: [["2 extensões", "GPT e Google Flow"], ["Fila", "pausa e retoma"], ["Pasta", "download numerado"]],
    tools: ["JavaScript", "WebExtensions"], cover: "cover-v51-lote.png", alt: "Bancada do GPT Image Studio com quatro áreas e as imagens de cada pedido",
    repo: REPO("extensoes-lote-public"),
    problem: "Acompanhar pedidos em várias abas, baixar um a um e renomear os arquivos quebrava o ritmo e bagunçava as pastas.",
    done: ["Duas extensões, uma para o GPT e outra para o Google Flow.", "Fila com prévia, pausa e retomada, sem sobrescrever rascunhos.", "Downloads gravados direto na pasta numerada do projeto."],
    result: "A alternância entre abas vira uma tela só, ligada às pastas do computador.",
    stage: "batch"
  },
  {
    id: "estudio-criativo", area: "Aplicativo local", title: "Estúdio Criativo",
    desc: "Aplicativo que guarda cada projeto no computador, com cópia em ZIP.",
    facts: [["SQLite", "arquivo no computador"], ["ZIP", "exporta e importa"], ["Testes", "das funções de texto"]],
    tools: ["JavaScript", "Node.js", "SQLite"], cover: "cover-v51-estudio-local.png", alt: "Galeria de imagens de um projeto do Estúdio Criativo",
    repo: REPO("estudio-local-public"),
    problem: "Arquivos e históricos espalhados em vários serviços dificultavam reaproveitar referências, saber qual versão valia e guardar cópias.",
    done: ["SQLite, porque os dados ficam num arquivo local, sem servidor de banco.", "Migrações SQL versionadas, separadas do código da tela.", "Testes automatizados nas bibliotecas de texto da interface."],
    result: "Projetos, arquivos e histórico no próprio computador, com exportação e importação em ZIP.",
    stage: "local"
  }
];
