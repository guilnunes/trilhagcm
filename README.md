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

## Perfil admin e banco de revisões

- Usuários: `guarda` (estudo) e `admin` (estudo + área "Questões a revisar"). As senhas estão em `app.js`.
- A área do admin lista as questões elaboradas pelo Claude (marca `revisar`), com origem (lote, arquivo, aula do Vale e base usada), data de criação e quantas faltam. Para cada uma: aprovar como está, ajustar (enunciado, alternativas, gabarito, comentário, pegadinha) ou recusar. Recusadas vão para o arquivo morto (aba própria, podem voltar para pendentes). O admin também pode revisar qualquer outra questão pelo botão que aparece na correção.
- Cada revisão fica registrada como "revisada em DATA pelo perfil X: aprovada sem alterações / editada (campos) / recusada (motivo)", com histórico das anteriores.
- O banco é o arquivo `revisoes.json` no ramo `dados` (fora da `main` protegida). Todo aparelho lê esse arquivo ao abrir o app e aplica: edições valem para todos e recusadas saem do estudo. Gravar exige um token do GitHub (fine-grained, só este repositório, Contents: leitura e escrita) configurado pelo admin no próprio aparelho, na aba Configurar. Sem token ou sem internet, as revisões ficam na fila do aparelho e são enviadas depois.
- A chave de cada questão no banco é um hash de matéria + enunciado + alternativas originais (`uid` em `admin.js`). Por isso: não altere no arquivo do lote o texto de uma questão que já tem revisão registrada; se for preciso, leve o ajuste para o próprio lote e apague o registro correspondente em `revisoes.json` no mesmo dia.
- Ao ler revisões para consolidar no código, use `revisoes.json` do ramo `dados`, não `REVISAO.md` (que ficou como lista estática)

## Estrutura

| Arquivo | Conteúdo |
| --- | --- |
| index.html | Tela e estilos |
| app.js | Lógica do app (login, trilha, quiz, simulados, revisão, plano) |
| admin.js | Perfil admin: área Questões a revisar e leitura/gravação do banco de revisões (ramo dados) |
| questoes/01-base.js | Lote 1 e definições: links de leis (L), aulas (E) e a função q() |
| questoes/02-leis-municipais-e-federais.js | Lote 2: leis municipais, leis federais, CTB, primeiros socorros |
| questoes/03-simulados-vale.js | Lote 3: simulados do Vale Concursos adaptados |
| questoes/04-estrategia-penal.js | Lote 4: questões reais de Penal e Processo Penal (via Estratégia) |
| questoes/99-links-vale.js | Liga cada questão à aula do Vale Concursos (sempre por último) |
| novidades.js | Avisos de conteúdo novo, mostrados uma vez ao abrir o app |
| REVISAO.md | Lista estática das questões elaboradas para o app (lotes 17 a 22); a revisão em si é feita pelo admin no app |
| RELATORIOS.md | Relatório de cada sessão de publicação, para atualizar a página de status no Notion |
| tools/build.py | Inclui os lotes de questoes/ no index.html e no sw.js e atualiza a versão do cache |
| tools/extract.js | Script para colar no console de um PDF do Estratégia: extrai, divide e seleciona as questões |
| tools/validate.js | Confere todas as regras do banco (roda no CI) |
| tools/test.py | Teste do app no navegador com Playwright (roda no CI) |
| .github/workflows/validar.yml | CI: roda validate.js e test.py em todo push e pull request |
| sw.js, manifest.webmanifest, icons/ | PWA (instalação e uso offline) |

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
- Questões elaboradas para o app (lotes 17 a 22, das aulas do Vale) levam a marca `revisar` pela chamada `ELAB(lote, arquivo, data, base)` no fim do lote (o estudante não vê; o admin revisa no app). Questão nova elaborada para o app deve terminar o lote com `ELAB(...)`
- Nenhuma questão com enunciado e alternativas idênticos a outra; parecidas demais geram aviso
- A entrada mais nova de `novidades.js` fica no topo, com `id` maior e `total` igual ao total do banco
- `index.html` e `sw.js` atualizados (`python3 tools/build.py`)

## Fluxo de publicação

1. Trabalhar num branch (`lote-NN-materia`), nunca direto na `main`
2. `python3 tools/build.py`, `node tools/validate.js` e `python3 tools/test.py` precisam passar
3. Abrir pull request para `main`; o CI repete as duas verificações
4. Com o CI verde, fazer merge (squash). O GitHub Pages publica sozinho
5. Acrescentar o relatório da sessão no topo de `RELATORIOS.md`, no mesmo pull request do lote (ou no último, se o lote foi publicado em partes), com "Notion: pendente"
