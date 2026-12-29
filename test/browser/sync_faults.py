"""Faults found in the first merging sync (28 December 2026): overlapping saves, lost answers, two tabs, damaged hosts.
   Each check states what should happen. Slow (about four minutes): npm run test:sync."""
from synclib import *
@t
def tab_opened_before_connect():
    """second tab was open when sync was set up in the first; its tick reaches localStorage but is never marked unsent"""
    p=fresh();q=A.tab();conn(p);tick(p,0);tick(q,1);assert len(lc(p))==2
    rel(p);assert len(lc(p))==2,('tick from the other tab gone after reload',lc(p),hc())
@t
def tab_dirty_cleared_by_other_tab():
    """p's slow PUT ends and clears the shared unsent flag while q's GET is out"""
    p=fresh();conn(p);q=A.tab();q.wait_for_timeout(600)
    Host.put_delay=[3];cb(p,0).click();p.wait_for_timeout(2300);Host.get_delay=[1.5]
    cb(q,1).click();q.wait_for_timeout(3500);assert len(lc(q))==2 and len(hc())==2,('local',lc(q),'host',hc())
@t
def tab_dirty_cleared_then_closed():
    """same flag, q simply closed within its 500 ms save delay"""
    p=fresh();conn(p);q=A.tab();q.wait_for_timeout(600)
    Host.put_delay=[2];cb(p,0).click();p.wait_for_timeout(2250);cb(q,1).click();q.close();p.wait_for_timeout(900)
    a=lc(p);rel(p);assert len(lc(p))==2,('before reload',a,'after',lc(p),'host',hc())
@t
def tabs_different_hosts():
    p=fresh();conn(p);q=A.tab();q.wait_for_timeout(500);conn(p,'/api/two');tick(q,1);tick(p,2)
    assert len(lc(p))==2,('local',lc(p),'two',hc('two'),'progress',hc())
@t
def tab_disconnect_drops_base():
    """Disconnect in one tab; the other is still connected and now has no base: its untick comes back"""
    p=fresh();conn(p);tick(p,0);q=A.tab();q.wait_for_timeout(600)
    p.click('#syncBtn');p.click('#syncClear');p.wait_for_timeout(200);tick(q,0,1200);x=on(q,0);conn(q);assert not x and not on(q,0) and not hc(),('unticked but back',x,lc(q),hc())
@t
def two_devices_overlap():
    """a and b both read, then both write: the later PUT erases the earlier one, and the base makes the loser delete its own tick"""
    a=fresh();conn(a);b=device();conn(b);Host.put_mode=['ok','late'];Host.put_delay=[0,1];Host.get_delay=[.6,.6]
    cb(a,0).click();cb(b,1).click();a.wait_for_timeout(2600);h=hc();sync(a);sync(b);sync(a)
    assert len(hc())==2 and len(lc(a))==2,('host right after',h,'a',lc(a),'b',lc(b),'host',hc())
@t
def stale_read():
    """a host that answers one GET with the copy before the last PUT (cache, eventually consistent store)"""
    p=fresh();conn(p);old=Host.d['progress'];tick(p,0);Host.get_body=[old];tick(p,1)
    assert len(lc(p))==2,('local',lc(p),'host',hc())
@t
def put_answer_lost_tick():
    """untick stored by the host, answer lost; ticked again before the retry"""
    p=fresh();conn(p);tick(p,0);Host.put_mode=['lost'];tick(p,0);assert not hc();tick(p,0,1200)
    assert on(p,0) and len(hc())==1,('ticked by the reader, now',lc(p),hc())
@t
def put_answer_lost_untick():
    p=fresh();conn(p);Host.put_mode=['lost'];tick(p,0);assert len(hc())==1;tick(p,0,1200)
    assert not on(p,0) and not hc(),('unticked by the reader, now',lc(p),hc())
@t
def reload_during_put():
    """the same through a reload while the PUT is out"""
    p=fresh();conn(p);Host.put_delay=[2];cb(p,0).click();p.wait_for_timeout(900);assert len(hc())==1
    Host.get_delay=[1.2];p.reload(wait_until='domcontentloaded');p.wait_for_timeout(200);assert on(p,0);tick(p,0,2500)
    assert not on(p,0) and not hc(),('untick undone',lc(p),hc())
@t
def full_storage_base_newer_than_layer():
    """storage refuses the layer but takes the smaller base; after a reload, edits delete what the layer lacks"""
    p=fresh();conn(p);p.evaluate("""()=>{let i=0;for(const n of [1<<20,1000,20,1]){const s='x'.repeat(n);try{while(1)localStorage.setItem('f'+i++,s)}catch(e){}}
      localStorage.removeItem(Object.keys(localStorage).find(k=>/^f\\d/.test(k)&&localStorage.getItem(k).length===1000))}""")
    big='N'*3000;ed_open(p,'Darth Plagueis');p.fill('#f-n',big);p.click('#editorSave');p.wait_for_timeout(900);p.fill('#search','');p.wait_for_timeout(100)
    for i in range(4):cb(p,i).click()
    p.wait_for_timeout(1000);h=hc();assert len(h)==4 and big in Host.d['progress'],h
    p.evaluate("()=>{for(const k of Object.keys(localStorage))if(/^f\\d/.test(k))localStorage.removeItem(k)}")
    Host.get_delay=[1.5];p.reload(wait_until='domcontentloaded');p.wait_for_timeout(200);cb(p,6).click();p.wait_for_timeout(3000)
    assert len(hc())==5 and big in Host.d['progress'],('host had',h,'now',hc(),'note kept',big in Host.d['progress'])
@t
def gauntlet_best():
    """an exchange that changes nothing swaps USER without a render: the Finish button writes to the old object"""
    p=fresh();conn(p);view(p,'gauntlet');p.locator('.g-btn').nth(0).click()
    for i in range(9):p.locator('.g-card .opt').first.click();p.click('.g-next')
    p.locator('.g-card .opt').first.click();sync(p);p.click('.g-next');p.wait_for_timeout(1000);g=A.ls(p)['editions']['legends']['gauntlet']
    assert g['lastDay'] and g['streak']==1,('daily run not recorded',g,Host.j()['editions']['legends'].get('gauntlet'))
@t
def gauntlet_best_slow_boot():
    """the same without a click on Sync now: first question answered while the first GET is still out"""
    p=fresh();conn(p);view(p,'gauntlet');Host.get_delay=[2];p.reload(wait_until='domcontentloaded');p.locator('.g-btn').nth(1).click()
    ans={}
    for b in p.evaluate('()=>SWQUIZ').values():
        for q in b:ans[(q['q'],tuple(sorted(q['c'])))]=q['c'][q['a']]
    def right():o=p.locator('.g-card .opt');return ans[(p.inner_text('.g-q'),tuple(sorted(o.all_inner_texts())))]
    for i in range(3):p.locator('.g-card .opt').get_by_text(right(),exact=True).first.click();p.click('.g-next')
    r=right();o=p.locator('.g-card .opt');w=[x for x in o.all_inner_texts() if x!=r][0];o.get_by_text(w,exact=True).first.click()
    p.wait_for_timeout(2500);p.click('.g-next');p.wait_for_timeout(1000);g=A.ls(p)['editions']['legends']['gauntlet'];assert g['endlessBest']==3,('best of 3 lost',g)
@t
def same_entry_note_and_cover():
    """a writes a note, b sets a cover, same entry: overrides are merged whole"""
    a=fresh();conn(a);b=device();conn(b);ed_open(b,'Darth Plagueis');b.fill('#f-cover','data:image/png;base64,AAAA');b.click('#editorSave');b.wait_for_timeout(900)
    ed_open(a,'Darth Plagueis');a.fill('#f-n','MY NOTE');a.click('#editorSave');a.wait_for_timeout(900);sync(b)
    o=Host.j()['editions']['legends']['overrides'];assert 'MY NOTE' in str(o) and 'AAAA' in str(o),o
@t
def editor_open_during_merge():
    """a's form was filled before b's note arrived; a sees nothing and Save removes the note"""
    a=fresh();conn(a);b=device();conn(b);cb(a,3).click();ed_open(a,'Darth Plagueis');a.wait_for_timeout(1000)
    ed_open(b,'Darth Plagueis');b.fill('#f-n','B NOTE');b.click('#editorSave');b.wait_for_timeout(900);a.evaluate("()=>document.getElementById('syncNow').click()");a.wait_for_timeout(700)
    m='B NOTE' in json.dumps(A.ls(a));a.fill('#f-syn','a syn');a.click('#editorSave');a.wait_for_timeout(900)
    o=Host.j()['editions']['legends']['overrides'];assert m,'setup';assert 'B NOTE' in str(o) and 'a syn' in str(o),o
@t
def editor_open_entry_deleted():
    """a is editing its own entry when b's deletion arrives: Save silently discards the text"""
    a=fresh();conn(a);a.click('#addEntryBtn');a.fill('#f-t','Zed Book');a.click('#editorSave');a.wait_for_timeout(900);b=device();conn(b)
    ed_open(a,'Zed Book');a.fill('#f-syn','long text');b.on('dialog',lambda d:d.accept());b.fill('#search','Zed Book');b.locator('.title').first.click();b.locator('.row-tools button').first.click();b.click('#editorDelete');b.wait_for_timeout(900)
    a.evaluate("()=>document.getElementById('syncNow').click()");a.wait_for_timeout(700);a.click('#editorSave');a.wait_for_timeout(900)
    assert 'long text' in json.dumps(A.ls(a)),('typed text gone, editor visible:',a.locator('#editorBackdrop').is_visible(),A.ls(a)['editions']['legends']['additions'])
@t
def same_title_two_devices():
    """uniqueId only looks at this browser: both devices make my-short-story"""
    a=fresh();conn(a);b=device();conn(b)
    for p,s in((a,'FROM A'),(b,'FROM B')):p.click('#addEntryBtn');p.fill('#f-t','Short Story');p.fill('#f-syn',s);p.click('#editorSave');p.wait_for_timeout(1000)
    x=json.dumps(Host.j());assert 'FROM A' in x and 'FROM B' in x,Host.j()['editions']['legends']['additions']
@t
def addition_without_id():
    """applyUser shows additions without an id; byItem drops them"""
    p=fresh();conn(p);Host.get_delay=[1.5];imp(p,L(additions=[{'t':'Zed Book','k':'novel','syn':'mine'}]));n=len(A.ls(p)['editions']['legends']['additions']);p.fill('#search','Zed Book');r=p.locator('.row').count();p.wait_for_timeout(2200)
    assert n==1 and r==1,('setup',n,r);assert len(A.ls(p)['editions']['legends']['additions'])==1 and 'Zed' in Host.d['progress'],(A.ls(p)['editions']['legends']['additions'],'host',Host.j()['editions']['legends']['additions'])
@t
def host_flat_format():
    """{progress,overrides,additions}: ensureSchema and import accept it; exchange takes it for an empty host"""
    p=fresh();Host.d['progress']=json.dumps({'progress':{'checks':{'darth-plagueis':True},'levels':{}},'overrides':{},'additions':[]});conn(p)
    assert 'darth-plagueis' in hc() and 'darth-plagueis' in lc(p),('host overwritten with',hc())
@t
def host_error_body():
    """a 200 with {"error":..} (or any unknown object) is seeded over"""
    a=fresh();conn(a);b=device();conn(b);tick(a,0);Host.get_body=['{"error":"try again later"}'];tick(b,1);h=hc();sync(a);sync(b);sync(a);assert len(hc())==2 and len(lc(a))==2,('host after',h,'a then',lc(a))
@t
def host_editions_array():
    """{"editions":[]}: properties put on an array are not serialised"""
    p=fresh();conn(p);tick(p,0);Host.d['progress']='{"editions":[]}';tick(p,1);l=A.ls(p);shown=[on(p,0),on(p,1)];rel(p);assert [on(p,0),on(p,1)]==[True,True],('shown before reload',shown,'stored',l,'after reload',[on(p,0),on(p,1)])
@t
def host_overrides_array():
    p=fresh();conn(p);Host.d['progress']=json.dumps({'editions':{'legends':{'progress':{'checks':{},'levels':{}},'overrides':[]},'canon':{}}});rel(p);Host.get_code=[503]*5
    ed_open(p,'Darth Plagueis');p.fill('#f-n','MY NOTE');p.click('#editorSave');now='MY NOTE' in json.dumps(A.ls(p));p.wait_for_timeout(900);rel(p);assert 'MY NOTE' in json.dumps(A.ls(p)),('note not stored',now,A.ls(p)['editions']['legends']['overrides'])
@t
def host_missing_edition_clean():
    """host lost an edition; a browser with nothing to send drops its own copy, one with something to send keeps it"""
    p=fresh();conn(p);ed(p,'canon');tick(p,8);assert len(hc(e='canon'))==1;h=Host.j();del h['editions']['canon'];Host.d['progress']=json.dumps(h);rel(p);assert len(lc(p,'canon'))==1,lc(p,'canon')
@t
def host_missing_progress():
    p=fresh();conn(p);tick(p,0);h=Host.j();del h['editions']['legends']['progress'];Host.d['progress']=json.dumps(h);tick(p,1);assert len(lc(p))==2,lc(p)
@t
def new_token_same_host():
    """token refused, untick made, new token entered: Connect throws the base away and the untick comes back"""
    p=fresh();conn(p);tick(p,0);Host.get_code=[401]*2;tick(p,0);Host.get_code=[];conn(p,tok='new');p.wait_for_timeout(500);assert not on(p,0) and not hc(),(lc(p),hc())
@t
def stalled_tab():
    """a tab busy for a moment ticks before it has handled the storage event of the other tab"""
    p=fresh();q=A.tab();q.wait_for_timeout(300);s=A.c.new_cdp_session(q)
    q.evaluate("()=>{setTimeout(()=>{const e=Date.now()+1500;while(Date.now()<e);document.querySelectorAll('.cb')[1].click()},100)}");p.wait_for_timeout(300);cb(p,0).click();p.wait_for_timeout(2500)
    assert len(lc(p))==2,(lc(p),'p shows',p.locator('.cb:checked').count())
@t
def hash_collision():
    """32-bit mark: same length, same mark, different note"""
    def m(s):
        h=5381
        for c in s:h=((h*33)^ord(c))&0xffffffff
        return h
    x,y='Read as','Read c1'
    assert m('{"n":"'+x+'"}')==m('{"n":"'+y+'"}'),'setup';p=fresh();conn(p);ed_open(p,'Darth Plagueis')
    p.fill('#f-n',x);p.click('#editorSave');p.wait_for_timeout(900);p.locator('.row-tools button').first.click();p.fill('#f-n',y);p.click('#editorSave');p.wait_for_timeout(900)
    assert y in json.dumps(A.ls(p)),A.ls(p)['editions']['legends']['overrides']
@t
def reload_then_late_put():
    """one tab: the PUT that a reload abandoned is stored after the next one"""
    p=fresh();conn(p);Host.put_mode=['late'];Host.put_delay=[2.5];cb(p,0).click();p.wait_for_timeout(700);p.reload(wait_until='domcontentloaded');p.wait_for_timeout(200)
    tick(p,1,3000);h=hc();sync(p);assert len(lc(p))==2,('host after the late PUT',h,'local then',lc(p))
@t
def disconnect_while_other_tab_ticks():
    """p disconnects, q (still connected in memory) goes on; then p reconnects to another host"""
    p=fresh();conn(p);q=A.tab();q.wait_for_timeout(500);tick(p,0);Host.d['two']=json.dumps({'editions':{'legends':{'progress':{'checks':{'x':True},'levels':{}}},'canon':{}}})
    conn(p,'/api/two');sync(q);tick(p,1);tick(q,2);tick(p,3);assert len(lc(p))==5,(lc(p),hc('two'),hc())
@t
def streak_new_device():
    """best scores are kept, but a streak is replaced by a shorter one with a later day"""
    p=fresh();Host.d['progress']=L(progress={'checks':{},'levels':{}},gauntlet={'lastDay':'2026-01-01','streak':30,'dailyBest':9,'lastScore':9,'endlessBest':40})
    imp(p,L(progress={'checks':{},'levels':{}},gauntlet={'lastDay':'2026-01-02','streak':1,'dailyBest':3,'lastScore':3,'endlessBest':1}));conn(p);g=A.ls(p)['editions']['legends']['gauntlet'];assert g['streak']>=30,g
@t
def quiz_tier_moved():
    """tier 1 answered on a while b passes it: the answers are carried to tier 2"""
    a=fresh();conn(a);b=device();conn(b)
    for p in(a,b):p.fill('#search','Darth Plagueis');p.locator('.title').first.click();p.locator('.quiz button.act').click()
    n=a.locator('.quiz .q').count()
    for i in range(n):a.locator('.quiz .q').nth(i).locator('.opt').first.click()
    bank=b.evaluate("()=>SWQUIZ[SWDATA.editions[0].eras.flatMap(e=>e.items).find(i=>/Darth Plagueis/.test(i.t)).qid]")
    for i,q in enumerate([q for q in bank if q['d']==1]):b.locator('.quiz .q').nth(i).locator('.opt').get_by_text(q['c'][q['a']],exact=True).first.click()
    b.locator('.quiz button.act',has_text='Submit').click();b.wait_for_timeout(900);sync(a);assert a.locator('.quiz .opt.sel').count()==0,a.inner_text('.quiz')[:300]
@t
def back_button_shows_old_ticks():
    """Chrome refills the checkboxes on Back after the page has drawn them; the old code redrew after every read, the new code only when the data differ"""
    p=fresh();conn(p);tick(p,0);p.goto('about:blank');q=A.tab();q.wait_for_timeout(600);tick(q,1);tick(q,0);p.go_back(wait_until='domcontentloaded');p.wait_for_timeout(1000)
    assert [on(p,0),on(p,1)]==[False,True],('boxes 0 and 1 show',[on(p,0),on(p,1)],'stored',lc(p),'host',hc())
@t
def tab_race_natural():
    """q merges a 3.6 MB layer; p ticks 20 ms after q's Sync now. No artificial stall."""
    p=fresh();al=p.evaluate("()=>SWDATA.editions[0].eras.flatMap(e=>e.items).map(i=>i.id)");conn(p);imp(p,L(overrides={al[i+20]:{'cover':'data:,'+'Q'*20000} for i in range(180)}));p.wait_for_timeout(2500);q=A.tab();q.wait_for_timeout(2500);x=[]
    for r in range(4):
        h=Host.j();h['editions']['legends']['progress']['checks']['other-'+str(r)]=True;Host.d['progress']=json.dumps(h)
        q.evaluate("()=>{document.getElementById('syncNow').click()}");p.wait_for_timeout(20);cb(p,r).click();p.wait_for_timeout(2500);x.append((on(p,r),al[r] in hc()))
    assert all(a and b for a,b in x),('(shown in p, on host) for 4 ticks',x)
run()
