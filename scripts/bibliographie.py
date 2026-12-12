#!/usr/bin/env python3
"""Génère src/content/docs/outils/bibliographie.md à partir des notes de bas de page
des pages du site et des sources des graphiques (src/data/donnees.ts).

Usage : python3 scripts/bibliographie.py
"""
import re, glob, collections, sys
HEADER = '''---
title: Bibliographie
description: "Toutes les sources citées sur le site : l'ouvrage de référence The Winter of Democracy, les travaux scientifiques, les textes officiels, les rapports du GRECO et les articles de presse, avec leurs liens."
---

:::note[En bref]
Cette page rassemble les sources citées en note dans les pages du site et dans les graphiques. Elle est générée à partir des notes par le script `scripts/bibliographie.py` : pour ajouter une source, ajoutez-la en note dans la page concernée, puis relancez le script. Les liens ont été vérifiés en décembre 2026.
:::

## L'ouvrage de référence

P. Baudewyns, M. Brans, M. Reuchamps, B. Rihoux et V. Van Ingelgom (dir.), *The Winter of Democracy: Partitocracy in Belgium*, Presses universitaires de Louvain, 2022, ISBN 978-2-39061-246-9. [Extrait en libre accès](https://research.dial.uclouvain.be/bitstreams/4dbee556-ec89-4f49-873d-dece82e13ded/download).

Publié en hommage au politologue Lieven De Winter, cet ouvrage collectif est la somme la plus complète sur la particratie belge. Chapitres cités sur le site :

- M. Vandeleene et M. Reuchamps, introduction, p. 21 et suivantes.
- L. De Winter, « Partitocracy (Anatomy and pathologies) », p. 37 et suivantes.
- Wolfs et Vande Walle, « The decline of the Belgian Parliament », p. 77 et suivantes, [dial.uclouvain.be](https://research.dial.uclouvain.be/handle/2078.5/243472).
- J.-B. Pilet, A. Vandeleene et B. Wauters, « Candidate selection and leadership selection in Belgium (Despite intraparty reforms, still prisoners of partitocracy?) », p. 97 et suivantes.
- M. Brans, D. Aubin, C. de Visscher, E. Fobé, M. Meert et P. Squevin, « The end of the party politicisation of public administration (A fata morgana?) », p. 137 et suivantes.
- S. Devillers, B. Biard, P.-É. Vandamme, V. Jacquet et M. Reuchamps, « Direct and deliberative democracy as potential remedies for partitocracy in Belgium », p. 251-271, [dial.uclouvain.be](https://research.dial.uclouvain.be/handle/2078.5/243479).

'''
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MOIS = {m:i for i,m in enumerate(['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],1)}

refs = collections.OrderedDict()
for f in sorted(glob.glob(ROOT + '/src/content/docs/**/*.md*', recursive=True)):
    if 'bibliographie' in f or '/docs/nl/' in f or '/docs/de/' in f or '/docs/en/' in f: continue  # pages françaises seulement
    for line in open(f, encoding='utf-8'):
        m = re.match(r'^\[\^([^\]]+)\]:\s*(.*)$', line.rstrip('\n'))
        if not m: continue
        txt = re.sub(r'\s;\s[^;]*op\. cit\.\.?$', '', m.group(2))
        for part in re.split(r'(?<=\))\s*[.;]\s+(?=\S)', txt):
            urls = re.findall(r'\]\((https?://[^)\s]+)\)', part)
            if urls:
                refs.setdefault(urls[-1], []).append(part.strip())
src = open(ROOT + '/src/data/donnees.ts', encoding='utf-8').read()
for m in re.finditer(r"label:\s*'([^']+)',\s*(?:\n\s*)?href:\s*'([^']+)'", src):
    refs.setdefault(m.group(2), []).append('DATA: ' + m.group(1))

def clean(t):
    t = re.sub(r'^Voir par exemple ', '', t)
    t = re.sub(r'^Toujours présidente? en 2026 : ', '', t)
    # drop trailing commentary after the final link
    t = re.sub(r'(\]\([^)]+\))[^\[]*$', r'\1.', t)
    t = re.sub(r', p\. [0-9][0-9\-]*(?: et [0-9][0-9\-]*)*(?: \(tableau \d+\))?(?: :[^\[]*?)?(?=[,.] ?\[|, \[| \[|\. \[)', '', t)
    t = re.sub(r', § \d+', '', t)
    t = re.sub(r', articles? (?:\d|1er)[^\[]*?(?=, \[|, texte)', '', t)
    t = re.sub(r', qui annonce le congrès d.Anvers appelé à le reconduire', '', t)
    t = re.sub(r'^Dates des scrutins : Wikipédia, « List of elections in Belgium »', 'Article « List of elections in Belgium », Wikipédia en anglais (dates des scrutins)', t)
    t = re.sub(r', article 1er, 4°', '', t)
    t = re.sub(r' \(traduction du site\)', '', t)
    t = re.sub(r'\s+', ' ', t).strip()
    if not t.endswith('.'): t += '.'
    t = t.replace('..', '.')
    return t

def canon(u, variants):
    full = [v for v in variants if not v.startswith('DATA:') and 'op. cit.' not in v]
    if full:
        # prefer the most complete (longest) variant
        return clean(max(full, key=len))
    data = [v for v in variants if v.startswith('DATA:')]
    label = data[0][6:] if data else re.sub(r'^.*?op\. cit\.,?', '', variants[0]).strip()
    dom = re.sub(r'^https?://(www\.)?([^/]+)/.*$', r'\2', u)
    return clean(f'{label}, [{dom}]({u}).')

def date_key(t):
    m = re.search(r'(\d{1,2})(?:er)? (' + '|'.join(MOIS) + r') (\d{4})', t)
    if m: return (int(m.group(3)), MOIS[m.group(2)], int(m.group(1)))
    m = re.search(r'\b(' + '|'.join(MOIS) + r') (\d{4})', t)
    if m: return (int(m.group(2)), MOIS[m.group(1)], 0)
    m = re.search(r'\b(19\d\d|20\d\d)\b', t)
    if m: return (int(m.group(1)), 0, 0)
    return (0, 0, 0)

CATS = collections.OrderedDict([
    ('science', 'Travaux scientifiques'),
    ('analyses', 'Analyses de centres de recherche et d\'études'),
    ('officiel', 'Textes officiels, documents parlementaires et administrations'),
    ('pratique', 'Fiches pratiques'),
    ('intl', 'Organisations internationales et indices'),
    ('presse', 'Presse'),
    ('autres', 'Encyclopédie en ligne'),
])

def cat(u):
    if 'mandatimperatif' in u: return 'presse'
    if 'research.dial.uclouvain.be' in u: return None  # handled manually (Winter of Democracy)
    for k, pats in [
        ('science', ['dipot.ulb.ac.be', 'orbi.umons', 'orbi.uliege', 'unamur.be', 'cadmus.eui.eu', 'yalebooks']),
        ('analyses', ['crisp.be', 'cjg.be']),
        ('officiel', ['dekamer.be', 'lachambre.be', 'senate.be', 'gallilex', 'wallex', 'aceproject', 'gesetze-im-internet', 'wallonie.be/fr/demarches', 'vlaanderen.be']),
        ('pratique', ['uvcw.be', 'jeminforme']),
        ('intl', ['rm.coe.int', 'wiki/Democracy_Index']),
        ('autres', ['wikipedia.org']),
    ]:
        if any(p in u for p in pats): return k
    return 'presse'

buckets = collections.defaultdict(list)
for u, v in refs.items():
    c = cat(u)
    if c is None: continue
    buckets[c].append((u, canon(u, v)))

def sortkey_alpha(item):
    t = re.sub(r'^[«“"*\s]+', '', item[1])
    # trier par nom de famille : ignorer les initiales (« J.-B. », « R. S. », « É. »)
    t = re.sub(r'^(?:[A-ZÉ][a-zé]?\.(?:-[A-ZÉ]\.)?\s+)+', '', t)
    return t.lower()

out = [HEADER]
for k, title in CATS.items():
    items = buckets.get(k, [])
    if not items: continue
    out.append(f'## {title}\n')
    if k == 'presse':
        items.sort(key=lambda it: date_key(it[1]), reverse=True)
        year = None
        for u, t in items:
            y = date_key(t)[0]
            if y != year:
                year = y
                out.append(f'\n### {y if y else "Sans date"}\n')
            out.append(f'- {t}')
        out.append('')
    else:
        items.sort(key=sortkey_alpha)
        for u, t in items:
            out.append(f'- {t}')
        out.append('')
open(os.path.join(ROOT, 'src/content/docs/outils/bibliographie.md'), 'w', encoding='utf-8').write('\n'.join(out).rstrip() + '\n')
print('Bibliographie écrite :', sum(len(v) for v in buckets.values()), 'références (hors ouvrage de référence)')
