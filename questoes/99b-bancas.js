// ===== Classificação por banca (roda depois de todos os lotes) =====
// x.banca: banca principal da questão; x.bancas: todas as bancas citadas na fonte; x.bancaTipo: prova | sem-banca | simulado | inedita
// Regras: a banca sai do campo src ("Baseada em questão BANCA, órgão, ano; BANCA2, ..."). Quando a fonte só traz o órgão
// (ex.: "Pref. Manaus, 2024"), a banca fica como não identificada. Em 02/12/2026 a banca de 64 dessas fontes foi
// conferida no acervo do PCI Concursos (órgão + ano com uma só organizadora) e em notícias do edital, e entrou no src. Simulados do Vale e questões sem fonte são autorais.
const BANCA_NOME = {
  "VUNESP": "VUNESP", "CEBRASPE": "CEBRASPE", "CONSULPLAN": "CONSULPLAN", "INSTITUTO CONSULPLAN": "CONSULPLAN",
  "AOCP": "AOCP", "INSTITUTO AOCP": "AOCP", "OBJETIVA": "OBJETIVA", "CESGRANRIO": "CESGRANRIO",
  "AVANÇA SP": "AVANÇA SP", "AVANÇASP": "AVANÇA SP", "AVANÇA": "AVANÇA SP", "FUNDAÇÃO CETREDE": "CETREDE", "CETREDE": "CETREDE",
  "CETRO": "CETRO", "INSTITUTO MAIS": "INSTITUTO MAIS", "INSTITUTO FÊNIX": "INSTITUTO FÊNIX", "FCM": "FCM/CEFET-MG", "FCM/CEFET-MG": "FCM/CEFET-MG", "INSTITUTO ACCESS": "INSTITUTO ACCESS"
};
const ORGAO_SEM_BANCA = /^(Pref\.|Câmara|Polícia|Corpo de Bombeiros|DEPEN|DETRAN|CORE\/|TCE\/|TJ\/|MPE\/|SEFAZ|IPE Saúde|IPHAN|IPEA|IMBEL|APPGG|de concurso)/i;
const BANCA_INFO = {
  "IBGP": "Instituto Brasileiro de Gestão e Pesquisa (banca do concurso de GCM de São João del-Rei)",
  "sem-banca": "Prova real com banca não informada na lista de origem",
  "simulado": "Questão autoral dos simulados do Vale Concursos",
  "inedita": "Questão inédita escrita para o app, no formato da IBGP"
};
function bancaDe(src) {
  const m = src.match(/^Baseada em questão (?:da )?(.*?)(?: \(lista|\. Reescrita|$)/);
  if (!m) return [];
  return m[1].split(/; /).map(p => p.split(/[,:]/)[0].trim()).filter(b => b && !ORGAO_SEM_BANCA.test(b))
    .map(b => BANCA_NOME[b.toUpperCase()] || BANCA_NOME[b] || b.toUpperCase());
}
QS.forEach(x => {
  if (x.src && /^Adaptada do Simulado/.test(x.src)) { x.bancaTipo = "simulado"; x.banca = "Simulado Vale"; x.bancas = []; return; }
  if (!x.src) { x.bancaTipo = "inedita"; x.banca = "Inédita (formato IBGP)"; x.bancas = []; return; }
  const bs = [...new Set(bancaDe(x.src))];
  x.bancas = bs;
  if (bs.length) { x.bancaTipo = "prova"; x.banca = bs.includes("IBGP") ? "IBGP" : bs[0]; }
  else { x.bancaTipo = "sem-banca"; x.banca = "Banca não identificada"; }
});

// Perfil da IBGP: o que a banca costuma fazer (observado nas provas de GCM de Betim 2022 e Jacutinga 2019,
// nas provas da Prefeitura de São João del-Rei 2021 e nas questões IBGP das listas do Estratégia).
const IBGP_PERFIL = [
  ["Formato", "4 alternativas (A a D), sem certo ou errado. Prova de guarda com 40 questões objetivas e redação."],
  ["Comando em caixa alta", "CORRETO, INCORRETO, EXCETO, NÃO. O erro mais caro é achar a alternativa certa numa questão que pede a INCORRETA. Circule o comando antes de ler as alternativas."],
  ["V ou F e afirmativas I a IV", "Muitas questões pedem a sequência (V F F V) ou \"Estão CORRETAS as afirmativas\". Ache uma afirmativa de que você tem certeza e elimine as alternativas incompatíveis antes de julgar as outras."],
  ["Letra da lei com uma palavra trocada", "A afirmativa copia o artigo e muda um detalhe: interestadual vira estadual, \"com ou sem fiança\" vira \"mediante fiança\", aviso prévio vira autorização, dois terços vira maioria, 60 dias vira 90, nulidade vira anulabilidade, \"durante o dia\" some."],
  ["Leis do município no detalhe", "Lei Orgânica (prazos, quóruns, vedações), estatuto dos servidores (provimento, movimentação, estabilidade) e as leis da guarda. Prazos e números são os alvos preferidos."],
  ["Dados da cidade", "População do IBGE em faixas (\"maior que 90 mil e menor que 95 mil\"), mesorregião, municípios vizinhos, história e símbolos. Dados mudam: estude pela fonte mais recente."],
  ["Informática com versão", "Windows 10 e Office com versão no enunciado (Word 2016, Excel 2010), atalhos da versão em português (Ctrl+G alinha à direita), em que guia fica cada comando, e-mail e tipos de malware."],
  ["Raciocínio lógico com cara de serviço", "Rondas, escalas e frota da guarda: dia da semana de uma data, casa dos pombos, conjuntos, combinatória, MMC e sistemas simples, além de condicional, negação e quantificadores."],
  ["Português de um texto só", "Um texto longo (artigo ou reportagem) sustenta quase todo o bloco. Várias questões saem só do título (tempo verbal, sujeito, predicado, voz verbal, termo como \"nos oceanos\") e outras perguntam se o texto é informativo, verbal e na norma culta. O resto: sentido de palavras, pontuação, orações subordinadas, pronomes (cujo, que relativo), crase e acentuação."],
  ["\"Mesma regra\" de acentuação", "Quando a IBGP pede palavras acentuadas pela mesma regra, ela agrupa pela sílaba tônica: o trio certo costuma ser todo de proparoxítonas, ou todo de paroxítonas mesmo com terminações diferentes (média, níveis, oxigênio)."],
  ["Rótulo pode estar errado", "A banca já escreveu \"Código Penal\" numa questão de prisão preventiva, que é do CPP. Julgue pelo conteúdo. Questões anuladas e gabarito alterado depois de recurso são comuns: confira o gabarito pós-recurso."]
];
