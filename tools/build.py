#!/usr/bin/env python3
"""Atualiza index.html e sw.js com todos os lotes de questoes/ (99-* sempre por ultimo) e incrementa a versao do cache."""
import os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
files = sorted(f for f in os.listdir(os.path.join(R, 'questoes')) if f.endswith('.js'))
idx = open(os.path.join(R, 'index.html')).read()
tags = ''.join(f'<script src="questoes/{f}"></script>\n' for f in files) + '<script src="novidades.js"></script>\n<script src="revisoes.js"></script>\n<script src="app.js"></script>'
idx = re.sub(r'(<script src="questoes/[^"]+"></script>\n)+<script src="novidades.js"></script>\n(<script src="(admin|revisoes).js"></script>\n)?<script src="app.js"></script>', tags, idx)
open(os.path.join(R, 'index.html'), 'w').write(idx)
# Painel /admin: mesmos lotes, cada um seguido de ARQ("arquivo") para o painel saber de que lote veio cada questão
adm_p = os.path.join(R, 'admin', 'index.html')
adm = open(adm_p).read()
adm_tags = ''.join(f'<script src="../questoes/{f}"></script><script>ARQ("{f}")</script>\n' for f in files)
adm = re.sub(r'<!-- LOTES -->.*?<!-- /LOTES -->', '<!-- LOTES -->\n' + adm_tags + '<!-- /LOTES -->', adm, flags=re.S)
open(adm_p, 'w').write(adm)
sw = open(os.path.join(R, 'sw.js')).read()
core = ', '.join(f'"questoes/{f}"' for f in files)
sw = re.sub(r'const CORE = \[.*?\];', 'const CORE = ["./", "index.html", "app.js", "revisoes.js", "novidades.js", "manifest.webmanifest", ' + core + ', "icons/icon-192.png", "icons/icon-512.png"];', sw, flags=re.S)
sw = re.sub(r'trilhagcm-v(\d+)', lambda m: f'trilhagcm-v{int(m.group(1))+1}', sw)
open(os.path.join(R, 'sw.js'), 'w').write(sw)
print(len(files), 'lotes;', re.search(r'trilhagcm-v\d+', sw).group(0))
