// ===== LOTE 17: questões elaboradas para o app a partir das aulas do Vale Concursos sem questões no banco: Código Penal, crimes em espécie =====
// Base: texto compilado do Código Penal no Planalto, conferido em 28/11/2026. Cada questão aponta para a aula do Vale do mesmo tema.
// Marca de revisão: tudo o que entra a partir daqui até o fim do lote 22 recebe "revisar" (ver o fim de 22-vale-dh-ps-cg-municipal.js e REVISAO.md).
const VALE_ELAB_INI = QS.length;
// ELAB marca as questões elaboradas desde a última chamada: revisar, lote, arquivo, data de criação e base usada (aparecem na área do admin).
var ELAB_INI = QS.length;
// OCULTAR marca a questão logo acima: ela some do app do estudante enquanto a revisão estiver pendente e volta quando o admin aprovar ou editar no painel.
function OCULTAR(motivo) { QS[QS.length - 1].ocultar = motivo; }
function ELAB(lote, arq, data, base) { QS.slice(ELAB_INI).forEach(x => { x.revisar = true; x.lote = lote; x.arq = arq; x.criada = data; x.base = base; }); ELAB_INI = QS.length; }

/* Aula do Vale: Homicídio, art. 121 */
q("leg",3,"Código Penal: crimes contra a vida",
"Pelo Código Penal, o homicídio simples (art. 121, caput) é punido com:",
["reclusão de 6 a 20 anos.","reclusão de 12 a 30 anos.","detenção de 1 a 3 anos.","reclusão de 20 a 40 anos."],0,
"Homicídio simples: reclusão de 6 a 20 anos. O qualificado (§2º) vai de 12 a 30 anos; o culposo (§3º), de 1 a 3 anos de detenção. A faixa de 20 a 40 anos é a do feminicídio, do vicaricídio e do homicídio por integrante de milícia ou organização criminosa ultraviolenta (§2º-D).",
"Simples 6 a 20; qualificado 12 a 30; culposo 1 a 3 (detenção).",
["cp"],["va_z7rAz1o2ej"]);

q("leg",3,"Código Penal: crimes contra a vida",
"No homicídio CULPOSO, o juiz pode deixar de aplicar a pena quando:",
["o agente confessa espontaneamente.","as consequências da infração atingem o próprio agente de forma tão grave que a pena se torna desnecessária.","a vítima tinha mais de 60 anos.","o agente presta socorro à vítima."],1,
"É o perdão judicial do art. 121, §5º, típico do pai que, por descuido, causa a morte do próprio filho. Prestar socorro evita o aumento de pena do §4º, mas não gera perdão.",
"Perdão judicial só no culposo, quando o próprio agente já sofreu demais.",
["cp"],["va_z7rAz1o2ej"]);

q("leg",3,"Código Penal: crimes contra a vida",
"O homicídio cometido com emprego de arma de fogo de uso restrito ou proibido é:",
["homicídio simples com aumento de 1/6.","homicídio qualificado.","homicídio privilegiado.","contravenção penal ligada ao porte."],1,
"O art. 121, §2º, VIII, torna qualificado o homicídio praticado com arma de fogo de uso restrito ou proibido (pena de 12 a 30 anos). A lista de qualificadoras inclui ainda motivo torpe ou fútil, meio cruel, recurso que dificulte a defesa, vítima agente de segurança e vítima menor de 14 anos.",
"Arma de uso restrito ou proibido qualifica; arma de uso permitido, não.",
["cp"],["va_z7rAz1o2ej"]);

/* Aula do Vale: Feminicídio, art. 121-A */
q("leg",3,"Código Penal: crimes contra a vida",
"Sobre o feminicídio, é correto afirmar que:",
["é uma qualificadora do homicídio, com pena de 12 a 30 anos.","é crime autônomo (art. 121-A), com pena de reclusão de 20 a 40 anos.","só existe quando a vítima é casada com o autor.","é punido com detenção quando não há arma."],1,
"Desde a Lei 14.994/2024, matar mulher por razões da condição do sexo feminino é crime próprio (art. 121-A), punido com 20 a 40 anos. As razões existem quando há violência doméstica e familiar ou menosprezo ou discriminação à condição de mulher. É crime hediondo.",
"Feminicídio deixou de ser qualificadora: virou o art. 121-A.",
["cp","lmp"],["va_V73Alz1x43"]);

/* Aula do Vale: Vicaricídio, art. 121-B */
q("leg",3,"Código Penal: crimes contra a vida",
"Um homem mata o enteado para fazer a ex-companheira sofrer, em contexto de violência doméstica. Pelo Código Penal atual, ele responde por:",
["homicídio simples.","feminicídio.","vicaricídio (art. 121-B), com pena de 20 a 40 anos.","lesão corporal seguida de morte."],2,
"A Lei 15.384/2026 criou o vicaricídio: matar descendente, ascendente, dependente, enteado ou pessoa sob guarda da mulher para lhe causar sofrimento, punição ou controle, no contexto de violência doméstica. Pena de 20 a 40 anos, aumentada de 1/3 até a metade se for na presença dela, contra criança, idoso ou pessoa com deficiência, ou com descumprimento de medida protetiva. É hediondo.",
"A vítima morta não é a mulher; o alvo do sofrimento é ela.",
["cp","lmp"],["va_3ea2MNkb7g"]);

/* Aula do Vale: Participação no suicídio, art. 122 */
q("leg",3,"Código Penal: crimes contra a vida",
"O art. 122 do Código Penal pune quem induz, instiga ou auxilia alguém a:",
["praticar suicídio, apenas.","praticar suicídio ou automutilação.","consumir drogas.","abandonar tratamento médico."],1,
"Desde 2019 o crime abrange induzir, instigar ou prestar auxílio material ao suicídio OU à automutilação, com pena de 6 meses a 2 anos no caput, que aumenta se resultar lesão grave ou morte, e também quando a vítima é menor ou o crime é feito pela internet.",
"Automutilação também entra no art. 122.",
["cp"],["va_Me1oZKWXOY"]);

/* Aula do Vale: Infanticídio, art. 123 */
q("leg",3,"Código Penal: crimes contra a vida",
"Configura infanticídio:",
["qualquer morte de criança menor de 12 anos.","a mãe matar o próprio filho, sob a influência do estado puerperal, durante o parto ou logo após.","o médico provocar a morte do bebê durante o parto.","o pai matar o filho recém-nascido."],1,
"Infanticídio (art. 123): a própria mãe, sob a influência do estado puerperal, mata o filho durante ou logo após o parto. Pena de detenção de 2 a 6 anos, bem menor que a do homicídio. Fora dessas condições, é homicídio.",
"Sem estado puerperal ou fora do período do parto, é homicídio.",
["cp"],["va_R4jAka8yOa"]);

/* Aula do Vale: Aborto, arts. 124 a 128 */
q("leg",3,"Código Penal: crimes contra a vida",
"Não se pune o aborto praticado por médico quando:",
["a gestante tem menos de 18 anos.","não há outro meio de salvar a vida da gestante, ou a gravidez resulta de estupro e há consentimento da gestante ou do representante legal.","o pai não concorda com a gravidez.","a gestação tem menos de 12 semanas."],1,
"O art. 128 prevê o aborto necessário (risco de vida, sem outro meio) e o aborto no caso de gravidez resultante de estupro, com consentimento. O STF reconheceu ainda a hipótese de feto anencéfalo (ADPF 54).",
"Nas duas hipóteses da lei, quem faz é médico.",
["cp"],["va_146A5KlyOd"]);

q("leg",3,"Código Penal: crimes contra a vida",
"Provocar aborto SEM o consentimento da gestante (art. 125) é punido com:",
["detenção de 1 a 3 anos.","reclusão de 1 a 4 anos.","reclusão de 3 a 10 anos.","reclusão de 6 a 20 anos."],2,
"Sem consentimento: 3 a 10 anos. Com consentimento (art. 126): 1 a 4 anos para quem provoca. A gestante que provoca em si mesma ou consente (art. 124): detenção de 1 a 3 anos. Se ela tem menos de 14 anos ou o consentimento foi obtido por fraude, ameaça ou violência, aplica-se a pena do art. 125.",
"Sem consentimento é o mais grave dos três.",
["cp"],["va_146A5KlyOd"]);

/* Aula do Vale: Lesões corporais, art. 129 */
q("leg",3,"Código Penal: lesão corporal",
"A lesão corporal que resulta em incapacidade para as ocupações habituais por MAIS de 30 dias é classificada como:",
["leve.","grave (art. 129, §1º).","gravíssima (art. 129, §2º).","seguida de morte."],1,
"Grave (§1º, reclusão de 1 a 5 anos): incapacidade por mais de 30 dias, perigo de vida, debilidade permanente de membro, sentido ou função, ou aceleração de parto. Gravíssima (§2º, 2 a 8 anos): incapacidade PERMANENTE para o trabalho, enfermidade incurável, perda ou inutilização de membro, deformidade permanente ou aborto.",
"Mais de 30 dias = grave; permanente = gravíssima.",
["cp"],["va_E4z9kPK1Ol"]);

q("leg",3,"Código Penal: lesão corporal",
"Um homem agride a esposa e causa nela lesões leves. Pelo Código Penal, a conduta:",
["é contravenção de vias de fato.","é lesão corporal qualificada pela violência doméstica (art. 129, §9º, e §13 se por razões da condição de mulher), com pena de reclusão.","depende de representação da vítima, como toda lesão leve.","admite transação penal no Juizado Especial."],1,
"A lesão no âmbito doméstico (§9º) e a lesão contra mulher por razões da condição do sexo feminino (§13) têm pena de reclusão. Pela Lei Maria da Penha, não se aplica a Lei 9.099/1995 (sem transação), e o STF decidiu que a ação é pública incondicionada.",
"Violência doméstica contra a mulher não vai para o Juizado Especial.",
["cp","lmp"],["va_E4z9kPK1Ol"]);

/* Aula do Vale: Periclitação da vida e da saúde e rixa */
q("leg",3,"Código Penal: periclitação e rixa",
"Na omissão de socorro (art. 135), se da omissão resulta a MORTE da vítima, a pena:",
["é aumentada de metade.","é triplicada.","é a do homicídio culposo.","não muda."],1,
"Omissão de socorro: detenção de 1 a 6 meses, ou multa. Aumenta de metade se resulta lesão grave e é triplicada se resulta morte. O crime exige que fosse possível socorrer sem risco pessoal, ou pedir ajuda à autoridade.",
"Lesão grave: + metade. Morte: triplica.",
["cp"],["va_RO935K9jeP"]);

q("leg",3,"Código Penal: periclitação e rixa",
"Sobre o crime de rixa (art. 137), é correto afirmar que:",
["exige no mínimo duas pessoas.","quem entra apenas para separar os brigões não pratica o crime.","só é punido se houver morte.","é crime contra a honra."],1,
"Rixa é a briga confusa entre três ou mais pessoas. A lei ressalva quem participa apenas para separar os contendores. Se ocorre morte ou lesão grave, a pena de todos os participantes aumenta (detenção de 6 meses a 2 anos).",
"Rixa: no mínimo três; quem só aparta não responde.",
["cp"],["va_RO935K9jeP"]);

/* Aula do Vale: Crimes contra a honra */
q("leg",3,"Código Penal: crimes contra a honra",
"Atribuir falsamente a alguém um fato definido como CRIME é:",
["injúria.","difamação.","calúnia.","denunciação caluniosa, sempre."],2,
"Calúnia (art. 138): imputar falsamente fato definido como crime. Difamação (art. 139): imputar fato ofensivo à reputação, verdadeiro ou não. Injúria (art. 140): ofender a dignidade ou o decoro, sem fato determinado (xingamento). Se a falsa acusação provocar investigação ou processo, o crime passa a ser denunciação caluniosa (art. 339), contra a administração da justiça.",
"Calúnia = crime falso; difamação = fato desonroso; injúria = xingamento.",
["cp"],["va_37dkGP9LeL"]);

q("leg",3,"Código Penal: crimes contra a honra",
"Nos crimes contra a honra, a pena é TRIPLICADA quando a ofensa é:",
["feita na presença de várias pessoas.","cometida ou divulgada em redes sociais da internet.","dirigida a funcionário público.","praticada contra pessoa idosa."],1,
"O art. 141 traz aumentos: 1/3 contra funcionário público em razão da função, na presença de várias pessoas ou contra idoso ou pessoa com deficiência; o dobro se mediante paga ou contra a mulher por razões da condição do sexo feminino; e o triplo se cometido ou divulgado nas redes sociais.",
"Rede social triplica a pena.",
["cp"],["va_37dkGP9LeL"]);

/* Aula do Vale: Crimes contra a liberdade pessoal */
q("leg",3,"Código Penal: crimes contra a liberdade",
"Perseguir alguém de forma reiterada, ameaçando sua integridade física ou psicológica e invadindo sua liberdade ou privacidade, configura:",
["ameaça (art. 147).","constrangimento ilegal (art. 146).","perseguição, conhecida como stalking (art. 147-A).","violação de domicílio (art. 150)."],2,
"O art. 147-A (Lei 14.132/2021) pune a perseguição reiterada, por qualquer meio, inclusive pela internet, com reclusão de 6 meses a 2 anos e multa. A pena aumenta de metade contra criança, adolescente, idoso, mulher por razões do sexo feminino, com concurso de pessoas ou com arma.",
"Reiterado + perseguir = 147-A (stalking).",
["cp"],["va_gOpkdMYG7J"]);

/* Aula do Vale: Inviolabilidade do domicílio */
q("leg",3,"Código Penal: inviolabilidade do domicílio",
"Sobre a violação de domicílio (art. 150), assinale a correta.",
["Entrar em casa alheia durante o dia nunca é crime.","A pena aumenta se o crime é cometido à noite, em lugar ermo, com violência ou arma, ou por duas ou mais pessoas.","O conceito de casa não inclui o compartimento onde alguém exerce profissão.","Não há crime se o morador for preso depois."],1,
"Entrar ou permanecer em casa alheia contra a vontade de quem de direito é crime (detenção de 1 a 3 meses, ou multa). A forma qualificada (§1º, 6 meses a 2 anos) abrange noite, lugar ermo, violência, arma ou duas ou mais pessoas. 'Casa' inclui o aposento ocupado de habitação coletiva e o compartimento não aberto ao público onde se exerce profissão.",
"Escritório fechado ao público também é 'casa' para a lei.",
["cp"],["va_0OvP026mej"]);

/* Aula do Vale: Inviolabilidade de correspondência */
q("leg",3,"Código Penal: inviolabilidade de correspondência",
"Abrir, indevidamente, correspondência fechada endereçada a outra pessoa configura:",
["violação de correspondência (art. 151).","furto.","dano.","fato atípico."],0,
"O art. 151 pune devassar indevidamente o conteúdo de correspondência fechada dirigida a outrem (detenção de 1 a 6 meses, ou multa). A Constituição protege o sigilo da correspondência no art. 5º, XII.",
"Correspondência fechada e alheia, aberta sem direito = art. 151.",
["cp"],["va_M7qY63017x"]);

/* Aula do Vale: Furto */
q("leg",3,"Código Penal: crimes contra o patrimônio",
"Pela redação atual do Código Penal, o furto simples (art. 155, caput) é punido com:",
["reclusão de 1 a 4 anos e multa.","reclusão de 1 a 6 anos e multa.","detenção de 6 meses a 2 anos.","reclusão de 2 a 8 anos e multa."],1,
"O furto simples passou a ter pena de reclusão de 1 a 6 anos e multa, que aumenta de metade se praticado durante o repouso noturno. O furto qualificado (§4º: rompimento de obstáculo, abuso de confiança, fraude, escalada, destreza, chave falsa, concurso de pessoas) vai de 2 a 8 anos, e o praticado com explosivo (§4º-A), de 4 a 10.",
"Atenção: muitos materiais antigos ainda trazem 1 a 4 anos.",
["cp"],["va_a4RKJRZzen"]);

/* Aula do Vale: Roubo e extorsão */
q("leg",3,"Código Penal: crimes contra o patrimônio",
"Qual a diferença entre roubo e extorsão?",
["No roubo a vítima entrega o bem; na extorsão o autor o toma.","No roubo o autor subtrai o bem com violência ou grave ameaça; na extorsão ele constrange a vítima a fazer, tolerar ou deixar de fazer algo para obter vantagem econômica.","Não há diferença; são sinônimos.","Extorsão só existe quando há sequestro."],1,
"Roubo (art. 157, pena de 6 a 10 anos e multa): o agente pega a coisa com violência ou grave ameaça. Extorsão (art. 158, 4 a 10 anos e multa): o agente obriga a vítima a agir (por exemplo, fazer um PIX) para obter vantagem. Extorsão mediante sequestro (art. 159) é outro crime, de 8 a 15 anos.",
"No roubo o ladrão pega; na extorsão a vítima é forçada a agir.",
["cp"],["va_Me1oZKMWOY"]);

q("leg",3,"Código Penal: crimes contra o patrimônio",
"No roubo, se a violência empregada resulta em MORTE (latrocínio), a pena é de:",
["reclusão de 12 a 30 anos.","reclusão de 20 a 30 anos.","reclusão de 24 a 30 anos e multa.","reclusão de 7 a 18 anos e multa."],2,
"Pela redação atual do art. 157, §3º, a lesão grave resultante gera reclusão de 7 a 18 anos e multa, e a morte, reclusão de 24 a 30 anos e multa. O latrocínio é crime hediondo e é julgado pelo juiz singular, não pelo júri, por ser crime contra o patrimônio.",
"Latrocínio vai ao juiz comum, não ao Tribunal do Júri.",
["cp"],["va_Me1oZKMWOY"]);

/* Aula do Vale: Usurpação */
q("leg",3,"Código Penal: crimes contra o patrimônio",
"Mudar a cerca ou o marco divisório para se apropriar de parte do terreno do vizinho configura:",
["furto de coisa imóvel.","alteração de limites, uma forma de usurpação (art. 161).","dano qualificado.","esbulho, que não é crime."],1,
"Imóvel não pode ser furtado, pois furto exige coisa móvel. O art. 161 pune suprimir ou deslocar tapume, marco ou sinal divisório para se apropriar de imóvel alheio (detenção de 1 a 6 meses e multa). No mesmo artigo estão a usurpação de águas e o esbulho possessório com violência ou grave ameaça.",
"Furto é só de coisa móvel; imóvel se 'usurpa'.",
["cp"],["va_EOgm6vlpe6"]);

/* Aula do Vale: Dano */
q("leg",3,"Código Penal: crimes contra o patrimônio",
"Um indivíduo quebra os vidros de uma viatura da Guarda Municipal. Trata-se de:",
["dano simples, com detenção de 1 a 6 meses.","dano qualificado, por ser patrimônio do Município (art. 163, parágrafo único).","furto qualificado.","contravenção penal."],1,
"Destruir, inutilizar ou deteriorar coisa alheia é dano (art. 163). Contra patrimônio da União, estado, DF, município, autarquia, fundação, empresa pública ou sociedade de economia mista, é qualificado: detenção de 6 meses a 3 anos e multa, além da pena da violência, se houver.",
"Bem público danificado = dano qualificado.",
["cp"],["va_x7WyjxPr42"]);

/* Aula do Vale: Apropriação indébita */
q("leg",3,"Código Penal: crimes contra o patrimônio",
"Um funcionário recebe do patrão um notebook para trabalhar em casa e depois o vende como se fosse seu. Ele pratica:",
["furto mediante fraude.","estelionato.","apropriação indébita (art. 168).","receptação."],2,
"Na apropriação indébita o agente já tem a posse ou detenção lícita da coisa e depois passa a agir como dono. Pena de 1 a 4 anos e multa, aumentada de 1/3 se recebeu a coisa em razão de ofício, emprego ou profissão. No furto e no estelionato a posse é obtida de forma ilícita.",
"Posse legítima primeiro, intenção de ficar depois = apropriação indébita.",
["cp"],["va_m7Y2vqdAO6"]);

/* Aula do Vale: Estelionato e outras fraudes */
q("leg",3,"Código Penal: crimes contra o patrimônio",
"O golpista que se passa por funcionário do banco em ligação telefônica e induz a vítima a informar dados para transferir valores pratica:",
["estelionato simples, com pena de 1 a 5 anos.","fraude eletrônica (art. 171, §2º-A), com pena de reclusão de 4 a 8 anos e multa.","furto simples.","extorsão."],1,
"A fraude eletrônica é a forma de estelionato em que se usam informações fornecidas pela vítima ou por terceiro induzido a erro por redes sociais, contatos telefônicos, e-mail fraudulento ou meio semelhante. Pena de 4 a 8 anos e multa; o estelionato comum fica em 1 a 5 anos.",
"Golpe por telefone, WhatsApp ou e-mail = fraude eletrônica.",
["cp"],["va_94JgBobYeg"]);

/* Aula do Vale: Receptação */
q("leg",3,"Código Penal: crimes contra o patrimônio",
"Comprar um celular muito abaixo do preço, de vendedor desconhecido e sem nota, quando as circunstâncias indicam que é produto de crime, mas sem saber disso com certeza, configura:",
["receptação dolosa (art. 180, caput).","receptação culposa (art. 180, §3º).","fato atípico.","favorecimento real."],1,
"Na receptação culposa a pessoa deveria presumir a origem criminosa pela desproporção do preço, pela condição de quem oferece ou pela natureza da coisa. Pena de detenção de 1 mês a 1 ano, ou multa, ou ambas. A dolosa (sabe que é produto de crime) tem reclusão de 2 a 6 anos e multa.",
"Sabia: dolosa. Devia presumir: culposa.",
["cp"],["va_YOmAyx6qOd"]);

/* Aula do Vale: Crimes contra o patrimônio, disposições gerais */
q("leg",3,"Código Penal: crimes contra o patrimônio",
"Um filho furta dinheiro do pai, de 45 anos, sem violência. Pelo art. 181 do Código Penal:",
["o filho responde normalmente por furto.","o filho é isento de pena (escusa absolutória).","a pena é aumentada pelo parentesco.","depende de representação do pai, sempre."],1,
"É isento de pena quem comete crime patrimonial sem violência contra cônjuge, durante o casamento, ou contra ascendente ou descendente (art. 181). A isenção não vale para roubo, extorsão ou crime com violência ou grave ameaça, para o estranho que participa, nem quando a vítima tem 60 anos ou mais (art. 183).",
"Se o pai tivesse 60 anos ou mais, o filho responderia.",
["cp"],["va_a4RKJRLzen"]);

ELAB("17", "17-vale-penal.js", "28/11/2026 11:02", "texto compilado do Código Penal no Planalto, conferido em 28/11/2026");
