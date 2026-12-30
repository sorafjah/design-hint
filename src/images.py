# ogp.jpg と icon.png を作る（python3 -m http.server 8123 をリポジトリの直下で動かしておく）
import os,re
from playwright.sync_api import sync_playwright
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
h=open(R+'/index.html',encoding='utf8').read()
cards=re.findall(r'<li><a href="kotoba/\w+\.html">(<div class="sp.*?</div></div></div></div>)<b>',h,re.S)
pick=[cards[i] for i in (0,5,2,11,3,4)]
ogp=f'''<base href="http://localhost:8123/"><link rel="stylesheet" href="assets/style.css"><style>body{{margin:0;padding:0;width:1200px;height:630px;overflow:hidden;background:#fff}}
.r{{position:absolute;right:48px;top:39px;display:grid;grid-template-columns:repeat(3,192px);gap:36px 22px}}.r .sp{{box-shadow:0 0 0 1px #b9cbc3}}.r .sp{{height:240px;aspect-ratio:auto}}.r{{row-gap:32px;top:59px}}
.l0{{position:absolute;left:52px;top:0;bottom:0;width:440px;display:flex;flex-direction:column;justify-content:center}}h1{{font-size:54px;line-height:1.3;white-space:nowrap}}.l0 p{{font-size:30px;line-height:1.6;color:#00694a;font-weight:700;margin-top:22px;white-space:nowrap}}.bar{{position:absolute;left:0;top:0;bottom:0;width:16px;background:#00694a}}</style><div class="bar"></div><div class="l0"><h1>デザインの<br>ヒント</h1><p>雰囲気は、<br>5つの部品で作れる。</p></div><div class="r">{''.join(pick)}</div>'''
icon='''<style>body{margin:0;width:512px;height:512px;background:#00694a}</style><svg viewBox="0 0 512 512" width="512" height="512"><rect x="92" y="196" width="220" height="220" fill="#fff"/><circle cx="318" cy="194" r="112" fill="#ffd23f"/><path d="M206 196h106v110a112 112 0 01-106-110z" fill="#00694a"/></svg>'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    g=b.new_page(viewport={'width':512,'height':512});g.set_content(icon);g.screenshot(path=R+'/assets/icon.png')
    g=b.new_page(viewport={'width':1200,'height':630});g.goto('http://localhost:8123/');g.set_content(ogp);g.wait_for_timeout(800);g.evaluate('document.fonts.ready');g.screenshot(path=R+'/ogp.jpg',type='jpeg',quality=90)
