# 使う文字だけのフォントを作る。足りない文字があれば止まる（書体の混ざりを防ぐ）
import sys,glob,re,os,html
from fontTools import subset
from fontTools.ttLib import TTFont
nm,root=sys.argv[1],os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
F={'UDP-400':'biz-udpgothic/400Regular','UDP-700':'biz-udpgothic/700Bold','Dela-400':'dela-gothic-one/400Regular','Mincho-400':'shippori-mincho/400Regular','Mincho-700':'shippori-mincho/700Bold','Mochiy-400':'mochiy-pop-one/400Regular','Kaku-300':'zen-kaku-gothic-new/300Light','Kaku-400':'zen-kaku-gothic-new/400Regular','Kaku-700':'zen-kaku-gothic-new/700Bold','Kaku-900':'zen-kaku-gothic-new/900Black','Maru-500':'zen-maru-gothic/500Medium','Maru-700':'zen-maru-gothic/700Bold','Decol-700':'kaisei-decol/700Bold','Klee-600':'klee-one/600SemiBold'}
txt=''.join(html.unescape(open(f,encoding='utf8').read()) for f in glob.glob(root+'/**/*.html',recursive=True)+[root+'/assets/site.js'])
kana=''.join(map(chr,[*range(0x3041,0x3095),*range(0x30a1,0x30f5)]))+'、。「」！？・ー　'
base=set(txt)|set(kana)|set(map(chr,range(32,127)));base={c for c in base if ord(c)>=32}
smp=set('サンプル見出しここに説明の文章が入ります。日付が入りますボタンようこそはじめての方もどうぞ本文')|set(kana)
bad=0
for n,p in F.items():
    src=glob.glob(f'{nm}/@expo-google-fonts/{p}/*.ttf')[0];need=base if n.startswith('UDP') else smp
    miss=need-set(map(chr,TTFont(src).getBestCmap()))
    if miss: print('不足',n,miss); bad=1
    o=subset.Options();o.flavor='woff2';o.layout_features=['palt','vert','vrt2','kern','ccmp','locl'];o.notdef_outline=True
    f=subset.load_font(src,o);s=subset.Subsetter(o);s.populate(text=''.join(need));s.subset(f);out=f'{root}/assets/fonts/{n}.woff2';subset.save_font(f,out,o);print(n,os.path.getsize(out)//1024,'KB')
sys.exit(bad)
