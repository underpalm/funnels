import re, os, sys, urllib.request, urllib.parse
base, page, root = sys.argv[1], sys.argv[2], sys.argv[3]
host = urllib.parse.urlparse(base).netloc
seen=set(); queue=[]; fails=[]
EXT=r'\.(?:js|mjs|css|svg|png|jpe?g|webp|gif|woff2?|ttf|otf|ico|json|mp4|webm|avif|webmanifest|mp3|wav)$'
def add(u, ctx):
    u=u.strip().replace('&amp;','&')
    if u.startswith(('data:','mailto:','#','javascript:')) or not u: return
    a=urllib.parse.urljoin(ctx,u); p=urllib.parse.urlparse(a)
    if p.netloc!=host: return
    path=urllib.parse.unquote(p.path)
    if path not in seen: seen.add(path); queue.append(path)
def scan(text, ctx):
    for m in re.findall(r'(?:src|href|poster|data-src|content)=["\']([^"\']+)["\']',text): add(m,ctx)
    for s in re.findall(r'srcset=["\']([^"\']+)["\']',text):
        for part in s.split(','): add(part.strip().split(' ')[0],ctx)
    for m in re.findall(r'url\(\s*["\']?([^)"\']+)',text): add(m,ctx)
    for m in re.findall(r'(?:import|from)\s*\(?\s*["\']([^"\']+\.m?js)["\']',text): add(m,ctx)
    for m in re.findall(r'["\'`](/[\w\-./@]+'+EXT[:-1]+')["\'`]',text): add(m,ctx)
html=open(os.path.join(root,page.strip('/'),'index.html'),encoding='utf-8',errors='ignore').read()
scan(html, base+page)
n=0
while queue:
    path=queue.pop(0)
    if not re.search(EXT,path,re.I): continue
    url=base+urllib.parse.quote(path)
    try: data=urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=30).read()
    except Exception as e: fails.append((path,str(e))); continue
    out=os.path.join(root,path.lstrip('/')); os.makedirs(os.path.dirname(out),exist_ok=True); open(out,'wb').write(data); n+=1
    if re.search(r'\.(m?js|css|svg|json)$',path): scan(data.decode('utf-8','ignore'), base+path)
print('downloaded',n,'failed',len(fails))
for f in fails[:20]: print('FAIL',*f)
