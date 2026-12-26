/* A stand-in DOM for 51 and 52: just enough to run the app's own script with no
   package. It cannot see layout or CSS, so it does not replace the browser
   pass. An id that is in no markup returns null, as in a browser. */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
module.exports=function bootApp(seed){
  const vm=require('vm');
  const VOID=/^(?:input|img|br|hr|meta|link|source|area|col|wbr)$/i;
  class Text{constructor(t){this.text=t;this.parentNode=null;}get textContent(){return this.text;}}
  class El{
    constructor(tag){this.tagName=tag.toUpperCase();this.attrs={};this.childNodes=[];this.parentNode=null;
      this.listeners={};this.value='';this.style={setProperty(){},removeProperty(){}};this.scrollTop=0;
      this.clientWidth=1000;this.clientHeight=700;this.offsetWidth=1000;this.offsetHeight=700;
      const el=this,cls=()=>(el.attrs.class||'').split(/\s+/).filter(Boolean),set=a=>{el.attrs.class=a.join(' ');};
      this.classList={contains:c=>cls().includes(c),add:(...c)=>set([...new Set(cls().concat(c))]),
        remove:(...c)=>set(cls().filter(x=>!c.includes(x))),
        toggle:(c,f)=>{const on=f===undefined?!cls().includes(c):!!f;el.classList[on?'add':'remove'](c);return on;}};
      const key=k=>'data-'+String(k).replace(/[A-Z]/g,m=>'-'+m.toLowerCase());
      this.dataset=new Proxy({},{get:(_,k)=>el.attrs[key(k)],set:(_,k,v)=>{el.attrs[key(k)]=String(v);return true;}});}
    setAttribute(k,v){this.attrs[k]=String(v);if(k==='value')this.value=String(v);}
    getAttribute(k){return k in this.attrs?this.attrs[k]:null;}
    removeAttribute(k){delete this.attrs[k];}
    hasAttribute(k){return k in this.attrs;}
    get id(){return this.attrs.id||'';} set id(v){this.attrs.id=v;}
    get className(){return this.attrs.class||'';} set className(v){this.attrs.class=v;}
    get children(){return this.childNodes.filter(n=>n instanceof El);}
    get firstChild(){return this.childNodes[0]||null;}
    get lastChild(){return this.childNodes[this.childNodes.length-1]||null;}
    appendChild(n){if(n.parentNode)n.parentNode.removeChild(n);n.parentNode=this;this.childNodes.push(n);return n;}
    insertBefore(n,ref){this.appendChild(n);const i=this.childNodes.indexOf(ref);
      if(i>=0){this.childNodes.pop();this.childNodes.splice(i,0,n);}return n;}
    removeChild(n){this.childNodes=this.childNodes.filter(x=>x!==n);n.parentNode=null;return n;}
    remove(){if(this.parentNode)this.parentNode.removeChild(this);}
    get textContent(){return this.childNodes.map(n=>n.textContent).join('');}
    set textContent(v){this.childNodes=[];this.appendChild(new Text(String(v)));}
    set innerHTML(h){this.childNodes=[];parse(String(h),this);}
    get innerHTML(){return this.textContent;}
    addEventListener(t,f){(this.listeners[t]=this.listeners[t]||[]).push(f);}
    removeEventListener(){}
    fire(t,extra){const e=Object.assign({type:t,target:this,preventDefault(){},stopPropagation(){}},extra);
      (this.listeners[t]||[]).forEach(f=>f.call(this,e));}
    click(){this.fire('click');}
    focus(){} select(){} scrollIntoView(){}
    getBoundingClientRect(){return {left:0,top:0,width:1000,height:700,right:1000,bottom:700};}
    matches(sel){const m=/^([\w-]*)((?:[.#][\w-]+|\[[\w-]+(?:="[^"]*")?\])*)$/.exec(sel);
      if(!m)throw new Error('stub DOM cannot match '+sel);
      if(m[1]&&m[1].toUpperCase()!==this.tagName)return false;
      return (m[2].match(/[.#][\w-]+|\[[^\]]+\]/g)||[]).every(p=>{
        if(p[0]==='.')return this.classList.contains(p.slice(1));
        if(p[0]==='#')return this.id===p.slice(1);
        const a=/\[([\w-]+)(?:="([^"]*)")?\]/.exec(p);return a[2]===undefined?a[1] in this.attrs:this.attrs[a[1]]===a[2];});}
    all(){return this.children.reduce((a,c)=>a.concat(c,c.all()),[]);}
    querySelectorAll(sel){const parts=sel.trim().split(/\s+/),last=parts.pop();
      return this.all().filter(e=>{if(!e.matches(last))return false;let p=e.parentNode;
        for(let i=parts.length-1;i>=0;i--){while(p&&!p.matches(parts[i]))p=p.parentNode;if(!p)return false;p=p.parentNode;}
        return true;});}
    querySelector(s){return this.querySelectorAll(s)[0]||null;}
    closest(s){let e=this;while(e&&!e.matches(s))e=e.parentNode;return e;}
  }
  function parse(h,into){
    const re=/<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w:-]*)((?:\s+[^\s=\/>"']+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>|([^<]+|<)/g;
    const stack=[into];let m;
    while((m=re.exec(h))){
      const top=stack[stack.length-1];
      if(m[5]!==undefined){top.appendChild(new Text(m[5]));continue;}
      if(!m[2])continue;
      if(m[1]){for(let i=stack.length-1;i>0;i--)if(stack[i].tagName===m[2].toUpperCase()){stack.length=i;break;}continue;}
      const el=new El(m[2]);
      (m[3].match(/[^\s=\/>"']+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?/g)||[]).forEach(a=>{
        const eq=a.indexOf('=');
        if(eq<0)el.setAttribute(a,'');else el.setAttribute(a.slice(0,eq).trim(),a.slice(eq+1).trim().replace(/^["']|["']$/g,''));});
      if('hidden' in el.attrs)el.hidden=true;
      top.appendChild(el);
      if(!m[4]&&!VOID.test(m[2]))stack.push(el);
    }
  }
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  const body=new El('body');
  parse(html.slice(html.indexOf('<body>')+6,html.indexOf('<script src=')),body);
  const store=Object.assign({},seed),winL={};
  const document={body,activeElement:null,createElement:t=>new El(t),createElementNS:(_,t)=>new El(t),
    createTextNode:t=>new Text(t),addEventListener(){},
    getElementById:id=>body.all().find(e=>e.id===id)||null,
    querySelector:s=>body.querySelector(s),querySelectorAll:s=>body.querySelectorAll(s)};
  const ctx={document,console,location:{protocol:'file:',hostname:''},navigator:{},
    localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v);},removeItem:k=>{delete store[k];}},
    setTimeout:()=>0,clearTimeout(){},requestAnimationFrame:()=>0,
    addEventListener(t,f){(winL[t]=winL[t]||[]).push(f);},
    FileReader:class{readAsText(f){this.result=f.text;this.onload();}},scrollTo(){},scrollY:0,
    innerWidth:1200,innerHeight:800,matchMedia:()=>({matches:false,addEventListener(){}})};
  ctx.window=ctx;vm.createContext(ctx);
  const run=(code,f)=>vm.runInContext(code,ctx,{filename:f});
  (html.match(/<script src="[^"]+">/g)||[]).forEach(t=>{const f=/"([^"]+)"/.exec(t)[1];run(fs.readFileSync(path.join(root,f),'utf8'),f);});
  const main=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes('function boot('));
  run(main,'index.html');
  return {body,store,
    fireWindow(t,e){(winL[t]||[]).forEach(f=>f(Object.assign({preventDefault(){}},e)));},
    drop(text){this.fireWindow('drop',{dataTransfer:{files:[{text}]}});},
    $:s=>body.querySelector(s),$$:s=>body.querySelectorAll(s)};
};
