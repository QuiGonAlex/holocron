"""Three devices, each ticking and unticking its own nine boxes, over a host that delays, drops answers, refuses, stores late and serves old copies.
Whatever happens, after the dust settles every box must show its owner's last action, everywhere."""
import random
from synclib import *
seeds=[int(x) for x in sys.argv[1:]] or range(6);bad=0
for sd in seeds:
    R=random.Random(sd);lastgot={};a=fresh();devs=[a,device(),device()]
    for d in devs:conn(d)
    names=a.evaluate("()=>[...document.querySelectorAll('.cb')].slice(0,27).map(c=>c.closest('.row').querySelector('.title').textContent)");want=[False]*27;old=[Host.d['progress']];trace=[]
    for step in range(40):
        w=R.randrange(3);i=w+3*R.randrange(9);x=R.random()
        if R.random()<.45:
            m=R.choice(['lost','refuse','late','ok']);Host.put_mode.append(m);Host.put_delay.append(R.choice([0,.3,1.2]))
        if R.random()<.2:Host.get_body.append(R.choice(old[-6:]))
        if R.random()<.2:Host.get_delay.append(R.choice([.3,.8]))
        if x<.75:
            b4=on(devs[w],i);cb(devs[w],i).click();want[i]=not want[i];nw=on(devs[w],i)
            if nw!=want[i] :print('   harness? seed',sd,'step',step,'before',b4,'after',nw,'want',want[i],flush=True)
        if x<.75:trace.append((w,i,want[i]))
        elif x<.88:sync(devs[w],0);trace.append((w,'sync'))
        else:devs[w].reload(wait_until='domcontentloaded');devs[w].wait_for_timeout(150);trace.append((w,'reload'))
        devs[w].wait_for_timeout(R.choice([0,100,400,900]));old.append(Host.d['progress'])
        got=[on(devs[w],j) for j in range(w,27,3)]
        if got!=want[w::3]:print('seed',sd,'step',step,'own box changed under the reader',got,want[w::3],trace[-6:]);bad+=1;break
    else:
        Host.put_mode=[];Host.put_delay=[];Host.get_body=[];Host.get_delay=[];a.wait_for_timeout(1500)
        for k in range(3):
            for d in devs:sync(d,350)
        for n,d in enumerate(devs):
            got=[on(d,j) for j in range(27)]
            if got!=want:bad+=1;print('seed',sd,'device',n,'differs at',[(j,want[j]) for j in range(27) if got[j]!=want[j]],flush=True)
        if A.errs:bad+=1;print(A.errs)
    print('seed',sd,'done',flush=True)
print('failed',bad);A.close();sys.exit(bool(bad))
