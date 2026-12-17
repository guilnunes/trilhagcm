# Relatórios de atividade (para a página de status no Notion)

Página de status: https://www.notion.so/415fa617db4f8191800de0eef44711da

Regras deste arquivo:

- Cada sessão que publicar questões acrescenta aqui um relatório novo, NO TOPO (logo abaixo desta lista), no mesmo commit ou pull request do lote.
- Cada relatório traz: data, conta, lote e pull requests, totais por matéria, o que foi feito, onde parou, a linha de registro, gabaritos decididos pela conta ou pelo comportamento atual, questões atualizadas e problemas de configuração.
- Quem atualizar o Notion copia os relatórios ainda não lançados e marca o campo "Notion" do relatório como "lançado em DD/MM/AAAA". Relatórios antigos não são apagados.
- Sem travessão nos textos, como no resto do repositório.

---

## 17/12/2026 (Claude Duet): 6 questões ocultas do estudante até a revisão

Notion: pendente

Total: 1106 questões no banco; 1100 no estudo do estudante enquanto as 6 ocultas estiverem pendentes

Linha de registro: 17/12/2026 (Claude Duet): conferência dos gabaritos dos lotes 17 a 22 (138 de 143 conferidas, nenhum gabarito errado) e 6 questões ocultas do estudante até a revisão pelo admin

O que foi feito:
- Nova marca OCULTAR(motivo) (questoes/17-vale-penal.js), posta logo depois da questão. Enquanto a questão estiver pendente no banco de revisões, ela sai do app do estudante; o painel /admin continua mostrando, com o motivo na origem. Quando o admin aprova ou edita, ela volta ao estudo sozinha, sem novo deploy.
- Marcadas no lote 22: a questão de RCP em criança e bebê (o gabarito 15:2 está certo, mas o comentário ensina a técnica de dois dedos no bebê, abandonada pelas diretrizes da AHA de 2025) e as 5 da Lei 5.038/2014 (férias, adicional por tempo de serviço, licença para interesses particulares, licença-prêmio e prescrição), cujo texto com a redação da Lei 5.617/2019 não pôde ser conferido no site da Câmara.
- Comentário sugerido para a questão de RCP, para colar no editor do painel: "Em criança e bebê, com dois socorristas, usa-se 15:2; com um socorrista, 30:2, como no adulto. No bebê, as compressões são feitas com os dois polegares envolvendo o tórax ou com a base de uma das mãos (as diretrizes de 2025 abandonaram a técnica de dois dedos), com cerca de 4 cm de profundidade."

Onde parou: as 5 da Lei 5.038 esperam a conferência do texto da lei; a de RCP volta ao estudo assim que o comentário for editado no painel.

Problemas de configuração: nenhum.

---

## 02/12/2026 (Chat, conta do Fred): bancas identificadas e lote 24 (Português da IBGP)

Notion: pendente

Lote: 24 (questoes/24-ibgp-portugues.js)

Total: 1106 questões (esp 189, leg 295, por 199, rl 149, inf 182, cg 92), +25

Linha de registro: 02/12/2026 (Chat, conta do Fred): banca identificada em 90 de 108 questões sem banca e lote 24 com 25 questões de Português da IBGP; IBGP passa de 94 para 119; total 1106

O que foi feito:
- Questões sem banca: para cada órgão e ano da fonte, conferi as organizadoras no acervo do PCI Concursos e, nos órgãos estaduais e federais, em notícias do edital. Só entrou banca quando havia uma única organizadora naquele ano. 90 questões ganharam banca (CONSULPLAN 21, FGV 9, FUNDATEC 7, AOCP 6, VUNESP 6 e outras); nenhuma era da IBGP. Ficaram 18 sem confirmação (Manaus, Recife, Joinville, Iúna, Fortaleza, Boa Vista, PC/SC, PM/RN, CORE/CE e prefeituras pequenas).
- Lote 24: 25 questões de Português baseadas nas provas da IBGP de São João del-Rei 2021 (Almoxarife, Técnico de Contabilidade e Advogado), Betim 2022 e Jacutinga 2019, com o ponto gramatical da banca e frases novas, para funcionar sem o texto-base.
- Perfil da IBGP: novos padrões de Português (questões tiradas do título do texto e a regra de \"mesma regra\" de acentuação).
- IBGP no banco: 119 (Informática 57, Português 25, Raciocínio Lógico 18, Legislação 17, Específicos 1, Conhecimentos Gerais 1).

Onde parou: há mais cadernos da IBGP no PCI (prefeituras de MG de 2015 a 2021) com Português para aproveitar, se quiser mais.

Problemas de configuração: nenhum.

---

## 30/11/2026 (Chat, conta do Fred): classificação das questões por banca

Notion: lançado em 01/12/2026

Total: 1081 questões (sem mudança)

Linha de registro: 30/11/2026 (Chat, conta do Fred): questões classificadas por banca (94 IBGP), treino "Só IBGP", perfil da banca e filtro por banca no painel; total 1081

O que foi feito:
- Classificação automática pela fonte de cada questão (questoes/99b-bancas.js): 94 IBGP, 314 de outras 60 bancas (FGV 59, CEBRASPE 30, FCC 29, VUNESP 27, AOCP 24, CONSULPLAN 21, FUNDATEC 18, IDECAN 17 e outras), 108 de provas reais cuja fonte não traz a banca, 61 dos simulados do Vale e 459 inéditas no formato IBGP.
- IBGP por matéria: Informática 57, Raciocínio Lógico 18, Legislação 17, Específicos 1, Conhecimentos Gerais 1, Português 0.
- App: etiqueta da banca na questão, cartão "Treinar só IBGP" no início, tela com o perfil da IBGP (10 padrões observados nas provas lidas) e treino por outras bancas.
- Painel /admin: filtro e coluna de banca, banca no detalhe da questão e quadro "Por banca".
- validate.js confere que toda questão tem banca; test.py testa o treino IBGP e o filtro do painel.

Onde parou: as 108 questões sem banca na fonte (quase todas de Português, muitas de prefeituras e câmaras de MG) podem ser pesquisadas uma a uma; Português ainda não tem nenhuma questão real da IBGP.

Problemas de configuração: nenhum.

---

## 29/11/2026 (Chat, conta do Fred): painel administrativo em /admin

Notion: lançado em 01/12/2026

Total: 1081 questões (sem mudança)

Linha de registro: 29/11/2026 (Chat, conta do Fred): painel administrativo (CMS) em /admin, separado do app do estudante; total 1081

O que foi feito:
- Painel em https://guilnunes.github.io/trilhagcm/admin/, sem link no app e fora dos buscadores. Só o usuário admin entra.
- Telas: Painel, Fila de revisão (atalhos de teclado), Banco de questões (busca e filtros por matéria, origem, situação, fase e lote, edição de qualquer questão, CSV), Arquivo morto, Histórico (CSV), Lotes e Sincronização e ajustes (token, envio, cópia e importação).
- Editor com prévia de como o estudante vê, diferenças em relação ao texto original e as mesmas regras do validador.
- A área de revisão saiu do app do estudante; o admin estuda normalmente e, na correção, tem um atalho para abrir a questão no painel.
- admin.js virou revisoes.js (usuários e banco de revisões, compartilhado pelo app e pelo painel). build.py também monta o admin/index.html. test.py testa o painel inteiro.

Onde parou: falta o token do GitHub ser salvo no painel (Sincronização e ajustes) para as revisões gravarem no banco.

Problemas de configuração: nenhum.

---

## 29/11/2026 (Chat, conta do Fred): perfil admin e área "Questões a revisar"

Notion: lançado em 01/12/2026

Total: 1081 questões (sem mudança)

Linha de registro: 29/11/2026 (Chat, conta do Fred): novo perfil admin com a área "Questões a revisar" (143 pendentes) e banco de revisões revisoes.json no ramo dados; total 1081

O que foi feito:
- Novo usuário admin. Só ele vê a área "Questões a revisar": contagem de pendentes, aprovadas, editadas e recusadas; lista com origem, aula do Vale, base e data de criação de cada questão; botões aprovar, ajustar e recusar; arquivo morto para as recusadas (com opção de devolver para pendentes); botão de revisão em qualquer questão do app.
- Cada revisão grava data, perfil e o que foi feito (aprovada, editada com os campos alterados, ou recusada com motivo), com histórico.
- Banco de revisões: arquivo revisoes.json no ramo novo "dados". Todos os aparelhos leem e aplicam; só grava quem tem token do GitHub configurado na aba Configurar do admin.
- Lotes 17 a 22 terminam com ELAB(lote, arquivo, data, base), que guarda a data de criação e a base de cada questão.
- validate.js passou a conferir chave única de cada questão e a presença do ELAB; test.py testa o admin (aprovar, ajustar, recusar, gravar no banco simulado e outro aparelho aplicando).

Onde parou: falta o Guilherme criar o token do GitHub e salvar na aba Configurar do admin; sem isso as revisões ficam só no aparelho em que foram feitas.

Problemas de configuração: nenhum.

---

## 28/11/2026 (Chat, conta do Fred): lote 23, questões de provas anteriores da IBGP

Notion: lançado em 01/12/2026

Lote: 23 (questoes/23-ibgp-provas-anteriores.js)

Total: 1081 questões (esp 189, leg 295, por 174, rl 149, inf 182, cg 92), +38

Linha de registro: 28/11/2026 (Chat, conta do Fred): lote 23 com 38 questões de provas anteriores da IBGP (GCM Betim 2022, GCM Jacutinga 2019, Prefeitura de São João del-Rei 2021); total 1081

O que foi feito:
- Busca de provas anteriores na web. O site da IBGP só publica gabaritos dos concursos de guarda; os cadernos foram achados no acervo do PCI Concursos: Guarda Municipal de Betim/MG 2022, Guarda Municipal de Jacutinga/MG 2019 e três provas da Prefeitura de São João del-Rei/MG 2021 (Almoxarife, Técnico de Contabilidade e Advogado), todas com gabarito oficial pós-recurso.
- Das cerca de 170 questões lidas, 38 entraram, reescritas com as palavras do app e com a fonte indicada (função PROVA). Ficaram de fora: questões de interpretação de texto, dados de Betim e Jacutinga, dados do IBGE que já mudaram, questões anuladas, leis alteradas depois da prova (improbidade antes de 2021) e perguntas que o banco já tinha (Google com sinal de menos, símbolos do Município, formas de provimento e movimentação da Lei 5.038, Win+D, F7, cor do uniforme, princípios da Lei 13.022, entre outras).
- Lei Orgânica de São João del-Rei conferida no texto publicado (arts. 10, 52, 62 e 84). Art. 283 do CPP atualizado pela redação da Lei 13.964/2019.

Gabaritos decididos: em "segundo dia depois de amanhã" vale a leitura do gabarito oficial (hoje + 3). Na questão da razão de plantas e animais, a ordem das alternativas da prova original estava trocada; no app a ordem segue o enunciado.

Onde parou: provas da IBGP de outros cargos de guarda (Uberaba 2019 e Poços de Caldas 2025, por exemplo) não foram achadas com caderno público; podem entrar se aparecerem.

Problemas de configuração: nenhum.

---

## 28/11/2026 (Chat, conta do Fred): marcação das questões elaboradas para revisão

Notion: lançado em 01/12/2026

Total: 1043 questões (sem mudança)

Linha de registro: 28/11/2026 (Chat, conta do Fred): 143 questões elaboradas para o app (lotes 17 a 22) marcadas para revisão; lista em REVISAO.md; total 1043

O que foi feito:
- As 143 questões dos lotes 17 a 22 (escritas a partir das aulas do Vale e da lei, não de provas) receberam a marca revisar, só nos dados. Num primeiro momento a marca também aparecia no app como fonte "aguardando revisão"; a pedido do Guilherme, esse aviso foi retirado do app no mesmo dia.
- Novo arquivo REVISAO.md: lista de conferência com as 143 questões, por lote, com gabarito, tópico e aula do Vale, e caixas para marcar.
- README: regra de que toda questão elaborada para o app entra com a mesma marca.

Problemas de configuração: nenhum.

---

## 28/11/2026 (Chat, conta do Fred): lote 22, Direitos Humanos, Primeiros Socorros, Conhecimentos Gerais de SJDR e Lei 5.038 (aulas do Vale), fechamento

Notion: lançado em 01/12/2026

Total: 1043 questões (esp 188, leg 281, por 174, rl 132, inf 177, cg 91)

Linha de registro: 28/11/2026 (Chat, conta do Fred): +20 questões para aulas do Vale (DH, Primeiros Socorros, CG de SJDR, Lei 5.038); todas as aulas do Vale cobertas; total 1043

O que foi feito:
- questoes/22-vale-dh-ps-cg-municipal.js (+20): Teoria Geral dos DH (eficácia horizontal), Convenção Americana (Comissão e Corte), Carta da ONU (Conselho de Segurança), PIDCP (direitos inderrogáveis), população LGBTQIA+ (ADO 26 e MI 4733); RCP de qualidade, RCP infantil (15:2), convulsão e AVC; símbolos municipais (art. 13 da CF), clima e relevo, IDHM, áreas de risco geológico, setores econômicos e distritos de São João del-Rei; Lei 5.038 (férias de 25 dias úteis, quinquênio sem limite, licença para interesses particulares, licença-prêmio e prescrição disciplinar).
- Lei 5.038: texto lido na página oficial da Câmara Municipal, já com a redação da Lei 5.617/2019 (férias de 25 dias úteis e quinquênio sem limite).
- Correção no lote 19: a questão de prescrição de 8 anos da Improbidade repetia uma questão antiga e foi trocada por outra sobre as sanções do art. 11 (sem suspensão de direitos políticos).
- Novidade id 17.

Resultado final do trabalho com o Vale: 212 das 213 aulas de conteúdo têm pelo menos uma questão ligada. A única sem questão é "Apresentação e Instruções Iniciais" (Conhecimentos Gerais), que não tem conteúdo de prova. 908 das 1043 questões abrem a aula exata do Vale; as demais (Atualidades, Backup, Nuvem, IA, Teams, Hardware e outros temas sem aula no Vale) abrem o módulo.

Onde parou: trabalho com as aulas do Vale concluído.

Problemas de configuração: o download direto do texto da Lei 5.038 pela área de trabalho é bloqueado; o texto foi lido pelo navegador, na própria página da Câmara.

---

## 28/11/2026 (Chat, conta do Fred): lotes 20 e 21, Informática, Português, Raciocínio Lógico e Matemática (aulas do Vale)

Notion: lançado em 01/12/2026

Total: 1023 questões (esp 179, leg 276, por 174, rl 132, inf 177, cg 85)

Linha de registro: 28/11/2026 (Chat, conta do Fred): +42 questões para aulas do Vale (Informática, Português, RL e Matemática); total 1023

O que foi feito:
- questoes/20-vale-informatica.js (+22): Windows 10 (origem, Painel de Controle, Configurações, Menu Iniciar, janelas, acessórios, ferramentas, loja, Explorador), Word (Inserir e Design; Layout, Referências e Correspondências; Revisão), PowerPoint (Design; transições e animações; modos de exibição), Excel (data e hora, PROCV, formatação condicional), e-mail (IMAP), navegadores, phishing e firewall.
- questoes/21-vale-portugues-rl-mat.js (+20): artigo, numeral, pronome, preposição, conjunção, verbos derivados no futuro do subjuntivo, interjeição, redação oficial (fechos e pronomes de tratamento), proposição simples, tabela-verdade, perímetro e área, expressões, frações, conjuntos, MMC e MDC, combinação e anagramas. Matemática entrou na matéria rl, porque o app não tem matéria própria de Matemática.
- Todas as contas foram conferidas por cálculo.
- Novidade id 16.

Onde parou: faltam as aulas do Vale de Direitos Humanos (5), Primeiros Socorros (3), Conhecimentos Gerais de São João del-Rei (7) e Lei 5.038 parte 2.

Problemas de configuração: nenhum.

---

## 28/11/2026 (Chat, conta do Fred): lotes 18 e 19, Penal geral, CPP, CF, Administrativo e leis federais (aulas do Vale)

Notion: lançado em 01/12/2026

Total: 981 questões (esp 179, leg 276, por 165, rl 121, inf 155, cg 85)

Linha de registro: 28/11/2026 (Chat, conta do Fred): +54 questões para aulas do Vale (Penal geral, CPP, CF, Administrativo, leis federais); total 981

O que foi feito:
- questoes/18-vale-penal-geral.js (+24): aplicação da lei penal 03 e 04, culpabilidade, tentativa e crime impossível, desistência e arrependimento eficaz, arrependimento posterior, concurso de pessoas, penas e multa, dignidade sexual, paz pública, fé pública, prevaricação e prisão domiciliar do CPP.
- questoes/19-vale-cf-adm-leis.js (+30): CF art. 5º parte 2, art. 37 partes 3 e 4, arts. 38 a 43; Administrativo (agentes públicos, controle, responsabilidade civil, bens públicos); ECA partes 04 a 10; Improbidade 04 a 06; Pessoa Idosa 04 e 05; Desarmamento 04 e 05 e lista de 31 a 60; Estatuto das Guardas 03 e 04.
- Base: Código Penal compilado no Planalto (conferido em 28/11/2026) e textos oficiais das demais leis. Pena atual usada: estupro de vulnerável de 10 a 18 anos e multa.
- Nas aulas do Vale divididas em partes, as questões foram distribuídas pela ordem dos assuntos na lei (o conteúdo exato de cada vídeo não foi visto).
- Novidade id 15.

Onde parou: faltam as aulas do Vale de Informática, Português, Raciocínio Lógico, Matemática, Direitos Humanos, Primeiros Socorros, Conhecimentos Gerais de São João del-Rei e Lei 5.038 parte 2.

Problemas de configuração: nenhum.

---

## 28/11/2026 (Chat, conta do Fred): lote 17, Código Penal (aulas do Vale sem questões)

Notion: lançado em 01/12/2026

Total: 927 questões (esp 166, leg 235, por 165, rl 121, inf 155, cg 85)

Linha de registro: 28/11/2026 (Chat, conta do Fred): +27 questões de Código Penal (crimes em espécie, aulas do Vale); total 927

O que foi feito:
- Novo arquivo questoes/17-vale-penal.js: 27 questões escritas para o app, cada uma ligada a uma aula do Vale que não tinha questão: homicídio (3), feminicídio, vicaricídio, participação no suicídio, infanticídio, aborto (2), lesões corporais (2), periclitação e rixa (2), honra (2), liberdade pessoal, domicílio, correspondência, furto, roubo e extorsão (2), usurpação, dano, apropriação indébita, estelionato, receptação e disposições gerais.
- Base: texto compilado do Código Penal no Planalto, conferido em 28/11/2026. Penas recentes usadas: furto simples de 1 a 6 anos; roubo de 6 a 10; latrocínio de 24 a 30; feminicídio (art. 121-A) e vicaricídio (art. 121-B, Lei 15.384/2026) de 20 a 40.
- O mapa das aulas mudou de 98-vale-aulas.js para 02a-vale-aulas.js, para que os lotes possam usar as chaves va_ diretamente; 99-links-vale.js respeita a aula já escolhida na questão.
- Questão antiga atualizada: em 05-estrategia-penal-2.js, a questão de fiança na lesão doméstica (FGV, Oficial PM-RJ, 2024) dizia "pena de 1 a 4 anos"; o enunciado passou a citar só "art. 129, §9º, pena de reclusão", e a resposta não muda.
- Novidade id 14.

Onde parou: aulas do Vale ainda sem questão: dignidade sexual, paz pública, fé pública, crimes de particular contra a Administração; Penal geral (culpabilidade, tentativa, desistência, arrependimento posterior, concurso de pessoas, penas e multa, aplicação da lei 03 e 04); CPP (prisão domiciliar); CF arts. 38 a 43 e art. 5º parte 2; ECA, Improbidade, Idoso, Desarmamento e 13.022 nas partes 2 em diante; Informática, Português e Matemática por aba ou tópico.

Problemas de configuração: o acesso ao site do Planalto pede aprovação na primeira vez; foi aprovado nesta sessão.

---

## 24/11/2026 (Chat, conta do Fred): mapa das aulas do Vale Concursos

Notion: lançado em 24/11/2026

Total: 900 questões (esp 166, leg 208, por 165, rl 121, inf 155, cg 85), sem questões novas nesta parte.

Linha de registro: 24/11/2026 (Chat, conta do Fred): mapa das 213 aulas do Vale; 765 questões com link para a aula exata; total 900

O que foi feito:
- Novo arquivo questoes/02a-vale-aulas.js com as 213 aulas de conteúdo do curso GCM São João del-Rei no Hotmart (15 módulos), cada uma como chave E.va_<id>, e as regras VALE_REGRAS que ligam tópico e enunciado à aula.
- questoes/99-links-vale.js passou a usar essas regras: a questão aponta para a aula exata, no lugar do link do módulo ou da lei. Links de simulado e da lista de 60 questões de Desarmamento continuam.
- Resultado: 765 questões com link para a aula exata; 135 continuam com o link do módulo porque o Vale não tem aula específica do tema (Atualidades, Cidadania, Cultura, Meio ambiente, Backup, Nuvem, IA, Teams, Hardware, Redes sociais, Semântica, Sintaxe, Figuras de linguagem, Formação de palavras).
- 114 das 213 aulas já têm questões ligadas. As outras 99 (por exemplo, a maior parte dos crimes em espécie do Código Penal, partes 2 em diante de ECA, Improbidade e Idoso, CF arts. 38 a 43, abas do Word, do PowerPoint e do Excel, Matemática) ficam como pauta para questões novas.
- Novidade id 13 (sem mudança no total).

Observações:
- Os PDFs do Vale têm DRM do Hotmart (não copiáveis, com marca d'água do assinante). Por isso não foram extraídos; só os títulos e os endereços das aulas entraram no app.
- As videoaulas não foram assistidas (a sessão não tem acesso a vídeo). Questões novas para as aulas sem cobertura são escritas a partir do tema da aula e da lei oficial.

Problemas de configuração: nenhum.

---

## 23/11/2026 (Chat, conta do Fred): lote 16, Conhecimentos Gerais e Atualidades

Notion: lançado em 24/11/2026

Total: 900 questões (esp 166, leg 208, por 165, rl 121, inf 155, cg 85)

Linha de registro: 23/11/2026 (Chat, conta do Fred): +53 questões de Conhecimentos Gerais (aulas 00 a 08); total 900

Pull requests:
- https://github.com/guilnunes/trilhagcm/pull/6 (aulas 00 a 04, +30): mergeado
- https://github.com/guilnunes/trilhagcm/pull/7 (aulas 05 a 08, +23): mergeado

O que foi feito (arquivo questoes/16-estrategia-conhecimentos-gerais.js, curso 400876):
- Parte 1, aulas 00 a 04: Mercosul, UE e Brexit (6); Oriente Médio e 11 de setembro (6); refugiados, xenofobia e guerra na Ucrânia (6); agro, parceiros comerciais, Copom e transportes (6); eleições, presidencialismo, federação, coleta seletiva e Censo 2022 (6).
- Parte 2, aulas 05 a 08: dengue, febre amarela, população carcerária e Não é Não (6); marco temporal, ODS, Acordo de Paris e créditos de carbono (6); Pampulha, Chaplin, TV Tupi, Jovem Guarda e Raízes do Brasil (6); cidadania e Constituição Cidadã (5).
- Chaves criadas no arquivo 16: E.cg0 a cg9 e cg11, cg13, cg15, cg17, cg19.
- Novidades: ids 11 e 12. Site publicado com cache trilhagcm-v21.

Onde parou: Conhecimentos Gerais concluído. As aulas 09 a 20 são retrospectivas (só texto) e simulados com questões inéditas do Estratégia, que pelo README não entram.

Conferência final do pacote no Estratégia: todas as aulas com questões dos 8 cursos estão cobertas (Penal 00 a 05, Constitucional 00 a 07, Administrativo 00 a 09, Direitos Humanos 00 a 06, Português 00 a 14, Raciocínio Lógico 00 a 13, Informática 00 a 17, Conhecimentos Gerais 00 a 08). Administrativo aula 10 só tem resumo, sem questões. Extração do Estratégia encerrada. Aulas com poucas questões, se quiser reforçar depois: Constitucional 00 (2), Direitos Humanos 02 (2) e 05 (2).

Gabaritos decididos pela conta e não pelo PDF: nenhum.

Questões atualizadas:
- Acordo Mercosul e UE: escrito como "negociações concluídas em dezembro de 2024", sem afirmar a assinatura final.
- Eleições de 2026: enunciado no passado, porque a votação já aconteceu.
- Marco temporal: comentário cita a decisão do STF de 2023 e a Lei 14.701/2023.
- Mercosul: comentário cita a Bolívia como membro pleno desde 2024 e a Venezuela suspensa.
- Fontes incompletas no PDF: IDECAN, Pref. Marilândia/ES (sem ano); UNICENTRO 2011 e 2012 (sem cargo).

Problemas de configuração: nenhum (push, PR pela API REST e auto-merge funcionaram).

---

## 23/11/2026 (Chat, conta do Fred): lote 15, Noções de Informática

Notion: lançado em 24/11/2026

Total ao fim do lote: 847 questões (esp 166, leg 208, por 165, rl 121, inf 155, cg 32)

Linha de registro: 23/11/2026 (Chat, conta do Fred): +114 questões de Informática (aulas 00 a 17); total 847

Pull requests:
- https://github.com/guilnunes/trilhagcm/pull/2 (aulas 00 a 04, +33): mergeado
- https://github.com/guilnunes/trilhagcm/pull/3 (aulas 05 a 08, +24): mergeado
- https://github.com/guilnunes/trilhagcm/pull/4 (aulas 09 a 12, +26): mergeado
- https://github.com/guilnunes/trilhagcm/pull/5 (aulas 13 a 17, +31): mergeado

O que foi feito (arquivo questoes/15-estrategia-informatica.js, curso 400883):
- Parte 1, aulas 00 a 04: internet e redes (7), redes parte 2 (6), intranet (6), navegadores (8), pesquisa e busca (6).
- Parte 2, aulas 05 a 08: nuvem (6), Outlook (6), segurança da informação (6), malware e golpes (6).
- Parte 3, aulas 09 a 12: backup (7), Excel (7), Word (6), PowerPoint (6).
- Parte 4, aulas 13 a 17: Windows 10 (7), hardware (6), IA (6), Teams (6), redes sociais (6).
- Chaves criadas no arquivo 15: E.in1, in3, in4, in12, in16, in17.
- Novidades: ids 7, 8, 9 e 10. Site publicado com cache trilhagcm-v18.

Onde parou: Noções de Informática concluída (aulas 00 a 17).

Gabaritos decididos pela conta ou pelo comportamento atual, e não pelo PDF ou pela banca:
- Aula 03, IBGP Itabira 2021: nova janela no Chrome. A banca deu Ctrl+T; usado Ctrl+N (Ctrl+T abre guia).
- Aula 04, IBGP São João del-Rei 2021: excluir palavra no Google. O PDF apontava "pesquisa: futebol excluir"; usado "futebol -americano", o operador real.
- Aula 06, IBGP São João del-Rei 2021: exemplo de e-mail. A opção da banca tinha espaço depois do @ (inválida); reescrita com o endereço correto.
- Aula 08, IBGP São João del-Rei 2021: V ou F de malware. A sequência correta (V V V F) não estava entre as opções e a banca marcou F V V V; alternativas ajustadas.
- Aula 11, IBGP Betim 2022: Ctrl+G no Word. O comentário do PDF diz "Ir para" (Word em inglês); no Word em português Ctrl+G alinha à direita, então ficou "I e II".

Questões atualizadas:
- Aula 03: navegação InPrivate citada no Internet Explorer (descontinuado); reescrita para o Edge.
- Aula 00: WPA2 como opção mais segura; comentário acrescenta o WPA3.
- Aula 13: adicionar impressora pelo Painel de Controle; comentário indica o caminho atual em Configurações.

Problemas de configuração:
- Nenhum bloqueio: push, PR pela API REST e auto-merge funcionaram.
- O tools/extract.js foi carregado por import do próprio site (opção prevista no cabeçalho do arquivo) em vez de colado; é o mesmo código.
- Algumas chamadas de JavaScript falharam durante a troca de página para o PDF; repetir a chamada resolveu.

---

## 22/11/2026 (Chat, conta do Fred): lote 14, Raciocínio Lógico aula 13 (teste)

Notion: lançado em 22/11/2026

Total ao fim do lote: 733 questões (esp 166, leg 208, por 165, rl 121, inf 41, cg 32)

Linha de registro: 22/11/2026 (Chat, conta do Fred): +8 questões de Probabilidade (RL aula 13); total 733

Pull request:
- https://github.com/guilnunes/trilhagcm/pull/1: mergeado (o merge foi feito pelo Guilherme, porque a sessão não tinha permissão de merge)

O que foi feito: 8 questões reais de Probabilidade (curso 401340, aula 4040816) acrescentadas no fim de questoes/14-estrategia-raciocinio-logico.js, bloco "/* Aula 13: probabilidade */", fase 3, aulas ["rl13","vrl"]. Bancas: AOCP (PM/PE e Pref. Pinhais), Consulplan (PM/RN e MP/MG), FGV (PC/MG e TRT 24), FUNDEP (Pref. Mariana/MG). Novidade id 6.

Onde parou: Raciocínio Lógico concluído (aulas 00 a 13).

Gabaritos decididos pela conta e não pelo PDF: nenhum (as 8 contas bateram com o PDF).

Problemas de configuração:
- Na primeira tentativa a sessão negou anexar o repositório com push; funcionou depois do ajuste nas configurações.
- O gh pr create falha (GraphQL indisponível na sessão); o PR foi aberto pela API REST.
- A sessão bloqueou o merge direto; nas sessões seguintes passou a ser usado o auto-merge.
- Screenshots do Chrome falharam na extensão; leitura e JavaScript na aba funcionaram.
