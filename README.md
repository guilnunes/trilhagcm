# Trilha GCM São João del-Rei

Trilha de estudos por questões para a prova objetiva da Guarda Civil Municipal de São João del-Rei/MG (Edital 04/2026, banca IBGP, prova em 20/12/2026).

App: https://guilnunes.github.io/trilhagcm/

## O que tem

- Mais de 700 questões de 4 alternativas, no estilo IBGP, distribuídas pelas 6 partes da prova e priorizadas pelo peso de cada matéria
- Depois de cada resposta: gabarito, comentário, pegadinha, link para a lei e para a aula correspondente (Estratégia e Vale Concursos)
- Trilha por fases até a data da prova, revisão de erros, simulados de 30 questões com os pesos reais e cronômetro de 3 h
- Funciona offline e pode ser instalado no celular (no Chrome: menu ⋮ > Instalar app / Adicionar à tela inicial)
- Progresso salvo no próprio aparelho, com exportação e importação em JSON (tela Progresso)

O login é só para separar o progresso de cada pessoa no aparelho. Não é segurança: o repositório é público.

## Bancas

- `questoes/99b-bancas.js` roda depois de todos os lotes e preenche `banca`, `bancas` e `bancaTipo` de cada questão a partir do campo `src` ("Baseada em questão BANCA, órgão, ano; BANCA2, ..."). Tipos: `prova` (banca conhecida), `sem-banca` (a fonte só cita o órgão), `simulado` (Vale) e `inedita` (sem `src`).
- Em 02/12/2026 a banca de 90 questões sem banca na fonte foi conferida no acervo do PCI Concursos (órgão + ano com uma só organizadora) e em notícias de edital, e entrou no `SRC(...)`; ficaram 18 sem confirmação.
- Lote novo de prova real precisa ter a banca no começo do `src`, senão cai em "Banca não identificada". Grafias diferentes da mesma banca se resolvem em `BANCA_NOME`.
- O mesmo arquivo guarda `IBGP_PERFIL`, o perfil da banca mostrado no app (tela Perfil da banca).
- No app: etiqueta da banca na questão, cartão "Treinar só IBGP" no início e tela com perfil da IBGP e treino por outras bancas. No painel /admin: filtro e coluna de banca e quadro "Por banca".

## Painel administrativo (/admin) e banco de revisões

- Endereço: https://guilnunes.github.io/trilhagcm/admin/ (sem link no app; não é indexado). Entra só o usuário `admin`. Usuários e senhas ficam em `revisoes.js`.
- O admin continua podendo estudar no app normal; lá, na correção de cada questão, aparece só um atalho para abrir a questão no painel.
- Telas do painel: Painel (números gerais, revisão por matéria, atividade recente), Fila de revisão (questões elaboradas pelo Claude, com atalhos A, E, R, J e K), Banco de questões (todas as questões, com busca, filtros, edição e exportação CSV), Arquivo morto (recusadas, com restauração), Histórico (todas as revisões, com exportação CSV), Lotes (de que arquivo veio cada questão) e Sincronização e ajustes (token, envio, cópia de segurança e importação).
- O editor muda enunciado, alternativas, gabarito, comentário, pegadinha, tópico e fase, com prévia de como o estudante vê e diferenças em relação ao texto original do lote. Aplica as mesmas regras do validador (4 alternativas distintas, comentário de 40 caracteres, sem travessão).
- Cada revisão fica registrada como "revisada em DATA pelo perfil X: aprovada sem alterações / editada (campos) / recusada (motivo)", com histórico das anteriores. Recusadas saem do estudo e vão para o arquivo morto.
- O banco é o arquivo `revisoes.json` no ramo `dados` (fora da `main` protegida). Todo aparelho lê esse arquivo ao abrir o app e aplica as revisões. Gravar exige um token do GitHub (fine-grained, só este repositório, Contents: leitura e escrita) salvo no navegador do admin, na tela Sincronização e ajustes. Sem token ou sem internet, as revisões ficam na fila do navegador e são enviadas depois.
- A chave de cada questão no banco é um hash de matéria + enunciado + alternativas originais (`uid` em `revisoes.js`). Não altere no arquivo do lote o texto de uma questão que já tem revisão registrada; se for preciso, leve o ajuste para o lote e apague o registro correspondente em `revisoes.json` no mesmo dia.
- Para consolidar revisões no código, use `revisoes.json` do ramo `dados`, não `REVISAO.md` (lista estática).
- Questão com dúvida séria: ponha `OCULTAR("motivo")` logo depois dela no lote. Enquanto estiver pendente, ela some do app do estudante (o painel continua mostrando, com o motivo na origem) e volta sozinha quando o admin aprovar ou editar.

## Estrutura

| Arquivo | Conteúdo |
| --- | --- |
| index.html | Tela e estilos |
| app.js | Lógica do app (login, trilha, quiz, simulados, revisão, plano) |
| revisoes.js | Usuários e banco de revisões (leitura no app, leitura e gravação no painel) |
| admin/index.html, admin/cms.js | Painel administrativo (CMS), acessado só por /admin |
| questoes/01-base.js | Lote 1 e definições: links de leis (L), aulas (E) e a função q() |
| questoes/02-leis-municipais-e-federais.js | Lote 2: leis municipais, leis federais, CTB, primeiros socorros |
| questoes/03-simulados-vale.js | Lote 3: simulados do Vale Concursos adaptados |
| questoes/04-estrategia-penal.js | Lote 4: questões reais de Penal e Processo Penal (via Estratégia) |
| questoes/99-links-vale.js | Liga cada questão à aula do Vale Concursos (sempre por último) |
| novidades.js | Avisos de conteúdo novo, mostrados uma vez ao abrir o app |
| REVISAO.md | Lista estática das questões elaboradas para o app (lotes 17 a 22); a revisão em si é feita pelo admin no app |
| RELATORIOS.md | Relatório de cada sessão de publicação, para atualizar a página de status no Notion |
| tools/build.py | Inclui os lotes de questoes/ no index.html, no admin/index.html e no sw.js e atualiza a versão do cache |
| tools/extract.js | Script para colar no console de um PDF do Estratégia: extrai, divide e seleciona as questões |
| tools/validate.js | Confere todas as regras do banco (roda no CI) |
| tools/test.py | Teste do app no navegador com Playwright (roda no CI) |
| .github/workflows/validar.yml | CI: roda validate.js e test.py em todo push e pull request |
| sw.js, manifest.webmanifest, icons/ | PWA (instalação e uso offline) |
| icons/og.png | Imagem da prévia do link (WhatsApp e outros), feita pelo Gangway (`gangway.py preview trilhagcm`); sem nomes nem senhas |

## Como acrescentar questões

Criar um novo arquivo em `questoes/` (por exemplo `11-direitos-humanos.js`), rodar `python3 tools/build.py` e acrescentar uma entrada no topo de `novidades.js`, com `id` maior que o anterior. O aviso aparece uma vez para cada usuário.

Formato:

```js
q(materia, fase, "Tópico", "Enunciado", ["A", "B", "C", "D"], indiceCorreto,
  "Comentário", "Pegadinha", ["chaveLei"], ["chaveAula"]);
```

`materia`: esp, leg, por, rl, inf ou cg. `fase`: 1 a 4.

## Padrões obrigatórios (conferidos por `node tools/validate.js`)

- Exatamente 4 alternativas, sem repetir, e índice da resposta de 0 a 3
- Matéria `esp`, `leg`, `por`, `rl`, `inf` ou `cg`; fase de 1 a 4
- Comentário com pelo menos 40 caracteres e pegadinha preenchida, escritos com palavras próprias (nada copiado do PDF)
- Toda chave de lei (L) e de aula (E) precisa existir
- Nenhum travessão (— ou –) em nenhum texto, inclusive em `novidades.js`
- Lotes de questões reais (`*estrategia*`, `*ibgp*`) exigem `SRC("Banca, Cargo Órgão, Ano")` depois de cada questão; questões inéditas não entram
- Questões elaboradas para o app (lotes 17 a 22, das aulas do Vale) levam a marca `revisar` pela chamada `ELAB(lote, arquivo, data, base)` no fim do lote (o estudante não vê; o admin revisa no painel /admin). Questão nova elaborada para o app deve terminar o lote com `ELAB(...)`
- Nenhuma questão com enunciado e alternativas idênticos a outra; parecidas demais geram aviso
- A entrada mais nova de `novidades.js` fica no topo, com `id` maior e `total` igual ao total do banco
- `index.html` e `sw.js` atualizados (`python3 tools/build.py`)

## Fluxo de publicação

1. Trabalhar num branch (`lote-NN-materia`), nunca direto na `main`
2. `python3 tools/build.py`, `node tools/validate.js` e `python3 tools/test.py` precisam passar
3. Abrir pull request para `main`; o CI repete as duas verificações
4. Com o CI verde, fazer merge (squash). O GitHub Pages publica sozinho
5. Acrescentar o relatório da sessão no topo de `RELATORIOS.md`, no mesmo pull request do lote (ou no último, se o lote foi publicado em partes), com "Notion: pendente"
