// Para incluir um certificado novo: copie uma linha de CERTIFICADOS, cole no topo e troque os textos.
// areas: "crm", "saude", "ia", "web" (em quais vagas ele aparece em destaque). link é opcional.
const CERTIFICADOS = [
  { nome: "Agentes de IA do Zero à Prática", por: "Bradesco e DIO", horas: "55h", data: "dez/2026", areas: ["ia", "crm", "web"] },
  { nome: "Dados com Python e IA", por: "Santander e DIO", horas: "50h", data: "nov/2026", areas: ["ia", "crm", "web"] },
  { nome: "SQL, Structured Query Language", por: "FGV Online", horas: "24h", data: "nov/2026", areas: ["crm", "web", "saude"] },
  { nome: "Building with the Claude API", por: "Anthropic", data: "nov/2026", areas: ["ia", "web"] },
  { nome: "Claude Code in Action", por: "Anthropic", data: "nov/2026", areas: ["ia", "web"] },
  { nome: "N8N101 Essentials", por: "n8n Academy", data: "nov/2026", areas: ["ia", "crm"], link: "https://learn.n8n.io/certificates/159146e9b779466283182f832c3dd564" },
  { nome: "Introdução à Cibersegurança", por: "Cisco Networking Academy", data: "nov/2026", areas: ["web"] },
  { nome: "N8N para Iniciantes", por: "Autotic Academy", horas: "1h52", data: "nov/2026", areas: ["ia", "crm"], link: "https://academy.autotic.com.br/verificar/QJkW7oOe5K" },
  { nome: "Python Essentials 1", por: "Cisco Networking Academy", data: "out/2026", areas: ["web", "ia"] },
  { nome: "Claude Code 101", por: "Anthropic", data: "2026", areas: ["ia", "web"] },
  { nome: "Claude 101", por: "Anthropic", data: "2026", areas: ["ia", "saude"] },
  { nome: "AI Fluency for Students", por: "Anthropic", data: "out/2026", areas: ["ia"] },
  { nome: "IA na Prática para Pequenos Negócios", por: "Sebrae", horas: "3h", data: "set/2026", areas: ["ia", "crm", "saude"] },
  { nome: "Inteligências Artificiais e ChatGPT", por: "Sebrae", horas: "5h", data: "set/2026", areas: ["ia", "saude"] },
  { nome: "Python Básico", por: "Fundação Bradesco", horas: "18h", data: "2025", areas: ["web", "ia"] },
  { nome: "Segurança em Tecnologia da Informação", por: "Fundação Bradesco", horas: "12h", data: "2025", areas: ["web", "saude"] },
  { nome: "Fundamentos de TI", por: "Fundação Bradesco", horas: "7h", data: "2025", areas: ["web"] },
  { nome: "Projetos de Sistemas de TI", por: "Fundação Bradesco", data: "2025", areas: ["web", "crm"] }
];

const CV_SAUDE = "curriculos/curriculo-rhuann-crm-saude.pdf";
const CV_IA = "curriculos/curriculo-rhuann-ia-desenvolvimento.pdf";

const AREAS = {
  crm: {
    botao: "CRM e dados", cargo: "CRM, dados e automação",
    titulo: "Uso o CRM todo dia e automatizo o que se repete",
    texto: "Já trabalhei com Bitrix24, HubSpot e RD Station, sempre do lado de quem atende o lead. Por isso sei quais campos importam, onde o funil trava e o que vale automatizar.",
    chips: ["Bitrix24", "HubSpot", "RD Station", "Gestão de funil", "Segmentação", "SQL básico", "Google Sheets", "Google Analytics 4", "Zapier"], cv: CV_SAUDE
  },
  saude: {
    botao: "Planos de saúde", cargo: "Planos de saúde e benefícios",
    titulo: "Falo de carência, rede e reajuste com quem vai usar o plano",
    texto: "Trabalho com planos de saúde desde 2024, em contratos empresariais, individuais e odontológicos. Conheço as regras da ANS e transformei esse conhecimento em um cotador que está no ar.",
    chips: ["ANS", "Rol de Procedimentos", "DUT", "PME e empresarial", "Carências", "Coparticipação", "Portabilidade", "Rede credenciada", "Atendimento consultivo"], cv: CV_SAUDE
  },
  ia: {
    botao: "IA e automação", cargo: "IA e automação",
    titulo: "Transformo tarefa repetida em ferramenta que funciona",
    texto: "Escrevo a especificação, implemento com Claude Code e Codex, testo e corrijo até funcionar. Já conectei IA a CRM, planilhas e páginas web, com as chaves fora do código.",
    chips: ["Claude Code", "Codex", "MCP", "API do Gemini", "Engenharia de prompt", "Zapier", "n8n", "Google Apps Script", "Python básico"], cv: CV_IA
  },
  web: {
    botao: "Desenvolvimento web", cargo: "Desenvolvimento web",
    titulo: "Tenho sites no ar, usados por clientes de verdade",
    texto: "Uma loja de atacado e um cotador em produção, feitos com HTML, CSS e JavaScript e com apoio de IA. Cuido do levantamento, do código, da publicação e da manutenção.",
    chips: ["HTML", "CSS", "JavaScript", "APIs", "Git e GitHub", "Netlify", "Cloudflare Pages", "Python básico", "SQL básico"], cv: CV_IA
  }
};

const GH = "https://github.com/FoXy-attack/";
const PROJETOS = [
  { nome: "CRM conectado à IA", areas: ["crm", "saude", "ia"], fluxo: ["Bitrix24", "Zapier e MCP", "Claude", "Mensagem pronta"],
    texto: "Peço um lead por comando, até por voz, e recebo a mensagem de primeiro contato escrita para o perfil dele." },
  { nome: "Assistente de vagas", areas: ["ia", "web"], img: "img/robo.webp", w: 900, h: 450, link: GH + "robo-vagas",
    texto: "Um robô coleta vagas sozinho. A página mede a aderência ao currículo e aponta o que falta, com a API do Gemini." },
  { nome: "Data Pilot", areas: ["crm", "ia"], img: "img/data-pilot.webp", w: 620, h: 560, link: GH + "data-pilot",
    texto: "Painel de vendas em Python que responde perguntas em português. O código calcula, a IA só explica." },
  { nome: "Detecção de fraude em cartão", areas: ["ia", "crm"], fraude: [["XGBoost", 81], ["Random Forest", 73], ["Regressão logística", 62]], link: GH + "deteccao-fraude-cartao",
    texto: "Três modelos comparados em uma base pública de 284.807 compras, com explicação de cada decisão." },
  { nome: "Prospecção de empresas com IA", areas: ["crm", "saude", "ia"], fluxo: ["Pesquisa de empresas", "Planilha CRM", "Envio com limite diário", "Relatório do funil"], link: GH + "prospeccao-pme",
    texto: "Rotina que encontra empresas com perfil para plano de saúde, confere o e-mail publicado e organiza os contatos." },
  { nome: "Assistente financeiro", areas: ["saude", "ia", "web"], img: "img/financeiro.webp", w: 900, h: 563, link: GH + "assistente-financeiro-cotador",
    texto: "Mostra se a mensalidade do plano cabe no orçamento. Protótipo com dados fictícios e chaves só no servidor." },
  { nome: "Segurança para apps com IA", areas: ["web", "ia"], fluxo: ["Painel aberto", "Chave exposta", "Preço alterado", "14 falhas cobertas"], link: GH + "skill-seguranca-apps-ia",
    texto: "Guia que escrevi depois de auditar meu próprio cotador e corrigir duas falhas. Hoje uso em todo projeto." }
];
