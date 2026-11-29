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
        # ---- perfil admin: revisar, ajustar e recusar ----
        pg.evaluate("logout()"); pg.fill("#u", "admin"); pg.fill("#pw", "revisa@gcm26"); pg.evaluate("doLogin()"); pg.wait_for_timeout(400)
        pg.evaluate("typeof closeNews==='function'&&closeNews()")
        check(pg.evaluate("isAdmin()"), "login do admin não funcionou")
        tot0 = pg.evaluate("QS.length"); pend0 = pg.evaluate("admCounts().pend")
        check(pend0 == 143, f"pendentes no início: {pend0} (esperado 143)")
        check(pg.evaluate("QS_ALL.filter(x=>x.revisar).every(x=>x.criada&&x.lote&&x.arq)"), "questão elaborada sem data de criação ou lote")
        pg.evaluate("go('adm')"); pg.wait_for_timeout(100)
        check("Questões a revisar" in pg.inner_text("#app"), "área do admin não abriu")
        pg.evaluate("admTab='cfg';render()"); pg.fill("#tok", "token-de-teste"); pg.evaluate("admTok()"); pg.wait_for_timeout(500)
        u = pg.evaluate("QS_ALL.filter(isPend).slice(0,3).map(x=>x.uid)")
        pg.evaluate(f"admTab='pend';admOpen('{u[0]}')"); pg.evaluate("admApprove()"); pg.wait_for_timeout(400)
        pg.evaluate(f"admOpen('{u[1]}',true)"); pg.fill("#e_text", "ENUNCIADO AJUSTADO NO TESTE"); pg.select_option("#e_a", "3"); pg.evaluate("admSaveEdit()"); pg.wait_for_timeout(400)
        pg.evaluate(f"admOpen('{u[2]}')"); pg.fill("#mot", "teste"); pg.evaluate("admReject()"); pg.wait_for_timeout(500)
        check(pg.evaluate("admCounts().pend") == pend0 - 3, "contagem de pendentes não caiu 3")
        check(pg.evaluate("QS.length") == tot0 - 1, "questão recusada continuou no banco de estudo")
        check(pg.evaluate("Object.keys(REV_PEND).length") == 0, "revisões não foram enviadas ao banco")
        r = BANCO["doc"]["revisoes"]
        check(len(r) == 3, f"banco simulado com {len(r)} revisões em vez de 3")
        check(r.get(u[1], {}).get("st") == "editada" and "gabarito" in r.get(u[1], {}).get("edicao", ""), "registro da edição incompleto")
        check(r.get(u[2], {}).get("st") == "recusada" and r[u[2]].get("perfil") == "admin", "registro da recusa incompleto")
        pg.evaluate("go('adm');admTab='morto';render()"); check("teste" in pg.inner_text("#app"), "arquivo morto não mostra a recusada")
        # outro aparelho, perfil comum: lê o banco e aplica
        pg2 = ctx.new_page(); pg2.on("pageerror", lambda e: errs.append(str(e)))
        pg2.add_init_script("localStorage.clear()")
        pg2.goto(f"http://127.0.0.1:{PORT}/index.html"); pg2.fill("#u", "guarda"); pg2.fill("#pw", "sjdr2026"); pg2.evaluate("doLogin()"); pg2.wait_for_timeout(1200)
        check(pg2.evaluate("QS.length") == tot0 - 1, "outro aparelho não aplicou a recusa do banco")
        check(pg2.evaluate(f"QS_ALL.find(x=>x.uid==='{u[1]}').text") == "ENUNCIADO AJUSTADO NO TESTE", "outro aparelho não aplicou a edição")
        check(pg2.evaluate("!document.body.innerText.includes('Área do admin')"), "perfil comum vê a área do admin")
        b.close()
finally:
    srv.terminate()
if errs: fails.append("erros de página: " + " | ".join(errs[:5]))
print(f"Questões no app: {n} | simulado: {sim} | novidade mais recente: {news}")
if fails:
    for f in fails: print("FALHOU: " + f)
    sys.exit(1)
print("OK")
