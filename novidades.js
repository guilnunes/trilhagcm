// Novidades: a entrada mais recente fica no topo. Cada nova adição ao app ganha um id novo (maior que o anterior).
const NEWS = [
  { id: 20, data: "02/12/2026", titulo: "+25 questões de Português da IBGP e bancas identificadas",
    itens: [
      "25 questões de Português no estilo das provas da IBGP (São João del-Rei 2021, Betim 2022, Jacutinga 2019)",
      "Treino \"Só IBGP\" agora com 119 questões, incluindo Português",
      "Banca descoberta para 90 questões que estavam sem banca",
      "Perfil da IBGP com as pegadinhas de Português, como a de \"mesma regra\" de acentuação"
    ],
    total: 1106 },
  { id: 19, data: "30/11/2026", titulo: "Questões classificadas por banca",
    itens: [
      "Cada questão de prova real mostra a banca; as da IBGP, banca do seu concurso, ganham etiqueta amarela",
      "Novo treino \"Só IBGP\" no início, com 94 questões de provas reais da banca",
      "Perfil da IBGP: as pegadinhas e os formatos que a banca mais usa",
      "Treino por outras bancas (FGV, CEBRASPE, FCC, VUNESP e outras) para variar"
    ],
    total: 1081 },
  { id: 18, data: "28/11/2026", titulo: "+38 questões de provas anteriores da IBGP",
    itens: [
      "Provas da própria banca: Guarda Municipal de Betim (2022) e de Jacutinga (2019)",
      "Prova da Prefeitura de São João del-Rei (2021): Lei Orgânica, Informática e Raciocínio Lógico",
      "Constituição, CPP (prisão preventiva), DUDH, Pacto de San José e Polícia Federal",
      "Raciocínio lógico no estilo IBGP: calendário, casa dos pombos, conjuntos e combinatória"
    ],
    total: 1081 },
  { id: 17, data: "28/11/2026", titulo: "+20 questões: todas as aulas do Vale cobertas",
    itens: [
      "Direitos Humanos: eficácia horizontal, Corte Interamericana, Conselho de Segurança e ADO 26",
      "Primeiros Socorros: RCP de qualidade, RCP infantil, convulsão e AVC",
      "São João del-Rei: clima e relevo, IDHM, economia, áreas de risco e distritos",
      "Estatuto dos Servidores (Lei 5.038): férias, quinquênio, licenças e prescrição"
    ],
    total: 1043 },
  { id: 16, data: "28/11/2026", titulo: "+42 questões de Informática, Português e Matemática",
    itens: [
      "Windows: Painel de Controle, Configurações, janelas, ferramentas e Explorador",
      "Word, PowerPoint e Excel por guia: Referências, transições, PROCV e formatação condicional",
      "Português: artigo, numeral, pronome, conjunção, verbos e redação oficial",
      "Matemática e lógica: frações, conjuntos, MMC e MDC, combinatória e tabela-verdade"
    ],
    total: 1023 },
  { id: 15, data: "28/11/2026", titulo: "+54 questões ligadas às aulas do Vale",
    itens: [
      "Penal geral: tentativa, desistência, culpabilidade, concurso de pessoas, penas e multa",
      "Dignidade sexual (penas atuais), paz pública, fé pública e prisão domiciliar",
      "CF: art. 5º, concurso, acumulação, arts. 38 a 43; Administrativo: controle, responsabilidade e bens públicos",
      "ECA, Improbidade, Pessoa Idosa, Desarmamento e Estatuto das Guardas"
    ],
    total: 981 },
  { id: 14, data: "28/11/2026", titulo: "+27 questões de Código Penal",
    itens: [
      "Homicídio, feminicídio e o novo vicaricídio (Lei 15.384/2026)",
      "Aborto, infanticídio, lesões, omissão de socorro e rixa",
      "Honra, perseguição, domicílio e correspondência",
      "Patrimônio com as penas atuais: furto, roubo, fraude eletrônica e receptação"
    ],
    total: 927 },
  { id: 13, data: "24/11/2026", titulo: "Links diretos para as aulas do Vale",
    itens: [
      "Cada questão agora abre a videoaula exata do Vale Concursos",
      "213 aulas mapeadas, de Português a Leis Municipais",
      "Atualidades, Backup, Nuvem, IA e Teams seguem com o link do módulo (o Vale não tem aula específica)"
    ],
    total: 900 },
  { id: 12, data: "23/11/2026", titulo: "+23 questões de Conhecimentos Gerais",
    itens: [
      "Saúde e segurança pública: dengue, febre amarela, Não é Não",
      "Meio ambiente: marco temporal, Acordo de Paris, créditos de carbono",
      "Cultura: Pampulha, Jovem Guarda, TV Tupi e Raízes do Brasil",
      "Cidadania e a Constituição Cidadã"
    ],
    total: 900 },
  { id: 11, data: "23/11/2026", titulo: "+30 questões de Conhecimentos Gerais",
    itens: [
      "Mercosul, União Europeia e Brexit",
      "Conflitos: Oriente Médio, Rússia e Ucrânia, refugiados",
      "Economia brasileira: agro, parceiros comerciais, Copom e transportes",
      "Política: eleições, presidencialismo, federação e Censo 2022"
    ],
    total: 877 },
  { id: 10, data: "23/11/2026", titulo: "+31 questões de Informática",
    itens: [
      "Windows 10: atalhos com a tecla Win, Gerenciador de Tarefas e impressoras",
      "Hardware: conectores de vídeo, memória cache e anúncios de notebook",
      "Inteligência Artificial, prompts e deepfake",
      "Teams (equipes e canais) e redes sociais"
    ],
    total: 847 },
  { id: 9, data: "23/11/2026", titulo: "+26 questões de Informática",
    itens: [
      "Backup: completo, incremental, diferencial, delta, RPO e RTO",
      "Excel: guias, precedência, referências e funções",
      "Word: atalhos em português, Salvar como e quebras de seção",
      "PowerPoint: Slide Mestre, anotações e modo do apresentador"
    ],
    total: 816 },
  { id: 8, data: "23/11/2026", titulo: "+24 questões de Informática",
    itens: [
      "Nuvem: SaaS, PaaS, IaaS e armazenamento on-line",
      "Outlook e e-mail: Cc, Cco, encaminhar e regras",
      "Segurança: criptografia, integridade, confidencialidade e 2FA",
      "Malware e golpes: trojan, ransomware, DDoS e antecipação de recursos"
    ],
    total: 790 },
  { id: 7, data: "23/11/2026", titulo: "+33 questões de Informática",
    itens: [
      "Internet e redes: LAN, MAN, WAN, switch, protocolos e endereço IP",
      "Intranet, extranet e VPN",
      "Navegadores: atalhos, cookies e navegação anônima",
      "Pesquisa no Google: aspas, sinal de menos, site: e allintitle:"
    ],
    total: 766 },
  { id: 6, data: "22/11/2026", titulo: "+8 questões de Probabilidade",
    itens: [
      "Probabilidade da união, do complementar e de eventos independentes",
      "Probabilidade total e teorema de Bayes",
      "Questões da PM/PE, PC/MG, MP/MG e Pref. Mariana/MG"
    ],
    total: 733 },
  { id: 5, data: "14/11/2026", titulo: "+77 questões de Raciocínio Lógico",
    itens: [
      "Proposições, conectivos, tabela-verdade e quantificadores",
      "Equivalências, negações e argumentos (inclui 1 da IBGP)",
      "Sequências, verdades e mentiras e problemas de lógica",
      "Conjuntos, operações, MMC e análise combinatória",
      "Várias de GCM São José dos Campos, PM e Bombeiros"
    ],
    total: 725 },
  { id: 4, data: "14/11/2026", titulo: "+34 questões de Direito Administrativo",
    itens: [
      "Estado, Governo e Administração, com 3 questões de Guarda Municipal",
      "Atos: caducidade, decadência de 5 anos, atos negociais e homologação",
      "Organização: direta, indireta, outorga, delegação e desconcentração",
      "Agentes públicos, serviços públicos (Lei 8.987) e controle da Administração"
    ],
    total: 648 },
  { id: 3, data: "14/11/2026", titulo: "+27 questões de Direitos Humanos",
    itens: [
      "Teoria geral, características e gerações dos direitos humanos",
      "Carta da ONU, OEA e Declaração Universal de 1948",
      "Tratados no Brasil: status de emenda, supralegal e deslocamento de competência",
      "Regras de Beijing e Estatuto da Igualdade Racial (Lei 12.288)",
      "Várias de provas de Policial Penal e Polícia Civil de MG"
    ],
    total: 614 },
  { id: 2, data: "14/11/2026", titulo: "+101 questões de Português",
    itens: [
      "Questões reais de todas as 15 aulas de Português do Estratégia",
      "Crase, concordância, regência, colocação e pontuação",
      "Conectivos, verbos, sintaxe e formação de palavras",
      "Semântica, figuras de linguagem e variação linguística",
      "Mais de 25 de provas de prefeituras e câmaras de Minas Gerais"
    ],
    total: 588 },
  { id: 1, data: "14/11/2026", titulo: "+82 questões de provas reais",
    itens: [
      "Constitucional: princípios, art. 5º, remédios, Municípios, Administração Pública, Judiciário",
      "Segurança Pública (art. 144), com a decisão do STF de 2025 sobre as guardas",
      "Penal e Processo Penal: penas, prisão domiciliar, cautelares e fiança",
      "Administrativo: princípios, poderes, atos e responsabilidade civil",
      "Mais de 25 vêm de concursos de Guarda Municipal e 3 da banca IBGP"
    ],
    total: 487 }
];
