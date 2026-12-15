'use strict';
const i18n = (() => {
  const en = {
    'Pular para o conteúdo': 'Skip to content',
    'Thiago Xavier, início': 'Thiago Xavier, home',
    'Minas Gerais, Brasil': 'Minas Gerais, Brazil',
    'Navegação principal': 'Main navigation',
    'Experiência': 'Experience', 'Trabalhos': 'Work', 'Ferramentas': 'Toolbox',
    'Serviços': 'Services', 'Sobre mim': 'About me', 'Contato': 'Contact',
    'Vamos trabalhar juntos': 'Let’s work together',
    'PORTFÓLIO / 2026': 'PORTFOLIO / 2026',
    'Idioma do site': 'Website language',
    'Tema claro': 'Light mode', 'Tema escuro': 'Dark mode',
    'Ativar tema claro': 'Switch to light mode', 'Ativar tema escuro': 'Switch to dark mode',
    'A web é complexa.': 'The web is complex.', 'Os seus dados': 'Your data',
    'não precisam ser.': 'doesn’t have to be.',
    'Sou': 'I’m',
    ', desenvolvedor Python. Transformo páginas, portais e processos repetitivos em dados estruturados e automações que funcionam em produção.': ', a Python developer. I turn websites, portals and repetitive processes into structured data and automation that works in production.',
    'Conheça meu trabalho': 'Explore my work', 'Vamos conversar ↗': 'Let’s talk ↗',
    'UM POUCO DE SCRAPING, AQUI MESMO': 'A LITTLE SCRAPING, RIGHT HERE',
    'Este perfil também é um dataset.': 'This profile is a dataset, too.',
    'Veja os dados desta página ganharem estrutura.': 'Watch this page’s content become structured data.',
    'Extrair dados deste perfil': 'Extract this profile’s data',
    'DEMONSTRAÇÃO LOCAL': 'LOCAL DEMO', 'Fechar demonstração': 'Close demo',
    'Baixar perfil.json ↓': 'Download profile.json ↓',
    'crawlers na base': 'crawlers in the codebase', 'em que atuo': 'I work on',
    'em custos de': 'lower AWS', 'infraestrutura AWS': 'infrastructure costs',
    'em custos': 'lower', 'com proxies': 'proxy costs',
    'no custo estimado': 'estimated reduction', 'de monitoramento': 'in monitoring costs',
    '↳ Resultados na Brobot. O contexto está logo abaixo.': '↳ Results at Brobot. The context is right below.',
    '01 / EXPERIÊNCIA': '01 / EXPERIENCE',
    'Código em produção.': 'Code in production.', 'Impacto de verdade.': 'Real-world impact.',
    'Da extração à infraestrutura, meu trabalho é manter os dados chegando com qualidade e eficiência.': 'From extraction to infrastructure, I keep data flowing with quality and efficiency.',
    'NOV 2023 — ATUAL': 'NOV 2023 — PRESENT',
    'Desenvolvedor Web Scraping': 'Web Scraping Developer',
    'Desenvolvimento, manutenção e otimização de crawlers Python/Scrapy para portais governamentais, incluindo Detrans, SEFAZ, prefeituras e Senatran, em uma base com mais de 100 crawlers. Também cuido da infraestrutura dos spiders na AWS, da operação dos ambientes ao acompanhamento dos custos.': 'I develop, maintain and optimize Python/Scrapy crawlers for government portals, including Detrans, SEFAZ, municipal governments and Senatran, in a codebase with over 100 crawlers. I also manage the spiders’ AWS infrastructure, from environment operations to cost tracking.',
    'Infraestrutura dos spiders na AWS.': 'AWS infrastructure for spiders.',
    'Gerenciamento da infraestrutura que sustenta as coletas em produção: containers com Docker, Kubernetes com autoscaling via KEDA, filas Amazon SQS e cache em Redis. Uso Terraform para gerenciar recursos na AWS, com foco em estabilidade, capacidade e eficiência operacional.': 'I manage the infrastructure behind production crawlers: Docker containers, Kubernetes with KEDA autoscaling, Amazon SQS queues and Redis caching. I use Terraform to manage AWS resources, focusing on stability, capacity and operational efficiency.',
    'Menos navegador. Mais eficiência.': 'Less browser. More efficiency.',
    'Migração de fluxos com Selenium e Playwright para requisições HTTP diretas com Scrapy, contribuindo para reduzir em cerca de 40% os custos de AWS.': 'Migrating Selenium and Playwright workflows to direct HTTP requests with Scrapy helped reduce AWS costs by approximately 40%.',
    'Extração resiliente, operação mais enxuta.': 'Resilient extraction. Leaner operations.',
    'Otimização de proxies, adaptação a mecanismos anti-bot e investigação de APIs. Retries, circuit breakers e cache em Redis para aumentar a confiabilidade.': 'Proxy optimization, adaptation to anti-bot systems and API investigation. Retries, circuit breakers and Redis caching improve reliability.',
    'Visibilidade sobre o que acontece.': 'Visibility into what’s happening.',
    'Implantação de Grafana, Loki e Alloy em substituição ao Datadog, com redução estimada de 71% no custo de monitoramento. Investigação de incidentes e acompanhamento da saúde dos spiders em produção.': 'Deploying Grafana, Loki and Alloy to replace Datadog delivered an estimated 71% reduction in monitoring costs. I investigate incidents and monitor spider health in production.',
    'MAI 2021 — SET 2023': 'MAY 2021 — SEP 2023', 'Prefeitura de': 'Municipal Government of',
    'Técnico em Informática': 'IT Technician',
    'Suporte aos usuários, manutenção de computadores e redes, rotinas de backup e atualizações de segurança. Uma base prática em diagnóstico e resolução de problemas.': 'User support, computer and network maintenance, backups and security updates. A practical foundation in diagnostics and troubleshooting.',
    'MAR 2020 — ABR 2021': 'MAR 2020 — APR 2021', 'Suporte técnico': 'Technical Support',
    'Atendimento remoto, diagnóstico de problemas de conexão e configuração de ativos de rede em Governador Valadares.': 'Remote support, connection troubleshooting and network device configuration in Governador Valadares.',
    '02 / TRABALHOS SELECIONADOS': '02 / SELECTED WORK',
    'Da página.': 'From the page.', 'Para a prática.': 'Into practice.',
    'Uma seleção de trabalhos realizados como freelancer no Upwork.': 'Selected freelance projects delivered through Upwork.',
    'Filtrar trabalhos': 'Filter projects', 'Todos': 'All', 'Python & automação': 'Python & automation',
    'Coleta de dados de anúncios imobiliários.': 'Data extraction from real estate listings.',
    'Trabalho de extração de anúncios imobiliários concluído em junho de 2023. Avaliado com 5/5 pelo cliente, que destacou a precisão da entrega e a comunicação ao longo do projeto.': 'Real estate listing extraction project completed in June 2023. Rated 5/5 by the client, who highlighted accuracy and communication throughout the project.',
    'Ver histórico no Upwork ↗': 'View work history on Upwork ↗',
    'Extração de dados com o ecossistema Python.': 'Data extraction with the Python ecosystem.',
    'Contrato de web scraping com Python e Scrapy concluído em outubro de 2023, com avaliação de 5/5 no Upwork.': 'Web scraping contract using Python and Scrapy, completed in October 2023 with a 5/5 rating on Upwork.',
    'AUTOMAÇÃO / 2023': 'AUTOMATION / 2023', 'Python aplicado a tarefas repetitivas.': 'Python for repetitive tasks.',
    'Projeto de automação concluído em maio de 2023. Avaliação de 5/5, com destaque do cliente para a rapidez e a facilidade de comunicação.': 'Automation project completed in May 2023. Rated 5/5, with the client highlighting speed and ease of communication.',
    'Extração de dados de um site sob demanda.': 'Custom website data extraction.',
    'Projeto de extração de dados concluído em fevereiro de 2024, com avaliação de 5/5 no Upwork. O cliente destacou a disponibilidade para atender às solicitações durante o trabalho.': 'Data extraction project completed in February 2024, rated 5/5 on Upwork. The client highlighted my responsiveness to requests throughout the work.',
    '14 AVALIAÇÕES NO UPWORK': '14 REVIEWS ON UPWORK', 'Explorar meu GitHub ↗': 'Explore my GitHub ↗',
    'Confiança construída na entrega.': 'Trust built through delivery.', 'Ver perfil no Upwork': 'View Upwork profile',
    '4,9': '4.9', 'Avaliação no perfil': 'Profile rating', 'Contratos concluídos': 'Completed contracts', 'Avaliações recebidas': 'Client reviews',
    '5 de 5 estrelas': '5 out of 5 stars',
    '“O nível de precisão e cuidado, dentro do prazo combinado, foi notável.”': '“The level of precision and thoroughness all within the agreed timeframe was remarkable.”',
    'JUNHO DE 2023 · CLIENTE NO UPWORK': 'JUNE 2023 · UPWORK CLIENT',
    '“Ele concluiu o trabalho de forma completa e dentro do prazo. Já o contratei várias vezes para trabalhos de scraping.”': '“He completed the job thoroughly and on time. I have used him several times for scraping jobs.”',
    'DEZEMBRO DE 2023 · CLIENTE NO UPWORK': 'DECEMBER 2023 · UPWORK CLIENT',
    'Depoimentos traduzidos do inglês. Dados do perfil consultados em dezembro de 2026.': 'Excerpts from client reviews. Profile data retrieved in December 2026.',
    'Contratar pelo Upwork': 'Hire me on Upwork',
    '03 / FERRAMENTAS': '03 / TOOLBOX', 'A ferramenta certa.': 'The right tool.', 'Para cada camada.': 'For every layer.',
    '01 / EXTRAIR': '01 / EXTRACT', 'Da fonte ao dado.': 'From source to data.',
    '02 / OPERAR': '02 / OPERATE', 'Feito para rodar.': 'Built to run.',
    '03 / ORQUESTRAR': '03 / ORCHESTRATE', 'Fluxos conectados.': 'Connected workflows.',
    '04 / OBSERVAR': '04 / OBSERVE', 'Sem pontos cegos.': 'No blind spots.',
    '04 / COMO POSSO AJUDAR': '04 / HOW I CAN HELP',
    'Você precisa dos dados.': 'You need the data.', 'Eu cuido do caminho.': 'I’ll handle the process.',
    'Web scraping & extração': 'Web scraping & extraction',
    'Crawlers sob medida para sites, portais e APIs. Paginação, páginas dinâmicas e entrega de dados estruturados para o seu fluxo de trabalho.': 'Custom crawlers for websites, portals and APIs. Pagination, dynamic pages and structured data delivery for your workflow.',
    'Automação com Python': 'Python automation',
    'Transformar pesquisas recorrentes e tarefas manuais em rotinas automatizadas. Integração de APIs, organização e consolidação de dados.': 'Turn recurring research and manual tasks into automated workflows. API integration, data organization and consolidation.',
    'Manutenção de crawlers': 'Crawler maintenance',
    'Diagnóstico de falhas, adaptação a mudanças nas fontes e otimização de desempenho, proxies e custos operacionais.': 'Troubleshooting, adapting to source changes and optimizing performance, proxies and operating costs.',
    'Infraestrutura & observabilidade': 'Infrastructure & observability',
    'Operação de crawlers na AWS, containers e monitoramento com Grafana e Loki. Mais visibilidade sobre a saúde de cada coleta.': 'Crawler operations on AWS, containers and monitoring with Grafana and Loki. Better visibility into the health of every crawl.',
    'Conversar sobre um projeto ↗': 'Discuss a project ↗',
    '05 / ALÉM DO CÓDIGO': '05 / BEYOND THE CODE', 'Prazer,': 'Hi, I’m',
    'Sou de São José da Safira, Minas Gerais, e graduado em Sistemas de Informação pela Univale. Minha trajetória começou com suporte técnico e redes, até encontrar no Python uma forma de resolver problemas de outra maneira.': 'I’m from São José da Safira, Minas Gerais, Brazil, and hold a degree in Information Systems from Univale. I started in technical support and networking before discovering Python as a new way to solve problems.',
    'Hoje, meu foco está em web scraping em produção: entender a fonte, construir a coleta e manter tudo funcionando. Gosto de investigar problemas, simplificar processos e encontrar soluções que façam sentido na prática.': 'Today, I focus on production web scraping: understanding the source, building the crawler and keeping everything running. I enjoy investigating problems, simplifying processes and finding practical solutions.',
    'FORMAÇÃO / 2019 — 2022': 'EDUCATION / 2019 — 2022', 'Sistemas de Informação': 'Information Systems',
    'Bacharelado · Univale': 'Bachelor’s degree · Univale', 'APRENDIZADO CONTÍNUO': 'CONTINUOUS LEARNING',
    '06 / PRÓXIMO PASSO': '06 / NEXT STEP', 'Vamos transformar': 'Got a data', 'dados em soluções.': 'challenge?',
    'Conte comigo.': 'Let’s talk.',
    'Me conte qual é a fonte, quais dados você precisa e como pretende usá-los.': 'Tell me about the source, the data you need and how you plan to use it.',
    'Copiar e-mail ⧉': 'Copy email ⧉', 'E-mail copiado!': 'Email copied!', 'Copie o endereço:': 'Copy the address:',
    'PYTHON. DADOS. SOLUÇÕES.': 'PYTHON. DATA. SOLUTIONS.', 'Voltar ao início': 'Back to top',
    'Conteúdo desta página. Demonstração local; nenhuma requisição a sites externos.': 'Content from this page. Local demo; no requests to external websites.',
    '→ Lendo o conteúdo desta página…': '→ Reading this page’s content…',
    '✓ Perfil e experiências encontrados.': '✓ Profile and work experience found.',
    '✓ Tecnologias normalizadas e organizadas.': '✓ Technologies normalized and organized.',
    '✓ Extração concluída. Dados prontos para exportar.': '✓ Extraction complete. Data ready to export.'
  };
  let language = 'pt-BR';
  const textNodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement.closest('script,style,[data-language]') && en[node.textContent.trim()]) {
      textNodes.push({ node, original: node.textContent, key: node.textContent.trim() });
    }
  }
  const attributes = [];
  document.querySelectorAll('[aria-label]').forEach(element => {
    const original = element.getAttribute('aria-label');
    if (en[original]) attributes.push({ element, original });
  });
  const description = document.querySelector('meta[name="description"]');
  const originalDescription = description.content;
  function setLanguage(value, persist = true) {
    language = value === 'en' ? 'en' : 'pt-BR';
    document.documentElement.lang = language;
    textNodes.forEach(({ node, original, key }) => {
      node.textContent = language === 'en' ? original.replace(key, en[key]) : original;
    });
    attributes.forEach(({ element, original }) => element.setAttribute('aria-label', language === 'en' ? en[original] : original));
    description.content = language === 'en' ? 'Thiago Xavier — Python developer specializing in web scraping, automation and data. Production crawlers, AWS infrastructure and observability.' : originalDescription;
    document.querySelectorAll('[data-language]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
    if (persist) { try { localStorage.setItem('tx-language', language); } catch (_) {} }
    document.dispatchEvent(new Event('languagechange'));
  }
  document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
  let saved;
  try { saved = localStorage.getItem('tx-language'); } catch (_) {}
  setLanguage(saved || 'pt-BR', false);
  return { t: text => language === 'en' ? (en[text] || text) : text };
})();
