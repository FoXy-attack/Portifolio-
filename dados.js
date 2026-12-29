// Para incluir um certificado novo: copie uma linha de CERTIFICADOS, cole no topo e troque os textos.
// areas: "crm", "saude", "ia", "web" (em quais vagas ele aparece em destaque). link é opcional. aprendi: o que você aprendeu.
const CERTIFICADOS = [
  { nome: "Agentes de IA do Zero à Prática", por: "Bradesco e DIO", horas: "55h", data: "dez/2026", areas: ["ia", "crm", "web"],
    aprendi: ["Criar agentes de IA com CrewAI e Python", "Conectar agentes a dados com SQL e a outros sistemas", "Montar uma aplicação com Lovable e entregar um projeto final"] },
  { nome: "Dados com Python e IA", por: "Santander e DIO", horas: "50h", data: "nov/2026", areas: ["ia", "crm", "web"], projeto: ["data-pilot", "deteccao-fraude-cartao"],
    aprendi: ["Python, da lógica à orientação a objetos", "Limpar e analisar dados, com banco de dados e gráficos", "Conceitos de machine learning e agentes de IA"] },
  { nome: "SQL, Structured Query Language", por: "FGV Online", horas: "24h", data: "nov/2026", areas: ["crm", "web", "saude"],
    aprendi: ["Consultar tabelas e filtrar dados", "Juntar tabelas, agrupar e usar subconsultas", "Inserir, atualizar e apagar dados com segurança"] },
  { nome: "Building with the Claude API", por: "Anthropic", data: "nov/2026", areas: ["ia", "web"],
    aprendi: ["Fazer chamadas à API e manter uma conversa", "Avaliar e melhorar prompts com testes", "Uso de ferramentas, busca em documentos (RAG) e MCP"] },
  { nome: "Claude Code in Action", por: "Anthropic", data: "nov/2026", areas: ["ia", "web"],
    aprendi: ["Conduzir sessões longas de programação com IA", "Configurar e automatizar o Claude Code", "Verificar o resultado antes de aceitar"] },
  { nome: "N8N101 Essentials", por: "n8n Academy", data: "nov/2026", areas: ["ia", "crm"], link: "https://learn.n8n.io/certificates/159146e9b779466283182f832c3dd564",
    aprendi: ["Montar fluxos com gatilhos e agendamento", "Mapear, transformar e juntar dados entre etapas", "Fazer requisições HTTP e entender as execuções"] },
  { nome: "Introdução à Cibersegurança", por: "Cisco Networking Academy", data: "nov/2026", areas: ["web"],
    aprendi: ["Tipos de ataque, como DDoS e quebra de senha", "Ferramentas de defesa: firewall, IDS, IPS e SIEM", "Confidencialidade e integridade dos dados"] },
  { nome: "N8N para Iniciantes", por: "Autotic Academy", horas: "1h52", data: "nov/2026", areas: ["ia", "crm"], link: "https://academy.autotic.com.br/verificar/QJkW7oOe5K",
    aprendi: ["Conceitos de automação de processos", "O que são fluxos, nós e gatilhos no n8n"] },
  { nome: "Python Essentials 1", por: "Cisco Networking Academy", data: "out/2026", areas: ["web", "ia"],
    aprendi: ["Tipos de dados, variáveis, entrada e saída", "Condições, repetições e listas", "Criar e usar funções"] },
  { nome: "Claude Code 101", por: "Anthropic", data: "2026", areas: ["ia", "web"],
    aprendi: ["Usar o Claude Code no dia a dia do desenvolvimento", "Pedir, revisar e corrigir código com apoio de IA"] },
  { nome: "Claude 101", por: "Anthropic", data: "2026", areas: ["ia", "saude"],
    aprendi: ["Usar o Claude em tarefas do trabalho", "Conhecer os principais recursos da ferramenta"] },
  { nome: "AI Fluency for Students", por: "Anthropic", data: "out/2026", areas: ["ia"],
    aprendi: ["Trabalhar com IA de forma eficiente e ética", "Avaliar as respostas em vez de só aceitar"] },
  { nome: "IA na Prática para Pequenos Negócios", por: "Sebrae", horas: "3h", data: "set/2026", areas: ["ia", "crm", "saude"],
    aprendi: ["Conceitos básicos de IA generativa", "Aplicar IA no marketing e no atendimento"] },
  { nome: "Inteligências Artificiais e ChatGPT", por: "Sebrae", horas: "5h", data: "set/2026", areas: ["ia", "saude"],
    aprendi: ["Entender o que a IA generativa faz", "Usar o ChatGPT em tarefas de um negócio"] },
  { nome: "Python Básico", por: "Fundação Bradesco", horas: "18h", data: "2025", areas: ["web", "ia"],
    aprendi: ["Fundamentos da linguagem Python", "Lógica de programação na prática"] },
  { nome: "Segurança em Tecnologia da Informação", por: "Fundação Bradesco", horas: "12h", data: "2025", areas: ["web", "saude"],
    aprendi: ["Princípios da segurança da informação", "Ameaças comuns e formas de proteção"] },
  { nome: "Fundamentos de TI", por: "Fundação Bradesco", horas: "7h", data: "2025", areas: ["web"],
    aprendi: ["Como funcionam hardware e software", "Base para suporte e uso de sistemas"] },
  { nome: "Projetos de Sistemas de TI", por: "Fundação Bradesco", data: "2025", areas: ["web", "crm"],
    aprendi: ["Etapas de um projeto de sistema", "Do levantamento da necessidade à entrega"] }
];

const CV_SAUDE = "curriculos/curriculo-rhuann-crm-saude.pdf";
const CV_IA = "curriculos/curriculo-rhuann-ia-desenvolvimento.pdf";

const AREAS = {
  crm: {
    botao: "CRM e dados", cargo: "Analista Comercial e SDR",
    titulo: "Minha experiência com CRM",
    texto: "Já trabalhei com Bitrix24, HubSpot e RD Station, sempre do lado de quem atende o lead. Por isso sei quais campos importam, onde o funil trava e o que vale automatizar.",
    chips: ["Bitrix24", "HubSpot", "RD Station", "Gestão de funil", "Segmentação", "SQL básico", "Google Sheets", "Google Analytics 4", "Zapier"], cv: CV_SAUDE
  },
  saude: {
    botao: "Planos de saúde", cargo: "Planos de saúde e benefícios",
    titulo: "Minha experiência com planos de saúde",
    texto: "Trabalho com planos de saúde desde 2024, em contratos empresariais, individuais e odontológicos. Conheço as regras da ANS e transformei esse conhecimento em um cotador que está no ar.",
    chips: ["ANS", "Rol de Procedimentos", "DUT", "PME e empresarial", "Carências", "Coparticipação", "Portabilidade", "Rede credenciada", "Atendimento consultivo"], cv: CV_SAUDE
  },
  ia: {
    botao: "IA e automação", cargo: "IA e automação",
    titulo: "Como eu uso IA e automação",
    texto: "Escrevo a especificação, implemento com Claude Code e Codex, testo e corrijo até funcionar. Já conectei IA a CRM, planilhas e páginas web, com as chaves fora do código.",
    chips: ["Claude Code", "Codex", "MCP", "API do Gemini", "Engenharia de prompt", "Zapier", "n8n", "Google Apps Script", "Python básico"], cv: CV_IA
  },
  web: {
    botao: "Desenvolvimento web", cargo: "Desenvolvimento web",
    titulo: "Os sites que eu desenvolvo",
    texto: "Uma loja de atacado e um cotador em produção, feitos com HTML, CSS e JavaScript e com apoio de IA. Cuido do levantamento, do código, da publicação e da manutenção.",
    chips: ["HTML", "CSS", "JavaScript", "APIs", "Git e GitHub", "Netlify", "Cloudflare Pages", "Python básico", "SQL básico"], cv: CV_IA
  }
};

const GH = "https://github.com/FoXy-attack/";
const COTADOR = { nome: "Cotador de planos de saúde", repo: "cotador-planos-saude", site: "https://cotador-rhuann.netlify.app", demo: "cotador", nota: "Versão de demonstração, com planos e preços fictícios." };
const LOJA = { nome: "Loja Canal 12 Moda", site: "https://canal12moda.com.br", demo: "loja", nota: "Versão de demonstração, com peças e preços fictícios." };
// Cada projeto com "repo" abre o arquivo readmes/<repo>.html dentro do site.
const PROJETOS = [
  { nome: "CRM conectado à IA", areas: ["crm", "saude", "ia"], tela: "crm", demo: "crm", nota: "Simulação com leads fictícios. As respostas são roteiros prontos, sem IA ao vivo.", tec: "Bitrix24, Zapier, MCP e Claude",
    texto: "Ferramenta que uso no meu trabalho para não procurar lead por lead.",
    passos: ["Peço o lead por comando, até por voz, e a IA busca no CRM.", "Ela escreve a primeira mensagem de acordo com o perfil do cliente.", "Eu confiro, envio e acompanho a resposta no funil."] },
  { nome: "Assistente de vagas", areas: ["ia", "web"], repo: "robo-vagas", tela: "vag", demo: "vagas", nota: "O app real, com vagas e análises fictícias.", tec: "Google Apps Script, API do Gemini e JavaScript",
    texto: "Criei para a minha própria busca de emprego.",
    passos: ["Um robô coleta as vagas e guarda em uma planilha.", "A página compara a vaga com o currículo e mostra a aderência.", "Aponta o que falta e monta um currículo adaptado em PDF."] },
  { nome: "Data Pilot", areas: ["crm", "ia"], repo: "data-pilot", tela: "dat", demo: "dados", nota: "Versão para navegador, com a mesma planilha de exemplo do projeto.", tec: "Python, pandas, Streamlit e OpenRouter",
    texto: "Painel de vendas que responde perguntas em português. Projeto do bootcamp Santander.",
    passos: ["O painel mostra receita, pedidos e ticket médio.", "O gráfico acompanha a receita mês a mês.", "No chat, o código calcula e a IA só explica o resultado."] },
  { nome: "Detecção de fraude em cartão", areas: ["ia", "crm"], repo: "deteccao-fraude-cartao", tela: "fra", demo: "fraude", nota: "Resultados reais do teste que está no GitHub.", tec: "Python, scikit-learn, XGBoost e SHAP",
    texto: "Estudo de machine learning do bootcamp Santander, com uma base pública.",
    passos: ["Comparei três modelos. O melhor achou 81 das 98 fraudes do teste.", "O gráfico mostra quais pistas mais pesam na decisão.", "Também dá para explicar uma fraude específica, passo a passo."] },
  { nome: "Prospecção de empresas", areas: ["crm", "saude", "ia"], repo: "prospeccao-pme", tela: "pro", demo: "prospeccao", nota: "As regras são as do projeto. Empresas e envios são simulados.", tec: "Claude, Zapier, Google Sheets e Apps Script",
    texto: "Rotina para encontrar empresas com perfil para plano de saúde.",
    passos: ["De manhã, a IA pesquisa empresas e descarta as que não têm perfil.", "Os contatos entram na planilha, com status e acompanhamento.", "No fim do dia sai um relatório com o próximo passo."] },
  { nome: "Assistente financeiro", areas: ["saude", "ia", "web"], repo: "assistente-financeiro-cotador", site: "https://bolso-saude-em-equilibrio.lovable.app", tela: "fin", demo: "financeiro", nota: "O app real, com dados fictícios.", tec: "JavaScript, Python, Plaid Sandbox e Lovable",
    texto: "Protótipo que mostra se a mensalidade do plano cabe no bolso, com dados fictícios.",
    passos: ["A pessoa pergunta o saldo e recebe a resposta na conversa.", "O assistente organiza os gastos por categoria.", "No fim, compara a sobra do mês com o preço de cada plano."] },
  { nome: "Segurança para apps com IA", areas: ["web", "ia"], repo: "skill-seguranca-apps-ia", tela: "seg", demo: "seguranca", nota: "Simulação. Nenhum site é atacado de verdade.", tec: "Lista de verificação para Claude",
    texto: "Guia que escrevi depois de auditar o meu próprio cotador.",
    passos: ["Testei meu site como um curioso faria e achei duas falhas.", "Transformei as correções em uma lista com 14 falhas comuns.", "Hoje uso a lista em todo projeto, antes de publicar."] }
];
