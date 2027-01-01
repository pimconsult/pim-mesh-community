#!/usr/bin/env python3
from pathlib import Path
from html import escape
import json
base=Path('atlas')
m=json.loads((base/'manifest.json').read_text())
s="""<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Cartes hors ligne pour T-Deck | PIM Mesh Community</title>
<meta name="description" content="Télécharger les cartes XYZ pour T-Deck par pays ou par région. Villes, axes principaux, rivières et frontières. Zooms 4 à 10 et cartes de rues jusqu’au zoom 15.">
<link rel="icon" href="../favicon.svg"><link rel="stylesheet" href="../site.css">
<style>main{max-width:880px;margin:2rem auto 4rem}main h1{font-size:clamp(2rem,4vw,3rem);line-height:1.12;margin:1.2rem 0}main p,main details{margin:.85rem 0}main summary{cursor:pointer;font-weight:600}main article{border-top:1px solid #c5dadc;padding:.6rem 0}main article>a,main li a{display:flex;align-items:center;justify-content:space-between;gap:.45rem;flex-wrap:wrap;padding:.55rem .1rem}main article>a{font-weight:bold;font-size:1.2rem}main small{font-weight:400;color:#334e63;font-size:.88rem}main ul{list-style:none;padding-left:1rem}main li{border-top:1px solid #edf6f6}.credit{font-size:.9rem}.notice{background:#edf6f6;border-radius:12px;padding:.6rem 1rem;margin:1rem 0}main code{overflow-wrap:anywhere}</style></head>
<body><main><a href="../">PIM Mesh Community</a>
<h1>Cartes hors ligne pour T-Deck</h1>
<p class="notice"><a href="../?lang=fr#streets"><strong>Cartes de rues jusqu’au zoom 15</strong></a> · Préparez un ZIP local ou téléchargez un pays complet avec OSM Bright. <a href="../nl/#streets">NL</a> · <a href="../en/#streets">EN</a> · <a href="../de/#streets">DE</a></p>
<h2>Cartes régionales légères</h2>
<p>Choisissez un pays ou dépliez sa liste de régions. Chaque ZIP contient les zooms 4 à 10. Plusieurs atlas peuvent partager les mêmes tuiles.</p>
<div class="notice"><p><strong>Installation sur microSD</strong></p>
<p>Sauvegardez vos cartes, décompressez le ZIP et fusionnez <code>tiles</code> avec <code>/tiles</code> à la racine de la carte. Conservez les fichiers plus détaillés déjà présents. Le dossier <code>/pimmap</code> est prioritaire.</p>
<p>Les villes, grands axes et cours d’eau sont simplifiés. Ces cartes servent à s’orienter à l’échelle régionale et ne conviennent pas au guidage.</p>
<details lang="en"><summary>English · Offline maps</summary>Back up your maps. Extract one country or region and merge its tiles folder into /tiles on your microSD. Keep existing detailed tiles. Regional reference only, unsuitable for navigation.</details>
<details lang="nl"><summary>Nederlands · Offline kaarten</summary>Maak een reservekopie. Pak een land of regio uit en voeg de map tiles samen met /tiles op de microSD. Behoud de gedetailleerde kaarten. Alleen voor regionale oriëntatie, niet voor navigatie.</details>
<details lang="de"><summary>Deutsch · Offline-Karten</summary>Sichern Sie Ihre Karten. Entpacken Sie ein Land oder eine Region und kopieren Sie den Inhalt von tiles nach /tiles auf der microSD. Behalten Sie detailliertere Kacheln. Nur zur regionalen Orientierung, nicht zur Navigation.</details></div>
<p class="credit">Made with <a href="https://www.naturalearthdata.com/">Natural Earth</a> · Villes adaptées de <a href="https://www.geonames.org/">GeoNames</a> sous <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>"""
def link(r):
 size=('{:.2f}'.format(r["bytes"]/1000000)).replace('.',',')
 return f'<a download href="{r["file"]}"><span>{escape(r["name"])} · {r["country"]}</span><small>ZIP · {size} Mo · {r["tiles"]} tuiles</small></a>'
for row in m['countries']:
 regs=[r for r in m['regions'] if r['country']==row['id']]
 s+='<article id="'+row['id']+'">'+link(row)
 if regs:s+=f'<details><summary>Régions ({len(regs)})</summary><ul>'+''.join('<li>'+link(k)+'</li>' for k in regs)+'</ul></details>'
 s+='</article>\n'
s+='<p><a href="manifest.json">Tailles et empreintes SHA-256</a> · <a href="CREDITS.txt">Crédits</a> · <a href="README.md">Générateur</a> · <a href="../">Retour à PIM Mesh</a></p></main></body></html>'
(base/'index.html').write_text(s,encoding="utf-8")
