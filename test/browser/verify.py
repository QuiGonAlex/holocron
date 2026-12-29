"""Browser checks: one for each bug the audit-34 review reproduced (lost progress,
dead controls, layout). Needs Python Playwright and Chrome at the path in lib.py,
so it is not part of npm test. Run it after any change to index.html or sw.js:

    npm run test:browser            all of them, about two minutes
    npm run test:browser -- map_drag two_tabs"""
from lib import *
import base64,sys,traceback
A=App();T={}
def t(f):T[f.__name__]=f;return f
def fresh(w=1100,h=800,**k):
    A.k=dict(viewport={'width':w,'height':h},service_workers='block',**k)
    Store.data='{}';Store.down=False;Store.delay=0
    A.c.close();A.new();return A.p
L=lambda **k:json.dumps({'editions':{'legends':k}})
VB="()=>document.querySelector('.map-frame svg').getAttribute('viewBox')"
def vb(p):return [float(x) for x in p.evaluate(VB).split()]
def frame(p):
    p.evaluate("()=>document.querySelector('.map-frame').scrollIntoView({block:'end'})")
    return p.evaluate("()=>{const r=document.querySelector('.map-frame').getBoundingClientRect();return [r.x,r.y,r.width,r.height]}")
def conn(p):p.click('#syncBtn');p.fill('#syncToken','t');p.click('#syncSave');p.wait_for_timeout(500)
def rel(p):p.reload(wait_until='domcontentloaded');p.wait_for_timeout(500)
def lane(p,i='hydian'):p.evaluate("i=>document.querySelector('[data-lane='+i+']').dispatchEvent(new MouseEvent('click',{bubbles:true}))",i)
@t
def quiz():
    p=fresh();p.fill('#search','Darth Plagueis');p.locator('.title').first.click();p.locator('.quiz button.act').click()
    bank=p.evaluate("()=>SWQUIZ[SWDATA.editions[0].eras.flatMap(e=>e.items).find(i=>/Darth Plagueis/.test(i.t)).qid]")
    for tier in range(1,6):
        for i,q in enumerate([q for q in bank if q['d']==tier]):p.locator('.quiz .q').nth(i).locator('.opt').get_by_text(q['c'][q['a']],exact=True).first.click()
        p.locator('.quiz button.act',has_text='Submit').click()
        x=p.inner_text('.quiz');nxt=[q['q'] for q in bank if q['d']==tier+1]
        assert f'Passed — Level {tier} ' in x,x;assert not any(n in x for n in nxt)
        p.locator('.quiz button.act').click()
        if tier<5:p.locator('.quiz button.act').click()
    assert 'Mastered' in p.inner_text('.quiz');assert list(A.ls()['editions']['legends']['progress']['levels'].values())==[5]
@t
def import_foreign():
    p=fresh();p.locator('.cb').first.check()
    for x in ['{"name":"x"}','window.SWUSER = {};','{"editions":{}}','[{"a":1}]']:imp(p,x);assert checks(A.ls())==['force-storm'],x
@t
def import_one_edition():
    p=fresh();ed(p,'canon');p.locator('.cb').first.check()
    imp(p,'window.SWUSER={"progress":{"checks":{"darth-plagueis":true},"levels":{}}};');l=A.ls();assert checks(l)==['darth-plagueis'];assert checks(l,'canon')==['c-convergence'],checks(l,'canon')
    imp(p,'{"checks":{"force-storm":true},"levels":{"x":2}}');l=A.ls();assert checks(l)==['force-storm'] and checks(l,'canon')==['c-convergence']
    imp(p,json.dumps({'editions':{'canon':{'progress':{'checks':{},'levels':{}}},'legends':{}}}));l=A.ls();assert not checks(l) and not checks(l,'canon'),'a full file must still replace'
@t
def import_brick():
    for bad in [L(additions={}),L(additions=[None]),L(additions=[{'id':'z','t':5,'k':'novel'}]),L(overrides={'force-storm':{'t':7}})]:
        p=fresh();imp(p,bad);p.locator('.cb').first.click();rel(p);assert p.locator('.row').count()>300,('blank after reload',bad,A.errs)
@t
def two_tabs():
    p=fresh();q=A.tab();p.locator('.cb').nth(0).check();q.wait_for_timeout(200);q.locator('.cb').nth(1).check();p.wait_for_timeout(200);assert len(checks(A.ls()))==2,checks(A.ls());assert p.locator('.cb:checked').count()==2
    p.locator('.cb').nth(0).uncheck();q.wait_for_timeout(200);q.locator('.cb').nth(2).check();assert len(checks(A.ls()))==2
@t
def map_edit():
    p=fresh();p.fill('#search','The Essential Atlas');p.locator('.title').first.click();p.locator('.row-tools button').first.click();p.fill('#f-syn','MINE');p.click('#editorSave')
    view(p,'map');p.locator('.map-panel .chip').first.click();p.locator('.map-panel .chip.on').nth(1).click()
    r=p.locator('.map-panel .row[data-id=essential-atlas]');assert 'MINE' in r.inner_text(),r.inner_text();r.locator('.row-tools button').first.click();p.click('#editorSave');assert A.ls()['editions']['legends']['overrides']['essential-atlas']['syn']=='MINE'
@t
def ref_type():
    p=fresh();p.fill('#search','Imperial Handbook');p.locator('.title').first.click();p.locator('.row-tools button').first.click();p.fill('#f-n','x');p.click('#editorSave');assert p.locator('.row').count()==1,'row vanished';assert A.ls()['editions']['legends']['overrides']=={'imperial-handbook':{'n':'x'}}
    imp(p,L(overrides={'imperial-handbook':{'k':''}}));assert p.locator('.row').count()==1
@t
def sync_reload():
    p=fresh();conn(p);p.locator('.cb').nth(0).check();p.wait_for_timeout(900);p.locator('.cb').nth(1).check();rel(p);assert len(checks(A.ls()))==2,checks(A.ls());p.wait_for_timeout(600);assert len(checks(json.loads(Store.data)))==2
    p.locator('.cb').nth(0).uncheck();p.wait_for_timeout(900);rel(p);assert len(checks(A.ls()))==1,'a synced uncheck must stay'
@t
def sync_offline():
    p=fresh();conn(p);Store.down=True;p.locator('.cb').nth(2).check();p.wait_for_timeout(900);Store.down=False;rel(p);assert len(checks(A.ls()))==1,checks(A.ls())
@t
def sync_editor():
    p=fresh();conn(p);p.click('#addEntryBtn');p.fill('#f-t','My Fan Book');p.click('#editorSave');p.wait_for_timeout(1000);rel(p);assert len(A.ls()['editions']['legends']['additions'])==1
@t
def sync_second_device():
    p=fresh();conn(p);p.locator('.cb').nth(0).check();p.wait_for_timeout(900);k=Store.data;A.c.close();A.new();p=A.p;p.locator('.cb').nth(5).check();conn(p);p.wait_for_timeout(500);assert len(checks(A.ls()))==2,checks(A.ls());assert len(checks(json.loads(Store.data)))==2
@t
def sync_two_devices():
    """each device holds a copy the other has since moved past"""
    a=fresh();conn(a);c2=A.b.new_context(**A.k);c2.route('**/fonts.g*/**',lambda r:r.abort())
    try:
        b=c2.new_page();b.on('pageerror',lambda e:A.errs.append(str(e)));b.goto(f'http://127.0.0.1:{A.port}/index.html',wait_until='domcontentloaded');conn(b)
        ids=a.evaluate("()=>[...document.querySelectorAll('.cb')].slice(0,9).map(x=>x.id)")
        host=lambda:len(checks(json.loads(Store.data)));tick=lambda p,i:(p.locator('.cb').nth(i).click(),p.wait_for_timeout(900))
        tick(a,0);tick(b,5);assert host()==2,('b overwrote a',host());assert b.locator('.cb').nth(0).is_checked(),'b should now show what a read'
        tick(b,0);assert host()==1,'an untick on b must reach the host'
        tick(a,7);assert host()==2,('a brought the untick back',host());assert not a.locator('.cb').nth(0).is_checked() and a.locator('.cb').nth(5).is_checked()
        Store.down=True;tick(a,5);tick(b,8);Store.down=False;rel(a);a.wait_for_timeout(500);rel(b);b.wait_for_timeout(500)
        assert host()==2,('offline edits on both',checks(json.loads(Store.data)));assert not b.locator('.cb').nth(5).is_checked() and b.locator('.cb').nth(7).is_checked()
    finally:c2.close()
@t
def sync_no_rewrite():
    """opening the app with nothing to send must not write to the host, and custom covers must not be stored twice"""
    p=fresh();big='data:image/png;base64,'+'A'*200000
    imp(p,L(progress={'checks':{'x':True},'levels':{}},overrides={'imperial-handbook':{'cover':big}}));conn(p);p.wait_for_timeout(500);n=Store.puts;was=Store.data;assert big in Store.data
    rel(p);p.wait_for_timeout(500);assert Store.puts==n,("wrote back what it had just read",was.replace(big,"B")[:900],Store.data.replace(big,"B")[:900])
    assert p.evaluate("()=>Object.keys(localStorage).reduce((n,k)=>n+localStorage.getItem(k).length,0)")<210000
@t
def sync_slow():
    p=fresh();conn(p);Store.delay=3;p.reload(wait_until='domcontentloaded');p.wait_for_timeout(800);assert p.locator('.row').count()>300,'blank while host is slow';p.locator('.cb').nth(3).check();p.wait_for_timeout(4500);n=(len(checks(A.ls())),checks(json.loads(Store.data)),p.inner_text('#syncStatus'));assert n[0]==1,n;assert len(n[1])==1,n
@t
def sync_full_storage():
    p=fresh();p.evaluate("()=>{let i=0;for(const n of [1<<20,1000,20]){const s='x'.repeat(n);try{while(1)localStorage.setItem('f'+i++,s)}catch(e){}}}")
    for i in range(8):p.locator('.cb').nth(i).check()
    assert 'FAILED' in p.inner_text('#syncStatus').upper();conn(p);p.wait_for_timeout(800);assert p.locator('.cb:checked').count()==8,p.locator('.cb:checked').count();assert len(checks(json.loads(Store.data)))==8
@t
def sw_stale():
    A.c.close();Store.data='{}';Store.down=False;Store.delay=0;A.c=A.b.new_context(viewport={'width':1100,'height':800});srv,port=serve()
    p=A.c.new_page();p.goto(f'http://localhost:{port}/index.html',wait_until='domcontentloaded');p.wait_for_timeout(1500);p.reload(wait_until='domcontentloaded');p.wait_for_timeout(400);assert p.evaluate('!!navigator.serviceWorker.controller')
    conn(p);p.locator('.cb').nth(0).check();p.wait_for_timeout(900);rel(p)
    for i in (1,2,3):p.locator('.cb').nth(i).check()
    p.wait_for_timeout(1000);srv.shutdown();srv.server_close();rel(p);p.wait_for_timeout(500);assert p.locator('.row').count()>300,'offline app must load';n=len(checks(A.ls(p)));assert n==4,f'{n} of 4 left';assert 'ERROR' in p.inner_text('#syncStatus').upper()
@t
def layers():
    p=fresh();n=lambda:p.locator('.row').count();tab=lambda l:p.click(f'#layerbar [data-l={l}]')
    main=n();assert p.locator('.row.lay-retelling,.row.lay-other').count()==0
    tab('retelling');r=n();assert r and p.locator('.row.lay-retelling').count()==r
    p.locator('.cb').first.check();assert p.inner_text('#meterCount')==f'1 of {r} retellings',p.inner_text('#meterCount')
    tab('other');o=n();tab('all');assert n()==main+r+o,(n(),main,r,o)
    rel(p);assert p.get_attribute('#layerbar [data-l=all]','aria-selected')=='true','the choice must survive a reload'
    tab('main');assert p.inner_text('#meterCount')==f'0 of {main} works',p.inner_text('#meterCount');assert not A.errs,A.errs
@t
def layer_links():
    p=fresh();p.fill('#search','episode iv');p.locator('.row .title').first.click()
    p.locator('.versbox summary').click()
    p.locator('.versline .chip',has_text='Radio Dramas').click();p.wait_for_timeout(200)
    x=p.locator('.row[data-id=radio-dramas]');assert x.is_visible() and x.locator('.syn').count()==1
    assert p.get_attribute('#layerbar [data-l=all]','aria-selected')=='true';assert p.input_value('#search')==''
    p.click('#layerbar [data-l=main]');p.fill('#search','clone wars (novelization)');p.locator('.row .title').first.click()
    p.locator('.versline .chip',has_text='(Canon)').click();p.wait_for_timeout(200)   # its film is in the other edition
    assert p.inner_text('#edLabel')=='CANON' and p.locator('.row[data-id=c-clone-wars-film] .syn').count()==1;assert not A.errs,A.errs
@t
def layer_search():
    p=fresh();p.fill('#search','infinities');b=p.locator('.more-layers button');assert b.count()==1
    b.click();assert p.locator('.row[data-id=infinities]').is_visible()
    for v in ('paths','flow','map'):view(p,v);assert not p.locator('#layerbar').is_visible(),v
@t
def announced_era():
    p=fresh();ed(p,'canon');s=p.locator('.soon-row',has_text='Starfighter').first;assert s.count()==1 and 'DUE 28 MAY 2027' in s.inner_text().upper(),s.inner_text()
    assert s.locator('.cb').count()==0
@t
def story_worlds():
    p=fresh();p.fill('#search','heir to the empire');p.locator('.row .title').first.click()
    c=p.locator('.worldline .chip',has_text='Myrkr');assert c.count()==1;c.click();p.wait_for_timeout(200)
    assert p.locator('.map-panel h3').first.inner_text().upper()=='MYRKR' and p.locator('.map-panel .row[data-id]',has_text='Heir to the Empire').count()>=1
    assert p.get_attribute('.vtab[data-v=map]','aria-selected')=='true' and not A.errs,A.errs
@t
def map_crash():
    p=fresh();view(p,'map');p.click('.atlas-chip')
    for i in range(5):p.click('#mIn')
    d=p.evaluate("()=>{for(const c of document.querySelectorAll('.aplace')){const r=c.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;if(document.elementFromPoint(x,y)===c)return [x,y]}}");p.mouse.click(*d);p.wait_for_timeout(100);assert not A.errs,A.errs;assert 'undefined' not in p.inner_text('.map-panel') and p.inner_text('.map-panel h3')
    p.click('.atlas-chip');assert p.locator('.place').count()>300 and not A.errs
@t
def map_crash_edition():
    p=fresh();view(p,'map');p.locator('.map-panel .chip').first.click();ed(p,'canon');assert not A.errs and p.locator('.place').count()>300,A.errs
    ed(p,'legends');p.locator('.map-panel .chip').first.click();p.locator('.map-panel .chip.on').nth(1).click();ed(p,'canon');assert not A.errs and p.locator('.place').count()>300,A.errs
@t
def map_crash_lane():
    p=fresh();view(p,'map');lane(p);p.locator('.map-panel .chip',has_text='SALIENT').click();assert not A.errs,A.errs;assert 'SALIENT' in p.inner_text('.map-panel h3').upper()
@t
def map_drag():
    p=fresh();view(p,'map');x,y,w,h=frame(p);v=vb(p);p.mouse.move(x+300,y+250);p.mouse.down()
    for i in range(1,21):p.mouse.move(x+300+i*10,y+250)
    p.mouse.up();dx=vb(p)[0]-v[0];assert abs(dx+200/(w/27))<.3,dx;p.mouse.move(x+600,y+100);assert abs(vb(p)[0]-v[0]-dx)<1e-6
    c=p.evaluate("()=>{for(const c of document.querySelectorAll('.place')){const r=c.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;if(document.elementFromPoint(x,y)===c)return [x,y]}}");p.mouse.click(*c);assert p.locator('.place.sel').count()==1,'click still selects'
@t
def map_touch():
    p=fresh(390,844,has_touch=True,is_mobile=True);view(p,'map');p.evaluate("()=>document.querySelector('.map-frame').scrollIntoView({block:'end'})");x,y,w,h=p.evaluate("()=>{const r=document.querySelector('.map-frame').getBoundingClientRect();return [r.x,r.y,r.width,r.height]}");v=vb(p);s=A.c.new_cdp_session(p)
    s.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x+250,'y':y+300}]})
    for i in range(1,15):s.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+250-i*10,'y':y+300}]})
    s.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});p.wait_for_timeout(100);dx=vb(p)[0]-v[0];assert abs(dx-140/(w/27))<1,dx
@t
def map_listeners():
    fresh();p=A.c.new_page();p.add_init_script("window.__n=0;const o=window.addEventListener;window.addEventListener=function(t){if(/^(mouse|pointer|touch)/.test(t))window.__n++;return o.apply(this,arguments)}");p.goto(f'http://127.0.0.1:{A.port}/index.html',wait_until='domcontentloaded');view(p,'map');x,y,w,h=frame(p);p.mouse.move(x+400,y+200)
    for i in range(40):p.mouse.wheel(0,-10 if i%2 else 10)
    p.wait_for_timeout(300);n=p.evaluate('__n');assert n<=1,n
@t
def map_zoom():
    p=fresh();view(p,'map');c=lambda v:(v[0]+v[2]/2,v[1]+v[3]/2);a=c(vb(p));[p.click('#mIn') for _ in range(5)];b=c(vb(p));assert abs(a[1]-b[1])<.05 and abs(a[0]-b[0])<.05,(a,b)
@t
def map_lane_chip():
    p=fresh();view(p,'map');lane(p);view(p,'sources');c=p.locator('.src-worlds .chip').first;n=c.inner_text().split(' · ')[0];c.click();assert p.locator('.map-panel h3').first.inner_text().upper()==n.upper(),p.locator('.map-panel h3').first.inner_text()
@t
def xss():
    pay='<img src=x onerror="window.__x=1">'
    def go(o,f=None):
        p=fresh();imp(p,o);f and f(p);p.wait_for_timeout(250);assert not p.evaluate('window.__x'),('script ran',o[:90])
    def flow(p):
        view(p,'flow');p.evaluate("()=>document.querySelector('[data-node=legacyera]').dispatchEvent(new MouseEvent('click',{bubbles:true}))")
    go(L(progress={'checks':{},'levels':{'zz':pay}}));go(L(progress={'checks':{},'levels':{'legacyshadows':pay,'tpm':pay}}));go(L(additions=[{'id':'q','t':'T','k':'novel','series':'S','sn':pay,'st':pay}]),lambda p:(p.fill('#search','t'),p.locator('.title').last.click()))
    go(L(gauntlet={'endlessBest':pay,'dailyBest':pay,'lastDay':'','streak':0}),lambda p:view(p,'gauntlet'));go(L(additions=[{'id':'q','t':'T','era':'Legacy','k':'">'+pay}]),flow)
    p=fresh();imp(p,L(additions=[{'id':'q','t':'zzz','k':'novel','audio':'orig','asrc':'javascript:alert(1)'}]));p.fill('#search','zzz');p.locator('.title').first.click();assert p.locator('a.asrc').count()==0
    p.fill('#search','plagueis');p.locator('.title').first.click();assert p.locator('a.asrc').count()==1
@t
def switch_gauntlet():
    p=fresh();view(p,'gauntlet');p.locator('.g-btn').first.click()
    for i in range(9):p.locator('.g-card .opt').first.click();p.click('.g-next')
    p.locator('.g-card .opt').first.click();ed(p,'canon')
    if p.locator('.g-next').count():p.click('.g-next')
    assert A.ls()['editions']['canon']['gauntlet']['lastDay']=='','Legends run recorded under Canon'
@t
def switch_deal():
    p=fresh();view(p,'paths');p.click('.deal-btn');ed(p,'canon');assert not p.locator('.deal-card',has_text='read ✓').count()
@t
def switch_quiz():
    p=fresh();imp(p,L(progress={'checks':{},'levels':{'tpm':2}}));p.fill('#search','phantom menace');p.locator('.title').first.click();p.locator('.quiz .act').click();[p.locator('.quiz .q').nth(i).locator('.opt').first.click() for i in range(2)];ed(p,'canon');p.locator('.title').first.click();assert p.locator('.quiz .opt.sel').count()==0
@t
def collapse():
    p=fresh();p.locator('.era-head').first.click();ed(p,'canon');assert p.locator('.era.collapsed').count()==0;ed(p,'legends');assert p.locator('.era.collapsed').count()==1
    p.click('#expandAll');assert p.locator('.era.collapsed').count()==7;view(p,'series');view(p,'timeline');assert p.inner_text('#expandAll').upper()=='EXPAND ALL';p.click('#expandAll');assert p.locator('.era.collapsed').count()==0
@t
def search_collapsed():
    p=fresh();p.click('#expandAll');p.fill('#search','plagueis');assert p.locator('.row:visible').count()==1;p.fill('#search','');assert p.locator('.era.collapsed').count()==7
@t
def goto_source():
    p=fresh();p.locator('.era-books .chip:visible').first.click();assert p.input_value('#search');view(p,'timeline');assert p.locator('.row').count()>300
    p.fill('#search','plagueis');view(p,'series');assert p.input_value('#search')=='plagueis'
@t
def view_restore():
    p=fresh()
    for v in ['flow','map','audio','sources','gauntlet','series']:
        view(p,v);p.reload(wait_until='domcontentloaded');g=p.locator('.vtab[aria-selected=true]').get_attribute('data-v');assert g==v,(v,g)
@t
def stats():
    p=fresh();imp(p,L(progress={'checks':{'imperial-handbook':True},'levels':{'jediapprentice':5}}));p.click('#statsBtn');x=p.inner_text('#stats');assert 'Reference' in x;assert 'Trials mastered\n1/' in x.replace('\n\n','\n'),x[-120:]
@t
def daily_best():
    p=fresh();imp(p,L(gauntlet={'lastDay':p.evaluate("()=>{const t=new Date;return t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2)}"),'streak':1,'dailyBest':0,'lastScore':0,'endlessBest':0}));view(p,'gauntlet');p.locator('.g-btn').first.click();ans={}
    for b in p.evaluate('()=>SWQUIZ').values():
        for q in b:ans[(q['q'],tuple(sorted(q['c'])))]=q['c'][q['a']]
    for i in range(10):
        o=p.locator('.g-card .opt');o.get_by_text(ans[(p.inner_text('.g-q'),tuple(sorted(o.all_inner_texts())))],exact=True).first.click();p.click('.g-next')
    assert 'just for glory' in p.inner_text('.g-end');assert A.ls()['editions']['legends']['gauntlet']['dailyBest']==0
@t
def flow_scroll():
    p=fresh(390,844);view(p,'flow');p.evaluate("()=>{document.querySelector('.flow-scroll').scrollLeft=620}");p.wait_for_timeout(80);p.evaluate("()=>document.querySelector('[data-node=bane]').dispatchEvent(new MouseEvent('click',{bubbles:true}))");n=p.evaluate("()=>document.querySelector('.flow-scroll').scrollLeft");assert n==620,n
@t
def editor_backdrop():
    p=fresh();p.click('#addEntryBtn');p.fill('#f-syn','typed '*20);r=p.locator('#f-t').bounding_box();p.fill('#f-t','My Book');m=p.locator('#editorBackdrop .modal').bounding_box();p.mouse.move(r['x']+80,r['y']+10);p.mouse.down();p.mouse.move(m['x']-60,r['y']+10,steps=5);p.mouse.up();assert p.locator('#editorBackdrop').is_visible(),'closed; text lost';p.mouse.click(m['x']-60,r['y']);assert not p.locator('#editorBackdrop').is_visible()
PNG=base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==')
@t
def cover_batch():
    p=fresh();H={'Access-Control-Allow-Origin':'*'}
    A.c.route('**/openlibrary.org/**',lambda r:r.fulfill(status=200,content_type='application/json',headers=H,body=json.dumps({'docs':[{'title':r.request.url.split('title=')[1].split('&')[0].replace('%20star%20wars','').replace('%20',' '),'cover_i':1,'subject':['star wars']}]})))
    A.c.route('**/covers.openlibrary.org/**',lambda r:r.fulfill(status=200,content_type='image/png',headers=H,body=PNG))
    p.evaluate("()=>{window.__coverDelay=20}");p.click('#coversBtn');p.click('#coversAuto');p.wait_for_timeout(600);p.click('#coversClose');ed(p,'canon');p.wait_for_timeout(1000);l=A.ls()['editions'];assert l['legends']['overrides'];assert not l['canon']['overrides'],f"{len(l['canon']['overrides'])} Legends covers written into Canon"
@t
def cover_race():
    p=fresh();p.evaluate("""()=>{const px='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';const of=window.fetch;window.fetch=(u)=>new Promise(r=>setTimeout(()=>r(u.includes('search.json')?new Response(JSON.stringify({docs:[{title:'x',cover_i:1}]})):of(px)),400))}""")
    p.click('#addEntryBtn');p.fill('#f-t','Alpha');p.click('#coverOL');p.wait_for_timeout(1300);assert p.input_value('#f-cover').startswith('data:'),'normal lookup works';p.click('#coverOL');p.click('#editorCancel');p.locator('.title').first.click();p.locator('.row-tools button').first.click();p.wait_for_timeout(1300);assert p.input_value('#f-cover')=='','Alpha cover landed in another entry'
@t
def keyboard():
    p=fresh();foc="()=>document.activeElement.className";p.evaluate("()=>document.querySelector('.era-head').focus()");p.keyboard.press('Enter');assert p.evaluate(foc)=='era-head','focus lost after era toggle: '+p.evaluate("()=>document.activeElement.tagName");p.keyboard.press('Enter')
    p.fill('#search','plagueis');p.evaluate("()=>document.querySelector('.title').focus()");p.keyboard.press('Enter');assert p.locator('.syn').count()==1;assert p.evaluate(foc)=='title'
    p.locator('.quiz .act').click();p.locator('.quiz .opt').nth(5).focus();p.keyboard.press('Enter');assert 'opt sel' in p.evaluate(foc)
    p.fill('#search','');view(p,'flow');p.evaluate("()=>document.querySelector('[data-node=bane]').focus()");p.keyboard.press(' ');assert p.locator('.flow-detail').count()
    view(p,'map');p.locator('.map-panel .chip').first.focus();p.keyboard.press('Enter');assert p.locator('.map-panel h3').count()==2;view(p,'gauntlet');p.locator('.g-btn').first.click();p.locator('.g-card .opt').first.focus();p.keyboard.press('Enter');assert p.locator('.g-next').count();p.click('#coversBtn');p.keyboard.press('Escape');assert not p.locator('#coversBackdrop').is_visible()
@t
def toolbar():
    p=fresh(390,844,has_touch=True,is_mobile=True);p.evaluate("()=>scrollTo(0,5000)");p.wait_for_timeout(100);b=p.evaluate("()=>document.querySelector('.controls').getBoundingClientRect().bottom");assert b<200,f'toolbar covers {b:.0f} of 844px'
    p=fresh(844,390,has_touch=True,is_mobile=True);p.evaluate("()=>scrollTo(0,5000)");p.wait_for_timeout(100);b=p.evaluate("()=>document.querySelector('.controls').getBoundingClientRect().bottom");assert b<100,f'landscape: {b:.0f} of 390px'
bad=0
for n in (sys.argv[1:] or T):
    try:T[n]();print('PASS',n)
    except Exception as e:
        bad+=1;print('FAIL',n,'--',' '.join((str(e) or traceback.format_exc()).split())[-330:])
    if os.environ.get('ERR') and A.errs:print('   errs',A.errs)
print('failed',bad);A.close();sys.exit(bool(bad))
