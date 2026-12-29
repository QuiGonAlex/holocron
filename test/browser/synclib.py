"""lib.py's App plus a host that can be slow, fail halfway, serve a stale copy and hold several stores.
   PATH  /api/progress is store 'progress', /api/two is store 'two'."""
import sys,os,json,time,threading
import lib
from lib import *
class Host:
    d={};log=[];get_delay=[];put_delay=[];put_mode=[];get_body=[];get_code=[]
    @classmethod
    def reset(c):c.d={};c.log=[];c.get_delay=[];c.put_delay=[];c.put_mode=[];c.get_body=[];c.get_code=[]
    @classmethod
    def j(c,k='progress'):return json.loads(c.d.get(k,'{}'))
lk=threading.Lock()
def pop(l,dflt):
    with lk:return l.pop(0) if l else dflt
def G(self):
    if not self.path.startswith('/api/'):return http.server.SimpleHTTPRequestHandler.do_GET(self)
    k=self.path.split('/')[2];snap=Host.d.get(k,'{}');dl=pop(Host.get_delay,0);body=pop(Host.get_body,None);code=pop(Host.get_code,200)
    Host.log.append(('GET',k,time.time()))
    if dl:time.sleep(dl)
    if code!=200:self.send_error(code);return
    b=(snap if body is None else body).encode()          # the copy as it stood when the request came in
    try:self.send_response(200);self.send_header('content-type','application/json');self.end_headers();self.wfile.write(b)
    except OSError:pass
def P(self):
    b=self.rfile.read(int(self.headers['content-length'])).decode();k=self.path.split('/')[2]
    dl=pop(Host.put_delay,0);m=pop(Host.put_mode,'ok');Host.log.append(('PUT',k,time.time()))
    if m=='late':time.sleep(dl);Host.d[k]=b               # stored only after the delay
    elif m!='refuse':Host.d[k]=b;time.sleep(dl)           # stored at once, answered after the delay
    try:
        if m in('lost','refuse'):self.send_error(502);return     # 'lost': stored, but the answer says it failed
        self.send_response(200);self.end_headers();self.wfile.write(b'{}')
    except OSError:pass
lib.H.do_GET=G;lib.H.do_PUT=P
A=App();T={}
def t(f):T[f.__name__]=f;return f
EXTRA=[]
def fresh(**k):
    Host.reset();A.k=dict(viewport={'width':1100,'height':800},service_workers='block',**k)
    while EXTRA:EXTRA.pop().close()
    A.c.close();A.new();return A.p
def device():
    c=A.b.new_context(**A.k);c.route('**/fonts.g*/**',lambda r:r.abort());EXTRA.append(c)
    p=c.new_page();p.on('pageerror',lambda e:A.errs.append(str(e)));go(p);return p
def go(p):p.goto(f'http://127.0.0.1:{A.port}/index.html',wait_until='domcontentloaded')
def rel(p,ms=700):p.reload(wait_until='domcontentloaded');p.wait_for_timeout(ms)
def conn(p,ep=None,tok='t'):
    if not p.locator('#syncSave').is_visible():p.click('#syncBtn')
    if ep:p.fill('#syncEndpoint',ep)
    p.fill('#syncToken',tok);p.click('#syncSave');p.wait_for_timeout(500)
def cb(p,i):return p.locator('.cb').nth(i)
def tick(p,i,ms=900):cb(p,i).click();p.wait_for_timeout(ms)
def on(p,i):return cb(p,i).is_checked()
def ids(p,n=9):return p.evaluate("n=>[...document.querySelectorAll('.cb')].slice(0,n).map(c=>c.closest('.row').querySelector('.title').textContent)",n)
def hc(k='progress',e='legends'):return sorted(i for i,v in ((((Host.j(k).get('editions') or {}).get(e) or {}).get('progress') or {}).get('checks') or {}).items() if v)
def lc(p,e='legends'):return sorted(i for i,v in A.ls(p)['editions'][e]['progress']['checks'].items() if v)
def sync(p,ms=700):p.click('#syncNow');p.wait_for_timeout(ms)
def ed_open(p,q):p.fill('#search',q);p.locator('.title').first.click();p.locator('.row-tools button').first.click()
L=lambda **k:json.dumps({'editions':{'legends':k}})
def run():
    bad=0
    for n in (sys.argv[1:] or T):
        try:T[n]();print('PASS',n,flush=True)
        except Exception as e:bad+=1;print('FAIL',n,'--',' '.join((str(e) or repr(e)).split())[:420],flush=True)
        if A.errs:print('   page errors',A.errs,flush=True)
    print('failed',bad);A.close();sys.exit(bool(bad))
