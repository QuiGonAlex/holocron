import http.server,threading,functools,os,json,sys
from playwright.sync_api import sync_playwright
ROOT=os.path.abspath(os.environ.get('APP',os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')))
UKEY='sw-legends-userdata-v1'
class Store: data='{}';down=False;puts=0;delay=0
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
    def end_headers(self):
        self.send_header('Cache-Control','no-cache');super().end_headers()
    def do_GET(self):
        if self.path.startswith('/api/progress'):
            if Store.delay:
                import time;time.sleep(Store.delay)
            if Store.down:self.send_error(503);return
            b=Store.data.encode();self.send_response(200);self.send_header('content-type','application/json');self.end_headers();self.wfile.write(b);return
        super().do_GET()
    def do_PUT(self):
        b=self.rfile.read(int(self.headers['content-length']))
        if Store.down:self.send_error(503);return
        Store.data=b.decode();Store.puts+=1;self.send_response(200);self.end_headers();self.wfile.write(b'{}')
def serve(root=None,port=0):
    s=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(H,directory=root or ROOT));threading.Thread(target=s.serve_forever,daemon=True).start();return s,s.server_address[1]
class App:
    def __init__(self,w=1100,h=800,sw='block',**k):
        self.srv,self.port=serve();self.pw=sync_playwright().start()
        self.b=self.pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        self.k=dict(viewport={'width':w,'height':h},service_workers=sw,**k);self.new()
    def new(self):
        self.c=self.b.new_context(**self.k);self.c.route('**/fonts.g*/**',lambda r:r.abort());self.errs=[];self.p=self.tab();return self.p
    def tab(self,host='127.0.0.1'):
        p=self.c.new_page();p.on('pageerror',lambda e:self.errs.append(str(e)));p.goto(f'http://{host}:{self.port}/index.html',wait_until='domcontentloaded');return p
    def ls(self,p=None):return json.loads((p or self.p).evaluate("k=>localStorage.getItem(k)",UKEY))
    def close(self):self.b.close();self.pw.stop()
def view(p,v):p.click(f'.vtab[data-v={v}]')
def ed(p,k):p.click(f'.tab[data-ed={k}]')
def imp(p,text,name='user-data.js'):
    p.set_input_files('#importFile',{'name':name,'mimeType':'text/javascript','buffer':text.encode()});p.wait_for_timeout(250)
def checks(l,e='legends'):return sorted(l['editions'][e]['progress']['checks'])
