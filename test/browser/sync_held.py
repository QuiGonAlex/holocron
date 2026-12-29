"""Sync cases that must keep working: slow and failing hosts, imports, several tabs, two devices taking turns."""
from synclib import *
import random
@t
def edit_during_get():
    p=fresh();conn(p);tick(p,0);Host.get_delay=[2];cb(p,1).click();p.wait_for_timeout(1000);cb(p,2).click();cb(p,0).click();p.wait_for_timeout(3000)
    assert [on(p,i) for i in range(3)]==[False,True,True] and len(hc())==2,(lc(p),hc())
@t
def edit_during_put():
    p=fresh();conn(p);tick(p,0);Host.put_delay=[2];cb(p,1).click();p.wait_for_timeout(1000);cb(p,2).click();cb(p,0).click();cb(p,1).click();p.wait_for_timeout(3500)
    assert [on(p,i) for i in range(3)]==[False,False,True] and len(hc())==1,(lc(p),hc())
@t
def get_fails_then_put_refused():
    p=fresh();conn(p);tick(p,0);Host.get_code=[500];cb(p,0).click();p.wait_for_timeout(900);Host.put_mode=['refuse'];cb(p,1).click();p.wait_for_timeout(900);assert len(hc())==1 and 'FAILED' in p.inner_text('#syncStatus').upper();rel(p,1200);assert not on(p,0) and on(p,1) and len(hc())==1,(lc(p),hc())
@t
def bad_answers():
    """not JSON, null, an array, a string, a number: nothing is lost here and the next save repairs the host"""
    for x in ['','<html>','null','[]','"x"','7','{}','{"editions":null}','{"editions":{"legends":null}}','{"editions":{"legends":{"progress":null,"additions":null,"overrides":null}}}','{"editions":{"legends":{"additions":[null,5,{"id":"q","t":null}]}}}']:
        p=fresh();tick(p,0,50);Host.d['progress']=x;conn(p);assert len(lc(p))==1,(x,lc(p));tick(p,1);rel(p);assert len(lc(p))==2 and p.locator('.row').count()>300 and not A.errs,(x,lc(p),A.errs)
@t
def other_host_after_other_host():
    p=fresh();conn(p);tick(p,0);tick(p,1);Host.d['two']=json.dumps({'editions':{'legends':{'progress':{'checks':{'x':True},'levels':{'y':3}}},'canon':{}}})
    conn(p,'/api/two');assert len(lc(p))==3 and len(hc('two'))==3 and len(hc())==2,(lc(p),hc('two'),hc())
    conn(p,'/api/progress');assert len(hc())==3
@t
def reconnect_during_slow_get():
    p=fresh();conn(p);tick(p,0);Host.d['two']=json.dumps({'editions':{'legends':{'progress':{'checks':{'x':True},'levels':{}}},'canon':{}}})
    Host.get_delay=[2];cb(p,1).click();p.wait_for_timeout(900);conn(p,'/api/two');p.wait_for_timeout(2500);assert len(lc(p))==3 and len(hc('two'))==3 and 'x' not in hc(),(lc(p),hc('two'),hc())
@t
def disconnect_during_put():
    p=fresh();conn(p);Host.put_delay=[1.5];cb(p,0).click();p.wait_for_timeout(900);p.click('#syncBtn');p.click('#syncClear');tick(p,1,2000);assert len(lc(p))==2 and 'LOCAL' in p.inner_text('#syncStatus').upper();conn(p);assert len(hc())==2
@t
def import_while_connected():
    """the file replaces this browser's layer, on the host too; what another device added since is kept"""
    p=fresh();conn(p);tick(p,0);tick(p,1);b=device();conn(b);tick(b,5);imp(p,L(progress={'checks':{'darth-plagueis':True},'levels':{}}));p.wait_for_timeout(900)
    h=hc();assert 'darth-plagueis' in h and len(h)==2 and lc(p)==h,(h,lc(p))
@t
def import_during_get():
    p=fresh();conn(p);tick(p,0);Host.get_delay=[2];cb(p,1).click();p.wait_for_timeout(900);imp(p,L(progress={'checks':{'darth-plagueis':True},'levels':{}}));p.wait_for_timeout(3500);assert hc()==['darth-plagueis']==lc(p),(hc(),lc(p))
@t
def shared_titles():
    a=fresh();conn(a);b=device();conn(b);ed(b,'canon');f='The Phantom Menace'
    def tk(p):p.fill('#search','phantom menace');p.locator('.row',has_text=f).filter(has_text='Film').first.locator('.cb').click();p.wait_for_timeout(900)
    def n():return [len(hc()),len(hc(e='canon')),len(lc(a)),len(lc(a,'canon')),len(lc(b)),len(lc(b,'canon'))]
    tk(a);sync(b);assert n()==[1]*6,n();tk(b);sync(a);assert n()==[0]*6,n();rel(a);rel(b);assert n()==[0]*6,n()
    Store_down=[503]*2;Host.get_code=Store_down;tk(a);Host.get_code=[];tick(b,0,900);sync(a);sync(b);assert len(hc(e='canon'))>=1 and len(hc())>=1,n()
@t
def missing_edition_dirty():
    p=fresh();conn(p);ed(p,'canon');tick(p,8);h=Host.j();del h['editions']['canon'];Host.d['progress']=json.dumps(h);tick(p,9);assert len(hc(e='canon'))==2
@t
def legacy_host():
    """{checks,levels}: a clean and a dirty browser"""
    p=fresh();Host.d['progress']='{"checks":{"darth-plagueis":true},"levels":{"tpm":3}}';ed(p,'canon');tick(p,9,50);ed(p,'legends');tick(p,0,50);conn(p);assert len(hc())==2 and len(hc(e='canon'))==1 and Host.j()['editions']['legends']['progress']['levels']=={'tpm':3}
    tick(p,0);assert hc()==['darth-plagueis']
@t
def quiz_open_during_merge():
    a=fresh();conn(a);b=device();conn(b);a.fill('#search','Darth Plagueis');a.locator('.title').first.click();a.locator('.quiz button.act').click();n=a.locator('.quiz .q').count()
    bank=a.evaluate("()=>SWQUIZ[SWDATA.editions[0].eras.flatMap(e=>e.items).find(i=>/Darth Plagueis/.test(i.t)).qid]");t1=[q for q in bank if q['d']==1]
    for i,q in enumerate(t1[:-1]):a.locator('.quiz .q').nth(i).locator('.opt').get_by_text(q['c'][q['a']],exact=True).first.click()
    tick(b,0);sync(a);assert a.locator('.quiz .opt.sel').count()==n-1;a.locator('.quiz .q').nth(n-1).locator('.opt').get_by_text(t1[-1]['c'][t1[-1]['a']],exact=True).first.click();a.locator('.quiz button.act',has_text='Submit').click();a.wait_for_timeout(900)
    e=Host.j()['editions']['legends']['progress'];assert list(e['levels'].values())==[1] and len(e['checks'])==1,e
@t
def level_never_falls():
    a=fresh();conn(a);b=device();conn(b);imp(b,L(progress={'checks':{},'levels':{'tpm':4}}));b.wait_for_timeout(900);Host.get_code=[503]*1
    imp(a,L(progress={'checks':{},'levels':{'tpm':2}}));a.wait_for_timeout(500);sync(a);assert Host.j()['editions']['legends']['progress']['levels']=={'tpm':4}
@t
def bfcache():
    """a page really restored from the back/forward cache (Playwright turns that cache off, so a browser of its own)"""
    fresh();b=A.pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'],ignore_default_args=['--disable-back-forward-cache']);c=b.new_context(**A.k);c.route('**/fonts.g*/**',lambda r:r.abort())
    try:
        p=c.new_page();go(p);conn(p);tick(p,0);p.evaluate("()=>{window.__alive=1}");p.goto(f'http://localhost:{A.port}/README.md');q=c.new_page();go(q);q.wait_for_timeout(600);tick(q,1);tick(q,0);p.evaluate("()=>{setTimeout(()=>history.back(),50)}");p.wait_for_timeout(2500)
        k=p.evaluate("()=>window.__alive===1");print('   restored from the back/forward cache:',k);x=[on(p,0),on(p,1)];tick(p,2);assert k and x==[False,True] and len(hc())==2,(k,x,hc())
    finally:b.close()
@t
def two_tabs_connected():
    p=fresh();conn(p);q=A.tab();q.wait_for_timeout(600)
    for i in range(4):cb(p,i).click();cb(q,i+4).click();p.wait_for_timeout(250)
    p.wait_for_timeout(2500);cb(q,0).click();p.wait_for_timeout(120);cb(p,5).click();p.wait_for_timeout(2000);assert len(lc(p))==6 and len(hc())==6 and [on(q,0),on(p,5)]==[False,False],(lc(p),hc())
@t
def fuzz_serial():
    """two devices, exchanges never overlap; each round they edit different rows, with the host up or down and reloads between: every edit must survive on both"""
    a=fresh();conn(a);b=device();conn(b);rnd=random.Random(7);want=[False]*8;P=[a,b]
    for s in range(25):
        rows=list(range(8));rnd.shuffle(rows)
        for w,p in enumerate(P):
            for i in rnd.sample(rows[w*4:w*4+4],rnd.randrange(4)):
                Host.get_code=[503]*(rnd.random()<.5);p.evaluate("i=>document.querySelectorAll('.cb')[i].click()",i);want[i]^=True;p.wait_for_timeout(rnd.choice([0,650]))
                if rnd.random()<.3:Host.get_code=[503];rel(p,300)
            Host.get_code=[]
            p.wait_for_timeout(600)
        for p in(a,b,a):sync(p,300)
        x=[[on(p,i) for i in range(8)] for p in P];assert x==[want,want] and len(hc())==sum(want),(s,x,want,hc())
run()
