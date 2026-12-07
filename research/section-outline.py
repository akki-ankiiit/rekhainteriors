import glob, os, re, json
from bs4 import BeautifulSoup
os.chdir('/Users/akki/Documents/panache/research/raw/html')
def txt(el, n=70):
    t=re.sub(r'\s+',' ',el.get_text(' ',strip=True))
    return t[:n]
out={}
for f in sorted(glob.glob('*.html')):
    soup=BeautifulSoup(open(f,encoding='utf-8').read(),'lxml')
    main=soup.find('main')
    rows=[]
    if main is None:
        rows.append('NO MAIN'); out[f]=rows; continue
    # top-level sections in main and direct wrapper blocks
    for ch in main.find_all(recursive=False):
        cls=' '.join(ch.get('class',[]))[:80]
        heads=[txt(h,50) for h in ch.find_all(['h1','h2','h3'])][:4]
        imgs=len(ch.find_all('img')); vids=len(ch.find_all('video')); sw=len(ch.select('.swiper'))
        rows.append(f"{ch.name}#{ch.get('id','')} [{cls}] imgs={imgs} vids={vids} swiper={sw} heads={heads}")
    fo=soup.find('footer')
    if fo and fo not in main.descendants:
        rows.append(f"FOOTER outside main [{' '.join(fo.get('class',[]))[:60]}] heads={[txt(h,40) for h in fo.find_all(['h2','h3'])][:3]}")
    out[f]=rows
for k,v in out.items():
    print('==',k, len(v)); print('\n'.join('  '+r for r in v[:40]))
