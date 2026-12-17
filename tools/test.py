#!/usr/bin/env python3
"""Teste de fumaça do app num navegador real (Playwright + Chromium).
Uso: python3 tools/test.py   (sai com código 1 se algo falhar)
Sobe um servidor local, faz login, fecha o aviso de novidades, responde questões
de todas as matérias e abre um simulado de 30 questões. Qualquer erro de página reprova."""
import os, socket, subprocess, sys, time, json, base64
from playwright.sync_api import sync_playwright

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
with socket.socket() as s:
    s.bind(("127.0.0.1", 0)); PORT = s.getsockname()[1]
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "-d", R, "--bind", "127.0.0.1"],
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)

# Banco de revisões simulado (ramo dados no GitHub), para testar o perfil admin sem tocar no repositório real
BANCO = {"sha": "s0", "doc": {"versao": 1, "atualizado": None, "revisoes": {}}, "puts": 0}
def gh(route):
    req = route.request
    if req.method == "GET" and "contents/revisoes.json" in req.url:
        if "raw" in (req.headers.get("accept") or ""):
            return route.fulfill(status=200, content_type="application/json", body=json.dumps(BANCO["doc"]))
        body = {"sha": BANCO["sha"], "content": base64.b64encode(json.dumps(BANCO["doc"]).encode()).decode()}
        return route.fulfill(status=200, content_type="application/json", body=json.dumps(body))
    if req.method == "PUT" and "contents/revisoes.json" in req.url:
        d = json.loads(req.post_data)
        if d.get("sha") != BANCO["sha"] or d.get("branch") != "dados":
            return route.fulfill(status=409, body="{}")
        BANCO["doc"] = json.loads(base64.b64decode(d["content"]).decode()); BANCO["puts"] += 1; BANCO["sha"] = "s%d" % BANCO["puts"]
        return route.fulfill(status=200, content_type="application/json", body="{}")
    if "/repos/guilnunes/trilhagcm" in req.url:
        return route.fulfill(status=200, content_type="application/json", body=json.dumps({"permissions": {"push": True}}))
    return route.fulfill(status=404, body="{}")
errs, fails = [], []
def check(cond, msg):
    if not cond: fails.append(msg)
try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        ctx = b.new_context(); ctx.route("https://api.github.com/**", gh); ctx.route("https://raw.githubusercontent.com/**", gh)
        pg = ctx.new_page()
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(f"http://127.0.0.1:{PORT}/index.html"); pg.wait_for_timeout(800)
        pg.fill("#u", "guarda"); pg.fill("#pw", "sjdr2026"); pg.evaluate("doLogin()"); pg.wait_for_timeout(500)
        check(pg.evaluate("!!user"), "login não funcionou")
        check(pg.evaluate("!!document.getElementById('news')"), "aviso de novidades não apareceu no primeiro acesso")
        pg.evaluate("typeof closeNews==='function'&&closeNews()")
        n = pg.evaluate("QS.length")
        for s in ["esp", "leg", "por", "rl", "inf", "cg"]:
            pg.evaluate(f'startQuiz(QS.filter(x=>x.s==="{s}"),"teste {s}")'); pg.wait_for_timeout(150)
            for _ in range(3):
                pg.evaluate("pick(0)"); pg.wait_for_timeout(60); pg.evaluate("nav(1)")
            pg.evaluate("endQuiz()"); pg.wait_for_timeout(100)
        pg.evaluate("startSim()"); pg.wait_for_timeout(300)
        sim = pg.evaluate("cur.list.length")
        check(sim == 30, f"simulado com {sim} questões em vez de 30")
        news = pg.evaluate("NEWS[0].titulo")
        # ---- bancas ----
        nib = pg.evaluate("QS.filter(x=>x.banca==='IBGP').length")
        check(nib >= 90, f"só {nib} questões IBGP")
        pg.evaluate("go('home')"); check("Treinar só IBGP" in pg.inner_text("#app"), "cartão da banca IBGP não aparece no início")
        pg.evaluate("go('banca')"); check("Comando em caixa alta" in pg.inner_text("#app"), "perfil da IBGP não abriu")
        pg.evaluate("startBanca('IBGP')"); check(pg.evaluate("cur.list.every(x=>x.banca==='IBGP')"), "treino IBGP trouxe questão de outra banca")
        check("IBGP" in pg.inner_text("#app"), "etiqueta da banca não aparece na questão")
        pg.evaluate("endQuiz()")
        # ---- admin no app do estudante: estuda normalmente, sem área administrativa ----
        tot0 = pg.evaluate("QS.length")
        # ---- questões ocultas: OCULTAR(...) tira do estudo do estudante enquanto a revisão estiver pendente ----
        oc = pg.evaluate("QS_ALL.filter(x=>x.ocultar).map(x=>x.uid)")
        check(len(oc) == 6, f"{len(oc)} questões marcadas como ocultas (esperado 6)")
        check(pg.evaluate("QS.every(x=>!x.ocultar)"), "questão oculta apareceu no estudo do estudante")
        check(tot0 == pg.evaluate("QS_ALL.length") - 6, "o estudo do estudante não tirou só as 6 ocultas")
        pg.evaluate("logout()"); pg.fill("#u", "admin"); pg.fill("#pw", "revisa@gcm26"); pg.evaluate("doLogin()"); pg.wait_for_timeout(400)
        pg.evaluate("typeof closeNews==='function'&&closeNews()")
        check(pg.evaluate("isAdmin()"), "login do admin no app não funcionou")
        check("revisar" not in pg.inner_text("#app").lower(), "app do estudante ainda mostra área de revisão")
        pg.evaluate("startQuiz(QS.slice(0,1),'t')"); pg.evaluate("pick(0)"); pg.wait_for_timeout(100)
        check("painel admin" in pg.inner_text("#app"), "atalho do admin na correção não apareceu")
        # ---- painel /admin (CMS) ----
        pa = ctx.new_page(); pa.on("pageerror", lambda e: errs.append("admin: " + str(e)))
        pa.goto(f"http://127.0.0.1:{PORT}/admin/index.html"); pa.wait_for_timeout(600)
        pa.fill("#lu", "guarda"); pa.fill("#lp", "sjdr2026"); pa.evaluate("admLogin()")
        check(pa.evaluate("user===null"), "perfil comum entrou no painel admin")
        pa.fill("#lu", "admin"); pa.fill("#lp", "revisa@gcm26"); pa.evaluate("admLogin()"); pa.wait_for_timeout(500)
        check(pa.evaluate("user==='admin'"), "login no painel não funcionou")
        adm0 = pa.evaluate("QS.length")
        check(adm0 == tot0 + 6, "o painel admin não mostra as questões ocultas")
        pend0 = pa.evaluate("revCounts().pend")
        check(pend0 == 143, f"pendentes no início: {pend0} (esperado 143)")
        check(pa.evaluate("QS_ALL.every(x=>x.arquivo)"), "questão sem lote de origem no painel")
        check(pa.evaluate("QS_ALL.filter(x=>x.revisar).every(x=>x.criada&&x.lote&&x.arq)"), "questão elaborada sem data de criação ou lote")
        for v in ["painel", "fila", "banco", "morto", "hist", "lotes", "config"]:
            pa.evaluate(f"nav('{v}')"); pa.wait_for_timeout(120)
            check(len(pa.inner_text("#view")) > 30, f"tela {v} do painel vazia")
        pa.evaluate("nav('config')"); pa.wait_for_timeout(100); pa.fill("#tok", "token-de-teste"); pa.evaluate("salvarTok()"); pa.wait_for_timeout(600)
        u = pa.evaluate("QS_ALL.filter(x=>stOf(x)==='pendente').slice(0,3).map(x=>x.uid)")
        pa.evaluate("nav('fila')"); pa.wait_for_timeout(100); pa.evaluate(f"acAprovar('{u[0]}')"); pa.wait_for_timeout(400)
        pa.evaluate(f"openQ('{u[1]}')"); pa.wait_for_timeout(200)
        pa.fill("#e_text", "ENUNCIADO AJUSTADO NO TESTE"); pa.select_option("#e_a", "3"); pa.evaluate("salvarEdicao()"); pa.wait_for_timeout(400)
        pa.evaluate("closeQ()"); pa.evaluate(f"filaSel='{u[2]}';vFila()"); pa.fill(f"#mot_{u[2]}", "teste"); pa.evaluate(f"acRecusar('{u[2]}')"); pa.wait_for_timeout(500)
        check(pa.evaluate("revCounts().pend") == pend0 - 3, "contagem de pendentes não caiu 3")
        check(pa.evaluate("QS.length") == adm0 - 1, "questão recusada continuou no banco de estudo")
        check(pa.evaluate("Object.keys(REV_PEND).length") == 0, "revisões não foram enviadas ao banco")
        r = BANCO["doc"]["revisoes"]
        check(len(r) == 3, f"banco simulado com {len(r)} revisões em vez de 3")
        check(r.get(u[1], {}).get("st") == "editada" and "gabarito" in r.get(u[1], {}).get("edicao", ""), "registro da edição incompleto")
        check(r.get(u[2], {}).get("st") == "recusada" and r[u[2]].get("perfil") == "admin" and r[u[2]].get("motivo") == "teste", "registro da recusa incompleto")
        pa.evaluate("nav('morto')"); pa.wait_for_timeout(100); check("teste" in pa.inner_text("#view"), "arquivo morto não mostra a recusada")
        pa.evaluate("nav('hist')"); pa.wait_for_timeout(100); check(pa.evaluate("histLista().length") == 3, "histórico não tem os 3 registros")
        pa.evaluate("bancoFiltro({banca:'IBGP'})"); pa.wait_for_timeout(150); check(pa.evaluate("bancoLista().length") == nib, "filtro do painel por banca falhou")
        pa.evaluate("bancoFiltro({st:'editada'})"); pa.wait_for_timeout(150); check(pa.evaluate("bancoLista().length") == 1, "filtro do banco por situação falhou")
        # aprovar uma oculta no painel devolve a questão ao estudo
        pa.evaluate(f"acAprovar('{oc[0]}')"); pa.wait_for_timeout(400)
        check(BANCO["doc"]["revisoes"].get(oc[0], {}).get("st") == "aprovada", "aprovação da questão oculta não foi gravada")
        # outro aparelho, perfil comum: lê o banco e aplica
        pg2 = ctx.new_page(); pg2.on("pageerror", lambda e: errs.append(str(e)))
        pg2.add_init_script("localStorage.clear()")
        pg2.goto(f"http://127.0.0.1:{PORT}/index.html"); pg2.fill("#u", "guarda"); pg2.fill("#pw", "sjdr2026"); pg2.evaluate("doLogin()"); pg2.wait_for_timeout(1200)
        check(pg2.evaluate("QS.length") == tot0, "outro aparelho não aplicou a recusa e a aprovação do banco")
        check(pg2.evaluate(f"QS.some(x=>x.uid==='{oc[0]}')"), "questão oculta aprovada não voltou ao estudo")
        check(pg2.evaluate("QS.filter(x=>x.ocultar).length") == 1, "questões ocultas ainda pendentes apareceram no estudo")
        check(pg2.evaluate(f"QS_ALL.find(x=>x.uid==='{u[1]}').text") == "ENUNCIADO AJUSTADO NO TESTE", "outro aparelho não aplicou a edição")
        b.close()
finally:
    srv.terminate()
if errs: fails.append("erros de página: " + " | ".join(errs[:5]))
print(f"Questões no app: {n} | simulado: {sim} | novidade mais recente: {news}")
if fails:
    for f in fails: print("FALHOU: " + f)
    sys.exit(1)
print("OK")
