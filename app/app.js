(()=>{var Rd={chart:"M3 3v18h18 M8 16v-5m5 5V6m5 10V9",radio:"M12 11v10m-4 0h8M8 6a6 6 0 0 0 0 9m8-9a6 6 0 0 1 0 9M5 3a10 10 0 0 0 0 15M19 3a10 10 0 0 1 0 15M11 10h2v2h-2z",ship:"M6 17l-3-6 9-3 9 3-3 6M6 10V5h12v5M12 5V2m0 7v7M2 20q3-3 5 0t5 0 5 0 5 0",route:"M4 5h13a3 3 0 0 1 0 6H7a4 4 0 0 0 0 8h13m-4-4 4 4-4 4",panels:"M3 4h18v16H3zM8 4v16M16 4v16",pin:"M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",camera:"M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",orbit:"M19 8c5 2 4 8-7 8S-2 9 7 8m-3-3 3 3-3 3M9 5a8 8 0 1 1-4 10",expand:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",reset:"M4 5v6h6M4 11a8 8 0 1 1 2 7",bell:"M4 18h16l-2-4v-4a6 6 0 0 0-12 0v4zM10 21h4M12 4V2"},Xt=s=>document.getElementById(s);function fc(s,e,t){for(let n of document.querySelectorAll("[data-icon]"))n.innerHTML=`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${Rd[n.dataset.icon]}"/></svg>`;for(let n of["labels","flow","panels","warnings"]){let i=Xt(n==="warnings"?n:"btn-"+n);i.onclick=()=>{let r=i.getAttribute("aria-pressed")!=="true";i.setAttribute("aria-pressed",String(r)),n==="labels"&&(Xt("label-layer").hidden=!r),n==="flow"&&(s.scene.showFlow=r),n==="panels"&&(Xt("app").classList.toggle("clean",r),Xt("app").removeAttribute("data-drawer"),i.lastChild.textContent=r?"\u5C55\u5F00":"\u51C0\u5C4F"),t()}}for(let n of document.querySelectorAll("[data-panel]"))n.onclick=()=>{let i=Xt("app");i.dataset.drawer=i.dataset.drawer===n.dataset.panel?"":n.dataset.panel};Xt("ship-filter").onchange=t,Xt("tab-monitor").onclick=n=>{let i=n.target.closest("[data-actor],[data-berth]");i&&(i.dataset.actor?e(i.dataset.actor,{fly:!0}):s.scene.focusBerth(i.dataset.berth))},Xt("yard-list").onclick=n=>{let i=n.target.closest("[data-yard]");i&&s.scene.focusYard(i.dataset.yard)}}function Ha(s,e){return["departed","cancelled"].includes(s)?!1:e==="all"?!0:e==="planned"?s==="scheduled":e==="alongside"?["berthed","loading","loaded"].includes(s):["to_anchor","waiting","inbound_berth"].includes(s)}function dc(s,e,t,n,i){let r=s.children[e];return r||(r=document.createElement("button"),s.append(r)),r._content!==t&&(r.innerHTML=t,r._content=t),r.className=n,r.dataset.actor=i||"",r}function pc(s,e,t){let n=s.ships.filter(l=>Ha(l.status,"alongside"));Xt("occupied").textContent=`\u5728\u6CCA ${n.length} / ${e.berths.length}`,e.berths.forEach(({id:l},c)=>{let h=n.find(m=>m.berth===l),u=h&&s.loaders.find(m=>m.shipId===h.id)?.transfer,f=h?.paused||h?.waitingMaterial||u?.stopped,d=h?f?"hold":h.status==="loading"?"working":"docked":"",g=h?f?h.waitingMaterial?"\u5F85\u6599":"\u6682\u505C":h.alias:"\u7A7A\u95F2",_=dc(Xt("berths"),c,`<b>${l}</b><span>${t(g)}</span>`,d,h&&"ship:"+h.id);_.dataset.berth=l,_.title=h?h.name+" \xB7 "+(u?.label||h.statusLabel):"\u5B9A\u4F4D "+l}),s.loaders.forEach(({id:l,transfer:c,zones:h},u)=>{let f=c.yard?[c.yard,c.line,c.berth].map(t).join(" <em>\u2192</em> "):h.join(" / "),d=dc(Xt("runs"),u,`<b>${l}</b><span>${f}</span><strong>${t(c.label)}</strong>`,c.running?"working":c.stopped?"hold":c.shipId?"docked":"","loader:"+l);d.title=c.yard?`\u4F9B\u6599\u8BBE\u5907 ${c.stacker} \xB7 \u70B9\u51FB\u5B9A\u4F4D\u88C5\u8239\u673A`:"\u670D\u52A1\u6CCA\u4F4D \xB7 \u70B9\u51FB\u5B9A\u4F4D\u88C5\u8239\u673A"});let i=Xt("warnings").getAttribute("aria-pressed")==="true",r=Xt("events"),a=s.logs.filter(l=>!i||["warn","error"].includes(l.kind)).reverse(),o=JSON.stringify([i,a.length,a[0]]);r.dataset.key!==o&&(r.dataset.key=o,r.innerHTML=a.map(l=>`<div class="event ${t(l.kind)}"><time>${t(l.clock)}</time><span>${t(l.message)}</span></div>`).join("")||'<div class="empty-note">\u5F53\u524D\u8BB0\u5F55\u4E2D\u6682\u65E0\u5339\u914D\u4E8B\u4EF6</div>')}var nr={project:"\u5F90\u5DDE\u6E2F\u987A\u5824\u6CB3\u4F5C\u4E1A\u533A\u4E00\u671F \xB7 \u6570\u5B57\u8FD0\u8425\u4E2D\u67A2",coordinate_system:{unit:"m",x:"east along quay (site u)",z:"three.js z = site v (inland positive, water at negative z)",ground_y:0,road_y:.035,rail_y:.44,water_y:-1.4,site_v_to_z:1},quay:{x0:0,x1:1050,front_v:0,width_v:40},berths:[{id:"B1",x:80,v:0,ship_v:-11},{id:"B2",x:160,v:0,ship_v:-11},{id:"B3",x:240,v:0,ship_v:-11},{id:"B4",x:320,v:0,ship_v:-11},{id:"B5",x:400,v:0,ship_v:-11},{id:"B6",x:480,v:0,ship_v:-11},{id:"B7",x:560,v:0,ship_v:-11},{id:"B8",x:640,v:0,ship_v:-11},{id:"B9",x:720,v:0,ship_v:-11}],layberths:[{id:"L1",x:800,v:0},{id:"L2",x:880,v:0},{id:"L3",x:960,v:0}],ship:{center_v:-11,length:72,beam:13.2,water_y:-1.4,model:"ship.glb"},loaders:[{id:"L1",home_x:160,rail_v:15,y:.145,zones:["B1","B2","B3"],model:"shiploader.glb"},{id:"L2",home_x:360,rail_v:15,y:.145,zones:["B4","B5"],model:"shiploader.glb"},{id:"L3",home_x:560,rail_v:15,y:.145,zones:["B6","B7"],model:"shiploader.glb"},{id:"L4",home_x:760,rail_v:15,y:.145,zones:["B8","B9"],model:"shiploader.glb"}],loader_travel_x:[50,1e3],stackers:[{id:"D1",home_x:300,v:241.65,y:.16,yards:["Y1","Y2"],model:"stacker.glb"},{id:"D2",home_x:520,v:352.95,y:.16,yards:["Y3","Y4"],model:"stacker.glb"},{id:"D3",home_x:760,v:464.25,y:.16,yards:["Y5","Y6"],model:"stacker.glb"},{id:"D4",home_x:480,v:575.55,y:.16,yards:["Y7","Y8"],model:"stacker.glb"},{id:"D5",home_x:820,v:686.8499999999999,y:.16,yards:["Y9","Y10"],model:"stacker.glb"}],stacker_travel_x:[50,1e3],gantries:[{id:"G1",home_x:800,v:120,y:.16,model:"gantry.glb"},{id:"G2",home_x:880,v:120,y:.16,model:"gantry.glb"}],gantry_travel_x:[760,915],container_yard:{u0:735,u1:932,v0:62,v1:168.5},yard:{v0:186,v1:742.5,strip_width:55.65,strips:[{id:"Y1",v0:186,v1:241.65,v_mid:213.825},{id:"Y2",v0:241.65,v1:297.3,v_mid:269.475},{id:"Y3",v0:297.3,v1:352.95,v_mid:325.125},{id:"Y4",v0:352.95,v1:408.6,v_mid:380.775},{id:"Y5",v0:408.6,v1:464.25,v_mid:436.425},{id:"Y6",v0:464.25,v1:519.9,v_mid:492.075},{id:"Y7",v0:519.9,v1:575.55,v_mid:547.7249999999999},{id:"Y8",v0:575.55,v1:631.2,v_mid:603.375},{id:"Y9",v0:631.2,v1:686.8499999999999,v_mid:659.025},{id:"Y10",v0:686.8499999999999,v1:742.5,v_mid:714.675}],pile_blocks_u:[[25,165],[250,430],[500,685],[750,925]]},hoppers:[{id:"H1",line_x:210,lane_x:194,v:58,line:"P1"},{id:"H2",line_x:465,lane_x:449,v:58,line:"P2"},{id:"H3",line_x:720,lane_x:704,v:58,line:"P3"},{id:"H4",line_x:960,lane_x:944,v:58,line:"P4"}],lines:[{id:"P1",x:210,conveyor_height:13},{id:"P2",x:465,conveyor_height:13},{id:"P3",x:720,conveyor_height:13},{id:"P4",x:960,conveyor_height:13}],rail:{tracks_v:[752,770,788,806],use_track_v:770,dumper_x:528,train_stop_center_x:516.5,rail_y:.44,train_model:"train.glb",train_length:90.1,entry_west_x:-700,exit_east_x:1500},gate:{v:1164,weigh_v:1150,lane_in_x:647.5,lane_out_x:657.5,island_x:652.5,entry_road_v0:1132,entry_road_v1:1450},workers:{home:{quay_office:[392,49],control_center:[1002.5,900.5],gate:[690,1155],station:[528,786]}},cameras:{overview:{pos:[1030,930,-825],target:[510,0,340]},quay:{pos:[350,80,-205],target:[440,6,28]},yard:{pos:[880,345,65],target:[510,0,445]},rail:{pos:[80,58,745],target:[520,10,774]},gate:{pos:[800,48,1310],target:[650,6,1165]},campus:{pos:[1280,210,1390],target:[820,10,970]},containers:{pos:[905,120,245],target:[840,5,122]}}};var ln=(s,e,t)=>Math.max(e,Math.min(t,s)),mc=(s,e,t)=>s+(e-s)*t,Qy=Math.PI*2;function _n(s){if(typeof s!="string")return null;let e=s.trim().match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);if(!e)return null;let t=Number(e[1]),n=Number(e[2]),i=e[3]?Number(e[3]):0;return t>23||n>59||i>59?null:t*3600+n*60+i}function Qe(s,e=!0){let t=Math.floor((s%86400+86400)%86400),n=Math.floor(t/3600);t-=n*3600;let i=Math.floor(t/60),r=t-i*60,a=String(n).padStart(2,"0"),o=String(i).padStart(2,"0");return e?`${a}:${o}:${String(r).padStart(2,"0")}`:`${a}:${o}`}function pt(s,e=0){return Number.isFinite(s)?Number(s).toLocaleString("zh-CN",{maximumFractionDigits:e,minimumFractionDigits:e}):"-"}function ir(s,e){let t=s[0]-e[0],n=s[1]-e[1];return Math.sqrt(t*t+n*n)}function cn(s,e=6,t=3){let n=[];for(let a of s)(!n.length||ir(a,n[n.length-1])>.01)&&n.push([a[0],a[1]]);if(n.length<=2)return n;let i=[n[0].slice()];for(let a=1;a<n.length-1;a++){let o=n[a],l=n[a-1],c=n[a+1],h=Math.hypot(o[0]-l[0],o[1]-l[1]),u=Math.hypot(c[0]-o[0],c[1]-o[1]);if(h<1e-4||u<1e-4)continue;let f=Math.min(e,h*.42,u*.42),d=[o[0]+(l[0]-o[0])/h*f,o[1]+(l[1]-o[1])/h*f],g=[o[0]+(c[0]-o[0])/u*f,o[1]+(c[1]-o[1])/u*f];ir(i[i.length-1],d)>.01&&i.push(d);for(let _=1;_<=t;_++){let m=_/t,p=[(1-m)*(1-m)*d[0]+2*(1-m)*m*o[0]+m*m*g[0],(1-m)*(1-m)*d[1]+2*(1-m)*m*o[1]+m*m*g[1]];ir(i[i.length-1],p)>.005&&i.push(p)}}let r=n[n.length-1];return ir(i[i.length-1],r)>.005&&i.push(r.slice()),i}function vs(s){let e=[0],t=0;for(let n=1;n<s.length;n++)t+=Math.hypot(s[n][0]-s[n-1][0],s[n][1]-s[n-1][1]),e.push(t);return{length:t,cum:e}}function gc(s,e,t){let n=s.length;if(n===0)return{u:0,v:0,heading:0,index:0,done:!0};if(n===1)return{u:s[0][0],v:s[0][1],heading:0,index:0,done:!0};let i=e[e.length-1],r=ln(t,0,i),a=0,o=n-1;for(;a<o-1;){let g=a+o>>1;e[g]<=r?a=g:o=g}let l=e[o]-e[a]||1,c=(r-e[a])/l,h=s[a],u=s[o],f=mc(h[0],u[0],c),d=mc(h[1],u[1],c);return{u:f,v:d,heading:Math.atan2(u[1]-h[1],u[0]-h[0]),index:a,done:r>=i-1e-6}}var sr=class{constructor(){this.items=[],this.seq=0,this.history=[]}push(e,t=0){return e.seq=++this.seq,e.pushedAt=t,e.blocked=!1,this.items.push(e),this._remember({op:"PUSH",seq:e.seq,type:e.type,label:e.label,now:t}),e}pop(){return this.items.pop()}requeueBottom(e,t){e.blocked=!0,e.retryAt=t+2,this.items.unshift(e),this._remember({op:"HOLD",seq:e.seq,type:e.type,label:e.label,now:t})}remove(e){let t=this.items.indexOf(e);t>=0&&this.items.splice(t,1)}clear(){this.items.length=0}_remember(e){this.history.push(e),this.history.length>160&&this.history.splice(0,this.history.length-160)}snapshot(e=10){return this.items.slice(-e).map(t=>({seq:t.seq,type:t.type,label:t.label,blocked:!!t.blocked,readyAt:t.retryAt||t.readyAt||0}))}};var yc=["\u52A8\u529B\u7164","\u7CBE\u7164","\u65E0\u70DF\u7164","\u6C14\u80A5\u7164"],_c={\u52A8\u529B\u7164:"\u52A8\u529B\u7164",\u7535\u7164:"\u52A8\u529B\u7164",\u6DF7\u7164:"\u52A8\u529B\u7164",thermal:"\u52A8\u529B\u7164",\u7CBE\u7164:"\u7CBE\u7164",\u6D17\u7CBE\u7164:"\u7CBE\u7164",coking:"\u7CBE\u7164",\u65E0\u70DF\u7164:"\u65E0\u70DF\u7164",\u767D\u7164:"\u65E0\u70DF\u7164",anthracite:"\u65E0\u70DF\u7164",\u6C14\u80A5\u7164:"\u6C14\u80A5\u7164",\u6C14\u7164:"\u6C14\u80A5\u7164"};function bs(s){if(s==null||s==="")return"\u52A8\u529B\u7164";let e=String(s).trim();return _c[e]||_c[e.toLowerCase()]||null}function Va(s){return String(s??"").trim()}function Ga(s,e){let t=[],n=[],i=Array.isArray(s)?{ships:s}:s;if(!i||typeof i!="object")return{ok:!1,errors:["\u8D26\u5355\u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61\u6216\u6570\u7EC4"],warnings:n,bill:null};let r={title:String(i.title||i.name||"\u672A\u547D\u540D\u4F5C\u4E1A\u8D26\u5355").trim().slice(0,60),date:String(i.date||"").trim(),ships:[],trucks:[],trains:[],source:String(i.source||"\u7528\u6237\u8D26\u5355")},a=new Set,o=f=>a.has(f)?!1:(a.add(f),!0),l=(f,d)=>{let g=_n(f);if(g==null)return t.push(`${d}: \u65F6\u95F4\u683C\u5F0F\u5E94\u4E3A HH:MM \u6216 HH:MM:SS\uFF08\u6536\u5230 ${JSON.stringify(f)}\uFF09`),null;let _=g;return e!=null&&_<e-.5&&(_=e+2,n.push(`${d}: ${f} \u65E9\u4E8E\u5F53\u524D\u65F6\u949F\uFF0C\u6309\u7ACB\u5373\u5230\u573A\u5904\u7406\uFF08\u5982\u9700\u6B21\u65E5\u8BF7\u4F7F\u7528\u540E\u7EED\u65F6\u6BB5\uFF09`)),_};return(Array.isArray(i.ships)?i.ships:i.vessel?[i.vessel]:[]).forEach((f,d)=>{if(!f||typeof f!="object"){t.push(`ships[${d}] \u4E0D\u662F\u5BF9\u8C61`);return}let g=Va(f.id)||`SHIP-${String(d+1).padStart(2,"0")}`;o(g)||t.push(`\u8239\u8236\u7F16\u53F7\u91CD\u590D: ${g}`);let _=Number(f.tons??f.demandTons??f.amount??f.load);_>0||t.push(`\u8239\u8236 ${g}: \u88C5\u7164\u91CF tons \u5FC5\u987B\u5927\u4E8E 0`);let m=bs(f.coalType??f.coal??f.cargo);m||t.push(`\u8239\u8236 ${g}: \u4E0D\u652F\u6301\u7684\u7164\u79CD ${JSON.stringify(f.coalType??f.coal??f.cargo)}`);let p=f.arrive??f.arrival??f.eta,x=l(p,`\u8239\u8236 ${g} \u5230\u573A\u65F6\u95F4`);x!=null&&r.ships.push({id:g,name:String(f.name||f.shipName||g).trim(),alias:String(f.alias||"").trim(),arrive:x,arriveText:p,tons:_,coalType:m,berth:String(f.berth||"auto").trim(),deadline:f.deadline||null,priority:Number(f.priority)||0,tag:f.tag||""})}),(Array.isArray(i.trucks)?i.trucks:[]).forEach((f,d)=>{if(!f||typeof f!="object"){t.push(`trucks[${d}] \u4E0D\u662F\u5BF9\u8C61`);return}let g=Va(f.id)||`TRK-${String(d+1).padStart(2,"0")}`;o(g)||t.push(`\u8F66\u8F86\u7F16\u53F7\u91CD\u590D: ${g}`);let _=Number(f.tons??f.loadTons??f.payload??35);_>0||t.push(`\u8F66\u8F86 ${g}: \u8F7D\u7164\u91CF tons \u5FC5\u987B\u5927\u4E8E 0`);let m=bs(f.coalType??f.coal);m||t.push(`\u8F66\u8F86 ${g}: \u4E0D\u652F\u6301\u7684\u7164\u79CD ${JSON.stringify(f.coalType??f.coal)}`);let p=f.arrive??f.arrival??f.eta,x=l(p,`\u8F66\u8F86 ${g} \u5230\u573A\u65F6\u95F4`);x!=null&&r.trucks.push({id:g,plate:String(f.plate||f.name||`\u82CFC\xB7${g}`).trim(),arrive:x,arriveText:p,tons:_,coalType:m,target:String(f.target||f.yard||f.destination||"auto").trim(),tag:f.tag||""})}),(Array.isArray(i.trains)?i.trains:[]).forEach((f,d)=>{if(!f||typeof f!="object"){t.push(`trains[${d}] \u4E0D\u662F\u5BF9\u8C61`);return}let g=Va(f.id)||`TRN-${String(d+1).padStart(2,"0")}`;o(g)||t.push(`\u5217\u8F66\u7F16\u53F7\u91CD\u590D: ${g}`);let _=Number(f.tons??f.unloadTons??f.amount??1e3);_>0||t.push(`\u5217\u8F66 ${g}: \u5378\u7164\u91CF tons \u5FC5\u987B\u5927\u4E8E 0`);let m=bs(f.coalType??f.coal);m||t.push(`\u5217\u8F66 ${g}: \u4E0D\u652F\u6301\u7684\u7164\u79CD ${JSON.stringify(f.coalType??f.coal)}`);let p=f.arrive??f.arrival??f.eta,x=l(p,`\u5217\u8F66 ${g} \u5230\u573A\u65F6\u95F4`);x!=null&&r.trains.push({id:g,name:String(f.name||`XZ \u8D27\u8FD0 ${g}`).trim(),arrive:x,arriveText:p,tons:_,coalType:m,target:String(f.target||f.yard||"auto").trim(),tag:f.tag||""})}),!r.ships.length&&!r.trucks.length&&!r.trains.length&&t.push("\u8D26\u5355\u4E2D\u6CA1\u6709 ships / trucks / trains \u4EFB\u4F55\u4E00\u9879"),{ok:t.length===0,errors:t,warnings:n,bill:r}}function Wa(s,e){let t;try{t=JSON.parse(s)}catch(n){return{ok:!1,errors:[`JSON \u89E3\u6790\u5931\u8D25\uFF1A${n.message}`],warnings:[],bill:null}}return Ga(t,e)}var xc="07:56:00",rr="08:00:00",vc={title:"\u65E9\u73ED\u5728\u6E2F\u9884\u7F6E\u4F5C\u4E1A\uFF08\u7CFB\u7EDF\uFF09",source:"\u7CFB\u7EDF\u9884\u7F6E",ships:[{id:"SHIP-01",name:"\u82CF\u5F90\u8D27 1028",alias:"1\u53F7\u8239",arrive:"07:56:55",tons:1500,coalType:"\u52A8\u529B\u7164",berth:"B5"},{id:"SHIP-02",name:"\u82CF\u5F90\u8D27 1166",alias:"2\u53F7\u8239",arrive:"07:57:15",tons:1200,coalType:"\u7CBE\u7164",berth:"B6"},{id:"SHIP-03",name:"\u82CF\u5F90\u8D27 1208",alias:"3\u53F7\u8239",arrive:"07:57:35",tons:900,coalType:"\u52A8\u529B\u7164",berth:"B8"},{id:"SHIP-04",name:"\u82CF\u5F90\u8D27 1316",alias:"4\u53F7\u8239",arrive:"07:57:55",tons:1100,coalType:"\u6C14\u80A5\u7164",berth:"B7"},{id:"SHIP-05",name:"\u82CF\u5F90\u8D27 0668",alias:"5\u53F7\u8239",arrive:"07:58:15",tons:800,coalType:"\u65E0\u70DF\u7164",berth:"B9"}],trucks:[{id:"TRK-01",plate:"\u82CFC\xB7A668",arrive:"07:57:10",tons:35,coalType:"\u52A8\u529B\u7164"},{id:"TRK-02",plate:"\u82CFC\xB7B236",arrive:"07:57:35",tons:35,coalType:"\u7CBE\u7164"},{id:"TRK-03",plate:"\u82CFC\xB7C901",arrive:"07:57:55",tons:35,coalType:"\u52A8\u529B\u7164"},{id:"TRK-04",plate:"\u82CFC\xB7D315",arrive:"07:58:15",tons:35,coalType:"\u6C14\u80A5\u7164"},{id:"TRK-05",plate:"\u82CFC\xB7E720",arrive:"07:58:35",tons:35,coalType:"\u65E0\u70DF\u7164"},{id:"TRK-06",plate:"\u82CFC\xB7F118",arrive:"07:58:55",tons:35,coalType:"\u52A8\u529B\u7164"},{id:"TRK-07",plate:"\u82CFC\xB7G512",arrive:"07:59:15",tons:35,coalType:"\u7CBE\u7164"},{id:"TRK-08",plate:"\u82CFC\xB7H803",arrive:"07:59:35",tons:35,coalType:"\u52A8\u529B\u7164"}],trains:[{id:"TRN-01",arrive:"07:58:30",tons:1200,coalType:"\u7CBE\u7164",target:"Y4"}]},bc={title:"08:00 \u540E\u7EED\u4F5C\u4E1A\uFF08\u7CFB\u7EDF\u9884\u7F6E\uFF09",source:"\u7CFB\u7EDF\u9884\u7F6E",ships:[{id:"SHIP-06",name:"\u82CF\u5F90\u8D27 1377",alias:"6\u53F7\u8239",arrive:"08:01:10",tons:1e3,coalType:"\u52A8\u529B\u7164",berth:"B4"},{id:"SHIP-07",name:"\u90B3\u5DDE\u8D27 2066",alias:"7\u53F7\u8239",arrive:"08:02:20",tons:800,coalType:"\u7CBE\u7164",berth:"B3"}],trucks:[{id:"TRK-09",plate:"\u82CFC\xB7J206",arrive:"08:00:15",tons:35,coalType:"\u52A8\u529B\u7164"},{id:"TRK-10",plate:"\u82CFC\xB7K517",arrive:"08:00:35",tons:35,coalType:"\u7CBE\u7164"},{id:"TRK-11",plate:"\u82CFC\xB7L882",arrive:"08:00:55",tons:35,coalType:"\u6C14\u80A5\u7164"},{id:"TRK-12",plate:"\u82CFC\xB7M035",arrive:"08:01:25",tons:35,coalType:"\u52A8\u529B\u7164"},{id:"TRK-13",plate:"\u82CFC\xB7N641",arrive:"08:02:05",tons:35,coalType:"\u65E0\u70DF\u7164"},{id:"TRK-14",plate:"\u82CFC\xB7P904",arrive:"08:03:10",tons:35,coalType:"\u52A8\u529B\u7164"}],trains:[{id:"TRN-02",arrive:"08:04:00",tons:1e3,coalType:"\u52A8\u529B\u7164",target:"Y7"}]},Pd={title:"\u4E34\u65F6\u8FFD\u52A0\u4F5C\u4E1A",source:"\u7528\u6237\u8D26\u5355",ships:[{id:"SHIP-08",name:"\u82CF\u5F90\u8D27 1518",alias:"8\u53F7\u8239",arrive:"08:02:40",tons:1e3,coalType:"\u52A8\u529B\u7164"}],trucks:[{id:"TRK-15",plate:"\u82CFC\xB7Q318",arrive:"08:01:05",tons:35,coalType:"\u52A8\u529B\u7164"},{id:"TRK-16",plate:"\u82CFC\xB7R772",arrive:"08:01:50",tons:35,coalType:"\u7CBE\u7164"},{id:"TRK-17",plate:"\u82CFC\xB7S640",arrive:"08:02:30",tons:35,coalType:"\u6C14\u80A5\u7164"}],trains:[]},Sc=JSON.stringify(Pd,null,2),Id={title:"12\u670823\u65E5 \u591C\u95F4\u8865\u91CF\u8BA1\u5212\uFF08\u6F14\u793A\u865A\u6784\uFF09",source:"\u8C03\u5EA6\u4E2D\u5FC3\xB7AI \u5168\u6743\u8C03\u5EA6\u6F14\u793A",ships:[{id:"SHIP-21",name:"\u82CF\u5F90\u8D27 2108",alias:"9\u53F7\u8239",arrive:"08:03:10",tons:1200,coalType:"\u52A8\u529B\u7164"},{id:"SHIP-22",name:"\u82CF\u5F90\u8D27 2116",alias:"10\u53F7\u8239",arrive:"08:04:20",tons:900,coalType:"\u7CBE\u7164"},{id:"SHIP-23",name:"\u90B3\u5DDE\u8D27 2126",alias:"11\u53F7\u8239",arrive:"08:06:00",tons:800,coalType:"\u6C14\u80A5\u7164"}],trucks:[{id:"TRK-31",plate:"\u82CFC\xB7X101",arrive:"08:03:30",tons:35,coalType:"\u52A8\u529B\u7164"},{id:"TRK-32",plate:"\u82CFC\xB7X102",arrive:"08:04:00",tons:35,coalType:"\u7CBE\u7164"},{id:"TRK-33",plate:"\u82CFC\xB7X103",arrive:"08:04:40",tons:35,coalType:"\u7CBE\u7164"},{id:"TRK-34",plate:"\u82CFC\xB7X104",arrive:"08:05:20",tons:35,coalType:"\u6C14\u80A5\u7164"},{id:"TRK-35",plate:"\u82CFC\xB7X105",arrive:"08:06:40",tons:35,coalType:"\u65E0\u70DF\u7164"},{id:"TRK-36",plate:"\u82CFC\xB7X106",arrive:"08:07:20",tons:35,coalType:"\u52A8\u529B\u7164"}],trains:[{id:"TRN-03",arrive:"08:05:40",tons:1e3,coalType:"\u7CBE\u7164"},{id:"TRN-04",arrive:"08:09:30",tons:1200,coalType:"\u52A8\u529B\u7164"}]},Mc=JSON.stringify(Id,null,2),Tc=["\u628A Y3 \u7684\u7164\u7ED9 2 \u53F7\u8239","3\u53F7\u8239\u665A\u5230 5 \u5206\u949F","\u6682\u505C 1 \u53F7\u8239\u88C5\u8239","\u6062\u590D 1 \u53F7\u8239\u88C5\u8239","\u518D\u52A0\u4E00\u8F86\u8F66\uFF0C08:01:30 \u5230\uFF0C35 \u5428\u52A8\u529B\u7164"];var Ct={SHIP_SPEED:5.5,TRUCK_SPEED:11.5,TRUCK_BAY_SPEED:4,TRAIN_SPEED:10.5,TRAIN_UNLOAD:30,WORKER_SPEED:3.2,LOADER_TRAVEL:2.6,LOAD_RATE:20,TRUCK_UNLOAD_TIME:5,LOADER_HOME_DWELL:4},cx=Math.PI*2,Ci=[647.5,1460],wc=[657.5,1460],Pi=1038,Ld=-11,Nd=-88,Dd=525,Ud=[{id:"Y1",coalType:"\u52A8\u529B\u7164",stock:9200,line:0,stacker:0},{id:"Y2",coalType:"\u52A8\u529B\u7164",stock:7600,line:1,stacker:0},{id:"Y3",coalType:"\u7CBE\u7164",stock:5200,line:2,stacker:1},{id:"Y4",coalType:"\u7CBE\u7164",stock:6600,line:3,stacker:1},{id:"Y5",coalType:"\u52A8\u529B\u7164",stock:8600,line:0,stacker:2},{id:"Y6",coalType:"\u6C14\u80A5\u7164",stock:5400,line:1,stacker:2},{id:"Y7",coalType:"\u52A8\u529B\u7164",stock:7200,line:2,stacker:3},{id:"Y8",coalType:"\u65E0\u70DF\u7164",stock:4900,line:3,stacker:3},{id:"Y9",coalType:"\u52A8\u529B\u7164",stock:8100,line:0,stacker:4},{id:"Y10",coalType:"\u6C14\u80A5\u7164",stock:5600,line:1,stacker:4}],ar={scheduled:"\u5F85\u5230\u573A",holding:"\u7B49\u5F85\u8C03\u5EA6",to_hopper:"\u9A76\u5411\u53D7\u7164\u5751",queued:"\u53D7\u7164\u5751\u6392\u961F",to_bay:"\u9A76\u5165\u5378\u7164\u4F4D",unloading:"\u5378\u7164\u4E2D",outbound:"\u51FA\u573A",done:"\u5DF2\u5B8C\u6210",to_anchor:"\u9A76\u5411\u951A\u6CCA\u533A",waiting:"\u951A\u5730\u5F85\u6CCA",inbound_berth:"\u8FDB\u6E2F\u9760\u6CCA",berthed:"\u9760\u6CCA\u5F85\u88C5",loading:"\u88C5\u8239\u4E2D",loaded:"\u88C5\u8239\u5B8C\u6210",departing:"\u79BB\u6E2F",departed:"\u5DF2\u79BB\u6E2F",inbound:"\u8FDB\u6E2F",exiting:"\u51FA\u573A"};function Od(s){return s.loaders.map(e=>({id:e.id,zones:e.zones.slice(),homeX:e.home_x,x:e.home_x,railV:e.rail_v,y:e.y,state:"idle",shipId:null,targetX:e.home_x,manualYaw:0,manualBoom:0,paused:!1,dwell:0}))}function kd(s){return s.stackers.map(e=>({id:e.id,yards:e.yards.slice(),homeX:e.home_x,x:e.home_x,v:e.v,y:e.y,targetX:e.home_x,active:!1,paused:!1,manualYaw:0,manualBoom:0}))}function Bd(s){return[{id:"W-DISP",name:"\u8C03\u5EA6\u5458 \u5468\u5DE5",role:"\u8C03\u5EA6",roleKey:"dispatch",home:[1002.5,906]},{id:"W-WEIGH",name:"\u5730\u78C5\u5458 \u674E\u5DE5",role:"\u53F8\u78C5",roleKey:"weigh",home:[643.4,1153.4]},{id:"W-TALLY-1",name:"\u7406\u8D27\u5458 \u5F20\u5DE5",role:"\u7406\u8D27",roleKey:"tally",home:[392,49]},{id:"W-TALLY-2",name:"\u7406\u8D27\u5458 \u5218\u5DE5",role:"\u7406\u8D27",roleKey:"tally",home:[392,49]},{id:"W-SAFETY",name:"\u5B89\u5168\u5458 \u738B\u5DE5",role:"\u5B89\u5168",roleKey:"safety",home:[690,1152]},{id:"W-YARD",name:"\u5806\u573A\u5DE1\u68C0 \u8D75\u5DE5",role:"\u5DE1\u68C0",roleKey:"yard",home:[392,49]},{id:"W-RAIL",name:"\u94C1\u8DEF\u503C\u5B88 \u5B59\u5DE5",role:"\u94C1\u8DEF",roleKey:"rail",home:[572,786]}].map(t=>({...t,u:t.home[0],v:t.home[1],heading:t.roleKey==="dispatch"?Math.PI*.5:0,visible:!0,status:"idle",assigned:null,path:null,pathCum:null,pathLen:0,pathDist:0,walking:!1}))}function Rc(s){return[s-2.3,45.5]}function Cc(s){return[s,56.5]}function Fd(s){let e=Rc(s);return cn([Ci,[Ci[0],1141.5],[Pi+2.5,1141.5],[Pi+2.5,36.4],[e[0],36.4],e],4,3)}function zd(s){return cn([Rc(s),[s,50.5],Cc(s)],2,2)}function Hd(s){return cn([Cc(s),[s+2.3,50.5],[s+2.3,31.6],[Pi-2.5,31.6],[Pi-2.5,1138.5],[wc[0],1138.5],[wc[0],1460]],4,3)}function Xa(s,e){let t=s==="W"?[[-180,-88],[e-140,-88],[e-100,-60],[e-55,-27],[e-18,-11],[e,-11]]:[[1230,-88],[e+140,-88],[e+100,-60],[e+55,-27],[e+18,-11],[e,-11]];return cn(t,26,4)}function Vd(s,e){return s==="W"?[e-140,-88]:[e+140,-88]}function Ec(s,e,t,n){let i=s==="W"?[[t,n],[e-100,-60],[e-55,-27],[e-18,-11],[e,-11]]:[[t,n],[e+100,-60],[e+55,-27],[e+18,-11],[e,-11]];return cn(i,22,4)}function Gd(s,e){let t=s==="W"?[[e,-11],[e+18,-11],[e+55,-27],[e+100,-60],[e+140,-88],[1300,-88]]:[[e,-11],[e-18,-11],[e-55,-27],[e-100,-60],[e-140,-88],[-320,-88]];return cn(t,26,4)}function Ac(s){return s==="W"?[-180,-88]:[1230,-88]}function yn(s,e){s.path=e;let t=vs(e);s.pathCum=t.cum,s.pathLen=t.length,s.pathDist=0,e.length&&(s.u=e[0][0],s.v=e[0][1],s.heading=e.length>1?Math.atan2(e[1][1]-e[0][1],e[1][0]-e[0][0]):s.heading||0)}function Ss(s,e,t){if(!s.path||s.pathDist>=s.pathLen||s.paused)return!1;s.pathDist=Math.min(s.pathLen,s.pathDist+e*t);let n=gc(s.path,s.pathCum,s.pathDist);return s.u=n.u,s.v=n.v,s.heading=n.heading,n.done}function or(s,e,t){let n=e;for(let i of s.slice().sort((r,a)=>r.start-a.start))if(!(i.end<=n+1e-6)){if(n+t<=i.start+1e-6)break;n=Math.max(n,i.end)}return n}var lr=class{constructor(e,t={}){if(!e)throw new Error("PortSim requires the parsed world.json config");this.world=e,this.berthX=Object.fromEntries(e.berths.map(n=>[n.id,n.x])),this.berthLoader={};for(let n of e.loaders)for(let i of n.zones)this.berthLoader[i]=n.id;this.loaderById=Object.fromEntries(e.loaders.map(n=>[n.id,n])),this.hopperLineX=Object.fromEntries(e.hoppers.map(n=>[n.id,n.line_x])),this.lineHopper=Object.fromEntries(e.hoppers.map((n,i)=>[i,n.id])),this.autoWarmup=t.demo!==!1,this.reset({demo:this.autoWarmup})}reset({demo:e=!0}={}){this.now=e?_n(xc):_n(rr),this.startClock=e?_n(rr):this.now,this.simulationClock=ln(this.now,0,86399),this.ships=[],this.shipById=new Map,this.trucks=[],this.truckById=new Map,this.trains=[],this.trainById=new Map,this.workers=Bd(this.world),this.loaders=Od(this.world),this.stackerStates=kd(this.world),this.gantries=this.world.gantries.map(t=>({id:t.id,x:t.home_x,v:t.v,y:t.y||.175,state:"auto"})),this.yards=Ud.map(t=>({...t,reserved:0,received:0,shipped:0,initial:t.stock})),this.yardById=new Map(this.yards.map(t=>[t.id,t])),this.hoppers=this.world.hoppers.map(t=>({id:t.id,lineX:t.line_x,laneX:t.lane_x,v:t.v,stack:[],pending:0,currentTruckId:null,cooldown:0,activeSince:null,totalUnloaded:0})),this.hopperById=new Map(this.hoppers.map(t=>[t.id,t])),this.reservations={berths:Object.fromEntries(this.world.berths.map(t=>[t.id,[]])),loaders:Object.fromEntries(this.world.loaders.map(t=>[t.id,[]]))},this.bills=[],this.logs=[],this.taskStack=new sr,this.counters={lots:0,tasksDone:0,plans:0,coaliLoaded:0},this.taskSeq=0,this.lastStackSignature="",this.log("system",`${Qe(this.now,!1)} \u8FD0\u8425\u4E2D\u67A2\u542F\u52A8\uFF0C\u89C4\u5219\u5F15\u64CE\u5728\u7EBF\uFF08${e?"\u65E9\u73ED\u9884\u7F6E\u573A\u666F":"\u7A7A\u767D\u573A\u666F"}\uFF09`),e&&(this.submitBill(vc,{silent:!1}),this.warmup(_n(rr)),this.submitBill(bc,{silent:!1}))}warmup(e){let n=0;for(;this.now<e-1e-6&&n<1e5;)this.tick(Math.min(.25,e-this.now),!0),n++;this.now=Math.max(this.now,e),this.logs.length>130&&this.logs.splice(0,this.logs.length-130)}log(e,t,n=null){let i={t:this.now,clock:Qe(this.now,!1),kind:e,message:t,meta:n};return this.logs.push(i),this.logs.length>260&&this.logs.splice(0,this.logs.length-260),i}nextAlias(){let e=0;for(let t of this.ships){let n=/^(\d+)号船$/.exec(t.alias||"");n&&(e=Math.max(e,Number(n[1])))}return`${e+1}\u53F7\u8239`}_sideForBerth(e){return e<Dd?"W":"E"}_shipTransitDirect(e,t){let n=Xa(e,t);return vs(n).length/Ct.SHIP_SPEED}_planShip(e){let n=e.demand/Ct.LOAD_RATE+30,i=/^B[1-9]$/.test(e.requestedBerth||"")?e.requestedBerth:null,r=i?[i]:this.world.berths.map(c=>c.id),a=null;for(let c of r){let h=this.berthX[c],u=this._sideForBerth(h),f=this._shipTransitDirect(u,h),d=e.arrive+f+2.5,g=this.berthLoader[c],_=d;for(let m=0;m<5;m++){let p=or(this.reservations.berths[c],_,n),x=or(this.reservations.loaders[g],p,n);if(x===p)break;_=x}_=Math.max(or(this.reservations.berths[c],_,n),or(this.reservations.loaders[g],_,n)),(!a||_<a.start-1e-6||Math.abs(_-a.start)<1e-6&&r.indexOf(c)<r.indexOf(a.berth))&&(a={berth:c,loader:g,start:_,end:_+n,side:u,transit:f,dockEarliest:d})}if(!a)return null;let o={shipId:e.id,start:a.start,end:a.end,berth:a.berth,loader:a.loader,duration:n};this.reservations.berths[a.berth].push({...o});let l={...o};return this.reservations.loaders[a.loader].push(l),this.reservations.berths[a.berth][this.reservations.berths[a.berth].length-1]._ref=l,e.reservation=o,e.plannedBerth=a.berth,e.plannedLoader=a.loader,e.plannedStart=a.start,e.plannedEnd=a.end,e.side=a.side,e.transitDirect=a.transit,e.reservedDuration=n,a}_availableYards(e){return this.yards.filter(t=>t.coalType===e).map(t=>({yard:t,available:Math.max(0,t.stock-t.reserved)})).filter(t=>t.available>.01).sort((t,n)=>n.available-t.available)}_shipRemainingDemand(e){let t=e.cargoStack.reduce((n,i)=>n+i.tons,0);return Math.max(0,e.demand-e.loadedTons-t)}_allocateCargo(e,t){let n=t,i=[];for(let{yard:r,available:a}of this._availableYards(e.coalType)){if(n<=.005)break;let o=Math.min(n,a);if(o<=.005)continue;let l={id:`LOT-${++this.counters.lots}`,yardId:r.id,tons:o,coalType:e.coalType};r.reserved+=o,e.cargoStack.push(l),i.push({yardId:r.id,tons:o}),n-=o}return{lots:i,missing:n}}_ensureCargo(e){let t=this._shipRemainingDemand(e);if(t<=.01)return 0;let n=this._allocateCargo(e,t);return n.lots.length&&this.log("stack",`\u8D27\u5806\u6808 PUSH ${n.lots.map(i=>`${i.yardId} ${pt(i.tons)}t`).join(" + ")} \u2192 ${e.alias} ${e.name}`),t-n.missing}_planTruck(e){let t=/^Y\d{1,2}$/i.test(e.target||"")?e.target.toUpperCase():null,n=t?this.yardById.get(t):null,i=this.yards.filter(a=>a.coalType===e.coalType);if(!n||n.coalType!==e.coalType){let a=e.target&&!/^auto$/i.test(e.target)&&!/^y\d+$/i.test(e.target)?this.resolveShip(e.target):null;if(a){let o=a.cargoStack.filter(l=>l.coalType===e.coalType&&l.tons>0).sort((l,c)=>c.tons-l.tons);o.length&&(n=this.yardById.get(o[0].yardId))}if(!n){let o=i.map(l=>{let c=0;for(let h of this.ships)if(!(h.status==="departed"||h.status==="cancelled"))for(let u of h.cargoStack)u.yardId===l.id&&(c+=u.tons);return{y:l,score:c*1e3+(l.stock-l.reserved)}}).sort((l,c)=>c.score-l.score);n=o.length?o[0].y:i[0]}}if(!n)return{yard:null,hopper:null};let r=this.lineHopper[n.line];return{yard:n,hopper:r}}_planTrain(e){let t=null;if(/^Y\d{1,2}$/i.test(e.target||"")){let n=this.yardById.get(e.target.toUpperCase());n&&n.coalType===e.coalType&&(t=n)}return t||(t=this.yards.filter(i=>i.coalType===e.coalType).sort((i,r)=>r.stock-r.reserved-(i.stock-i.reserved))[0]||null),t}_newShip(e,t){return{kind:"ship",id:e.id,name:e.name,alias:e.alias||this.nextAlias(),arrive:e.arrive,arriveText:e.arriveText,demand:e.tons,requestedBerth:e.berth||"auto",loadedTons:0,coalType:e.coalType,status:"scheduled",visible:!1,u:-180,v:Nd,heading:0,plannedBerth:null,plannedLoader:null,plannedStart:0,plannedEnd:0,berth:null,loaderId:null,cargoStack:[],path:null,pathCum:null,pathLen:0,pathDist:0,paused:!1,side:"W",spawnQueued:!1,approachQueued:!1,waitAnchor:null,loadedAt:null,departAt:null,sourceBill:t.title,tag:e.tag||"",reservation:null}}_newTruck(e,t){return{kind:"truck",id:e.id,plate:e.plate,arrive:e.arrive,arriveText:e.arriveText,tons:e.tons,coalType:e.coalType,target:e.target,targetSpec:e.target,status:"scheduled",visible:!1,u:Ci[0],v:Ci[1],heading:-Math.PI/2,plannedYard:null,hopperId:null,laneX:null,loaded:!0,unloadProgress:0,tipperAngle:0,path:null,pathCum:null,pathLen:0,pathDist:0,paused:!1,spawnQueued:!1,sourceBill:t.title,tag:e.tag||"",unloadStartedAt:null}}_newTrain(e,t){return{kind:"train",id:e.id,name:e.name,arrive:e.arrive,arriveText:e.arriveText,tons:e.tons,coalType:e.coalType,target:e.target,targetSpec:e.target,status:"scheduled",visible:!1,u:-700,v:this.world.rail.use_track_v,heading:0,plannedYard:null,unloadProgress:0,unloadedTons:0,path:null,pathCum:null,pathLen:0,pathDist:0,paused:!1,spawnQueued:!1,sourceBill:t.title,tag:e.tag||"",unloadStartedAt:null,departPendingAt:null,exitQueued:!1,outbound:!1}}submitBill(e,t={}){let n=e&&e.__normalized?{ok:!0,errors:[],warnings:[],bill:e}:Ga(e,this.now);if(!n.ok)return{ok:!1,errors:n.errors,warnings:n.warnings||[],plan:null};let i=n.bill,r=[],a=n.warnings.slice(),o=new Set([...this.ships.map(f=>f.id),...this.trucks.map(f=>f.id),...this.trains.map(f=>f.id)]),l=[],c=[],h=[];for(let f of i.ships)o.has(f.id)?r.push(`\u7F16\u53F7\u5DF2\u5B58\u5728: ${f.id}`):o.add(f.id);for(let f of i.trucks)o.has(f.id)?r.push(`\u7F16\u53F7\u5DF2\u5B58\u5728: ${f.id}`):o.add(f.id);for(let f of i.trains)o.has(f.id)?r.push(`\u7F16\u53F7\u5DF2\u5B58\u5728: ${f.id}`):o.add(f.id);if(r.length)return{ok:!1,errors:r,warnings:a,plan:null};let u={ships:[],trucks:[],trains:[]};for(let f of i.ships){let d=this._newShip(f,i),g=this._planShip(d);d.alias||(d.alias=this.nextAlias());let _=this._allocateCargo(d,d.demand);_.missing>.5&&a.push(`\u8239\u8236 ${d.name}: \u5339\u914D\u7164\u79CD\u5E93\u5B58\u4E0D\u8DB3\uFF0C\u7F3A\u53E3 ${pt(_.missing)} \u5428\uFF0C\u5C06\u5728\u8F66\u8F86\u8865\u5145\u540E\u52A8\u6001\u8865\u91CF`),this.ships.push(d),this.shipById.set(d.id,d),l.push(d),u.ships.push({id:d.id,name:d.name,alias:d.alias,arriveClock:Qe(d.arrive),berth:g?g.berth:"\u5F85\u5B9A",loader:g?g.loader:"\u5F85\u5B9A",startClock:Qe(d.plannedStart),endClock:Qe(d.plannedEnd),tons:d.demand,coalType:d.coalType,lots:_.lots}),g&&this.log("plan",`\u6392\u7A0B \u8239\u8236 ${d.alias} ${d.name} \u2192 ${g.berth} \u6CCA\u4F4D / ${g.loader} \u88C5\u8239\u673A\uFF0C\u9884\u8BA1 ${Qe(d.plannedStart,!1)} \u9760\u6CCA`)}for(let f of i.trucks){let d=this._newTruck(f,i),{yard:g,hopper:_}=this._planTruck(d);d.plannedYard=g?g.id:null,d.hopperId=_,d.laneX=_?this.world.hoppers.find(m=>m.id===_).lane_x:null,this.trucks.push(d),this.truckById.set(d.id,d),c.push(d),u.trucks.push({id:d.id,plate:d.plate,arriveClock:Qe(d.arrive),tons:d.tons,coalType:d.coalType,yard:d.plannedYard,hopper:d.hopperId})}for(let f of i.trains){let d=this._newTrain(f,i),g=this._planTrain(d);d.plannedYard=g?g.id:null,this.trains.push(d),this.trainById.set(d.id,d),h.push(d),u.trains.push({id:d.id,arriveClock:Qe(d.arrive),tons:d.tons,coalType:d.coalType,yard:d.plannedYard})}return this.counters.plans++,this.bills.push({title:i.title,source:i.source,submittedAt:this.now,summary:u}),t.silent||this.log("plan",`\u6536\u5230\u8D26\u5355\u300C${i.title}\u300D\uFF1A\u8239 ${l.length} \u8258 / \u8F66 ${c.length} \u8F86 / \u5217\u8F66 ${h.length} \u5217\uFF0C\u5DF2\u5B8C\u6210\u81EA\u52A8\u6392\u7A0B`),{ok:!0,errors:[],warnings:a,plan:u}}pushTask(e,t,n,i={}){let r={type:e,actorId:t,label:n,readyAt:i.readyAt??this.now,...i};return this.taskStack.push(r,this.now),this.log("stack",`\u4F5C\u4E1A\u6808 PUSH [${e}] ${n}`),r}_drainStack(){let e=this.taskStack.items.length+4;for(;this.taskStack.items.length&&e-- >0;){let t=this.taskStack.pop();if((t.retryAt!=null?t.retryAt:t.readyAt||0)>this.now+1e-6){this.taskStack.items.unshift(t);break}this._handleTask(t)===!1?this.taskStack.requeueBottom(t,this.now):this.counters.tasksDone++}}_handleTask(e){switch(e.type){case"dispatch_ship":{let t=this.shipById.get(e.actorId);return!t||t.status!=="scheduled"||!t.plannedBerth||this._startShipDispatch(t),!0}case"ship_approach":{let t=this.shipById.get(e.actorId);if(!t||t.status!=="waiting")return t&&(t.approachQueued=!1),!0;if(!this._berthFree(t.plannedBerth,t))return!1;t.approachQueued=!1;let n=Ec(t.side,this.berthX[t.plannedBerth],t.u,t.v);return yn(t,n),t.status="inbound_berth",t.visible=!0,this.log("ship",`${t.alias} ${t.name} \u79BB\u5F00\u951A\u5730\uFF0C\u9A76\u5411 ${t.plannedBerth} \u6CCA\u4F4D`),!0}case"dispatch_truck":{let t=this.truckById.get(e.actorId);if(!t||t.status!=="holding")return!0;let n=this.hopperById.get(t.hopperId);return n?(n.currentTruckId?1:0)+n.stack.length+n.pending>=2?!1:(n.pending++,t.status="to_hopper",yn(t,Fd(t.laneX)),t.visible=!0,this.log("truck",`\u8F66\u8F86 ${t.plate} \u8FDB\u573A \u2192 ${t.hopperId} \u53D7\u7164\u5751\uFF08${t.plannedYard} ${t.coalType}\uFF09`),!0):!0}case"dispatch_train":{let t=this.trainById.get(e.actorId);return!t||t.status!=="holding"?!0:this.trains.some(i=>i!==t&&["inbound","unloading","exiting"].includes(i.status))?!1:(t.status="inbound",t.visible=!0,yn(t,cn([[-700,this.world.rail.use_track_v],[this.world.rail.train_stop_center_x,this.world.rail.use_track_v]],1,1)),this.log("train",`\u5217\u8F66 ${t.id} \u8FDB\u6E2F\uFF0C\u9A76\u5411\u7FFB\u8F66\u673A\u623F`),!0)}default:return!0}}_berthOccupant(e,t=null){return this.ships.find(n=>n!==t&&n.berth===e&&["berthed","loading","loaded"].includes(n.status))}_berthFree(e,t=null){return!this._berthOccupant(e,t)}_startShipDispatch(e){let t=this.berthX[e.plannedBerth],n=this._sideForBerth(t);e.side=n;let i=Ac(n),r=vs(Xa(n,t)).length/Ct.SHIP_SPEED;if(!this._berthFree(e.plannedBerth,e)||this.now+r+3<e.plannedStart){let o=Vd(n,t),l=cn([i,o],24,3);yn(e,l),e.waitAnchor=o,e.status="to_anchor",e.visible=!0,e.heading=n==="W"?0:Math.PI,this.log("ship",`${e.alias} ${e.name} \u62B5\u8FBE\u6CB3\u53E3\uFF0C\u56E0\u6CCA\u4F4D/\u88C5\u8239\u673A\u8BA1\u5212\u987A\u5EF6\uFF0C\u5148\u9A76\u5F80\u951A\u6CCA\u533A`)}else yn(e,Xa(n,t)),e.status="inbound_berth",e.visible=!0,this.log("ship",`${e.alias} ${e.name} \u8FDB\u6E2F\uFF0C\u9A76\u5411 ${e.plannedBerth} \u6CCA\u4F4D\uFF08${e.plannedLoader} \u88C5\u8239\u673A\uFF09`)}_spawnDue(){for(let e of this.ships)if(e.status==="scheduled"&&e.arrive<=this.now&&!e.spawnQueued){e.spawnQueued=!0,e.visible=!0,e.side=this._sideForBerth(this.berthX[e.plannedBerth]);let t=Ac(e.side);e.u=t[0],e.v=t[1],e.heading=e.side==="W"?0:Math.PI,this.pushTask("dispatch_ship",e.id,`${e.alias} ${e.name} \u8FDB\u6E2F\u8C03\u5EA6`)}for(let e of this.trucks)e.status==="scheduled"&&e.arrive<=this.now&&!e.spawnQueued&&(e.spawnQueued=!0,e.status="holding",e.visible=!1,e.u=Ci[0],e.v=Ci[1],e.heading=-Math.PI/2,this.pushTask("dispatch_truck",e.id,`${e.plate} \u8FDB\u573A\u8C03\u5EA6`));for(let e of this.trains)e.status==="scheduled"&&e.arrive<=this.now&&!e.spawnQueued&&(e.spawnQueued=!0,e.status="holding",e.visible=!0,e.u=-700,e.v=this.world.rail.use_track_v,this.pushTask("dispatch_train",e.id,`${e.id} \u8FDB\u6E2F\u8C03\u5EA6`))}tick(e,t=!1){e>0&&(e=Math.min(e,2),this.now+=e,this._moveActors(e),this._spawnDue(),this._drainStack(),this._processHoppers(e),this._updateLoaders(e),this._updateShipLoading(e),this._updateTrains(e),this._updateShipDepartures(),this._queueWaitingApproaches(),this._updateStackers(e),this._maintainWorkerAssignments(),this._drainStack())}_moveActors(e){for(let t of this.ships)if(["inbound_berth","to_anchor","departing"].includes(t.status)&&t.path){if(t.holdUntil&&this.now<t.holdUntil)continue;Ss(t,Ct.SHIP_SPEED,e)&&this._onShipMoveDone(t)}for(let t of this.trucks)if(["to_hopper","to_bay","outbound"].includes(t.status)&&t.path){let n=t.status==="to_bay"?Ct.TRUCK_BAY_SPEED:Ct.TRUCK_SPEED;Ss(t,n,e)&&this._onTruckMoveDone(t)}for(let t of this.trains)["inbound","exiting"].includes(t.status)&&t.path&&Ss(t,Ct.TRAIN_SPEED,e)&&this._onTrainMoveDone(t);for(let t of this.workers)t.status==="walking"&&t.path&&Ss(t,Ct.WORKER_SPEED,e)&&(t.path=null,t.status="idle",t.walking=!1)}_onShipMoveDone(e){e.path=null,e.status==="inbound_berth"?(e.status="berthed",e.berth=e.plannedBerth,e.loaderId=e.plannedLoader,e.u=this.berthX[e.plannedBerth],e.v=Ld,this.log("ship",`${e.alias} ${e.name} \u9760\u59A5 ${e.plannedBerth} \u6CCA\u4F4D\uFF0C\u7B49\u5F85 ${e.plannedLoader} \u88C5\u8239\u673A`)):e.status==="to_anchor"?(e.status="waiting",this.log("ship",`${e.alias} ${e.name} \u5728\u951A\u5730\u5F85\u6CCA\uFF0C\u7B49\u5F85\u6CCA\u4F4D\u4E0E\u88C5\u8239\u673A\u7A97\u53E3`)):e.status==="departing"&&(e.status="departed",e.visible=!1,e.berth=null,e.loaderId=null,this.log("ship",`${e.alias} ${e.name} \u79BB\u6E2F\u5B8C\u6210\uFF0C\u822A\u884C\u51FA\u6E2F`))}_onTruckMoveDone(e){if(e.path=null,e.status==="to_hopper"){e.status="queued";let t=this.hopperById.get(e.hopperId);t.pending=Math.max(0,t.pending-1),t.stack.push(e.id),this.log("stack",`\u4F5C\u4E1A\u6808 PUSH ${e.plate} \u5230\u8FBE ${t.id} \u53D7\u7164\u5751\u6392\u961F\uFF08\u6808\u6DF1 ${t.stack.length+(t.currentTruckId?1:0)}\uFF09`)}else e.status==="to_bay"?(e.status="unloading",e.unloadProgress=0,e.unloadStartedAt=this.now,this.log("truck",`${e.plate} \u9A76\u5165\u5378\u7164\u4F4D\uFF0C\u5F00\u59CB\u4E3E\u5347\u5378\u7164`)):e.status==="outbound"&&(e.status="done",e.visible=!1,e.tipperAngle=0,this.log("truck",`${e.plate} \u51FA\u573A\u5B8C\u6210`))}_onTrainMoveDone(e){e.path=null,e.status==="inbound"?(e.status="unloading",e.unloadProgress=0,e.unloadedTons=0,e.unloadStartedAt=this.now,e.departPendingAt=null,this.log("train",`\u5217\u8F66 ${e.id} \u505C\u59A5\u7FFB\u8F66\u673A\u623F\uFF0C\u5F00\u59CB\u81EA\u52A8\u7FFB\u5378\uFF08${pt(e.tons)} \u5428 ${e.coalType}\uFF09`)):e.status==="exiting"&&(e.status="done",e.visible=!1,this.log("train",`\u5217\u8F66 ${e.id} \u51FA\u573A\u5B8C\u6210`))}_processHoppers(e){for(let t of this.hoppers){if(t.cooldown=Math.max(0,t.cooldown-e),t.currentTruckId){let n=this.truckById.get(t.currentTruckId);if(n&&n.status==="unloading"){if(!n.paused&&(n.unloadProgress=ln(n.unloadProgress+e/Ct.TRUCK_UNLOAD_TIME,0,1),n.tipperAngle=n.unloadProgress<.16?n.unloadProgress/.16*.82:n.unloadProgress<.8?.82:(1-n.unloadProgress)/.2*.82,n.unloadProgress>=1)){n.unloadProgress=0,n.tipperAngle=0,n.loaded=!1,n.status="outbound";let i=this.yardById.get(n.plannedYard);i&&(i.stock+=n.tons,i.received+=n.tons),t.totalUnloaded+=n.tons,t.currentTruckId=null,t.cooldown=2.2,yn(n,Hd(n.laneX)),this.log("truck",`${n.plate} \u5378\u7164\u5B8C\u6210 +${pt(n.tons)}t \u2192 ${n.plannedYard}\uFF08${n.coalType}\uFF09\uFF0C\u9A76\u5411\u51FA\u573A\u53E3`)}}else n&&n.status==="done"&&(t.currentTruckId=null)}if(!t.currentTruckId&&t.stack.length&&t.cooldown<=1e-6){let n=t.stack.pop(),i=this.truckById.get(n);i&&i.status==="queued"&&(t.currentTruckId=n,i.status="to_bay",yn(i,zd(i.laneX)),this.log("stack",`\u4F5C\u4E1A\u6808 POP ${i.plate} \u81EA ${t.id} \u6392\u961F\u6808\u9876\u51FA\u6808\uFF0C\u9A76\u5165\u5378\u7164\u4F4D`))}}}_updateLoaders(e){for(let t of this.loaders){if(t.state==="idle"&&!t.paused){let n=this.ships.filter(i=>i.status==="berthed"&&i.plannedLoader===t.id&&i.berth===i.plannedBerth).sort((i,r)=>i.plannedStart-r.plannedStart);if(n.length){let i=n[0];t.shipId=i.id,t.state="to_ship",t.targetX=this.berthX[i.plannedBerth],i.loaderId=t.id,this.log("equip",`${t.id} \u88C5\u8239\u673A\u53D7\u4EE4 \u2192 ${i.plannedBerth} \u6CCA\u4F4D\uFF08${i.alias} ${i.name}\uFF09`)}}if(t.shipId){let n=this.shipById.get(t.shipId);if(!n||!["berthed","loading"].includes(n.status)||n.berth!==n.plannedBerth){t.state==="loading"&&n&&n.status,t.shipId=null,t.state="idle",t.targetX=t.homeX;continue}}if(!t.paused)if(t.state==="to_ship"){let n=this.shipById.get(t.shipId),i=n?this.berthX[n.plannedBerth]:t.homeX,r=i-t.x,a=Ct.LOADER_TRAVEL*e;if(Math.abs(r)<=a+.01){t.x=i;let o=this.shipById.get(t.shipId);o&&o.status==="berthed"&&(o.status="loading",o.loadingStartedAt=this.now,t.state="loading",this.log("ship",`${o.alias} ${o.name} \u5F00\u59CB\u88C5\u8239\uFF08${t.id} \u88C5\u8239\u673A\u5230\u4F4D\uFF0C\u8BA1\u5212 ${pt(o.demand)} \u5428\uFF09`))}else t.x+=Math.sign(r)*a;t.targetX=i}else t.state==="idle"&&(t.x+=ln(t.homeX-t.x,-Ct.LOADER_TRAVEL*e,Ct.LOADER_TRAVEL*e),t.targetX=t.homeX)}}_consumeCargo(e,t){let n=t,i=0;for(;n>1e-6&&e.cargoStack.length;){let r=e.cargoStack[e.cargoStack.length-1],a=this.yardById.get(r.yardId);if(a&&this.stackerStates[a.stacker]?.paused)break;let o=Math.min(r.tons,n);if(o<=1e-9)break;r.tons-=o,n-=o,i+=o,e.loadedTons+=o;let l=this.yardById.get(r.yardId);l&&(l.stock=Math.max(0,l.stock-o),l.reserved=Math.max(0,l.reserved-o),l.shipped+=o),r.tons<=.01&&(e.cargoStack.pop(),this.log("stack",`\u8D27\u5806\u6808 POP ${r.yardId} ${pt(r.tons+o)}t \u2192 ${e.alias} ${e.name}\uFF08\u5B8C\u6210\u8BE5\u6279\u6B21\u88C5\u8239\uFF09`))}return i}_updateShipLoading(e){for(let t of this.loaders){if(t.state!=="loading"||t.paused)continue;let n=this.shipById.get(t.shipId);if(!n||n.status!=="loading"||n.paused||n.pauseUntil&&this.now<n.pauseUntil)continue;let i=n.demand-n.loadedTons;if(i<=.01){this._completeShipLoading(n,t);continue}let r=n.cargoStack.reduce((l,c)=>l+c.tons,0);if(r<i-.01){let l=this._ensureCargo(n)}if(r=n.cargoStack.reduce((l,c)=>l+c.tons,0),r<=.01){n.waitingMaterial||(n.waitingMaterial=!0,this.log("warn",`${n.alias} ${n.name} \u5F85\u6599\uFF1A${n.coalType} \u5806\u573A\u5E93\u5B58\u544A\u7F44\uFF0C\u7B49\u5F85\u8F66\u8F86/\u5217\u8F66\u8865\u7164`));continue}n.waitingMaterial=!1;let a=Math.min(Ct.LOAD_RATE*e,i),o=this._consumeCargo(n,a);n.loadedTons>=n.demand-.02&&this._completeShipLoading(n,t)}}_completeShipLoading(e,t){e.loadedTons=e.demand,e.status="loaded",e.loadedAt=this.now,e.departAt=this.now+8,e.loaderId=null,t.state="idle",t.shipId=null,t.targetX=t.homeX;for(let n of e.cargoStack){let i=this.yardById.get(n.yardId);i&&(i.reserved=Math.max(0,i.reserved-n.tons))}e.cargoStack=[],this.log("ship",`${e.alias} ${e.name} \u88C5\u8239\u5B8C\u6210 ${pt(e.demand)} \u5428\uFF0C${t.id} \u88C5\u8239\u673A\u5F52\u4F4D`)}_updateTrains(e){for(let t of this.trains)if(t.status==="unloading"&&!t.paused)if(t.unloadedTons<t.tons){let n=Math.min(Ct.TRAIN_UNLOAD*e,t.tons-t.unloadedTons);if(t.unloadedTons+=n,t.unloadProgress=ln(t.unloadedTons/t.tons,0,1),t.unloadedTons>=t.tons-.01){t.unloadedTons=t.tons,t.unloadProgress=1;let i=this.yardById.get(t.plannedYard);i&&(i.stock+=t.tons,i.received+=t.tons),t.departPendingAt=this.now+2.5,this.log("train",`\u5217\u8F66 ${t.id} \u7FFB\u5378\u5B8C\u6210 +${pt(t.tons)}t \u2192 ${t.plannedYard}\uFF08${t.coalType}\uFF09`)}}else t.departPendingAt!=null&&this.now>=t.departPendingAt&&(t.status="exiting",t.unloadProgress=0,t.visible=!0,yn(t,cn([[this.world.rail.train_stop_center_x,this.world.rail.use_track_v],[1500,this.world.rail.use_track_v]],1,1)),this.log("train",`\u5217\u8F66 ${t.id} \u5378\u8F66\u5B8C\u6BD5\uFF0C\u9A76\u79BB\u7FFB\u8F66\u673A\u623F`))}_updateShipDepartures(){for(let e of this.ships)if(e.status==="loaded"&&e.departAt!=null&&this.now>=e.departAt){let t=this.berthX[e.plannedBerth];e.status="departing",e.berth=null,e.loaderId=null,e.visible=!0,yn(e,Gd(e.side,t)),e.pathStart=[t,-11],e.heading=e.side==="W"?0:Math.PI,this.log("ship",`${e.alias} ${e.name} \u88C5\u8239\u5B8C\u6BD5\u79BB\u6CCA\u51FA\u6E2F`)}}_queueWaitingApproaches(){for(let e of this.ships){if(e.status!=="waiting"||e.approachQueued)continue;let t=this.berthX[e.plannedBerth],n=e.side||this._sideForBerth(t),i=Ec(n,t,e.u,e.v),r=vs(i).length/Ct.SHIP_SPEED;this.now+r+1.5>=e.plannedStart&&(e.approachQueued=!0,this.pushTask("ship_approach",e.id,`${e.alias} ${e.name} \u8D77\u951A\u9760\u6CCA`))}}transferFor(e){let t=this.shipById.get(e.shipId),n=t?.cargoStack.at(-1),i=n&&this.yardById.get(n.yardId),r=i&&this.stackerStates[i.stacker],a=e.paused||t?.paused||t?.pauseUntil>this.now,o=e.state==="loading"&&t?.status==="loading",l=o&&r?.paused,c=!!(o&&!a&&!l&&i&&!t.waitingMaterial);return{shipId:t?.id,berth:t?.berth,yard:i?.id,line:i&&this.world.lines[i.line]?.id,stacker:r?.id,running:c,stopped:!!(a||l),label:a?"\u6682\u505C":l?r.id+" \u6682\u505C":c?"\u88C5\u8239\u4E2D":o?"\u5F85\u6599":e.state==="to_ship"?"\u5BF9\u4F4D\u4E2D":"\u5F85\u547D"}}_updateStackers(e){let t=this.loaders.map(n=>this.transferFor(n));for(let n of this.stackerStates){let i=t.find(c=>c.running&&c.stacker===n.id),r=c=>!c.paused&&c.status==="unloading"&&n.yards.includes(c.plannedYard),a=this.trucks.find(r)||this.trains.find(r);n.activeYard=i?.yard||a?.plannedYard||null,n.active=!!(n.activeYard&&!n.paused),n.operation=n.paused?"\u6682\u505C":i?"\u53D6\u6599\u4E2D":a?"\u5806\u6599\u4E2D":"\u5F85\u547D";let o=this.yardById.get(n.activeYard),l=o&&this.world.yard.pile_blocks_u[o.line];n.targetX=l?(l[0]+l[1])/2:n.homeX,n.paused||(n.x+=ln(n.targetX-n.x,-1.1*e,1.1*e))}}_workerRoute(e,t,n,i){let r=e.u,a=e.v,o;return i==="short"?o=[[r,a],[t,n]]:i==="gate"&&a>500?o=[[r,a],[r,1140],[Pi,1140],[Pi,34],[t,34],[t,n]]:o=[[r,a],[r,34],[t,34],[t,n]],cn(o,3,2)}_assignWorker(e,t,n,i,r="quay"){if(this.workers.some(l=>l.assigned===t))return null;let a=this.workers.find(l=>l.roleKey===e&&!l.assigned);if(!a)return null;a.assigned=t;let o=this._workerRoute(a,n,i,r);return yn(a,o),a.pathLen<.4?(a.path=null,a.status="idle",a.walking=!1,a.u=n,a.v=i):(a.status="walking",a.walking=!0),a}_maintainWorkerAssignments(){for(let e of this.workers){if(!e.assigned)continue;let t=e.assigned,n=!1;if(t.startsWith("ship:")){let i=this.shipById.get(t.slice(5));n=!!(i&&i.status==="loading")}else if(t.startsWith("hopper:")){let i=this.hopperById.get(t.slice(7));n=!!(i&&(i.currentTruckId||i.stack.length||i.pending))}else if(t==="weigh")n=this.trucks.some(i=>["holding","to_hopper","queued","to_bay","unloading"].includes(i.status));else if(t.startsWith("train:")){let i=this.trainById.get(t.slice(6));n=!!(i&&i.status==="unloading")}n||(e.assigned=null)}for(let e of this.ships){if(e.status!=="loading")continue;let t=`ship:${e.id}`,n=this.berthX[e.plannedBerth];this._assignWorker("tally",t,n+5,20.5,"quay")}for(let e of this.hoppers){if(!(e.currentTruckId||e.stack.length||e.pending))continue;let t=e.laneX-4.6;this._assignWorker("safety",`hopper:${e.id}`,t,47.5,"gate"),this._assignWorker("yard",`hopper:${e.id}`,t+8,49,"quay")}this.trucks.some(e=>["holding","to_hopper","queued","to_bay","unloading"].includes(e.status))&&this._assignWorker("weigh","weigh",643.4,1153.4,"short");for(let e of this.trains)e.status==="unloading"&&this._assignWorker("rail",`train:${e.id}`,532,786,"short")}_updateWorkers(e){for(let t of this.workers)t.status==="walking"&&t.path&&Ss(t,Ct.WORKER_SPEED,e)&&(t.path=null,t.status="idle",t.walking=!1)}resolveShip(e){if(e==null)return null;let t=String(e).trim();if(!t)return null;let n=t.toLowerCase(),i=this.ships.filter(o=>!["departed","cancelled"].includes(o.status)),r=i.find(o=>o.id.toLowerCase()===n);if(r||(r=i.find(o=>o.alias===t||o.name===t||o.name.toLowerCase()===n),r))return r;let a=/^(\d+)\s*号?船?$/.exec(t);if(a){let o=`${a[1]}\u53F7\u8239`;if(r=i.find(l=>l.alias===o),r||(r=this.ships.find(l=>l.alias===o||l.id===`SHIP-${String(a[1]).padStart(2,"0")}`),r))return r}return/^\d+$/.test(t)&&(r=i.find(o=>o.alias===`${t}\u53F7\u8239`),r)||(r=i.find(o=>o.name.includes(t)),r)?r:this.ships.find(o=>o.id.toLowerCase()===n)||null}resolveTruck(e){if(e==null)return null;let t=String(e).trim(),n=t.toLowerCase();return this.trucks.find(i=>i.id.toLowerCase()===n||i.plate===t||i.plate.toLowerCase()===n)||null}resolveYard(e){if(e==null)return null;let t=/Y\s*(\d{1,2})/i.exec(String(e));return t&&this.yardById.get(`Y${Number(t[1])}`)||null}_shiftReservations(e,t){if(!e.reservation)return;let n=e.reservation;for(let i of["berths","loaders"]){let r=i==="berths"?n.berth:n.loader,a=this.reservations[i][r];if(a)for(let o=a.length-1;o>=0;o--)a[o].shipId===e.id&&a.splice(o,1)}n.start+=t,n.end+=t,this.reservations.berths[n.berth].push({...n}),this.reservations.loaders[n.loader].push({...n})}_releaseShipCargo(e){for(let t of e.cargoStack){let n=this.yardById.get(t.yardId);n&&(n.reserved=Math.max(0,n.reserved-t.tons))}e.cargoStack=[]}_removeReservation(e){if(!e.reservation)return;let t=e.reservation;for(let n of["berths","loaders"]){let i=n==="berths"?t.berth:t.loader,r=this.reservations[n][i];if(r)for(let a=r.length-1;a>=0;a--)r[a].shipId===e.id&&r.splice(a,1)}}reassignCoal(e,t,n){let i=this.resolveYard(e),r=this.resolveShip(t);if(!i)return{ok:!1,message:`\u672A\u627E\u5230\u5806\u573A ${e}`};if(!r)return{ok:!1,message:`\u672A\u627E\u5230\u8239\u8236 ${t}`};if(["departed","loaded","departing","cancelled"].includes(r.status))return{ok:!1,message:`${r.alias} \u5F53\u524D\u72B6\u6001\u4E3A\u300C${ar[r.status]||r.status}\u300D\uFF0C\u65E0\u6CD5\u6539\u914D\u672A\u88C5\u7164\u70AD`};let a=this.ships.filter(K=>K!==r&&!["departed","cancelled"].includes(K.status)),o=Math.max(0,i.stock-i.reserved),l=[];for(let K of a)for(let L of K.cargoStack)L.yardId===i.id&&L.tons>.01&&l.push({ship:K,lot:L});let c=l.reduce((K,L)=>K+L.lot.tons,0),h=o+c;if(h<=.01)return{ok:!1,message:`${i.id} \u7684${i.coalType}\u5E93\u5B58\u5DF2\u5168\u90E8\u88AB\u5360\u7528\uFF0C\u6682\u65E0\u53EF\u8C03\u62E8\u7164\u91CF`};let u=r.cargoStack.reduce((K,L)=>K+L.tons,0),f=Math.max(0,r.demand-r.loadedTons-u),d=r.cargoStack.reduce((K,L)=>K+(L.yardId===i.id?0:L.tons),0),g=f+d;if(g<=.01)return{ok:!1,message:`${r.alias} \u7684\u8D27\u91CF\u5DF2\u5168\u90E8\u7531 ${i.id} \u8986\u76D6\uFF0C\u4E14\u9700\u6C42\u5DF2\u6392\u6EE1\uFF0C\u65E0\u9700\u91CD\u590D\u6539\u914D`};let _=n!=null&&Number(n)>0?Number(n):h,m=Math.min(_,h,g);if(m<=.01)return{ok:!1,message:`${i.id} \u53EF\u7528\u7164\u91CF\u4E0D\u8DB3\u6216 ${r.alias} \u9700\u6C42\u4F59\u91CF\u4E0D\u8DB3`};let p=Math.min(m,f),x=m-p,y=Math.min(m,o),M=m-y,I=M,R=[];for(let K=l.length-1;K>=0&&I>.01;K--){let{ship:L,lot:U}=l[K];if(!L.cargoStack.includes(U))continue;let W=Math.min(U.tons,I);if(U.tons-=W,U.tons<=.01){let Z=L.cargoStack.indexOf(U);Z>=0&&L.cargoStack.splice(Z,1)}R.includes(L)||R.push(L),I-=W}M=M-I;let A=y+M;if(A<=.01)return{ok:!1,message:`${i.id} \u6CA1\u6709\u53EF\u8C03\u62E8\u7684\u7164\u91CF`};y>.01&&(i.reserved+=y),r.cargoStack.push({id:`LOT-${++this.counters.lots}`,yardId:i.id,tons:A,coalType:i.coalType});let O=x,S=[];for(let K=r.cargoStack.length-1;K>=0&&O>.01;K--){let L=r.cargoStack[K];if(L.yardId===i.id)continue;let U=Math.min(L.tons,O);L.tons-=U,L.tons<=.01&&r.cargoStack.splice(K,1),S.push({yardId:L.yardId,coalType:L.coalType,tons:U}),O-=U}let E=M,z=0;for(let K of S){let L=0;E>.01&&R.length&&(L=Math.min(K.tons,E),R[z%R.length].cargoStack.push({id:`LOT-${++this.counters.lots}`,yardId:K.yardId,tons:L,coalType:K.coalType}),E-=L,z++);let U=K.tons-L;if(U>.01){let W=this.yardById.get(K.yardId);W&&(W.reserved=Math.max(0,W.reserved-U))}}let q=`${i.id} \u7684 ${pt(A)} \u5428${i.coalType}\u6539\u914D\u7ED9 ${r.alias} ${r.name}\uFF08\u5E93\u5B58\u5212\u62E8 ${pt(y)}t\uFF0C\u5176\u4ED6\u8239\u8C03\u62E8 ${pt(M)}t\uFF0C\u7F6E\u6362\u539F\u8BA1\u5212\u7164 ${pt(x)}t\uFF09`;return this.log("ai",`\u4EBA\u5DE5/AI \u5E72\u9884\uFF1A${q}`),{ok:!0,message:q,moved:A,swapped:x,target:r.alias}}_uniqueTruckPlate(){return`\u82CFC\xB7AI${String(Math.floor(Math.random()*900)+100)}`}addTruckAction(e){let t=e.coalType||"\u52A8\u529B\u7164",n=new Set(this.trucks.map(c=>c.id)),i=this.trucks.length+1,r=e.id;if(!r)do r=`TRK-A${String(i).padStart(2,"0")}`,i++;while(n.has(r));if(n.has(r)||this.ships.some(c=>c.id===r)||this.trains.some(c=>c.id===r))return{ok:!1,message:`\u7F16\u53F7\u5DF2\u5B58\u5728: ${r}`};let a;if(typeof e.arrive=="string"){let c=_n(e.arrive);if(c==null)return{ok:!1,message:`\u5230\u573A\u65F6\u95F4\u683C\u5F0F\u9519\u8BEF: ${e.arrive}`};a=c<this.now-.5?this.now+2:c}else typeof e.arrive=="number"?a=this.now+Math.max(0,e.arrive):a=this.now+5;let o={title:"\u667A\u80FD\u52A0\u8F66",source:"AI/\u4EBA\u5DE5",trucks:[{id:r,plate:e.plate||this._uniqueTruckPlate(),arrive:Qe(a),tons:Number(e.tons)>0?Number(e.tons):35,coalType:t,target:e.target||"auto"}]},l=this.submitBill(o,{silent:!1});return l.ok?{ok:!0,message:`\u5DF2\u8FFD\u52A0\u8F66\u8F86 ${o.trucks[0].plate}\uFF0C\u9884\u8BA1 ${Qe(a,!1)} \u5230\u573A\uFF0C${pt(o.trucks[0].tons)} \u5428${t}`,plan:l.plan}:{ok:!1,message:l.errors.join("\uFF1B")}}applyAction(e,t={}){if(!e||typeof e!="object")return{ok:!1,message:"\u65E0\u6548\u52A8\u4F5C"};let n=String(e.type||"").trim();switch(n){case"reassign_coal":return this.reassignCoal(e.yard,e.ship,e.tons);case"delay_ship":case"advance_ship":{let i=this.resolveShip(e.ship??e.shipId);if(!i)return{ok:!1,message:`\u672A\u627E\u5230\u8239\u8236 ${e.ship??e.shipId}`};let r=n==="delay_ship"?1:-1,a=Number(e.seconds||0)+Number(e.minutes||0)*60;if(!(a>0))return{ok:!1,message:"\u5EF6\u8FDF/\u63D0\u524D\u65F6\u95F4\u5FC5\u987B\u5927\u4E8E 0"};let o=r*a;if(i.status==="scheduled"){i.arrive=Math.max(this.now+1,i.arrive+o);let l=Math.max(this.now+i.transitDirect+2.5,i.plannedStart+o);return this._shiftReservations(i,l-i.plannedStart),i.plannedEnd+=l-i.plannedStart,i.plannedStart=l,this.log("ai",`\u5E72\u9884\uFF1A${i.alias} ${i.name} ${r>0?"\u63A8\u8FDF":"\u63D0\u524D"} ${pt(a/60,1)} \u5206\u949F\uFF0C\u9884\u8BA1 ${Qe(i.arrive,!1)} \u5230\u573A`),{ok:!0,message:`${i.alias} \u5DF2${r>0?"\u63A8\u8FDF":"\u63D0\u524D"} ${pt(a/60,1)} \u5206\u949F\uFF0C\u9884\u8BA1 ${Qe(i.arrive,!1)} \u5230\u573A`}}return["to_anchor","waiting","inbound_berth","berthed"].includes(i.status)?(r>0?(i.holdUntil=Math.max(i.holdUntil||0,this.now+a),i.status==="waiting"&&(i.plannedStart+=a)):(i.holdUntil=Math.max(this.now,(i.holdUntil||this.now)-a),i.status==="waiting"&&(i.plannedStart=Math.max(this.now+1,i.plannedStart-a)),i.approachQueued=i.approachQueued&&i.status==="waiting"),this.log("ai",`\u5E72\u9884\uFF1A${i.alias} ${i.name} ${r>0?"\u4F5C\u4E1A\u987A\u5EF6":"\u4F5C\u4E1A\u63D0\u524D"} ${pt(a/60,1)} \u5206\u949F`),{ok:!0,message:`${i.alias} \u73B0\u573A\u4F5C\u4E1A\u5DF2${r>0?"\u987A\u5EF6":"\u63D0\u524D"} ${pt(a/60,1)} \u5206\u949F`}):["loading","loaded"].includes(i.status)?(r>0?(i.pauseUntil=Math.max(i.pauseUntil||0,this.now+a),i.status==="loaded"&&(i.departAt+=a)):(i.pauseUntil=Math.max(this.now,(i.pauseUntil||this.now)-a),i.status==="loaded"&&(i.departAt=Math.max(this.now,i.departAt-a))),this.log("ai",`\u5E72\u9884\uFF1A${i.alias} ${i.name} \u88C5\u8239/\u79BB\u6CCA\u8BA1\u5212${r>0?"\u987A\u5EF6":"\u63D0\u524D"} ${pt(a/60,1)} \u5206\u949F`),{ok:!0,message:`${i.alias} \u4F5C\u4E1A\u5DF2${r>0?"\u987A\u5EF6":"\u63D0\u524D"} ${pt(a/60,1)} \u5206\u949F`}):{ok:!1,message:`${i.alias} \u5F53\u524D\u72B6\u6001\u65E0\u6CD5\u8C03\u6574\u5230\u573A\u65F6\u95F4`}}case"cancel_ship":{let i=this.resolveShip(e.ship??e.shipId);return i?["berthed","loading","loaded","departing"].includes(i.status)?{ok:!1,message:`${i.alias} \u5DF2\u5728\u6E2F\u4F5C\u4E1A\uFF0C\u4E0D\u80FD\u76F4\u63A5\u53D6\u6D88\uFF1B\u53EF\u5148\u6682\u505C\u88C5\u8239\u6216\u8C03\u6574\u8BA1\u5212`}:(i.status="cancelled",i.visible=!1,i.path=null,this._releaseShipCargo(i),this._removeReservation(i),this.log("ai",`\u5E72\u9884\uFF1A\u53D6\u6D88\u8239\u8236 ${i.alias} ${i.name} \u7684\u4F5C\u4E1A\u8BA1\u5212`),{ok:!0,message:`\u5DF2\u53D6\u6D88 ${i.alias} ${i.name} \u7684\u4F5C\u4E1A\u8BA1\u5212`}):{ok:!1,message:`\u672A\u627E\u5230\u8239\u8236 ${e.ship??e.shipId}`}}case"pause_ship":{let i=this.resolveShip(e.ship??e.shipId);return i?(i.paused=!0,this.log("ai",`\u4EBA\u5DE5\u5E72\u9884\uFF1A\u6682\u505C ${i.alias} ${i.name} \u88C5\u8239/\u822A\u884C`),{ok:!0,message:`\u5DF2\u6682\u505C ${i.alias} \u4F5C\u4E1A`}):{ok:!1,message:`\u672A\u627E\u5230\u8239\u8236 ${e.ship??e.shipId}`}}case"resume_ship":{let i=this.resolveShip(e.ship??e.shipId);return i?(i.paused=!1,i.pauseUntil=0,i.holdUntil=0,this.log("ai",`\u4EBA\u5DE5\u5E72\u9884\uFF1A\u6062\u590D ${i.alias} ${i.name} \u4F5C\u4E1A`),{ok:!0,message:`\u5DF2\u6062\u590D ${i.alias} \u4F5C\u4E1A`}):{ok:!1,message:`\u672A\u627E\u5230\u8239\u8236 ${e.ship??e.shipId}`}}case"add_truck":return this.addTruckAction(e);case"assign_yard":return{ok:!1,message:"\u6682\u4E0D\u652F\u6301\u76F4\u63A5\u6539\u6D3E\u5806\u573A\uFF0C\u53EF\u4F7F\u7528 reassign_coal \u8C03\u6574\u7164\u6E90"};case"note":{let i=String(e.text||e.message||"").slice(0,200);return i?(this.log("ai",`AI \u5EFA\u8BAE\uFF1A${i}`),{ok:!0,message:i}):{ok:!1,message:"\u5907\u6CE8\u4E3A\u7A7A"}}default:return{ok:!1,message:`\u672A\u77E5\u52A8\u4F5C\u7C7B\u578B: ${n}`}}}applyActions(e,t="AI"){let n=[];if(!Array.isArray(e))return n;for(let i of e)try{n.push({action:i,...this.applyAction(i)})}catch(r){n.push({action:i,ok:!1,message:String(r?.message||r)})}return n}setPaused(e,t){let n=this.shipById.get(e)||this.truckById.get(e)||this.trainById.get(e)||this.loaders.find(i=>i.id===e)||this.stackerStates.find(i=>i.id===e)||this.workers.find(i=>i.id===e);return n?(n.paused=!!t,t&&n.pauseUntil&&(n.pauseUntil=0),this._updateStackers(0),this.log("manual",`${t?"\u6682\u505C":"\u6062\u590D"} ${e}\uFF08\u4EBA\u5DE5\u5E72\u9884\uFF09`),!0):!1}setLoaderOverride(e,t={}){let n=this.loaders.find(i=>i.id===e);return n?(Number.isFinite(t.slew)&&(n.manualYaw=ln(Number(t.slew),-1.2,1.2)),Number.isFinite(t.boom)&&(n.manualBoom=ln(Number(t.boom),-.35,.45)),!0):!1}getKpis(){let e=this.ships.filter(u=>!["departed","cancelled"].includes(u.status)),t=this.ships.filter(u=>["berthed","loading","loaded","departing"].includes(u.status)),n=this.ships.filter(u=>["to_anchor","waiting","inbound_berth"].includes(u.status)),i=this.ships.filter(u=>u.status==="loading"),r=this.ships.reduce((u,f)=>u+f.loadedTons,0),a=this.yards.reduce((u,f)=>u+f.stock,0),o=this.trucks.filter(u=>["holding","to_hopper","queued","to_bay","unloading","outbound"].includes(u.status)),l=this.trucks.filter(u=>u.status==="done").length,c=this.trains.filter(u=>["inbound","unloading","exiting"].includes(u.status)),h=this.loaders.filter(u=>u.state!=="idle").length;return{shipsPlanned:e.length,shipsInPort:t.length,shipsInbound:n.length,shipsLoading:i.length,todayLoaded:r,stockTotal:a,trucksActive:o.length,trucksDone:l,trucksTotal:this.trucks.filter(u=>u.status!=="cancelled").length,activeTrain:c.length,loadersActive:h,stackDepth:this.taskStack.items.length,activeHoppers:this.hoppers.filter(u=>u.currentTruckId||u.stack.length||u.pending).length,loadingProgress:i.length?i.reduce((u,f)=>u+f.loadedTons/f.demand,0)/i.length:0}}getSnapshot(){let e=this.getKpis(),t=d=>Math.round(d*10)/10,n=this.ships.map(d=>({id:d.id,kind:"ship",name:d.name,alias:d.alias,coalType:d.coalType,demand:d.demand,loadedTons:t(d.loadedTons),progress:d.demand>0?ln(d.loadedTons/d.demand,0,1):0,status:d.status,statusLabel:ar[d.status]||d.status,arrive:d.arrive,arriveClock:Qe(d.arrive,!1),plannedStart:d.plannedStart,plannedStartClock:Qe(d.plannedStart,!1),plannedEndClock:Qe(d.plannedEnd,!1),plannedBerth:d.plannedBerth,plannedLoader:d.plannedLoader,berth:d.berth,loaderId:d.loaderId,waitingMaterial:!!d.waitingMaterial,paused:!!(d.paused||d.pauseUntil&&d.pauseUntil>this.now),visible:d.visible,u:d.u,v:d.v,heading:d.heading,eta:d.arrive,cargoStack:d.cargoStack.map(g=>({yardId:g.yardId,tons:t(g.tons),coalType:g.coalType})),sourceBill:d.sourceBill,tag:d.tag||""}));n.sort((d,g)=>{let _=x=>["departed","cancelled"].includes(x.status);if(_(d)!==_(g))return _(d)?1:-1;let m=d.status==="scheduled"?1:0,p=g.status==="scheduled"?1:0;return m!==p?m-p:d.plannedStart-g.plannedStart});let i=this.trucks.map(d=>({id:d.id,kind:"truck",plate:d.plate,coalType:d.coalType,tons:d.tons,status:d.status,statusLabel:ar[d.status]||d.status,arrive:d.arrive,arriveClock:Qe(d.arrive,!1),plannedYard:d.plannedYard,hopperId:d.hopperId,laneX:d.laneX,targetSpec:d.targetSpec,visible:d.visible,loaded:d.loaded,unloadProgress:d.unloadProgress,tipperAngle:d.tipperAngle,u:d.u,v:d.v,heading:d.heading,paused:!!d.paused,sourceBill:d.sourceBill,tag:d.tag||""})),r=this.trains.map(d=>({id:d.id,kind:"train",name:d.name,coalType:d.coalType,tons:d.tons,unloadedTons:t(d.unloadedTons),unloadProgress:d.unloadProgress,status:d.status,statusLabel:ar[d.status]||d.status,arriveClock:Qe(d.arrive,!1),plannedYard:d.plannedYard,visible:d.visible,u:d.u,v:d.v,heading:d.heading,paused:!!d.paused,sourceBill:d.sourceBill})),a=this.workers.map(d=>({id:d.id,name:d.name,role:d.role,roleKey:d.roleKey,status:d.status,assigned:d.assigned,u:d.u,v:d.v,heading:d.heading,visible:d.visible})),o=this.loaders.map(d=>({id:d.id,zones:d.zones,transfer:this.transferFor(d),x:d.x,state:d.state,shipId:d.shipId,targetX:d.targetX,homeX:d.homeX,manualYaw:d.manualYaw,manualBoom:d.manualBoom,paused:d.paused})),l=this.stackerStates.map(d=>({id:d.id,yards:d.yards,x:d.x,homeX:d.homeX,v:d.v,active:d.active,operation:d.operation,activeYard:d.activeYard,paused:d.paused,manualYaw:d.manualYaw,manualBoom:d.manualBoom})),c=this.gantries.map(d=>({...d})),h=this.yards.map(d=>({id:d.id,coalType:d.coalType,stock:d.stock,reserved:d.reserved,available:Math.max(0,d.stock-d.reserved),initial:d.initial,received:d.received,shipped:d.shipped,line:d.line,stacker:d.stacker,percent:ln(d.stock/Math.max(d.initial,1),0,1.4)})),u=this.hoppers.map(d=>({id:d.id,lineX:d.lineX,laneX:d.laneX,currentTruckId:d.currentTruckId,stack:d.stack.slice(),pending:d.pending,cooldown:d.cooldown,totalUnloaded:d.totalUnloaded})),f=this.logs.slice(-90).map(d=>({clock:d.clock,kind:d.kind,message:d.message,t:d.t}));return{time:this.now,clock:Qe(this.now),kpis:e,ships:n,trucks:i,trains:r,workers:a,loaders:o,stackers:l,gantries:c,yards:h,hoppers:u,stackItems:this.taskStack.snapshot(12),stackDepth:this.taskStack.items.length,stackHistory:this.taskStack.history.slice(-24).map(d=>({...d,clock:Qe(d.now,!1)})),logs:f,bills:this.bills.map(d=>({title:d.title,source:d.source,submittedClock:Qe(d.submittedAt,!1),summary:{ships:d.summary.ships.map(g=>({...g})),trucks:d.summary.trucks.map(g=>({...g})),trains:d.summary.trains.map(g=>({...g}))}}))}}aiContext(){let e=this.getSnapshot();return{clock:e.clock,rates:{loadRateTonnesPerSimSecond:Ct.LOAD_RATE,note:"\u65F6\u95F4\u4EE5\u4EFF\u771F\u65F6\u949F\u8BA1\uFF1B\u5EF6\u8FDF\u53C2\u6570\u4F7F\u7528 minutes\uFF08\u5206\u949F\uFF09"},kpis:e.kpis,ships:e.ships.filter(t=>!["departed","cancelled"].includes(t.status)).map(t=>({id:t.id,alias:t.alias,name:t.name,status:t.status,coalType:t.coalType,demandTons:t.demand,loadedTons:t.loadedTons,arrive:t.arriveClock,plannedStart:t.plannedStartClock,berth:t.plannedBerth,loader:t.plannedLoader,cargoLots:t.cargoStack,note:t.waitingMaterial?"\u5F85\u6599":void 0})),trucks:e.trucks.filter(t=>t.status!=="done").slice(0,30).map(t=>({id:t.id,plate:t.plate,status:t.status,coalType:t.coalType,tons:t.tons,arrive:t.arriveClock,yard:t.plannedYard,hopper:t.hopperId})),trains:e.trains.filter(t=>t.status!=="done").map(t=>({id:t.id,status:t.status,arrive:t.arriveClock,tons:t.tons,coalType:t.coalType,yard:t.plannedYard})),yards:e.yards.map(t=>({id:t.id,coalType:t.coalType,stockTons:t.stock,reservedTons:t.reserved,availableTons:t.available})),loaders:e.loaders,hopperQueues:e.hoppers.map(t=>({id:t.id,current:t.currentTruckId,stack:t.stack,pending:t.pending})),taskStack:e.stackItems,recentEvents:e.logs.slice(-18).map(t=>`${t.clock} ${t.message}`),allowedActions:['{type:"reassign_coal", yard:"Y3", ship:"2\u53F7\u8239", tons:300} \uFF08\u53EF\u7701\u7565 tons \u8868\u793A\u8BE5\u5806\u573A\u5168\u90E8\u53EF\u8C03\u7164\u70AD\uFF09','{type:"delay_ship", ship:"2\u53F7\u8239", minutes:5}','{type:"advance_ship", ship:"2\u53F7\u8239", minutes:2}','{type:"cancel_ship", ship:"7\u53F7\u8239"}','{type:"pause_ship", ship:"1\u53F7\u8239"}','{type:"resume_ship", ship:"1\u53F7\u8239"}','{type:"add_truck", arrive:"08:01:30", tons:35, coalType:"\u52A8\u529B\u7164"}','{type:"note", text:"\u5224\u65AD\u4F9D\u636E"}']}}};function $a(s){return String(s||"").replace(/\s+/g,"")}function Wd(s,e){let t=$a(e).toLowerCase(),n=s.ships.filter(o=>!["departed","cancelled"].includes(o.status)),i=[];for(let o of n){let l=[o.alias,o.id,o.name,$a(o.name)].filter(Boolean).map(h=>$a(h).toLowerCase()),c=!1;for(let h of l)if(h&&t.includes(h)){c=!0;break}c&&i.push({ship:o,score:o.name.length+(o.alias||"").length})}let r=/(\d+)\s*号船/.exec(e);if(r){let o=`${Number(r[1])}\u53F7\u8239`,l=n.find(c=>c.alias===o);l&&!i.some(c=>c.ship===l)&&i.push({ship:l,score:99})}i.sort((o,l)=>l.score-o.score);let a=[];for(let o of i)a.some(l=>l.ship===o.ship)||a.push(o);return a.map(o=>o.ship)}function Xd(s,e){let t=/Y\s*(\d{1,2})/i.exec(e);if(t||(t=/(\d{1,2})\s*号(?:堆场|场|煤堆|堆区|料场)/.exec(e)),!t)return null;let n=`Y${Number(t[1])}`;return s.yards.find(i=>i.id===n)||null}function Pc(s){let e=/(\d+(?:\.\d+)?)\s*(小时|h|分钟|分|min|秒|s)/i.exec(s);if(!e)return 5;let t=Number(e[1]),n=e[2].toLowerCase();return n.startsWith("\u5C0F\u65F6")||n==="h"?t*60:n.startsWith("\u79D2")||n==="s"?t/60:t}function $d(s,e){let t=yc.find(c=>e.includes(c)),n=bs(t||"\u52A8\u529B\u7164"),i=/(\d+(?:\.\d+)?)\s*吨/.exec(e),r=i?Number(i[1]):35,a=null,o=/(\d{1,2}:\d{2}(?::\d{2})?)/.exec(e);if(o){let c=_n(o[1]);c!=null&&(a=Qe(c<s.now-.5?s.now+2:c))}if(!a){let c=/(\d+(?:\.\d+)?)\s*分钟后/.exec(e);c&&(a=Qe(s.now+Number(c[1])*60))}a||(/现在|立刻|马上|立即/.test(e)?a=Qe(s.now+2):a=Qe(s.now+8));let l=/(苏[^，。,.;；\s]{1,10})/.exec(e);return{type:"add_truck",plate:l?l[1]:void 0,arrive:a,tons:r,coalType:n}}function Yd(s,e){let t=String(e||"").trim();if(!t)return{intent:"none",actions:[],reply:"\u8BF7\u8F93\u5165\u4E8B\u4EF6\u5185\u5BB9\uFF0C\u4F8B\u5982\uFF1A\u628A Y3 \u7684\u7164\u7ED9 2 \u53F7\u8239"};let n=Wd(s,t),i=Xd(s,t),r=n[0]||null,a=[],o=t.toLowerCase();if(/(加|增加|新增|追加|调|派).{0,6}(车|车辆|卡车|货车)|来(了)?一?辆?车/.test(t)&&/吨|煤|车/.test(t)){let c=$d(s,t);return a.push(c),{intent:"add_truck",actions:a,reply:`\u5DF2\u6536\u5230\u52A0\u8F66\u4E8B\u4EF6\uFF1A${c.tons} \u5428${c.coalType}\uFF0C${c.arrive} \u5230\u573A\u3002`}}let l=/(给|改给|调给|转给|运到|运给|改配|划给|送到|装到|调到|拉到)/.test(t);if(i&&r&&(l||/煤/.test(t))){let c=/(\d+(?:\.\d+)?)\s*吨/.exec(t),h=c?Number(c[1]):void 0;return a.push({type:"reassign_coal",yard:i.id,ship:r.alias||r.id,tons:h}),{intent:"reassign_coal",actions:a,reply:`\u6536\u5230\uFF1A\u628A ${i.id} \u7684${i.coalType}\u6539\u914D\u7ED9 ${r.alias} ${r.name}${h?`\uFF08${h} \u5428\uFF09`:""}\uFF0C\u6B63\u5728\u8C03\u6574\u8D27\u5806\u6808\u4E0E\u88C5\u8239\u8BA1\u5212\u3002`}}if(r&&l&&/(这些煤|这批煤|那批煤|这堆煤|煤)/.test(t)&&!i){let c=null;for(let h of s.ships)if(h!==r&&h.cargoStack&&h.cargoStack.length&&(c=s.yardById.get(h.cargoStack[h.cargoStack.length-1].yardId),c))break;if(c){let h=/(\d+(?:\.\d+)?)\s*吨/.exec(t);return a.push({type:"reassign_coal",yard:c.id,ship:r.alias||r.id,tons:h?Number(h[1]):void 0}),{intent:"reassign_coal",actions:a,reply:`\u672A\u6307\u660E\u5806\u573A\uFF0C\u6309\u5F53\u524D\u5728\u88C5/\u5F85\u88C5\u6279\u6B21\u63A8\u65AD\u4E3A ${c.id}\uFF0C\u6539\u914D\u7ED9 ${r.alias}\u3002`,inferredYard:c.id}}}if(r&&/(晚到|延误|推迟|顺延|晚点|迟到|delay)/i.test(t)){let c=Pc(t);return a.push({type:"delay_ship",ship:r.alias,minutes:c}),{intent:"delay_ship",actions:a,reply:`\u6536\u5230\uFF1A${r.alias} \u665A\u5230/\u987A\u5EF6\u7EA6 ${c} \u5206\u949F\uFF0C\u6B63\u5728\u66F4\u65B0\u5230\u573A\u4E0E\u6CCA\u4F4D\u8BA1\u5212\u3002`}}if(r&&/(提前|早到|加速到场|提前到|advance)/i.test(t)){let c=Pc(t);return a.push({type:"advance_ship",ship:r.alias,minutes:c}),{intent:"advance_ship",actions:a,reply:`\u6536\u5230\uFF1A${r.alias} \u63D0\u524D\u7EA6 ${c} \u5206\u949F\uFF0C\u6B63\u5728\u6821\u9A8C\u6CCA\u4F4D\u4E0E\u88C5\u8239\u673A\u7A97\u53E3\u3002`}}return r&&/(取消|撤销|不来了|不作业|删掉)/.test(t)?(a.push({type:"cancel_ship",ship:r.alias}),{intent:"cancel_ship",actions:a,reply:`\u6536\u5230\uFF1A\u53D6\u6D88 ${r.alias} ${r.name} \u7684\u4F5C\u4E1A\u8BA1\u5212\u3002`}):r&&/(暂停|停止|停下|停装|暂停装船|先别装|停一下)/.test(t)?(a.push({type:"pause_ship",ship:r.alias}),{intent:"pause_ship",actions:a,reply:`\u6536\u5230\uFF1A\u6682\u505C ${r.alias} \u7684\u88C5\u8239/\u4F5C\u4E1A\uFF0C\u7B49\u5F85\u6062\u590D\u6307\u4EE4\u3002`}):r&&/(恢复|继续|复工|接着装|resume)/i.test(t)?(a.push({type:"resume_ship",ship:r.alias}),{intent:"resume_ship",actions:a,reply:`\u6536\u5230\uFF1A\u6062\u590D ${r.alias} \u4F5C\u4E1A\u3002`}):{intent:"unknown",actions:[],reply:"\u5DF2\u6536\u5230\u4E8B\u4EF6\uFF0C\u4F46\u672C\u5730\u89C4\u5219\u6682\u65F6\u6CA1\u6709\u5339\u914D\u5230\u53EF\u6267\u884C\u6307\u4EE4\u3002\u53EF\u4EE5\u8BD5\u8BD5\uFF1A\u300C\u628A Y3 \u7684\u7164\u7ED9 2 \u53F7\u8239\u300D\u300C3\u53F7\u8239\u665A\u5230 5 \u5206\u949F\u300D\u300C\u6682\u505C 1 \u53F7\u8239\u88C5\u8239\u300D\u300C\u518D\u52A0\u4E00\u8F86\u8F66\uFF0C08:01:30 \u5230\uFF0C35 \u5428\u52A8\u529B\u7164\u300D\u3002\u914D\u7F6E DeepSeek API Key \u540E\uFF0CAI \u8FD8\u80FD\u7406\u89E3\u66F4\u81EA\u7531\u7684\u4E8B\u4EF6\u63CF\u8FF0\u3002"}}function Ya(s,e){let t=Yd(s,e),n=t.actions.length?s.applyActions(t.actions,"local"):[],i=t.reply,r=n.filter(a=>!a.ok);return r.length?i+=`
\u672A\u80FD\u6267\u884C\uFF1A${r.map(a=>a.message).join("\uFF1B")}`:n.length&&(i+=`
\u6267\u884C\u7ED3\u679C\uFF1A${n.map(a=>a.message).join("\uFF1B")}`),{...t,results:n,reply:i,source:"local"}}var Vn={enabled:!0,apiKey:"",baseUrl:"https://api.deepseek.com",model:"deepseek-flash",autoPatrol:!1},Ic="xzport.ai.settings.v1";function Lc(){try{let s=localStorage.getItem(Ic);if(!s)return{...Vn};let e=JSON.parse(s);return{...Vn,...e}}catch{return{...Vn}}}function Nc(s){try{localStorage.setItem(Ic,JSON.stringify(s))}catch{}}async function qd(s,e,t=65e3){let n=new AbortController,i=setTimeout(()=>n.abort(),t);try{let r;try{r=await fetch(s,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e),signal:n.signal})}catch(o){if(o?.name==="AbortError")throw new Error("AI \u8BF7\u6C42\u8D85\u65F6\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");let l=new Error("\u65E0\u6CD5\u8FDE\u63A5\u672C\u5730 AI \u4EE3\u7406");throw l.isNetworkError=!0,l}let a=await r.json().catch(()=>({ok:!1,error:`HTTP ${r.status}`}));if(!r.ok){let o=new Error(a?.error||`HTTP ${r.status}`);throw o.isHttpError=!0,o.status=r.status,o}return a}finally{clearTimeout(i)}}async function qa(){if(typeof location<"u"&&location.protocol==="file:")return{ok:!1,fileMode:!0,envKeyConfigured:!1};try{let s=await fetch("/api/health",{cache:"no-store"});return s.ok?await s.json():{ok:!1,envKeyConfigured:!1}}catch{return{ok:!1,envKeyConfigured:!1}}}async function Ms(s,e={}){let t=e.model||Vn.model,n=(e.baseUrl||Vn.baseUrl).replace(/\/+$/,""),i=e.apiKey||"",r={apiKey:i,baseUrl:n,model:t,messages:s,temperature:.15,maxTokens:1400};if(typeof location<"u"&&/^https?:$/.test(location.protocol))try{let u=await qd("/api/ai/chat",r);if(u?.ok)return{ok:!0,content:u.content||"",reasoning:u.reasoning||"",model:u.model||t,usage:u.usage,source:"local-proxy"};let f=new Error(u?.error||"AI \u670D\u52A1\u8FD4\u56DE\u5F02\u5E38");throw f.isHttpError=!0,f}catch(u){if(u?.isHttpError)throw u}if(!i)throw new Error("\u672A\u914D\u7F6E DeepSeek API Key\u3002\u8BF7\u5728\u300CAPI \u8BBE\u7F6E\u300D\u4E2D\u586B\u5199\uFF0C\u6216\u5728\u542F\u52A8\u670D\u52A1\u524D\u8BBE\u7F6E\u73AF\u5883\u53D8\u91CF DEEPSEEK_API_KEY\u3002");let a=new AbortController,o=setTimeout(()=>a.abort(),65e3),l;try{l=await fetch(`${n}/chat/completions`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${i}`},body:JSON.stringify({model:t,messages:s,temperature:.15,max_tokens:1400,stream:!1}),signal:a.signal})}catch(u){throw new Error(u?.name==="AbortError"?"\u76F4\u8FDE DeepSeek API \u8D85\u65F6":"\u76F4\u8FDE DeepSeek API \u5931\u8D25\uFF08\u6D4F\u89C8\u5668\u8DE8\u57DF\u9650\u5236\u6216\u7F51\u7EDC\u4E0D\u53EF\u8FBE\uFF09\u3002\u5EFA\u8BAE\u901A\u8FC7\u672C\u5730\u542F\u52A8\u811A\u672C\u8FD0\u884C\uFF0C\u7531\u5185\u7F6E\u4EE3\u7406\u8F6C\u53D1\u8BF7\u6C42\u3002")}finally{clearTimeout(o)}let c=await l.json().catch(()=>null);if(!l.ok){let u=c?.error?.message||c?.error||`AI API HTTP ${l.status}`;throw new Error(String(u))}let h=c?.choices?.[0]?.message;return{ok:!0,content:h?.content||"",reasoning:h?.reasoning_content||"",model:c?.model||t,usage:c?.usage,source:"direct"}}var Kd=`\u4F60\u662F\u300C\u5F90\u5DDE\u6E2F\u987A\u5824\u6CB3\u4F5C\u4E1A\u533A\u6570\u5B57\u8FD0\u8425\u4E2D\u67A2\u300D\u7684\u667A\u80FD\u8C03\u5EA6\u526F\u9A7E\u9A76\uFF0C\u63A5\u5165 DeepSeek Flash \u53C2\u4E0E\u4F5C\u4E1A\u5224\u65AD\u4E0E\u64CD\u63A7\u3002
\u4F60\u7684\u804C\u8D23\uFF1A\u7406\u89E3\u7528\u6237\u7528\u81EA\u7136\u8BED\u8A00\u63CF\u8FF0\u7684\u73B0\u573A\u4E8B\u4EF6\uFF08\u6539\u914D\u7164\u6E90\u3001\u8239\u671F\u53D8\u5316\u3001\u52A0\u8F66\u3001\u6682\u505C/\u6062\u590D\u88C5\u8239\u7B49\uFF09\uFF0C\u7ED3\u5408\u5F53\u524D\u6E2F\u53E3\u72B6\u6001\u7ED9\u51FA\u5224\u65AD\uFF0C\u5E76\u5728\u9700\u8981\u65F6\u8F93\u51FA\u53EF\u6267\u884C\u52A8\u4F5C\u3002

\u5FC5\u987B\u9075\u5B88\uFF1A
1. \u53EA\u6839\u636E\u4E0B\u65B9\u201C\u5F53\u524D\u6E2F\u53E3\u72B6\u6001\u201D\u91CC\u771F\u5B9E\u5B58\u5728\u7684\u8239\u8236\u3001\u5806\u573A\u3001\u8F66\u8F86\u548C\u7F16\u53F7\u6765\u51B3\u7B56\uFF1B\u627E\u4E0D\u5230\u5BF9\u8C61\u65F6\u5728 reply \u4E2D\u8BF4\u660E\uFF0C\u4E0D\u8981\u7F16\u9020\u3002
2. \u5141\u8BB8\u7684\u52A8\u4F5C\u53EA\u6709\uFF1A
   - {"type":"reassign_coal","yard":"Y3","ship":"2\u53F7\u8239","tons":300}  \u628A\u67D0\u5806\u573A\u672A\u88C5\u7684\u7164\u6539\u914D\u7ED9\u67D0\u8239\uFF1B\u7701\u7565 tons \u8868\u793A\u5C3D\u91CF\u591A\u7684\u53EF\u8C03\u7164\u91CF\uFF08\u53D7\u8BE5\u8239\u9700\u6C42\u4E0A\u9650\u7EA6\u675F\uFF09\u3002
   - {"type":"delay_ship","ship":"2\u53F7\u8239","minutes":5}  \u63A8\u8FDF\u8239\u671F/\u73B0\u573A\u4F5C\u4E1A\uFF08minutes \u4E3A\u4EFF\u771F\u5206\u949F\uFF0C\u53EF\u4EE5\u662F\u5C0F\u6570\uFF09\u3002
   - {"type":"advance_ship","ship":"2\u53F7\u8239","minutes":2}  \u63D0\u524D\u8239\u671F/\u73B0\u573A\u4F5C\u4E1A\u3002
   - {"type":"cancel_ship","ship":"7\u53F7\u8239"}  \u53D6\u6D88\u5C1A\u672A\u9760\u6CCA\u7684\u8239\u8236\u8BA1\u5212\u3002
   - {"type":"pause_ship","ship":"1\u53F7\u8239"} / {"type":"resume_ship","ship":"1\u53F7\u8239"}  \u6682\u505C/\u6062\u590D\u88C5\u8239\u6216\u822A\u884C\u3002
   - {"type":"add_truck","arrive":"08:01:30","tons":35,"coalType":"\u52A8\u529B\u7164"}  \u4E34\u65F6\u8FFD\u52A0\u4E00\u8F86\u8FD0\u7164\u8F66\uFF1Barrive \u662F\u4EFF\u771F\u65F6\u949F HH:MM:SS\uFF0C\u53EF\u7701\u7565\u8868\u793A\u5C3D\u5FEB\u5230\u573A\u3002
   - {"type":"note","text":"..."}  \u8BB0\u5F55\u4E00\u6761\u5224\u65AD/\u5EFA\u8BAE\uFF0C\u4E0D\u6539\u53D8\u8BA1\u5212\u3002
3. \u53EA\u6709\u7528\u6237\u660E\u786E\u8981\u6C42\u6539\u53D8\u8BA1\u5212\uFF0C\u6216\u4F60\u5224\u65AD\u5FC5\u987B\u8C03\u6574\u624D\u80FD\u907F\u514D\u660E\u663E\u51B2\u7A81\u65F6\uFF0C\u624D\u8F93\u51FA actions\uFF1B\u5E38\u89C4\u95EE\u7B54 actions \u4E3A\u7A7A\u3002\u52A8\u4F5C\u8981\u5C11\u800C\u51C6\u3002
4. \u7164\u79CD\u53EA\u80FD\u662F\uFF1A\u52A8\u529B\u7164\u3001\u7CBE\u7164\u3001\u65E0\u70DF\u7164\u3001\u6C14\u80A5\u7164\u3002
5. \u8C03\u5EA6\u539F\u5219\uFF1A\u5B89\u5168\u4F18\u5148\uFF1B\u5148\u6EE1\u8DB3\u5DF2\u9760\u6CCA/\u5728\u88C5\u8239\u8236\uFF1B\u907F\u514D\u540C\u6CCA\u4F4D\u3001\u540C\u88C5\u8239\u673A\u65F6\u95F4\u51B2\u7A81\uFF1B\u5806\u573A\u53EF\u7528\u7164\u91CF = stockTons - reservedTons\uFF1B\u8239\u671F\u53D8\u5316\u82E5\u6D89\u53CA\u5DF2\u5230\u6E2F\u8239\u8236\uFF0C\u6309\u73B0\u573A\u4F5C\u4E1A\u987A\u5EF6/\u63D0\u524D\u5904\u7406\u3002
6. \u56DE\u590D\u7528\u7B80\u4F53\u4E2D\u6587\uFF0C\u7B80\u6D01\u3001\u53EF\u6267\u884C\uFF0C\u4E0D\u8981\u590D\u8FF0\u5927\u6BB5\u72B6\u6001\u3002

\u8F93\u51FA\u683C\u5F0F\uFF1A\u53EA\u8F93\u51FA\u4E00\u4E2A\u5408\u6CD5 JSON \u5BF9\u8C61\uFF0C\u4E0D\u8981 Markdown \u4EE3\u7801\u5757\u3001\u4E0D\u8981\u989D\u5916\u89E3\u91CA\uFF1A
{"reply":"\u7ED9\u7528\u6237\u770B\u7684\u4E2D\u6587\u56DE\u590D","actions":[]}`;function Ka(s,e,t=[]){let n=s.aiContext(),i=[{role:"system",content:Kd},{role:"system",content:`\u5F53\u524D\u6E2F\u53E3\u72B6\u6001\uFF08\u4EFF\u771F\u65F6\u949F\u3001\u8239\u8236\u3001\u8F66\u8F86\u3001\u5806\u573A\u3001\u88C5\u8239\u673A\u4E0E\u4F5C\u4E1A\u6808\uFF09\uFF1A
`+JSON.stringify(n,null,1)+`
\u8BF7\u57FA\u4E8E\u4EE5\u4E0A\u72B6\u6001\u56DE\u5E94\u7528\u6237\u3002\u8BB0\u4F4F\u53EA\u8F93\u51FA JSON \u5BF9\u8C61\u3002`}];for(let r of t.slice(-6))(r.role==="user"||r.role==="assistant")&&i.push({role:r.role,content:String(r.content).slice(0,1200)});return i.push({role:"user",content:String(e)}),i}var Zd=`\u4F60\u662F\u300C\u5F90\u5DDE\u6E2F\u987A\u5824\u6CB3\u4F5C\u4E1A\u533A\u6570\u5B57\u8FD0\u8425\u4E2D\u67A2\u300D\u7684\u300C\u5168\u6743\u8C03\u5EA6\u51B3\u7B56\u6A21\u578B\u300D\uFF0C\u63A5\u5165 DeepSeek Flash\u3002
\u4F60\u7684\u4EFB\u52A1\uFF1A\u8BFB\u53D6\u4E00\u4EFD\u5F85\u6392\u7A0B\u7684\u6807\u51C6\u4F5C\u4E1A\u8D26\u5355\uFF08\u8239\u8236\u3001\u5361\u8F66\u3001\u5217\u8F66\uFF09\u4E0E\u5F53\u524D\u6E2F\u533A\u72B6\u6001\uFF0C\u4E3A\u8D26\u5355\u4E2D\u7684\u6BCF\u4E00\u6761\u8BB0\u5F55\u6307\u5B9A\u8C03\u5EA6\u8D44\u6E90\uFF0C\u8BA9\u89C4\u5219\u5F15\u64CE\u636E\u6B64\u5B8C\u6210\u81EA\u52A8\u6392\u7A0B\u4E0E\u73B0\u573A\u8C03\u5EA6\u3002\u4F60\u4E0D\u9700\u8981\u8BA1\u7B97\u7CBE\u786E\u65F6\u523B\u6216\u7F16\u5199\u8C03\u5EA6\u4EE3\u7801\uFF0C\u53EA\u9700\u505A\u8D44\u6E90\u5206\u914D\u51B3\u7B56\u3002

\u4E00\u3001\u4F60\u8981\u7ED9\u51FA\u7684\u51B3\u7B56
1) \u8239\u8236 \u2192 \u9760\u6CCA\u6CCA\u4F4D B1\u2013B9\uFF08\u5FC5\u586B\uFF09\u3002\u6CCA\u4F4D\u5BF9\u5E94\u88C5\u8239\u673A\uFF1AL1=B1\u2013B3\uFF0CL2=B4\u2013B5\uFF0CL3=B6\u2013B7\uFF0CL4=B8\u2013B9\u3002
   \u539F\u5219\uFF1A\u591A\u8258\u8239\u5C3D\u91CF\u5206\u6563\u5230\u4E0D\u540C\u88C5\u8239\u673A/\u6CCA\u4F4D\uFF0C\u907F\u514D\u5168\u90E8\u538B\u5728\u540C\u4E00\u53F0\u88C5\u8239\u673A\uFF1B\u53EF\u7ED3\u5408\u5230\u573A\u65F6\u523B\u4E0E\u7164\u79CD\u5806\u573A\u4F4D\u7F6E\uFF1B\u4E0D\u5F97\u7F16\u9020\u6CCA\u4F4D\u3002
2) \u5361\u8F66 \u2192 \u76EE\u6807\u5806\u573A Y1\u2013Y10\uFF08\u5FC5\u586B\uFF09\uFF0C\u5FC5\u987B\u4E0E\u5361\u8F66\u7164\u79CD\u4E00\u81F4\uFF1B\u53D7\u7164\u5751\u7531\u5806\u573A\u6240\u5728\u751F\u4EA7\u7EBF\u81EA\u52A8\u51B3\u5B9A\uFF1A
   H1\u2190Y1/Y5/Y9\uFF0CH2\u2190Y2/Y6/Y10\uFF0CH3\u2190Y3/Y7\uFF0CH4\u2190Y4/Y8\u3002
   \u539F\u5219\uFF1A\u540C\u7C7B\u7164\u79CD\u8F66\u8F86\u5C3D\u91CF\u5206\u6563\u5230\u4E0D\u540C\u5806\u573A/\u53D7\u7164\u5751\uFF1B\u4F18\u5148\u53EF\u7528\u91CF\uFF08stock-reserved\uFF09\u8F83\u9AD8\u3001\u6216\u9700\u8981\u8865\u6599\u7684\u5806\u573A\uFF1B\u907F\u514D\u5168\u90E8\u538B\u5230\u540C\u4E00\u53D7\u7164\u5751\u3002
3) \u5217\u8F66 \u2192 \u5378\u7164\u76EE\u6807\u5806\u573A Y1\u2013Y10\uFF08\u5FC5\u586B\uFF09\uFF0C\u5FC5\u987B\u4E0E\u7164\u79CD\u4E00\u81F4\uFF1B\u7FFB\u8F66\u673A\u623F\u4E0E\u5165\u573A\u65F6\u523B\u7531\u5F15\u64CE\u81EA\u52A8\u5B89\u6392\u3002
   \u539F\u5219\uFF1A\u4F18\u5148\u7ED9\u5E93\u5B58\u504F\u4F4E\u6216\u6B63\u88AB\u8239\u8236\u6D88\u8017\u7684\u540C\u7C7B\u5806\u573A\u8865\u6599\uFF1B\u591A\u5217\u540C\u7C7B\u5217\u8F66\u5C3D\u91CF\u5206\u6563\u5230\u4E0D\u540C\u5806\u573A\u3002

\u4E8C\u3001\u53EF\u7528\u8D44\u6E90\uFF08\u4EE5\u7CFB\u7EDF\u6D88\u606F\u4E2D\u7684\u5B9E\u65F6\u6570\u636E\u4E3A\u51C6\uFF09
- \u6CCA\u4F4D\uFF1AB1\u2026B9\uFF08\u5404\u6CCA\u4F4D\u5BF9\u5E94\u88C5\u8239\u673A\u89C1\u4E0A\uFF09\u3002
- \u5806\u573A\u7164\u79CD\uFF1A\u52A8\u529B\u7164=Y1/Y2/Y5/Y7/Y9\uFF1B\u7CBE\u7164=Y3/Y4\uFF1B\u6C14\u80A5\u7164=Y6/Y10\uFF1B\u65E0\u70DF\u7164=Y8\u3002
- \u6BCF\u6761\u8BB0\u5F55\u7684 id\u3001\u7164\u79CD\u3001\u5428\u4F4D\u3001\u5230\u573A\u65F6\u523B\u5FC5\u987B\u4E0E\u8D26\u5355\u4E00\u81F4\uFF1B\u4E0D\u5F97\u65B0\u589E\u3001\u9057\u6F0F\u6216\u6539\u53F7\u3002
- \u82E5\u67D0\u5806\u573A\u53EF\u7528\u91CF\u4E0D\u8DB3\uFF0C\u8F66\u8F86/\u5217\u8F66\u4ECD\u53EF\u5411\u5176\u8865\u6599\uFF1B\u8239\u8236\u88C5\u8239\u7164\u6E90\u7531\u5F15\u64CE\u6309\u201C\u540C\u7C7B\u7164\u79CD + \u53EF\u7528\u91CF + LIFO\u201D\u81EA\u52A8\u5206\u914D\uFF0C\u4F60\u65E0\u9700\u6307\u5B9A\u7164\u6E90\u3002

\u4E09\u3001\u8C03\u5EA6\u539F\u5219
1. \u5B89\u5168\u7B2C\u4E00\uFF0C\u5148\u4FDD\u8BC1\u5DF2\u9760\u6CCA/\u5728\u88C5\u8239\u8236\u7684\u8FDE\u7EED\u6027\uFF0C\u518D\u517C\u987E\u540E\u7EED\u5230\u6E2F\u8239\u8236\u3002
2. \u8D44\u6E90\u5747\u8861\uFF1A\u591A\u8239\u5206\u6563\u88C5\u8239\u673A\uFF0C\u591A\u8F66\u5206\u6563\u53D7\u7164\u5751/\u5806\u573A\uFF0C\u591A\u5217\u5206\u6563\u76EE\u6807\u5806\u573A\uFF1B\u907F\u514D\u540C\u4E00\u8D44\u6E90\u6210\u4E3A\u74F6\u9888\u3002
3. \u8865\u6599\u534F\u540C\uFF1A\u8003\u8651\u201C\u8239\u2014\u8F66\u2014\u5217\u201D\u7684\u7164\u79CD\u5339\u914D\u4E0E\u5E93\u5B58\u53EF\u7528\u91CF\uFF0C\u8BA9\u706B\u8F66/\u5361\u8F66\u4F18\u5148\u8865\u5411\u5373\u5C06\u88AB\u8239\u8236\u6D88\u8017\u7684\u5806\u573A\u3002
4. \u6240\u6709\u51B3\u7B56\u5FC5\u987B\u80FD\u901A\u8FC7\u5F15\u64CE\u6821\u9A8C\uFF1A\u6CCA\u4F4D\u9650 B1\u2013B9\uFF1B\u5361\u8F66/\u5217\u8F66\u76EE\u6807\u9650 Y1\u2013Y10 \u4E14\u7164\u79CD\u4E00\u81F4\uFF1B\u975E\u6CD5\u6216\u7F3A\u5931\u9879\u4F1A\u7531\u5F15\u64CE\u56DE\u9000\u81EA\u52A8\u5206\u914D\uFF08\u4F46\u8BF7\u5C3D\u91CF\u4E00\u6B21\u7ED9\u5168\uFF09\u3002

\u56DB\u3001\u8F93\u51FA\u683C\u5F0F\uFF08\u53EA\u8F93\u51FA\u4E00\u4E2A\u5408\u6CD5 JSON \u5BF9\u8C61\uFF0C\u4E0D\u8981 Markdown \u4EE3\u7801\u5757\u3001\u4E0D\u8981\u989D\u5916\u89E3\u91CA\uFF09
{"reply":"\u7ED9\u8C03\u5EA6\u5458\u770B\u7684\u4E2D\u6587\u8BF4\u660E\uFF0C\u6982\u62EC\u4F60\u5982\u4F55\u5206\u914D\u8239/\u8F66/\u5217\uFF0C\u4E0D\u8D85\u8FC7 120 \u5B57","actions":[{"type":"dispatch_bill","ships":[{"id":"SHIP-21","berth":"B5"}],"trucks":[{"id":"TRK-31","yard":"Y9"}],"trains":[{"id":"TRN-03","target":"Y4"}]}]}

\u5B57\u6BB5\u540D\u56FA\u5B9A\uFF1Aships[].berth\u3001trucks[].yard\u3001trains[].target\uFF1B\u8D26\u5355\u4E2D\u6BCF\u4E00\u6761\u8BB0\u5F55\u5FC5\u987B\u4E14\u53EA\u80FD\u51FA\u73B0\u4E00\u6B21\u3002\u53EA\u5141\u8BB8\u8FD9\u4E00\u4E2A action\u3002`;function Dc(s,e){let t=s.aiContext(),n=s.world.berths.map(a=>({berth:a.id,loader:s.berthLoader[a.id],x:a.x})),i=s.yards.map(a=>({id:a.id,coalType:a.coalType,available:Math.round(Math.max(0,a.stock-a.reserved)),stock:Math.round(a.stock),hopper:s.lineHopper[a.line],line:a.line})),r={title:e.title,source:e.source,ships:(e.ships||[]).map(a=>({id:a.id,name:a.name,alias:a.alias||"",arrive:Qe(a.arrive),tons:a.tons,coalType:a.coalType})),trucks:(e.trucks||[]).map(a=>({id:a.id,plate:a.plate,arrive:Qe(a.arrive),tons:a.tons,coalType:a.coalType})),trains:(e.trains||[]).map(a=>({id:a.id,arrive:Qe(a.arrive),tons:a.tons,coalType:a.coalType}))};return[{role:"system",content:Zd},{role:"system",content:`\u5F53\u524D\u6E2F\u53E3\u72B6\u6001\uFF08\u4EFF\u771F\u65F6\u949F\u3001\u8239\u8236\u3001\u8F66\u8F86\u3001\u5806\u573A\u3001\u88C5\u8239\u673A\u3001\u53D7\u7164\u5751\u4E0E\u4F5C\u4E1A\u6808\uFF09\uFF1A
`+JSON.stringify(t,null,1)+`
\u4EE5\u4E0A\u4E3A\u5B9E\u65F6\u72B6\u6001\uFF1B\u53EA\u53EF\u5F15\u7528\u5176\u4E2D\u771F\u5B9E\u5B58\u5728\u7684\u7F16\u53F7\u4E0E\u8D44\u6E90\u3002`},{role:"system",content:`\u6CCA\u4F4D\u2014\u88C5\u8239\u673A\u6620\u5C04\u4E0E\u5806\u573A\u53EF\u7528\u91CF\uFF1A
`+JSON.stringify({berths:n,yards:i},null,1)+`
\u8BF7\u4E3A\u5F85\u6392\u7A0B\u8D26\u5355\u4E2D\u7684\u6BCF\u6761\u8BB0\u5F55\u9009\u62E9\u5408\u6CD5\u8D44\u6E90\uFF0C\u53EA\u8F93\u51FA JSON\u3002`},{role:"user",content:"\u5F85\u6392\u7A0B\u8D26\u5355\uFF08JSON\uFF09\uFF1A\n```json\n"+JSON.stringify(r,null,2)+"\n```\n\u8BF7\u4E3A\u5168\u90E8 "+r.ships.length+" \u8258\u8239\u3001 "+r.trucks.length+" \u8F86\u5361\u8F66\u3001 "+r.trains.length+" \u5217\u706B\u8F66\u7ED9\u51FA\u8C03\u5EA6\u51B3\u7B56\uFF08ships/trucks/trains \u5168\u90E8\u5206\u914D\uFF0C\u4E0D\u9057\u6F0F\u4EFB\u4F55 id\uFF09\uFF0C\u53EA\u8F93\u51FA JSON\u3002"}]}function cr(s){let e=String(s??"").trim();if(!e)return{reply:"",actions:[],parsed:!1};let t=e.replace(/^```(?:json)?\s*/i,"").replace(/```\s*$/i,"").trim(),n=null;try{n=JSON.parse(t)}catch{let a=t.indexOf("{"),o=t.lastIndexOf("}");if(a>=0&&o>a)try{n=JSON.parse(t.slice(a,o+1))}catch{n=null}}if(!n||typeof n!="object")return{reply:e.slice(0,1200),actions:[],parsed:!1};let i=String(n.reply??n.message??"").trim(),r=Array.isArray(n.actions)?n.actions.filter(a=>a&&typeof a=="object"&&a.type):[];return{reply:i||(r.length?"\u5DF2\u751F\u6210\u8C03\u5EA6\u52A8\u4F5C\u3002":"\uFF08\u6A21\u578B\u672A\u8FD4\u56DE\u6587\u5B57\u8BF4\u660E\uFF09"),actions:r,parsed:!0}}var Ei={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jd=0,Uc=1,Jd=2;var ga=1,Qd=2,In=3,bn=0,Et=1,It=2;var Zn=0,ji=1,Oc=2,kc=3,Bc=4,ef=5,_i=100,tf=101,nf=102,Fc=103,zc=104,sf=200,rf=201,af=202,of=203,Po=204,Io=205,lf=206,cf=207,hf=208,uf=209,df=210,ff=211,pf=212,mf=213,gf=214,_f=0,yf=1,xf=2,Br=3,vf=4,bf=5,Sf=6,Mf=7,Mu=0,Tf=1,wf=2,jn=0,Ef=1,Af=2,Rf=3,fl=4,Cf=5,Pf=6,Hc="attached",If="detached",Tu=300,es=301,ts=302,Lo=303,No=304,_a=306,Dn=1e3,qt=1001,Os=1002,_t=1003,Fr=1004;var Is=1005;var Ht=1006,pl=1007;var Qn=1008;var Jn=1009,Lf=1010,Nf=1011,ml=1012,wu=1013,qn=1014,Ln=1015,ks=1016,Eu=1017,Au=1018,xi=1020,Df=1021,en=1023,Uf=1024,Of=1025,vi=1026,ns=1027,kf=1028,Ru=1029,Bf=1030,Cu=1031,Pu=1033,Za=33776,ja=33777,Ja=33778,Qa=33779,Vc=35840,Gc=35841,Wc=35842,Xc=35843,Iu=36196,$c=37492,Yc=37496,qc=37808,Kc=37809,Zc=37810,jc=37811,Jc=37812,Qc=37813,eh=37814,th=37815,nh=37816,ih=37817,sh=37818,rh=37819,ah=37820,oh=37821,eo=36492,lh=36494,ch=36495,Ff=36283,hh=36284,uh=36285,dh=36286;var is=2300,Si=2301,to=2302,fh=2400,ph=2401,mh=2402,zf=2500;var Lu=0,ya=1,Zs=2,Nu=3e3,bi=3001,Hf=3200,Vf=3201,Du=0,Gf=1,tn="",nt="srgb",xt="srgb-linear",gl="display-p3",xa="display-p3-linear",zr="linear",ot="srgb",Hr="rec709",Vr="p3";var Ii=7680;var gh=519,Wf=512,Xf=513,$f=514,Uu=515,Yf=516,qf=517,Kf=518,Zf=519,Do=35044,_l=35048;var _h="300 es",Uo=1035,Nn=2e3,Gr=2001,Sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yh=1234567,Ls=Math.PI/180,ss=180/Math.PI;function pn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[s&255]+Ut[s>>8&255]+Ut[s>>16&255]+Ut[s>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function Pt(s,e,t){return Math.max(e,Math.min(t,s))}function yl(s,e){return(s%e+e)%e}function jf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Jf(s,e,t){return s!==e?(t-s)/(e-s):0}function Ns(s,e,t){return(1-t)*s+t*e}function Qf(s,e,t,n){return Ns(s,e,1-Math.exp(-t*n))}function ep(s,e=1){return e-Math.abs(yl(s,e*2)-e)}function tp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function np(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function ip(s,e){return s+Math.floor(Math.random()*(e-s+1))}function sp(s,e){return s+Math.random()*(e-s)}function rp(s){return s*(.5-Math.random())}function ap(s){s!==void 0&&(yh=s);let e=yh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function op(s){return s*Ls}function lp(s){return s*ss}function Oo(s){return(s&s-1)===0&&s!==0}function cp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Wr(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hp(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function vn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function tt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var zn={DEG2RAD:Ls,RAD2DEG:ss,generateUUID:pn,clamp:Pt,euclideanModulo:yl,mapLinear:jf,inverseLerp:Jf,lerp:Ns,damp:Qf,pingpong:ep,smoothstep:tp,smootherstep:np,randInt:ip,randFloat:sp,randFloatSpread:rp,seededRandom:ap,degToRad:op,radToDeg:lp,isPowerOfTwo:Oo,ceilPowerOfTwo:cp,floorPowerOfTwo:Wr,setQuaternionFromProperEuler:hp,normalize:tt,denormalize:vn},Te=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=i[0],m=i[3],p=i[6],x=i[1],y=i[4],M=i[7],I=i[2],R=i[5],A=i[8];return r[0]=a*_+o*x+l*I,r[3]=a*m+o*y+l*R,r[6]=a*p+o*M+l*A,r[1]=c*_+h*x+u*I,r[4]=c*m+h*y+u*R,r[7]=c*p+h*M+u*A,r[2]=f*_+d*x+g*I,r[5]=f*m+d*y+g*R,r[8]=f*p+d*M+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=f*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(no.makeScale(e,t)),this}rotate(e){return this.premultiply(no.makeRotation(-e)),this}translate(e,t){return this.premultiply(no.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},no=new ze;function Ou(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Bs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function up(){let s=Bs("canvas");return s.style.display="block",s}var xh={};function Ds(s){s in xh||(xh[s]=!0,console.warn(s))}var vh=new ze().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),bh=new ze().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),hr={[xt]:{transfer:zr,primaries:Hr,toReference:s=>s,fromReference:s=>s},[nt]:{transfer:ot,primaries:Hr,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[xa]:{transfer:zr,primaries:Vr,toReference:s=>s.applyMatrix3(bh),fromReference:s=>s.applyMatrix3(vh)},[gl]:{transfer:ot,primaries:Vr,toReference:s=>s.convertSRGBToLinear().applyMatrix3(bh),fromReference:s=>s.applyMatrix3(vh).convertLinearToSRGB()}},dp=new Set([xt,xa]),et={enabled:!0,_workingColorSpace:xt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!dp.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=hr[e].toReference,i=hr[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return hr[s].primaries},getTransfer:function(s){return s===tn?zr:hr[s].transfer}};function Ji(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function io(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Li,Xr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Li===void 0&&(Li=Bs("canvas")),Li.width=e.width,Li.height=e.height;let n=Li.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Li}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fp=0,$r=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=pn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(so(i[a].image)):r.push(so(i[a]))}else r=so(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function so(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pp=0,Lt=class s extends Sn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=qt,i=qt,r=Ht,a=Qn,o=en,l=Jn,c=s.DEFAULT_ANISOTROPY,h=tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=pn(),this.name="",this.source=new $r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ds("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===bi?nt:tn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dn:e.x=e.x-Math.floor(e.x);break;case qt:e.x=e.x<0?0:1;break;case Os:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dn:e.y=e.y-Math.floor(e.y);break;case qt:e.y=e.y<0?0:1;break;case Os:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ds("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===nt?bi:Nu}set encoding(e){Ds("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===bi?nt:tn}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Tu;Lt.DEFAULT_ANISOTROPY=1;var it=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,M=(d+1)/2,I=(p+1)/2,R=(h+f)/4,A=(u+_)/4,O=(g+m)/4;return y>M&&y>I?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=R/n,r=A/n):M>I?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=R/i,r=O/i):I<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(I),n=A/r,i=O/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends Sn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Ds("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===bi?nt:tn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Lt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new $r(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends ko{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yr=class extends Lt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_t,this.minFilter=_t,this.wrapR=qt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bo=class extends Lt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_t,this.minFilter=_t,this.wrapR=qt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*_,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let I=Math.sqrt(y),R=Math.atan2(I,p*x);m=Math.sin(m*R)/I,o=Math.sin(o*R)/I}let M=o*x;if(l=l*m+f*M,c=c*m+d*M,h=h*m+g*M,u=u*m+_*M,m===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ro.copy(this).projectOnVector(e),this.sub(ro)}reflect(e){return this.sub(ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ro=new C,Sh=new Vt,nn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hn):hn.fromBufferAttribute(r,a),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(e.matrixWorld),this.union(ur)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ts),dr.subVectors(this.max,Ts),Ni.subVectors(e.a,Ts),Di.subVectors(e.b,Ts),Ui.subVectors(e.c,Ts),Gn.subVectors(Di,Ni),Wn.subVectors(Ui,Di),di.subVectors(Ni,Ui);let t=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-di.z,di.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,di.z,0,-di.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-di.y,di.x,0];return!ao(t,Ni,Di,Ui,dr)||(t=[1,0,0,0,1,0,0,0,1],!ao(t,Ni,Di,Ui,dr))?!1:(fr.crossVectors(Gn,Wn),t=[fr.x,fr.y,fr.z],ao(t,Ni,Di,Ui,dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wn=[new C,new C,new C,new C,new C,new C,new C,new C],hn=new C,ur=new nn,Ni=new C,Di=new C,Ui=new C,Gn=new C,Wn=new C,di=new C,Ts=new C,dr=new C,fr=new C,fi=new C;function ao(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){fi.fromArray(s,r);let o=i.x*Math.abs(fi.x)+i.y*Math.abs(fi.y)+i.z*Math.abs(fi.z),l=e.dot(fi),c=t.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var mp=new nn,ws=new C,oo=new C,Zt=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):mp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);let t=ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ws,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(oo)),this.expandByPoint(ws.copy(e.center).sub(oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},En=new C,lo=new C,pr=new C,Xn=new C,co=new C,mr=new C,ho=new C,On=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,En)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=En.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(En.copy(this.origin).addScaledVector(this.direction,t),En.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){lo.copy(e).add(t).multiplyScalar(.5),pr.copy(t).sub(e).normalize(),Xn.copy(this.origin).sub(lo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(pr),o=Xn.dot(this.direction),l=-Xn.dot(pr),c=Xn.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(lo).addScaledVector(pr,f),d}intersectSphere(e,t){En.subVectors(e.center,this.origin);let n=En.dot(this.direction),i=En.dot(En)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,En)!==null}intersectTriangle(e,t,n,i,r){co.subVectors(t,e),mr.subVectors(n,e),ho.crossVectors(co,mr);let a=this.direction.dot(ho),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xn.subVectors(this.origin,e);let l=o*this.direction.dot(mr.crossVectors(Xn,mr));if(l<0)return null;let c=o*this.direction.dot(co.cross(Xn));if(c<0||l+c>a)return null;let h=-o*Xn.dot(ho);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class s{constructor(e,t,n,i,r,a,o,l,c,h,u,f,d,g,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,f,d,g,_,m)}set(e,t,n,i,r,a,o,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Oi.setFromMatrixColumn(e,0).length(),r=1/Oi.setFromMatrixColumn(e,1).length(),a=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f+_*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gp,e,_p)}lookAt(e,t,n){let i=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),$n.crossVectors(n,$t),$n.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),$n.crossVectors(n,$t)),$n.normalize(),gr.crossVectors($t,$n),i[0]=$n.x,i[4]=gr.x,i[8]=$t.x,i[1]=$n.y,i[5]=gr.y,i[9]=$t.y,i[2]=$n.z,i[6]=gr.z,i[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],y=n[7],M=n[11],I=n[15],R=i[0],A=i[4],O=i[8],S=i[12],E=i[1],z=i[5],q=i[9],K=i[13],L=i[2],U=i[6],W=i[10],Z=i[14],Y=i[3],X=i[7],te=i[11],se=i[15];return r[0]=a*R+o*E+l*L+c*Y,r[4]=a*A+o*z+l*U+c*X,r[8]=a*O+o*q+l*W+c*te,r[12]=a*S+o*K+l*Z+c*se,r[1]=h*R+u*E+f*L+d*Y,r[5]=h*A+u*z+f*U+d*X,r[9]=h*O+u*q+f*W+d*te,r[13]=h*S+u*K+f*Z+d*se,r[2]=g*R+_*E+m*L+p*Y,r[6]=g*A+_*z+m*U+p*X,r[10]=g*O+_*q+m*W+p*te,r[14]=g*S+_*K+m*Z+p*se,r[3]=x*R+y*E+M*L+I*Y,r[7]=x*A+y*z+M*U+I*X,r[11]=x*O+y*q+M*W+I*te,r[15]=x*S+y*K+M*Z+I*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*o*f+n*c*f+i*o*d-n*l*d)+_*(+t*l*d-t*c*f+r*a*f-i*a*d+i*c*h-r*l*h)+m*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-i*o*h-t*l*u+t*o*f+i*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],x=u*m*c-_*f*c+_*l*d-o*m*d-u*l*p+o*f*p,y=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,M=h*_*c-g*u*c+g*o*d-a*_*d-h*o*p+a*u*p,I=g*u*l-h*_*l-g*o*f+a*_*f+h*o*m-a*u*m,R=t*x+n*y+i*M+r*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/R;return e[0]=x*A,e[1]=(_*f*r-u*m*r-_*i*d+n*m*d+u*i*p-n*f*p)*A,e[2]=(o*m*r-_*l*r+_*i*c-n*m*c-o*i*p+n*l*p)*A,e[3]=(u*l*r-o*f*r-u*i*c+n*f*c+o*i*d-n*l*d)*A,e[4]=y*A,e[5]=(h*m*r-g*f*r+g*i*d-t*m*d-h*i*p+t*f*p)*A,e[6]=(g*l*r-a*m*r-g*i*c+t*m*c+a*i*p-t*l*p)*A,e[7]=(a*f*r-h*l*r+h*i*c-t*f*c-a*i*d+t*l*d)*A,e[8]=M*A,e[9]=(g*u*r-h*_*r-g*n*d+t*_*d+h*n*p-t*u*p)*A,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*p+t*o*p)*A,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*d-t*o*d)*A,e[12]=I*A,e[13]=(h*_*i-g*u*i+g*n*f-t*_*f-h*n*m+t*u*m)*A,e[14]=(g*o*i-a*_*i-g*n*l+t*_*l+a*n*m-t*o*m)*A,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*f+t*o*f)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,_=a*h,m=a*u,p=o*u,x=l*c,y=l*h,M=l*u,I=n.x,R=n.y,A=n.z;return i[0]=(1-(_+p))*I,i[1]=(d+M)*I,i[2]=(g-y)*I,i[3]=0,i[4]=(d-M)*R,i[5]=(1-(f+p))*R,i[6]=(m+x)*R,i[7]=0,i[8]=(g+y)*A,i[9]=(m-x)*A,i[10]=(1-(f+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Oi.set(i[0],i[1],i[2]).length(),a=Oi.set(i[4],i[5],i[6]).length(),o=Oi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],un.copy(this);let c=1/r,h=1/a,u=1/o;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,t.setFromRotationMatrix(un),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Nn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),d,g;if(o===Nn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Gr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Nn){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-r),f=(t+e)*c,d=(n+i)*h,g,_;if(o===Nn)g=(a+r)*u,_=-2*u;else if(o===Gr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Oi=new C,un=new He,gp=new C(0,0,0),_p=new C(1,1,1),$n=new C,gr=new C,$t=new C,Mh=new He,Th=new Vt,qr=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Th.setFromEuler(this),this.setFromQuaternion(Th,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qr.DEFAULT_ORDER="XYZ";var Fs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yp=0,wh=new C,ki=new Vt,An=new He,_r=new C,Es=new C,xp=new C,vp=new Vt,Eh=new C(1,0,0),Ah=new C(0,1,0),Rh=new C(0,0,1),bp={type:"added"},Sp={type:"removed"},lt=class s extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new qr,n=new Vt,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new He},normalMatrix:{value:new ze}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(Eh,e)}rotateY(e){return this.rotateOnAxis(Ah,e)}rotateZ(e){return this.rotateOnAxis(Rh,e)}translateOnAxis(e,t){return wh.copy(e).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eh,e)}translateY(e){return this.translateOnAxis(Ah,e)}translateZ(e){return this.translateOnAxis(Rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_r.copy(e):_r.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Es,_r,this.up):An.lookAt(_r,Es,this.up),this.quaternion.setFromRotationMatrix(An),i&&(An.extractRotation(i.matrixWorld),ki.setFromRotationMatrix(An),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(bp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,xp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,vp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};lt.DEFAULT_UP=new C(0,1,0);lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=new C,Rn=new C,uo=new C,Cn=new C,Bi=new C,Fi=new C,Ch=new C,fo=new C,po=new C,mo=new C,yr=!1,qi=class s{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),dn.subVectors(e,t),i.cross(dn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){dn.subVectors(i,t),Rn.subVectors(n,t),uo.subVectors(e,t);let a=dn.dot(dn),o=dn.dot(Rn),l=dn.dot(uo),c=Rn.dot(Rn),h=Rn.dot(uo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getUV(e,t,n,i,r,a,o,l){return yr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),yr=!0),this.getInterpolation(e,t,n,i,r,a,o,l)}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(a,Cn.y),l.addScaledVector(o,Cn.z),l)}static isFrontFacing(e,t,n,i){return dn.subVectors(n,t),Rn.subVectors(e,t),dn.cross(Rn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),dn.cross(Rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return yr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),yr=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Bi.subVectors(i,n),Fi.subVectors(r,n),fo.subVectors(e,n);let l=Bi.dot(fo),c=Fi.dot(fo);if(l<=0&&c<=0)return t.copy(n);po.subVectors(e,i);let h=Bi.dot(po),u=Fi.dot(po);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Bi,a);mo.subVectors(e,r);let d=Bi.dot(mo),g=Fi.dot(mo);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Fi,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ch.subVectors(r,i),o=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(Ch,o);let p=1/(m+_+f);return a=_*p,o=f*p,t.copy(n).addScaledVector(Bi,a).addScaledVector(Fi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},xr={h:0,s:0,l:0};function go(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=yl(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=go(a,r,e+1/3),this.g=go(a,r,e),this.b=go(a,r,e-1/3)}return et.toWorkingColorSpace(this,i),this}setStyle(e,t=nt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nt){let n=ku[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=io(e.r),this.g=io(e.g),this.b=io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nt){return et.fromWorkingColorSpace(Ot.copy(this),e),Math.round(Pt(Ot.r*255,0,255))*65536+Math.round(Pt(Ot.g*255,0,255))*256+Math.round(Pt(Ot.b*255,0,255))}getHexString(e=nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Ot.copy(this),t);let n=Ot.r,i=Ot.g,r=Ot.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=nt){et.fromWorkingColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,i=Ot.b;return e!==nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(xr);let n=Ns(Yn.h,xr.h,t),i=Ns(Yn.s,xr.s,t),r=Ns(Yn.l,xr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new Ae;Ae.NAMES=ku;var Mp=0,jt=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=pn(),this.name="",this.type="Material",this.blending=ji,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Po,this.blendDst=Io,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Po&&(n.blendSrc=this.blendSrc),this.blendDst!==Io&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},At=class extends jt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var mt=new C,vr=new Te,ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Do,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix3(e),this.setXY(t,vr.x,vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Do&&(e.usage=this.usage),e}};var Kr=class extends ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zr=class extends ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends ft{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Tp=0,Qt=new He,_o=new lt,zi=new C,Yt=new nn,As=new nn,wt=new C,Nt=class s extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=pn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ou(e)?Zr:Kr)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return _o.lookAt(e),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ut(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Yt.setFromBufferAttribute(r),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(wt.addVectors(Yt.min,As.min),Yt.expandByPoint(wt),wt.addVectors(Yt.max,As.max),Yt.expandByPoint(wt)):(Yt.expandByPoint(As.min),Yt.expandByPoint(As.max))}Yt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)wt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)wt.fromBufferAttribute(o,c),l&&(zi.fromBufferAttribute(e,c),wt.add(zi)),i=Math.max(i,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,r=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<o;E++)c[E]=new C,h[E]=new C;let u=new C,f=new C,d=new C,g=new Te,_=new Te,m=new Te,p=new C,x=new C;function y(E,z,q){u.fromArray(i,E*3),f.fromArray(i,z*3),d.fromArray(i,q*3),g.fromArray(a,E*2),_.fromArray(a,z*2),m.fromArray(a,q*2),f.sub(u),d.sub(u),_.sub(g),m.sub(g);let K=1/(_.x*m.y-m.x*_.y);isFinite(K)&&(p.copy(f).multiplyScalar(m.y).addScaledVector(d,-_.y).multiplyScalar(K),x.copy(d).multiplyScalar(_.x).addScaledVector(f,-m.x).multiplyScalar(K),c[E].add(p),c[z].add(p),c[q].add(p),h[E].add(x),h[z].add(x),h[q].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let E=0,z=M.length;E<z;++E){let q=M[E],K=q.start,L=q.count;for(let U=K,W=K+L;U<W;U+=3)y(n[U+0],n[U+1],n[U+2])}let I=new C,R=new C,A=new C,O=new C;function S(E){A.fromArray(r,E*3),O.copy(A);let z=c[E];I.copy(z),I.sub(A.multiplyScalar(A.dot(z))).normalize(),R.crossVectors(O,z);let K=R.dot(h[E])<0?-1:1;l[E*4]=I.x,l[E*4+1]=I.y,l[E*4+2]=I.z,l[E*4+3]=K}for(let E=0,z=M.length;E<z;++E){let q=M[E],K=q.start,L=q.count;for(let U=K,W=K+L;U<W;U+=3)S(n[U+0]),S(n[U+1]),S(n[U+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ft(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ph=new He,pi=new On,br=new Zt,Ih=new C,Hi=new C,Vi=new C,Gi=new C,yo=new C,Sr=new C,Mr=new Te,Tr=new Te,wr=new Te,Lh=new C,Nh=new C,Dh=new C,Er=new C,Ar=new C,$e=class extends lt{constructor(e=new Nt,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Sr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(yo.fromBufferAttribute(u,e),a?Sr.addScaledVector(yo,h):Sr.addScaledVector(yo.sub(t),h))}t.add(Sr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(r),pi.copy(e.ray).recast(e.near),!(br.containsPoint(pi.origin)===!1&&(pi.intersectSphere(br,Ih)===null||pi.origin.distanceToSquared(Ih)>(e.far-e.near)**2))&&(Ph.copy(r).invert(),pi.copy(e.ray).applyMatrix4(Ph),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=x,I=y;M<I;M+=3){let R=o.getX(M),A=o.getX(M+1),O=o.getX(M+2);i=Rr(this,p,e,n,c,h,u,R,A,O),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let x=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);i=Rr(this,a,e,n,c,h,u,x,y,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=x,I=y;M<I;M+=3){let R=M,A=M+1,O=M+2;i=Rr(this,p,e,n,c,h,u,R,A,O),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let x=m,y=m+1,M=m+2;i=Rr(this,a,e,n,c,h,u,x,y,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function wp(s,e,t,n,i,r,a,o){let l;if(e.side===Et?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===bn,o),l===null)return null;Ar.copy(o),Ar.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ar);return c<t.near||c>t.far?null:{distance:c,point:Ar.clone(),object:s}}function Rr(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Hi),s.getVertexPosition(l,Vi),s.getVertexPosition(c,Gi);let h=wp(s,e,t,n,Hi,Vi,Gi,Er);if(h){i&&(Mr.fromBufferAttribute(i,o),Tr.fromBufferAttribute(i,l),wr.fromBufferAttribute(i,c),h.uv=qi.getInterpolation(Er,Hi,Vi,Gi,Mr,Tr,wr,new Te)),r&&(Mr.fromBufferAttribute(r,o),Tr.fromBufferAttribute(r,l),wr.fromBufferAttribute(r,c),h.uv1=qi.getInterpolation(Er,Hi,Vi,Gi,Mr,Tr,wr,new Te),h.uv2=h.uv1),a&&(Lh.fromBufferAttribute(a,o),Nh.fromBufferAttribute(a,l),Dh.fromBufferAttribute(a,c),h.normal=qi.getInterpolation(Er,Hi,Vi,Gi,Lh,Nh,Dh,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};qi.getNormal(Hi,Vi,Gi,u.normal),h.face=u}return h}var sn=class s extends Nt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function g(_,m,p,x,y,M,I,R,A,O,S){let E=M/A,z=I/O,q=M/2,K=I/2,L=R/2,U=A+1,W=O+1,Z=0,Y=0,X=new C;for(let te=0;te<W;te++){let se=te*z-K;for(let fe=0;fe<U;fe++){let G=fe*E-q;X[_]=G*x,X[m]=se*y,X[p]=L,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[p]=R>0?1:-1,h.push(X.x,X.y,X.z),u.push(fe/A),u.push(1-te/O),Z+=1}}for(let te=0;te<O;te++)for(let se=0;se<A;se++){let fe=f+se+U*te,G=f+se+U*(te+1),J=f+(se+1)+U*(te+1),de=f+(se+1)+U*te;l.push(fe,G,de),l.push(G,J,de),Y+=6}o.addGroup(d,Y,S),d+=Y,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function rs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function zt(s){let e={};for(let t=0;t<s.length;t++){let n=rs(s[t]);for(let i in n)e[i]=n[i]}return e}function Ep(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Bu(s){return s.getRenderTarget()===null?s.outputColorSpace:et.workingColorSpace}var xl={clone:rs,merge:zt},Ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends jt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ap,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=Ep(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},jr=class extends lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Nn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yt=class extends jr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wi=-90,Xi=1,Fo=class extends lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new yt(Wi,Xi,e,t);i.layers=this.layers,this.add(i);let r=new yt(Wi,Xi,e,t);r.layers=this.layers,this.add(r);let a=new yt(Wi,Xi,e,t);a.layers=this.layers,this.add(a);let o=new yt(Wi,Xi,e,t);o.layers=this.layers,this.add(o);let l=new yt(Wi,Xi,e,t);l.layers=this.layers,this.add(l);let c=new yt(Wi,Xi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Jr=class extends Lt{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:es,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zo=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Ds("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===bi?nt:tn),this.texture=new Jr(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ht}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new sn(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Et,blending:Zn});r.uniforms.tEquirect.value=t;let a=new $e(i,r),o=t.minFilter;return t.minFilter===Qn&&(t.minFilter=Ht),new Fo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},xo=new C,Cp=new C,Pp=new ze,fn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=xo.subVectors(n,t).cross(Cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(xo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pp.getNormalMatrix(e),i=this.coplanarPoint(xo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mi=new Zt,Cr=new C,zs=class{constructor(e=new fn,t=new fn,n=new fn,i=new fn,r=new fn,a=new fn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],_=i[10],m=i[11],p=i[12],x=i[13],y=i[14],M=i[15];if(n[0].setComponents(l-r,f-c,m-d,M-p).normalize(),n[1].setComponents(l+r,f+c,m+d,M+p).normalize(),n[2].setComponents(l+a,f+h,m+g,M+x).normalize(),n[3].setComponents(l-a,f-h,m-g,M-x).normalize(),n[4].setComponents(l-o,f-u,m-_,M-y).normalize(),t===Nn)n[5].setComponents(l+o,f+u,m+_,M+y).normalize();else if(t===Gr)n[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){return mi.center.set(0,0,0),mi.radius=.7071067811865476,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Cr.x=i.normal.x>0?e.max.x:e.min.x,Cr.y=i.normal.y>0?e.max.y:e.min.y,Cr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Fu(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ip(s,e){let t=e.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,f=c.usage,d=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,f),c.onUploadCallback();let _;if(u instanceof Float32Array)_=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=s.SHORT;else if(u instanceof Uint32Array)_=s.UNSIGNED_INT;else if(u instanceof Int32Array)_=s.INT;else if(u instanceof Int8Array)_=s.BYTE;else if(u instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,c),d.count===-1&&g.length===0&&s.bufferSubData(u,0,f),g.length!==0){for(let _=0,m=g.length;_<m;_++){let p=g[_];t?s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(t?s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var as=class s extends Nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let x=p*f-a;for(let y=0;y<c;y++){let M=y*u-r;g.push(M,-x,0),_.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let y=x+c*p,M=x+c*(p+1),I=x+1+c*(p+1),R=x+1+c*p;d.push(y,M,R),d.push(M,I,R)}this.setIndex(d),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Np=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Op=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,$p=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,tm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,nm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,im=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,hm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,vm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,wm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Am=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Im=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Lm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Om=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Bm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Vm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Ym=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,gg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,_g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Eg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Bg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Fg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,zg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,$g=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Zg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Jg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Qg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,n0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,a0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,o0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,l0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,c0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,h0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Fe={alphahash_fragment:Lp,alphahash_pars_fragment:Np,alphamap_fragment:Dp,alphamap_pars_fragment:Up,alphatest_fragment:Op,alphatest_pars_fragment:kp,aomap_fragment:Bp,aomap_pars_fragment:Fp,batching_pars_vertex:zp,batching_vertex:Hp,begin_vertex:Vp,beginnormal_vertex:Gp,bsdfs:Wp,iridescence_fragment:Xp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:qp,clipping_planes_pars_vertex:Kp,clipping_planes_vertex:Zp,color_fragment:jp,color_pars_fragment:Jp,color_pars_vertex:Qp,color_vertex:em,common:tm,cube_uv_reflection_fragment:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:am,emissivemap_pars_fragment:om,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:hm,envmap_common_pars_fragment:um,envmap_pars_fragment:dm,envmap_pars_vertex:fm,envmap_physical_pars_fragment:wm,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:_m,fog_pars_fragment:ym,gradientmap_pars_fragment:xm,lightmap_fragment:vm,lightmap_pars_fragment:bm,lights_lambert_fragment:Sm,lights_lambert_pars_fragment:Mm,lights_pars_begin:Tm,lights_toon_fragment:Em,lights_toon_pars_fragment:Am,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Pm,lights_physical_pars_fragment:Im,lights_fragment_begin:Lm,lights_fragment_maps:Nm,lights_fragment_end:Dm,logdepthbuf_fragment:Um,logdepthbuf_pars_fragment:Om,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Bm,map_fragment:Fm,map_pars_fragment:zm,map_particle_fragment:Hm,map_particle_pars_fragment:Vm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphcolor_vertex:Xm,morphnormal_vertex:$m,morphtarget_pars_vertex:Ym,morphtarget_vertex:qm,normal_fragment_begin:Km,normal_fragment_maps:Zm,normal_pars_fragment:jm,normal_pars_vertex:Jm,normal_vertex:Qm,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:ag,premultiplied_alpha_fragment:og,project_vertex:lg,dithering_fragment:cg,dithering_pars_fragment:hg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:dg,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:_g,skinning_pars_vertex:yg,skinning_vertex:xg,skinnormal_vertex:vg,specularmap_fragment:bg,specularmap_pars_fragment:Sg,tonemapping_fragment:Mg,tonemapping_pars_fragment:Tg,transmission_fragment:wg,transmission_pars_fragment:Eg,uv_pars_fragment:Ag,uv_pars_vertex:Rg,uv_vertex:Cg,worldpos_vertex:Pg,background_vert:Ig,background_frag:Lg,backgroundCube_vert:Ng,backgroundCube_frag:Dg,cube_vert:Ug,cube_frag:Og,depth_vert:kg,depth_frag:Bg,distanceRGBA_vert:Fg,distanceRGBA_frag:zg,equirect_vert:Hg,equirect_frag:Vg,linedashed_vert:Gg,linedashed_frag:Wg,meshbasic_vert:Xg,meshbasic_frag:$g,meshlambert_vert:Yg,meshlambert_frag:qg,meshmatcap_vert:Kg,meshmatcap_frag:Zg,meshnormal_vert:jg,meshnormal_frag:Jg,meshphong_vert:Qg,meshphong_frag:e0,meshphysical_vert:t0,meshphysical_frag:n0,meshtoon_vert:i0,meshtoon_frag:s0,points_vert:r0,points_frag:a0,shadow_vert:o0,shadow_frag:l0,sprite_vert:c0,sprite_frag:h0},he={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},xn={basic:{uniforms:zt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:zt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:zt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:zt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:zt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:zt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:zt([he.points,he.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:zt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:zt([he.common,he.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:zt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:zt([he.sprite,he.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:zt([he.common,he.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:zt([he.lights,he.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};xn.physical={uniforms:zt([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var Pr={r:0,b:0,g:0};function u0(s,e,t,n,i,r,a){let o=new Ae(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(m,p){let x=!1,y=p.isScene===!0?p.background:null;y&&y.isTexture&&(y=(p.backgroundBlurriness>0?t:e).get(y)),y===null?_(o,l):y&&y.isColor&&(_(y,1),x=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),y&&(y.isCubeTexture||y.mapping===_a)?(h===void 0&&(h=new $e(new sn(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:rs(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Et,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=et.getTransfer(y.colorSpace)!==ot,(u!==y||f!==y.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new $e(new as(2,2),new mn({name:"BackgroundMaterial",uniforms:rs(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=et.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,p){m.getRGB(Pr,Bu(s)),n.buffers.color.setClear(Pr.r,Pr.g,Pr.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),l=p,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(o,l)},render:g}}function d0(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function u(L,U,W,Z,Y){let X=!1;if(a){let te=_(Z,W,U);c!==te&&(c=te,d(c.object)),X=p(L,Z,W,Y),X&&x(L,Z,W,Y)}else{let te=U.wireframe===!0;(c.geometry!==Z.id||c.program!==W.id||c.wireframe!==te)&&(c.geometry=Z.id,c.program=W.id,c.wireframe=te,X=!0)}Y!==null&&t.update(Y,s.ELEMENT_ARRAY_BUFFER),(X||h)&&(h=!1,O(L,U,W,Z),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(L){return n.isWebGL2?s.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return n.isWebGL2?s.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function _(L,U,W){let Z=W.wireframe===!0,Y=o[L.id];Y===void 0&&(Y={},o[L.id]=Y);let X=Y[U.id];X===void 0&&(X={},Y[U.id]=X);let te=X[Z];return te===void 0&&(te=m(f()),X[Z]=te),te}function m(L){let U=[],W=[],Z=[];for(let Y=0;Y<i;Y++)U[Y]=0,W[Y]=0,Z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:W,attributeDivisors:Z,object:L,attributes:{},index:null}}function p(L,U,W,Z){let Y=c.attributes,X=U.attributes,te=0,se=W.getAttributes();for(let fe in se)if(se[fe].location>=0){let J=Y[fe],de=X[fe];if(de===void 0&&(fe==="instanceMatrix"&&L.instanceMatrix&&(de=L.instanceMatrix),fe==="instanceColor"&&L.instanceColor&&(de=L.instanceColor)),J===void 0||J.attribute!==de||de&&J.data!==de.data)return!0;te++}return c.attributesNum!==te||c.index!==Z}function x(L,U,W,Z){let Y={},X=U.attributes,te=0,se=W.getAttributes();for(let fe in se)if(se[fe].location>=0){let J=X[fe];J===void 0&&(fe==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),fe==="instanceColor"&&L.instanceColor&&(J=L.instanceColor));let de={};de.attribute=J,J&&J.data&&(de.data=J.data),Y[fe]=de,te++}c.attributes=Y,c.attributesNum=te,c.index=Z}function y(){let L=c.newAttributes;for(let U=0,W=L.length;U<W;U++)L[U]=0}function M(L){I(L,0)}function I(L,U){let W=c.newAttributes,Z=c.enabledAttributes,Y=c.attributeDivisors;W[L]=1,Z[L]===0&&(s.enableVertexAttribArray(L),Z[L]=1),Y[L]!==U&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,U),Y[L]=U)}function R(){let L=c.newAttributes,U=c.enabledAttributes;for(let W=0,Z=U.length;W<Z;W++)U[W]!==L[W]&&(s.disableVertexAttribArray(W),U[W]=0)}function A(L,U,W,Z,Y,X,te){te===!0?s.vertexAttribIPointer(L,U,W,Y,X):s.vertexAttribPointer(L,U,W,Z,Y,X)}function O(L,U,W,Z){if(n.isWebGL2===!1&&(L.isInstancedMesh||Z.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let Y=Z.attributes,X=W.getAttributes(),te=U.defaultAttributeValues;for(let se in X){let fe=X[se];if(fe.location>=0){let G=Y[se];if(G===void 0&&(se==="instanceMatrix"&&L.instanceMatrix&&(G=L.instanceMatrix),se==="instanceColor"&&L.instanceColor&&(G=L.instanceColor)),G!==void 0){let J=G.normalized,de=G.itemSize,be=t.get(G);if(be===void 0)continue;let xe=be.buffer,Ne=be.type,De=be.bytesPerElement,Re=n.isWebGL2===!0&&(Ne===s.INT||Ne===s.UNSIGNED_INT||G.gpuType===wu);if(G.isInterleavedBufferAttribute){let qe=G.data,k=qe.stride,St=G.offset;if(qe.isInstancedInterleavedBuffer){for(let we=0;we<fe.locationSize;we++)I(fe.location+we,qe.meshPerAttribute);L.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=qe.meshPerAttribute*qe.count)}else for(let we=0;we<fe.locationSize;we++)M(fe.location+we);s.bindBuffer(s.ARRAY_BUFFER,xe);for(let we=0;we<fe.locationSize;we++)A(fe.location+we,de/fe.locationSize,Ne,J,k*De,(St+de/fe.locationSize*we)*De,Re)}else{if(G.isInstancedBufferAttribute){for(let qe=0;qe<fe.locationSize;qe++)I(fe.location+qe,G.meshPerAttribute);L.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let qe=0;qe<fe.locationSize;qe++)M(fe.location+qe);s.bindBuffer(s.ARRAY_BUFFER,xe);for(let qe=0;qe<fe.locationSize;qe++)A(fe.location+qe,de/fe.locationSize,Ne,J,de*De,de/fe.locationSize*qe*De,Re)}}else if(te!==void 0){let J=te[se];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(fe.location,J);break;case 3:s.vertexAttrib3fv(fe.location,J);break;case 4:s.vertexAttrib4fv(fe.location,J);break;default:s.vertexAttrib1fv(fe.location,J)}}}}R()}function S(){q();for(let L in o){let U=o[L];for(let W in U){let Z=U[W];for(let Y in Z)g(Z[Y].object),delete Z[Y];delete U[W]}delete o[L]}}function E(L){if(o[L.id]===void 0)return;let U=o[L.id];for(let W in U){let Z=U[W];for(let Y in Z)g(Z[Y].object),delete Z[Y];delete U[W]}delete o[L.id]}function z(L){for(let U in o){let W=o[U];if(W[L.id]===void 0)continue;let Z=W[L.id];for(let Y in Z)g(Z[Y].object),delete Z[Y];delete W[L.id]}}function q(){K(),h=!0,c!==l&&(c=l,d(c.object))}function K(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:q,resetDefaultState:K,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:z,initAttributes:y,enableAttribute:M,disableUnusedAttributes:R}}function f0(s,e,t,n){let i=n.isWebGL2,r;function a(h){r=h}function o(h,u){s.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,g;if(i)d=s,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,u,f),t.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function p0(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,M=a||e.has("OES_texture_float"),I=y&&M,R=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:x,vertexTextures:y,floatFragmentTextures:M,floatVertexTextures:I,maxSamples:R}}function m0(s){let e=this,t=null,n=0,i=!1,r=!1,a=new fn,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,y=x*4,M=p.clippingState||null;l.value=M,M=h(g,f,y,d);for(let I=0;I!==y;++I)M[I]=t[I];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,M=d;y!==_;++y,M+=4)a.copy(u[y]).applyMatrix4(x,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function g0(s){let e=new WeakMap;function t(a,o){return o===Lo?a.mapping=es:o===No&&(a.mapping=ts),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Lo||o===No)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new zo(l.height/2);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var os=class extends jr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ki=4,Uh=[.125,.215,.35,.446,.526,.582],yi=20,vo=new os,Oh=new Ae,bo=null,So=0,Mo=0,gi=(1+Math.sqrt(5))/2,$i=1/gi,kh=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,gi,$i),new C(0,gi,-$i),new C($i,0,gi),new C(-$i,0,gi),new C(gi,$i,0),new C(-gi,$i,0)],ls=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){bo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bo,So,Mo),e.scissorTest=!1,Ir(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===es||e.mapping===ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:ks,format:en,colorSpace:xt,depthBuffer:!1},i=Bh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_0(r)),this._blurMaterial=y0(r,e,t)}return i}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,vo)}_sceneToCubeUV(e,t,n,i){let o=new yt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Oh),h.toneMapping=jn,h.autoClear=!1;let d=new At({name:"PMREM.Background",side:Et,depthWrite:!1,depthTest:!1}),g=new $e(new sn,d),_=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,_=!0):(d.color.copy(Oh),_=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let y=this._cubeSize;Ir(i,x*y,p>2?y:0,y,y),h.setRenderTarget(i),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===es||e.mapping===ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fh());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new $e(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ir(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,vo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=kh[(i-1)%kh.length];this._blur(e,i-1,i,r,a)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*yi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):yi;m>yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yi}`);let p=[],x=0;for(let A=0;A<yi;++A){let O=A/_,S=Math.exp(-O*O/2);p.push(S),A===0?x+=S:A<m&&(x+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let M=this._sizeLods[i],I=3*M*(i>y-Ki?i-y+Ki:0),R=4*(this._cubeSize-M);Ir(t,I,R,3*M,2*M),l.setRenderTarget(t),l.render(u,vo)}};function _0(s){let e=[],t=[],n=[],i=s,r=s-Ki+1+Uh.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>s-Ki?l=Uh[a-s+Ki-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*d),y=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let R=0;R<d;R++){let A=R%3*2/3-1,O=R>2?0:-1,S=[A,O,0,A+2/3,O,0,A+2/3,O+1,0,A,O,0,A+2/3,O+1,0,A,O+1,0];x.set(S,_*g*R),y.set(f,m*g*R);let E=[R,R,R,R,R,R];M.set(E,p*g*R)}let I=new Nt;I.setAttribute("position",new ft(x,_)),I.setAttribute("uv",new ft(y,m)),I.setAttribute("faceIndex",new ft(M,p)),e.push(I),i>Ki&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Bh(s,e,t){let n=new Un(s,e,t);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ir(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function y0(s,e,t){let n=new Float32Array(yi),i=new C(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Fh(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function zh(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function vl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function x0(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Lo||l===No,h=l===es||l===ts;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new ls(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&i(u)){t===null&&(t=new ls(s));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function v0(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function b0(s,e,t,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}f.removeEventListener("dispose",a),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let _=d[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],s.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let x=d.array;_=d.version;for(let y=0,M=x.length;y<M;y+=3){let I=x[y+0],R=x[y+1],A=x[y+2];f.push(I,R,R,A,A,I)}}else if(g!==void 0){let x=g.array;_=g.version;for(let y=0,M=x.length/3-1;y<M;y+=3){let I=y+0,R=y+1,A=y+2;f.push(I,R,R,A,A,I)}}else return;let m=new(Ou(f)?Zr:Kr)(f,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function S0(s,e,t,n){let i=n.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function h(d,g){s.drawElements(r,g,o,d*l),t.update(g,r,1)}function u(d,g,_){if(_===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,o,d*l,_),t.update(g,r,_)}function f(d,g,_){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(d[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,o,d,0,_);let p=0;for(let x=0;x<_;x++)p+=g[x];t.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function M0(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function T0(s,e){return s[0]-e[0]}function w0(s,e){return Math.abs(e[1])-Math.abs(s[1])}function E0(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,a=new it,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,_=r.get(h);if(_===void 0||_.count!==g){let L=function(){q.dispose(),r.delete(h),h.removeEventListener("dispose",L)};_!==void 0&&_.texture.dispose();let x=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,I=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],O=0;x===!0&&(O=1),y===!0&&(O=2),M===!0&&(O=3);let S=h.attributes.position.count*O,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let z=new Float32Array(S*E*4*g),q=new Yr(z,S,E,g);q.type=Ln,q.needsUpdate=!0;let K=O*4;for(let U=0;U<g;U++){let W=I[U],Z=R[U],Y=A[U],X=S*E*4*U;for(let te=0;te<W.count;te++){let se=te*K;x===!0&&(a.fromBufferAttribute(W,te),z[X+se+0]=a.x,z[X+se+1]=a.y,z[X+se+2]=a.z,z[X+se+3]=0),y===!0&&(a.fromBufferAttribute(Z,te),z[X+se+4]=a.x,z[X+se+5]=a.y,z[X+se+6]=a.z,z[X+se+7]=0),M===!0&&(a.fromBufferAttribute(Y,te),z[X+se+8]=a.x,z[X+se+9]=a.y,z[X+se+10]=a.z,z[X+se+11]=Y.itemSize===4?a.w:1)}}_={count:g,texture:q,size:new Te(S,E)},r.set(h,_),h.addEventListener("dispose",L)}let m=0;for(let x=0;x<f.length;x++)m+=f[x];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",p),u.getUniforms().setValue(s,"morphTargetInfluences",f),u.getUniforms().setValue(s,"morphTargetsTexture",_.texture,t),u.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}else{let d=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let y=0;y<d;y++)g[y]=[y,0];n[h.id]=g}for(let y=0;y<d;y++){let M=g[y];M[0]=y,M[1]=f[y]}g.sort(w0);for(let y=0;y<8;y++)y<d&&g[y][1]?(o[y][0]=g[y][0],o[y][1]=g[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(T0);let _=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let y=0;y<8;y++){let M=o[y],I=M[0],R=M[1];I!==Number.MAX_SAFE_INTEGER&&R?(_&&h.getAttribute("morphTarget"+y)!==_[I]&&h.setAttribute("morphTarget"+y,_[I]),m&&h.getAttribute("morphNormal"+y)!==m[I]&&h.setAttribute("morphNormal"+y,m[I]),i[y]=R,p+=R):(_&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),m&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),i[y]=0)}let x=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",x),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function A0(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Qr=class extends Lt{constructor(e,t,n,i,r,a,o,l,c,h){if(h=h!==void 0?h:vi,h!==vi&&h!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vi&&(n=qn),n===void 0&&h===ns&&(n=xi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:_t,this.minFilter=l!==void 0?l:_t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zu=new Lt,Hu=new Qr(1,1);Hu.compareFunction=Uu;var Vu=new Yr,Gu=new Bo,Wu=new Jr,Hh=[],Vh=[],Gh=new Float32Array(16),Wh=new Float32Array(9),Xh=new Float32Array(4);function ps(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Hh[i];if(r===void 0&&(r=new Float32Array(i),Hh[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function vt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function bt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function va(s,e){let t=Vh[e];t===void 0&&(t=new Int32Array(e),Vh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function R0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function C0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;s.uniform2fv(this.addr,e),bt(t,e)}}function P0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;s.uniform3fv(this.addr,e),bt(t,e)}}function I0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;s.uniform4fv(this.addr,e),bt(t,e)}}function L0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,n))return;Xh.set(n),s.uniformMatrix2fv(this.addr,!1,Xh),bt(t,n)}}function N0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,n))return;Wh.set(n),s.uniformMatrix3fv(this.addr,!1,Wh),bt(t,n)}}function D0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,n))return;Gh.set(n),s.uniformMatrix4fv(this.addr,!1,Gh),bt(t,n)}}function U0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function O0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;s.uniform2iv(this.addr,e),bt(t,e)}}function k0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;s.uniform3iv(this.addr,e),bt(t,e)}}function B0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;s.uniform4iv(this.addr,e),bt(t,e)}}function F0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function z0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;s.uniform2uiv(this.addr,e),bt(t,e)}}function H0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;s.uniform3uiv(this.addr,e),bt(t,e)}}function V0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;s.uniform4uiv(this.addr,e),bt(t,e)}}function G0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Hu:zu;t.setTexture2D(e||r,i)}function W0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Gu,i)}function X0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Wu,i)}function $0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Vu,i)}function Y0(s){switch(s){case 5126:return R0;case 35664:return C0;case 35665:return P0;case 35666:return I0;case 35674:return L0;case 35675:return N0;case 35676:return D0;case 5124:case 35670:return U0;case 35667:case 35671:return O0;case 35668:case 35672:return k0;case 35669:case 35673:return B0;case 5125:return F0;case 36294:return z0;case 36295:return H0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return $0}}function q0(s,e){s.uniform1fv(this.addr,e)}function K0(s,e){let t=ps(e,this.size,2);s.uniform2fv(this.addr,t)}function Z0(s,e){let t=ps(e,this.size,3);s.uniform3fv(this.addr,t)}function j0(s,e){let t=ps(e,this.size,4);s.uniform4fv(this.addr,t)}function J0(s,e){let t=ps(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Q0(s,e){let t=ps(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function e_(s,e){let t=ps(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function t_(s,e){s.uniform1iv(this.addr,e)}function n_(s,e){s.uniform2iv(this.addr,e)}function i_(s,e){s.uniform3iv(this.addr,e)}function s_(s,e){s.uniform4iv(this.addr,e)}function r_(s,e){s.uniform1uiv(this.addr,e)}function a_(s,e){s.uniform2uiv(this.addr,e)}function o_(s,e){s.uniform3uiv(this.addr,e)}function l_(s,e){s.uniform4uiv(this.addr,e)}function c_(s,e,t){let n=this.cache,i=e.length,r=va(t,i);vt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||zu,r[a])}function h_(s,e,t){let n=this.cache,i=e.length,r=va(t,i);vt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Gu,r[a])}function u_(s,e,t){let n=this.cache,i=e.length,r=va(t,i);vt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Wu,r[a])}function d_(s,e,t){let n=this.cache,i=e.length,r=va(t,i);vt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Vu,r[a])}function f_(s){switch(s){case 5126:return q0;case 35664:return K0;case 35665:return Z0;case 35666:return j0;case 35674:return J0;case 35675:return Q0;case 35676:return e_;case 5124:case 35670:return t_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return a_;case 36295:return o_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}var Ho=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Y0(t.type)}},Vo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f_(t.type)}},Go=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},To=/(\w+)(\])?(\[|\.)?/g;function $h(s,e){s.seq.push(e),s.map[e.id]=e}function p_(s,e,t){let n=s.name,i=n.length;for(To.lastIndex=0;;){let r=To.exec(n),a=To.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){$h(t,c===void 0?new Ho(o,s,e):new Vo(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Go(o),$h(t,u)),t=u}}}var Qi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);p_(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Yh(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var m_=37297,g_=0;function __(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function y_(s){let e=et.getPrimaries(et.workingColorSpace),t=et.getPrimaries(s),n;switch(e===t?n="":e===Vr&&t===Hr?n="LinearDisplayP3ToLinearSRGB":e===Hr&&t===Vr&&(n="LinearSRGBToLinearDisplayP3"),s){case xt:case xa:return[n,"LinearTransferOETF"];case nt:case gl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function qh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+__(s.getShaderSource(e),a)}else return i}function x_(s,e){let t=y_(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function v_(s,e){let t;switch(e){case Ef:t="Linear";break;case Af:t="Reinhard";break;case Rf:t="OptimizedCineon";break;case fl:t="ACESFilmic";break;case Pf:t="AgX";break;case Cf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function b_(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Zi).join(`
`)}function S_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Zi).join(`
`)}function M_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Zi(s){return s!==""}function Kh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wo(s){return s.replace(w_,A_)}var E_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function A_(s,e){let t=Fe[e];if(t===void 0){let n=E_.get(e);if(n!==void 0)t=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Wo(t)}var R_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(s){return s.replace(R_,C_)}function C_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Jh(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function P_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ga?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Qd?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===In&&(e="SHADOWMAP_TYPE_VSM"),e}function I_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case es:case ts:e="ENVMAP_TYPE_CUBE";break;case _a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function L_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ts:e="ENVMAP_MODE_REFRACTION";break}return e}function N_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Mu:e="ENVMAP_BLENDING_MULTIPLY";break;case Tf:e="ENVMAP_BLENDING_MIX";break;case wf:e="ENVMAP_BLENDING_ADD";break}return e}function D_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function U_(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=P_(t),c=I_(t),h=L_(t),u=N_(t),f=D_(t),d=t.isWebGL2?"":b_(t),g=S_(t),_=M_(r),m=i.createProgram(),p,x,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Zi).join(`
`),p.length>0&&(p+=`
`),x=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Zi).join(`
`),x.length>0&&(x+=`
`)):(p=[Jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),x=[d,Jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?Fe.tonemapping_pars_fragment:"",t.toneMapping!==jn?v_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,x_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zi).join(`
`)),a=Wo(a),a=Kh(a,t),a=Zh(a,t),o=Wo(o),o=Kh(o,t),o=Zh(o,t),a=jh(a),o=jh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,x=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=y+p+a,I=y+x+o,R=Yh(i,i.VERTEX_SHADER,M),A=Yh(i,i.FRAGMENT_SHADER,I);i.attachShader(m,R),i.attachShader(m,A),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function O(q){if(s.debug.checkShaderErrors){let K=i.getProgramInfoLog(m).trim(),L=i.getShaderInfoLog(R).trim(),U=i.getShaderInfoLog(A).trim(),W=!0,Z=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,R,A);else{let Y=qh(i,R,"vertex"),X=qh(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+K+`
`+Y+`
`+X)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(L===""||U==="")&&(Z=!1);Z&&(q.diagnostics={runnable:W,programLog:K,vertexShader:{log:L,prefix:p},fragmentShader:{log:U,prefix:x}})}i.deleteShader(R),i.deleteShader(A),S=new Qi(i,m),E=T_(i,m)}let S;this.getUniforms=function(){return S===void 0&&O(this),S};let E;this.getAttributes=function(){return E===void 0&&O(this),E};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=i.getProgramParameter(m,m_)),z},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=R,this.fragmentShader=A,this}var O_=0,Xo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $o(e),t.set(e,n)),n}},$o=class{constructor(e){this.id=O_++,this.code=e,this.usedTimes=0}};function k_(s,e,t,n,i,r,a){let o=new Fs,l=new Xo,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return S===0?"uv":`uv${S}`}function m(S,E,z,q,K){let L=q.fog,U=K.geometry,W=S.isMeshStandardMaterial?q.environment:null,Z=(S.isMeshStandardMaterial?t:e).get(S.envMap||W),Y=Z&&Z.mapping===_a?Z.image.height:null,X=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let te=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,se=te!==void 0?te.length:0,fe=0;U.morphAttributes.position!==void 0&&(fe=1),U.morphAttributes.normal!==void 0&&(fe=2),U.morphAttributes.color!==void 0&&(fe=3);let G,J,de,be;if(X){let kt=xn[X];G=kt.vertexShader,J=kt.fragmentShader}else G=S.vertexShader,J=S.fragmentShader,l.update(S),de=l.getVertexShaderID(S),be=l.getFragmentShaderID(S);let xe=s.getRenderTarget(),Ne=K.isInstancedMesh===!0,De=K.isBatchedMesh===!0,Re=!!S.map,qe=!!S.matcap,k=!!Z,St=!!S.aoMap,we=!!S.lightMap,Ie=!!S.bumpMap,_e=!!S.normalMap,at=!!S.displacementMap,Ue=!!S.emissiveMap,w=!!S.metalnessMap,b=!!S.roughnessMap,B=S.anisotropy>0,ie=S.clearcoat>0,ee=S.iridescence>0,ne=S.sheen>0,ye=S.transmission>0,ue=B&&!!S.anisotropyMap,ge=ie&&!!S.clearcoatMap,Ce=ie&&!!S.clearcoatNormalMap,ke=ie&&!!S.clearcoatRoughnessMap,Q=ee&&!!S.iridescenceMap,Ke=ee&&!!S.iridescenceThicknessMap,P=ne&&!!S.sheenColorMap,j=ne&&!!S.sheenRoughnessMap,ce=!!S.specularMap,re=!!S.specularColorMap,ve=!!S.specularIntensityMap,We=ye&&!!S.transmissionMap,Ze=ye&&!!S.thicknessMap,Ve=!!S.gradientMap,le=!!S.alphaMap,N=S.alphaTest>0,ae=!!S.alphaHash,oe=!!S.extensions,Ee=!!U.attributes.uv1,Se=!!U.attributes.uv2,je=!!U.attributes.uv3,Je=jn;return S.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Je=s.toneMapping),{isWebGL2:h,shaderID:X,shaderType:S.type,shaderName:S.name,vertexShader:G,fragmentShader:J,defines:S.defines,customVertexShaderID:de,customFragmentShaderID:be,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:De,instancing:Ne,instancingColor:Ne&&K.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:xe===null?s.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:xt,map:Re,matcap:qe,envMap:k,envMapMode:k&&Z.mapping,envMapCubeUVHeight:Y,aoMap:St,lightMap:we,bumpMap:Ie,normalMap:_e,displacementMap:f&&at,emissiveMap:Ue,normalMapObjectSpace:_e&&S.normalMapType===Gf,normalMapTangentSpace:_e&&S.normalMapType===Du,metalnessMap:w,roughnessMap:b,anisotropy:B,anisotropyMap:ue,clearcoat:ie,clearcoatMap:ge,clearcoatNormalMap:Ce,clearcoatRoughnessMap:ke,iridescence:ee,iridescenceMap:Q,iridescenceThicknessMap:Ke,sheen:ne,sheenColorMap:P,sheenRoughnessMap:j,specularMap:ce,specularColorMap:re,specularIntensityMap:ve,transmission:ye,transmissionMap:We,thicknessMap:Ze,gradientMap:Ve,opaque:S.transparent===!1&&S.blending===ji,alphaMap:le,alphaTest:N,alphaHash:ae,combine:S.combine,mapUv:Re&&_(S.map.channel),aoMapUv:St&&_(S.aoMap.channel),lightMapUv:we&&_(S.lightMap.channel),bumpMapUv:Ie&&_(S.bumpMap.channel),normalMapUv:_e&&_(S.normalMap.channel),displacementMapUv:at&&_(S.displacementMap.channel),emissiveMapUv:Ue&&_(S.emissiveMap.channel),metalnessMapUv:w&&_(S.metalnessMap.channel),roughnessMapUv:b&&_(S.roughnessMap.channel),anisotropyMapUv:ue&&_(S.anisotropyMap.channel),clearcoatMapUv:ge&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:P&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:j&&_(S.sheenRoughnessMap.channel),specularMapUv:ce&&_(S.specularMap.channel),specularColorMapUv:re&&_(S.specularColorMap.channel),specularIntensityMapUv:ve&&_(S.specularIntensityMap.channel),transmissionMapUv:We&&_(S.transmissionMap.channel),thicknessMapUv:Ze&&_(S.thicknessMap.channel),alphaMapUv:le&&_(S.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(_e||B),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:Ee,vertexUv2s:Se,vertexUv3s:je,pointsUvs:K.isPoints===!0&&!!U.attributes.uv&&(Re||le),fog:!!L,useFog:S.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:K.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:fe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:Je,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Re&&S.map.isVideoTexture===!0&&et.getTransfer(S.map.colorSpace)===ot,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===It,flipSided:S.side===Et,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:oe&&S.extensions.derivatives===!0,extensionFragDepth:oe&&S.extensions.fragDepth===!0,extensionDrawBuffers:oe&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:oe&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:oe&&S.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function p(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let z in S.defines)E.push(z),E.push(S.defines[z]);return S.isRawShaderMaterial===!1&&(x(E,S),y(E,S),E.push(s.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function x(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function y(S,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),S.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),S.push(o.mask)}function M(S){let E=g[S.type],z;if(E){let q=xn[E];z=xl.clone(q.uniforms)}else z=S.uniforms;return z}function I(S,E){let z;for(let q=0,K=c.length;q<K;q++){let L=c[q];if(L.cacheKey===E){z=L,++z.usedTimes;break}}return z===void 0&&(z=new U_(s,E,S,r),c.push(z)),z}function R(S){if(--S.usedTimes===0){let E=c.indexOf(S);c[E]=c[c.length-1],c.pop(),S.destroy()}}function A(S){l.remove(S)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:I,releaseProgram:R,releaseShaderCache:A,programs:c,dispose:O}}function B_(){let s=new WeakMap;function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function t(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function F_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Qh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function eu(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,f,d,g,_,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function o(u,f,d,g,_,m){let p=a(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(u,f,d,g,_,m){let p=a(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||F_),n.length>1&&n.sort(f||Qh),i.length>1&&i.sort(f||Qh)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function z_(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new eu,s.set(n,[a])):i>=r.length?(a=new eu,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function H_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ae};break;case"SpotLight":t={position:new C,direction:new C,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function V_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var G_=0;function W_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function X_(s,e){let t=new H_,n=V_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new C);let r=new C,a=new He,o=new He;function l(h,u){let f=0,d=0,g=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let _=0,m=0,p=0,x=0,y=0,M=0,I=0,R=0,A=0,O=0,S=0;h.sort(W_);let E=u===!0?Math.PI:1;for(let q=0,K=h.length;q<K;q++){let L=h[q],U=L.color,W=L.intensity,Z=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=U.r*W*E,d+=U.g*W*E,g+=U.b*W*E;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],W);S++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity*E),L.castShadow){let te=L.shadow,se=n.get(L);se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,i.directionalShadow[_]=se,i.directionalShadowMap[_]=Y,i.directionalShadowMatrix[_]=L.shadow.matrix,M++}i.directional[_]=X,_++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(U).multiplyScalar(W*E),X.distance=Z,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[p]=X;let te=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,te.updateMatrices(L),L.castShadow&&O++),i.spotLightMatrix[p]=te.matrix,L.castShadow){let se=n.get(L);se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,i.spotShadow[p]=se,i.spotShadowMap[p]=Y,R++}p++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(U).multiplyScalar(W),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[x]=X,x++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity*E),X.distance=L.distance,X.decay=L.decay,L.castShadow){let te=L.shadow,se=n.get(L);se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,se.shadowCameraNear=te.camera.near,se.shadowCameraFar=te.camera.far,i.pointShadow[m]=se,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=L.shadow.matrix,I++}i.point[m]=X,m++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(W*E),X.groundColor.copy(L.groundColor).multiplyScalar(W*E),i.hemi[y]=X,y++}}x>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=g;let z=i.hash;(z.directionalLength!==_||z.pointLength!==m||z.spotLength!==p||z.rectAreaLength!==x||z.hemiLength!==y||z.numDirectionalShadows!==M||z.numPointShadows!==I||z.numSpotShadows!==R||z.numSpotMaps!==A||z.numLightProbes!==S)&&(i.directional.length=_,i.spot.length=p,i.rectArea.length=x,i.point.length=m,i.hemi.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=I,i.pointShadowMap.length=I,i.spotShadow.length=R,i.spotShadowMap.length=R,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=I,i.spotLightMatrix.length=R+A-O,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=S,z.directionalLength=_,z.pointLength=m,z.spotLength=p,z.rectAreaLength=x,z.hemiLength=y,z.numDirectionalShadows=M,z.numPointShadows=I,z.numSpotShadows=R,z.numSpotMaps=A,z.numLightProbes=S,i.version=G_++)}function c(h,u){let f=0,d=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let x=0,y=h.length;x<y;x++){let M=h[x];if(M.isDirectionalLight){let I=i.directional[f];I.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(p),f++}else if(M.isSpotLight){let I=i.spot[g];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let I=i.rectArea[_];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(p),o.identity(),a.copy(M.matrixWorld),a.premultiply(p),o.extractRotation(a),I.halfWidth.set(M.width*.5,0,0),I.halfHeight.set(0,M.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let I=i.point[d];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let I=i.hemi[m];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:i}}function tu(s,e){let t=new X_(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function a(u){n.push(u)}function o(u){i.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $_(s,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new tu(s,e),t.set(r,[l])):a>=o.length?(l=new tu(s,e),o.push(l)):l=o[a],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var Yo=class extends jt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qo=class extends jt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function K_(s,e,t){let n=new zs,i=new Te,r=new Te,a=new it,o=new Yo({depthPacking:Vf}),l=new qo,c={},h=t.maxTextureSize,u={[bn]:Et,[Et]:bn,[It]:It},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Y_,fragmentShader:q_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Nt;g.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $e(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ga;let p=this.type;this.render=function(R,A,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let S=s.getRenderTarget(),E=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),q=s.state;q.setBlending(Zn),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let K=p!==In&&this.type===In,L=p===In&&this.type!==In;for(let U=0,W=R.length;U<W;U++){let Z=R[U],Y=Z.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let X=Y.getFrameExtents();if(i.multiply(X),r.copy(Y.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/X.x),i.x=r.x*X.x,Y.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/X.y),i.y=r.y*X.y,Y.mapSize.y=r.y)),Y.map===null||K===!0||L===!0){let se=this.type!==In?{minFilter:_t,magFilter:_t}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Un(i.x,i.y,se),Y.map.texture.name=Z.name+".shadowMap",Y.camera.updateProjectionMatrix()}s.setRenderTarget(Y.map),s.clear();let te=Y.getViewportCount();for(let se=0;se<te;se++){let fe=Y.getViewport(se);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),q.viewport(a),Y.updateMatrices(Z,se),n=Y.getFrustum(),M(A,O,Y.camera,Z,this.type)}Y.isPointLightShadow!==!0&&this.type===In&&x(Y,O),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,E,z)};function x(R,A){let O=e.update(_);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Un(i.x,i.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(A,null,O,f,_,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(A,null,O,d,_,null)}function y(R,A,O,S){let E=null,z=O.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(z!==void 0)E=z;else if(E=O.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let q=E.uuid,K=A.uuid,L=c[q];L===void 0&&(L={},c[q]=L);let U=L[K];U===void 0&&(U=E.clone(),L[K]=U,A.addEventListener("dispose",I)),E=U}if(E.visible=A.visible,E.wireframe=A.wireframe,S===In?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:u[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,O.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let q=s.properties.get(E);q.light=O}return E}function M(R,A,O,S,E){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&E===In)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,R.matrixWorld);let K=e.update(R),L=R.material;if(Array.isArray(L)){let U=K.groups;for(let W=0,Z=U.length;W<Z;W++){let Y=U[W],X=L[Y.materialIndex];if(X&&X.visible){let te=y(R,X,S,E);R.onBeforeShadow(s,R,A,O,K,te,Y),s.renderBufferDirect(O,null,K,te,R,Y),R.onAfterShadow(s,R,A,O,K,te,Y)}}}else if(L.visible){let U=y(R,L,S,E);R.onBeforeShadow(s,R,A,O,K,U,null),s.renderBufferDirect(O,null,K,U,R,null),R.onAfterShadow(s,R,A,O,K,U,null)}}let q=R.children;for(let K=0,L=q.length;K<L;K++)M(q[K],A,O,S,E)}function I(R){R.target.removeEventListener("dispose",I);for(let O in c){let S=c[O],E=R.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}function Z_(s,e,t){let n=t.isWebGL2;function i(){let N=!1,ae=new it,oe=null,Ee=new it(0,0,0,0);return{setMask:function(Se){oe!==Se&&!N&&(s.colorMask(Se,Se,Se,Se),oe=Se)},setLocked:function(Se){N=Se},setClear:function(Se,je,Je,Mt,kt){kt===!0&&(Se*=Mt,je*=Mt,Je*=Mt),ae.set(Se,je,Je,Mt),Ee.equals(ae)===!1&&(s.clearColor(Se,je,Je,Mt),Ee.copy(ae))},reset:function(){N=!1,oe=null,Ee.set(-1,0,0,0)}}}function r(){let N=!1,ae=null,oe=null,Ee=null;return{setTest:function(Se){Se?De(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(Se){ae!==Se&&!N&&(s.depthMask(Se),ae=Se)},setFunc:function(Se){if(oe!==Se){switch(Se){case _f:s.depthFunc(s.NEVER);break;case yf:s.depthFunc(s.ALWAYS);break;case xf:s.depthFunc(s.LESS);break;case Br:s.depthFunc(s.LEQUAL);break;case vf:s.depthFunc(s.EQUAL);break;case bf:s.depthFunc(s.GEQUAL);break;case Sf:s.depthFunc(s.GREATER);break;case Mf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}oe=Se}},setLocked:function(Se){N=Se},setClear:function(Se){Ee!==Se&&(s.clearDepth(Se),Ee=Se)},reset:function(){N=!1,ae=null,oe=null,Ee=null}}}function a(){let N=!1,ae=null,oe=null,Ee=null,Se=null,je=null,Je=null,Mt=null,kt=null;return{setTest:function(st){N||(st?De(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(st){ae!==st&&!N&&(s.stencilMask(st),ae=st)},setFunc:function(st,Bt,gn){(oe!==st||Ee!==Bt||Se!==gn)&&(s.stencilFunc(st,Bt,gn),oe=st,Ee=Bt,Se=gn)},setOp:function(st,Bt,gn){(je!==st||Je!==Bt||Mt!==gn)&&(s.stencilOp(st,Bt,gn),je=st,Je=Bt,Mt=gn)},setLocked:function(st){N=st},setClear:function(st){kt!==st&&(s.clearStencil(st),kt=st)},reset:function(){N=!1,ae=null,oe=null,Ee=null,Se=null,je=null,Je=null,Mt=null,kt=null}}}let o=new i,l=new r,c=new a,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,_=[],m=null,p=!1,x=null,y=null,M=null,I=null,R=null,A=null,O=null,S=new Ae(0,0,0),E=0,z=!1,q=null,K=null,L=null,U=null,W=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,X=0,te=s.getParameter(s.VERSION);te.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(te)[1]),Y=X>=1):te.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),Y=X>=2);let se=null,fe={},G=s.getParameter(s.SCISSOR_BOX),J=s.getParameter(s.VIEWPORT),de=new it().fromArray(G),be=new it().fromArray(J);function xe(N,ae,oe,Ee){let Se=new Uint8Array(4),je=s.createTexture();s.bindTexture(N,je),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Je=0;Je<oe;Je++)n&&(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)?s.texImage3D(ae,0,s.RGBA,1,1,Ee,0,s.RGBA,s.UNSIGNED_BYTE,Se):s.texImage2D(ae+Je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Se);return je}let Ne={};Ne[s.TEXTURE_2D]=xe(s.TEXTURE_2D,s.TEXTURE_2D,1),Ne[s.TEXTURE_CUBE_MAP]=xe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ne[s.TEXTURE_2D_ARRAY]=xe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ne[s.TEXTURE_3D]=xe(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),De(s.DEPTH_TEST),l.setFunc(Br),Ue(!1),w(Uc),De(s.CULL_FACE),_e(Zn);function De(N){f[N]!==!0&&(s.enable(N),f[N]=!0)}function Re(N){f[N]!==!1&&(s.disable(N),f[N]=!1)}function qe(N,ae){return d[N]!==ae?(s.bindFramebuffer(N,ae),d[N]=ae,n&&(N===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ae),N===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ae)),!0):!1}function k(N,ae){let oe=_,Ee=!1;if(N)if(oe=g.get(ae),oe===void 0&&(oe=[],g.set(ae,oe)),N.isWebGLMultipleRenderTargets){let Se=N.texture;if(oe.length!==Se.length||oe[0]!==s.COLOR_ATTACHMENT0){for(let je=0,Je=Se.length;je<Je;je++)oe[je]=s.COLOR_ATTACHMENT0+je;oe.length=Se.length,Ee=!0}}else oe[0]!==s.COLOR_ATTACHMENT0&&(oe[0]=s.COLOR_ATTACHMENT0,Ee=!0);else oe[0]!==s.BACK&&(oe[0]=s.BACK,Ee=!0);Ee&&(t.isWebGL2?s.drawBuffers(oe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(oe))}function St(N){return m!==N?(s.useProgram(N),m=N,!0):!1}let we={[_i]:s.FUNC_ADD,[tf]:s.FUNC_SUBTRACT,[nf]:s.FUNC_REVERSE_SUBTRACT};if(n)we[Fc]=s.MIN,we[zc]=s.MAX;else{let N=e.get("EXT_blend_minmax");N!==null&&(we[Fc]=N.MIN_EXT,we[zc]=N.MAX_EXT)}let Ie={[sf]:s.ZERO,[rf]:s.ONE,[af]:s.SRC_COLOR,[Po]:s.SRC_ALPHA,[df]:s.SRC_ALPHA_SATURATE,[hf]:s.DST_COLOR,[lf]:s.DST_ALPHA,[of]:s.ONE_MINUS_SRC_COLOR,[Io]:s.ONE_MINUS_SRC_ALPHA,[uf]:s.ONE_MINUS_DST_COLOR,[cf]:s.ONE_MINUS_DST_ALPHA,[ff]:s.CONSTANT_COLOR,[pf]:s.ONE_MINUS_CONSTANT_COLOR,[mf]:s.CONSTANT_ALPHA,[gf]:s.ONE_MINUS_CONSTANT_ALPHA};function _e(N,ae,oe,Ee,Se,je,Je,Mt,kt,st){if(N===Zn){p===!0&&(Re(s.BLEND),p=!1);return}if(p===!1&&(De(s.BLEND),p=!0),N!==ef){if(N!==x||st!==z){if((y!==_i||R!==_i)&&(s.blendEquation(s.FUNC_ADD),y=_i,R=_i),st)switch(N){case ji:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oc:s.blendFunc(s.ONE,s.ONE);break;case kc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case kc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,I=null,A=null,O=null,S.set(0,0,0),E=0,x=N,z=st}return}Se=Se||ae,je=je||oe,Je=Je||Ee,(ae!==y||Se!==R)&&(s.blendEquationSeparate(we[ae],we[Se]),y=ae,R=Se),(oe!==M||Ee!==I||je!==A||Je!==O)&&(s.blendFuncSeparate(Ie[oe],Ie[Ee],Ie[je],Ie[Je]),M=oe,I=Ee,A=je,O=Je),(Mt.equals(S)===!1||kt!==E)&&(s.blendColor(Mt.r,Mt.g,Mt.b,kt),S.copy(Mt),E=kt),x=N,z=!1}function at(N,ae){N.side===It?Re(s.CULL_FACE):De(s.CULL_FACE);let oe=N.side===Et;ae&&(oe=!oe),Ue(oe),N.blending===ji&&N.transparent===!1?_e(Zn):_e(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),o.setMask(N.colorWrite);let Ee=N.stencilWrite;c.setTest(Ee),Ee&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),B(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?De(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(N){q!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),q=N)}function w(N){N!==jd?(De(s.CULL_FACE),N!==K&&(N===Uc?s.cullFace(s.BACK):N===Jd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),K=N}function b(N){N!==L&&(Y&&s.lineWidth(N),L=N)}function B(N,ae,oe){N?(De(s.POLYGON_OFFSET_FILL),(U!==ae||W!==oe)&&(s.polygonOffset(ae,oe),U=ae,W=oe)):Re(s.POLYGON_OFFSET_FILL)}function ie(N){N?De(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function ee(N){N===void 0&&(N=s.TEXTURE0+Z-1),se!==N&&(s.activeTexture(N),se=N)}function ne(N,ae,oe){oe===void 0&&(se===null?oe=s.TEXTURE0+Z-1:oe=se);let Ee=fe[oe];Ee===void 0&&(Ee={type:void 0,texture:void 0},fe[oe]=Ee),(Ee.type!==N||Ee.texture!==ae)&&(se!==oe&&(s.activeTexture(oe),se=oe),s.bindTexture(N,ae||Ne[N]),Ee.type=N,Ee.texture=ae)}function ye(){let N=fe[se];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ue(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ce(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ke(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ke(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function P(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(N){de.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),de.copy(N))}function We(N){be.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),be.copy(N))}function Ze(N,ae){let oe=u.get(ae);oe===void 0&&(oe=new WeakMap,u.set(ae,oe));let Ee=oe.get(N);Ee===void 0&&(Ee=s.getUniformBlockIndex(ae,N.name),oe.set(N,Ee))}function Ve(N,ae){let Ee=u.get(ae).get(N);h.get(ae)!==Ee&&(s.uniformBlockBinding(ae,Ee,N.__bindingPointIndex),h.set(ae,Ee))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},se=null,fe={},d={},g=new WeakMap,_=[],m=null,p=!1,x=null,y=null,M=null,I=null,R=null,A=null,O=null,S=new Ae(0,0,0),E=0,z=!1,q=null,K=null,L=null,U=null,W=null,de.set(0,0,s.canvas.width,s.canvas.height),be.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:De,disable:Re,bindFramebuffer:qe,drawBuffers:k,useProgram:St,setBlending:_e,setMaterial:at,setFlipSided:Ue,setCullFace:w,setLineWidth:b,setPolygonOffset:B,setScissorTest:ie,activeTexture:ee,bindTexture:ne,unbindTexture:ye,compressedTexImage2D:ue,compressedTexImage3D:ge,texImage2D:ce,texImage3D:re,updateUBOMapping:Ze,uniformBlockBinding:Ve,texStorage2D:P,texStorage3D:j,texSubImage2D:Ce,texSubImage3D:ke,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ke,scissor:ve,viewport:We,reset:le}}function j_(s,e,t,n,i,r,a){let o=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,b){return d?new OffscreenCanvas(w,b):Bs("canvas")}function _(w,b,B,ie){let ee=1;if((w.width>ie||w.height>ie)&&(ee=ie/Math.max(w.width,w.height)),ee<1||b===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let ne=b?Wr:Math.floor,ye=ne(ee*w.width),ue=ne(ee*w.height);u===void 0&&(u=g(ye,ue));let ge=B?g(ye,ue):u;return ge.width=ye,ge.height=ue,ge.getContext("2d").drawImage(w,0,0,ye,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+ye+"x"+ue+")."),ge}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function m(w){return Oo(w.width)&&Oo(w.height)}function p(w){return o?!1:w.wrapS!==qt||w.wrapT!==qt||w.minFilter!==_t&&w.minFilter!==Ht}function x(w,b){return w.generateMipmaps&&b&&w.minFilter!==_t&&w.minFilter!==Ht}function y(w){s.generateMipmap(w)}function M(w,b,B,ie,ee=!1){if(o===!1)return b;if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ne=b;if(b===s.RED&&(B===s.FLOAT&&(ne=s.R32F),B===s.HALF_FLOAT&&(ne=s.R16F),B===s.UNSIGNED_BYTE&&(ne=s.R8)),b===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(ne=s.R8UI),B===s.UNSIGNED_SHORT&&(ne=s.R16UI),B===s.UNSIGNED_INT&&(ne=s.R32UI),B===s.BYTE&&(ne=s.R8I),B===s.SHORT&&(ne=s.R16I),B===s.INT&&(ne=s.R32I)),b===s.RG&&(B===s.FLOAT&&(ne=s.RG32F),B===s.HALF_FLOAT&&(ne=s.RG16F),B===s.UNSIGNED_BYTE&&(ne=s.RG8)),b===s.RGBA){let ye=ee?zr:et.getTransfer(ie);B===s.FLOAT&&(ne=s.RGBA32F),B===s.HALF_FLOAT&&(ne=s.RGBA16F),B===s.UNSIGNED_BYTE&&(ne=ye===ot?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function I(w,b,B){return x(w,B)===!0||w.isFramebufferTexture&&w.minFilter!==_t&&w.minFilter!==Ht?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function R(w){return w===_t||w===Fr||w===Is?s.NEAREST:s.LINEAR}function A(w){let b=w.target;b.removeEventListener("dispose",A),S(b),b.isVideoTexture&&h.delete(b)}function O(w){let b=w.target;b.removeEventListener("dispose",O),z(b)}function S(w){let b=n.get(w);if(b.__webglInit===void 0)return;let B=w.source,ie=f.get(B);if(ie){let ee=ie[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(w),Object.keys(ie).length===0&&f.delete(B)}n.remove(w)}function E(w){let b=n.get(w);s.deleteTexture(b.__webglTexture);let B=w.source,ie=f.get(B);delete ie[b.__cacheKey],a.memory.textures--}function z(w){let b=w.texture,B=n.get(w),ie=n.get(b);if(ie.__webglTexture!==void 0&&(s.deleteTexture(ie.__webglTexture),a.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(B.__webglFramebuffer[ee]))for(let ne=0;ne<B.__webglFramebuffer[ee].length;ne++)s.deleteFramebuffer(B.__webglFramebuffer[ee][ne]);else s.deleteFramebuffer(B.__webglFramebuffer[ee]);B.__webglDepthbuffer&&s.deleteRenderbuffer(B.__webglDepthbuffer[ee])}else{if(Array.isArray(B.__webglFramebuffer))for(let ee=0;ee<B.__webglFramebuffer.length;ee++)s.deleteFramebuffer(B.__webglFramebuffer[ee]);else s.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&s.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&s.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let ee=0;ee<B.__webglColorRenderbuffer.length;ee++)B.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(B.__webglColorRenderbuffer[ee]);B.__webglDepthRenderbuffer&&s.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let ee=0,ne=b.length;ee<ne;ee++){let ye=n.get(b[ee]);ye.__webglTexture&&(s.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(b[ee])}n.remove(b),n.remove(w)}let q=0;function K(){q=0}function L(){let w=q;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),q+=1,w}function U(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function W(w,b){let B=n.get(w);if(w.isVideoTexture&&at(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){let ie=w.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(B,w,b);return}}t.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+b)}function Z(w,b){let B=n.get(w);if(w.version>0&&B.__version!==w.version){de(B,w,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+b)}function Y(w,b){let B=n.get(w);if(w.version>0&&B.__version!==w.version){de(B,w,b);return}t.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+b)}function X(w,b){let B=n.get(w);if(w.version>0&&B.__version!==w.version){be(B,w,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+b)}let te={[Dn]:s.REPEAT,[qt]:s.CLAMP_TO_EDGE,[Os]:s.MIRRORED_REPEAT},se={[_t]:s.NEAREST,[Fr]:s.NEAREST_MIPMAP_NEAREST,[Is]:s.NEAREST_MIPMAP_LINEAR,[Ht]:s.LINEAR,[pl]:s.LINEAR_MIPMAP_NEAREST,[Qn]:s.LINEAR_MIPMAP_LINEAR},fe={[Wf]:s.NEVER,[Zf]:s.ALWAYS,[Xf]:s.LESS,[Uu]:s.LEQUAL,[$f]:s.EQUAL,[Kf]:s.GEQUAL,[Yf]:s.GREATER,[qf]:s.NOTEQUAL};function G(w,b,B){if(B?(s.texParameteri(w,s.TEXTURE_WRAP_S,te[b.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,te[b.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,te[b.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,se[b.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,se[b.minFilter])):(s.texParameteri(w,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(w,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(b.wrapS!==qt||b.wrapT!==qt)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(w,s.TEXTURE_MAG_FILTER,R(b.magFilter)),s.texParameteri(w,s.TEXTURE_MIN_FILTER,R(b.minFilter)),b.minFilter!==_t&&b.minFilter!==Ht&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,fe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ie=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===_t||b.minFilter!==Is&&b.minFilter!==Qn||b.type===Ln&&e.has("OES_texture_float_linear")===!1||o===!1&&b.type===ks&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||n.get(b).__currentAnisotropy)&&(s.texParameterf(w,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy)}}function J(w,b){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",A));let ie=b.source,ee=f.get(ie);ee===void 0&&(ee={},f.set(ie,ee));let ne=U(b);if(ne!==w.__cacheKey){ee[ne]===void 0&&(ee[ne]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ee[ne].usedTimes++;let ye=ee[w.__cacheKey];ye!==void 0&&(ee[w.__cacheKey].usedTimes--,ye.usedTimes===0&&E(b)),w.__cacheKey=ne,w.__webglTexture=ee[ne].texture}return B}function de(w,b,B){let ie=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ie=s.TEXTURE_3D);let ee=J(w,b),ne=b.source;t.bindTexture(ie,w.__webglTexture,s.TEXTURE0+B);let ye=n.get(ne);if(ne.version!==ye.__version||ee===!0){t.activeTexture(s.TEXTURE0+B);let ue=et.getPrimaries(et.workingColorSpace),ge=b.colorSpace===tn?null:et.getPrimaries(b.colorSpace),Ce=b.colorSpace===tn||ue===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let ke=p(b)&&m(b.image)===!1,Q=_(b.image,ke,!1,i.maxTextureSize);Q=Ue(b,Q);let Ke=m(Q)||o,P=r.convert(b.format,b.colorSpace),j=r.convert(b.type),ce=M(b.internalFormat,P,j,b.colorSpace,b.isVideoTexture);G(ie,b,Ke);let re,ve=b.mipmaps,We=o&&b.isVideoTexture!==!0&&ce!==Iu,Ze=ye.__version===void 0||ee===!0,Ve=I(b,Q,Ke);if(b.isDepthTexture)ce=s.DEPTH_COMPONENT,o?b.type===Ln?ce=s.DEPTH_COMPONENT32F:b.type===qn?ce=s.DEPTH_COMPONENT24:b.type===xi?ce=s.DEPTH24_STENCIL8:ce=s.DEPTH_COMPONENT16:b.type===Ln&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===vi&&ce===s.DEPTH_COMPONENT&&b.type!==ml&&b.type!==qn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=qn,j=r.convert(b.type)),b.format===ns&&ce===s.DEPTH_COMPONENT&&(ce=s.DEPTH_STENCIL,b.type!==xi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=xi,j=r.convert(b.type))),Ze&&(We?t.texStorage2D(s.TEXTURE_2D,1,ce,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,ce,Q.width,Q.height,0,P,j,null));else if(b.isDataTexture)if(ve.length>0&&Ke){We&&Ze&&t.texStorage2D(s.TEXTURE_2D,Ve,ce,ve[0].width,ve[0].height);for(let le=0,N=ve.length;le<N;le++)re=ve[le],We?t.texSubImage2D(s.TEXTURE_2D,le,0,0,re.width,re.height,P,j,re.data):t.texImage2D(s.TEXTURE_2D,le,ce,re.width,re.height,0,P,j,re.data);b.generateMipmaps=!1}else We?(Ze&&t.texStorage2D(s.TEXTURE_2D,Ve,ce,Q.width,Q.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,Q.width,Q.height,P,j,Q.data)):t.texImage2D(s.TEXTURE_2D,0,ce,Q.width,Q.height,0,P,j,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){We&&Ze&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,ce,ve[0].width,ve[0].height,Q.depth);for(let le=0,N=ve.length;le<N;le++)re=ve[le],b.format!==en?P!==null?We?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,re.width,re.height,Q.depth,P,re.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,ce,re.width,re.height,Q.depth,0,re.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?t.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,re.width,re.height,Q.depth,P,j,re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,le,ce,re.width,re.height,Q.depth,0,P,j,re.data)}else{We&&Ze&&t.texStorage2D(s.TEXTURE_2D,Ve,ce,ve[0].width,ve[0].height);for(let le=0,N=ve.length;le<N;le++)re=ve[le],b.format!==en?P!==null?We?t.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,re.width,re.height,P,re.data):t.compressedTexImage2D(s.TEXTURE_2D,le,ce,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?t.texSubImage2D(s.TEXTURE_2D,le,0,0,re.width,re.height,P,j,re.data):t.texImage2D(s.TEXTURE_2D,le,ce,re.width,re.height,0,P,j,re.data)}else if(b.isDataArrayTexture)We?(Ze&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,ce,Q.width,Q.height,Q.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,P,j,Q.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,ce,Q.width,Q.height,Q.depth,0,P,j,Q.data);else if(b.isData3DTexture)We?(Ze&&t.texStorage3D(s.TEXTURE_3D,Ve,ce,Q.width,Q.height,Q.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,P,j,Q.data)):t.texImage3D(s.TEXTURE_3D,0,ce,Q.width,Q.height,Q.depth,0,P,j,Q.data);else if(b.isFramebufferTexture){if(Ze)if(We)t.texStorage2D(s.TEXTURE_2D,Ve,ce,Q.width,Q.height);else{let le=Q.width,N=Q.height;for(let ae=0;ae<Ve;ae++)t.texImage2D(s.TEXTURE_2D,ae,ce,le,N,0,P,j,null),le>>=1,N>>=1}}else if(ve.length>0&&Ke){We&&Ze&&t.texStorage2D(s.TEXTURE_2D,Ve,ce,ve[0].width,ve[0].height);for(let le=0,N=ve.length;le<N;le++)re=ve[le],We?t.texSubImage2D(s.TEXTURE_2D,le,0,0,P,j,re):t.texImage2D(s.TEXTURE_2D,le,ce,P,j,re);b.generateMipmaps=!1}else We?(Ze&&t.texStorage2D(s.TEXTURE_2D,Ve,ce,Q.width,Q.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,P,j,Q)):t.texImage2D(s.TEXTURE_2D,0,ce,P,j,Q);x(b,Ke)&&y(ie),ye.__version=ne.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function be(w,b,B){if(b.image.length!==6)return;let ie=J(w,b),ee=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+B);let ne=n.get(ee);if(ee.version!==ne.__version||ie===!0){t.activeTexture(s.TEXTURE0+B);let ye=et.getPrimaries(et.workingColorSpace),ue=b.colorSpace===tn?null:et.getPrimaries(b.colorSpace),ge=b.colorSpace===tn||ye===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Ce=b.isCompressedTexture||b.image[0].isCompressedTexture,ke=b.image[0]&&b.image[0].isDataTexture,Q=[];for(let le=0;le<6;le++)!Ce&&!ke?Q[le]=_(b.image[le],!1,!0,i.maxCubemapSize):Q[le]=ke?b.image[le].image:b.image[le],Q[le]=Ue(b,Q[le]);let Ke=Q[0],P=m(Ke)||o,j=r.convert(b.format,b.colorSpace),ce=r.convert(b.type),re=M(b.internalFormat,j,ce,b.colorSpace),ve=o&&b.isVideoTexture!==!0,We=ne.__version===void 0||ie===!0,Ze=I(b,Ke,P);G(s.TEXTURE_CUBE_MAP,b,P);let Ve;if(Ce){ve&&We&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ze,re,Ke.width,Ke.height);for(let le=0;le<6;le++){Ve=Q[le].mipmaps;for(let N=0;N<Ve.length;N++){let ae=Ve[N];b.format!==en?j!==null?ve?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,N,0,0,ae.width,ae.height,j,ae.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,N,re,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,N,0,0,ae.width,ae.height,j,ce,ae.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,N,re,ae.width,ae.height,0,j,ce,ae.data)}}}else{Ve=b.mipmaps,ve&&We&&(Ve.length>0&&Ze++,t.texStorage2D(s.TEXTURE_CUBE_MAP,Ze,re,Q[0].width,Q[0].height));for(let le=0;le<6;le++)if(ke){ve?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Q[le].width,Q[le].height,j,ce,Q[le].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,re,Q[le].width,Q[le].height,0,j,ce,Q[le].data);for(let N=0;N<Ve.length;N++){let oe=Ve[N].image[le].image;ve?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,N+1,0,0,oe.width,oe.height,j,ce,oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,N+1,re,oe.width,oe.height,0,j,ce,oe.data)}}else{ve?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,j,ce,Q[le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,re,j,ce,Q[le]);for(let N=0;N<Ve.length;N++){let ae=Ve[N];ve?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,N+1,0,0,j,ce,ae.image[le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,N+1,re,j,ce,ae.image[le])}}}x(b,P)&&y(s.TEXTURE_CUBE_MAP),ne.__version=ee.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function xe(w,b,B,ie,ee,ne){let ye=r.convert(B.format,B.colorSpace),ue=r.convert(B.type),ge=M(B.internalFormat,ye,ue,B.colorSpace);if(!n.get(b).__hasExternalTextures){let ke=Math.max(1,b.width>>ne),Q=Math.max(1,b.height>>ne);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,ne,ge,ke,Q,b.depth,0,ye,ue,null):t.texImage2D(ee,ne,ge,ke,Q,0,ye,ue,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),_e(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,ee,n.get(B).__webglTexture,0,Ie(b)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,ee,n.get(B).__webglTexture,ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ne(w,b,B){if(s.bindRenderbuffer(s.RENDERBUFFER,w),b.depthBuffer&&!b.stencilBuffer){let ie=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(B||_e(b)){let ee=b.depthTexture;ee&&ee.isDepthTexture&&(ee.type===Ln?ie=s.DEPTH_COMPONENT32F:ee.type===qn&&(ie=s.DEPTH_COMPONENT24));let ne=Ie(b);_e(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,ie,b.width,b.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,ie,b.width,b.height)}else s.renderbufferStorage(s.RENDERBUFFER,ie,b.width,b.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,w)}else if(b.depthBuffer&&b.stencilBuffer){let ie=Ie(b);B&&_e(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,s.DEPTH24_STENCIL8,b.width,b.height):_e(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,s.DEPTH24_STENCIL8,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,w)}else{let ie=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let ee=0;ee<ie.length;ee++){let ne=ie[ee],ye=r.convert(ne.format,ne.colorSpace),ue=r.convert(ne.type),ge=M(ne.internalFormat,ye,ue,ne.colorSpace),Ce=Ie(b);B&&_e(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce,ge,b.width,b.height):_e(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce,ge,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ge,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(w,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);let ie=n.get(b.depthTexture).__webglTexture,ee=Ie(b);if(b.depthTexture.format===vi)_e(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0);else if(b.depthTexture.format===ns)_e(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Re(w){let b=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");De(b.__webglFramebuffer,w)}else if(B){b.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[ie]),b.__webglDepthbuffer[ie]=s.createRenderbuffer(),Ne(b.__webglDepthbuffer[ie],w,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=s.createRenderbuffer(),Ne(b.__webglDepthbuffer,w,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function qe(w,b,B){let ie=n.get(w);b!==void 0&&xe(ie.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Re(w)}function k(w){let b=w.texture,B=n.get(w),ie=n.get(b);w.addEventListener("dispose",O),w.isWebGLMultipleRenderTargets!==!0&&(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=b.version,a.memory.textures++);let ee=w.isWebGLCubeRenderTarget===!0,ne=w.isWebGLMultipleRenderTargets===!0,ye=m(w)||o;if(ee){B.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(o&&b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[ue]=[];for(let ge=0;ge<b.mipmaps.length;ge++)B.__webglFramebuffer[ue][ge]=s.createFramebuffer()}else B.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(o&&b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let ue=0;ue<b.mipmaps.length;ue++)B.__webglFramebuffer[ue]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(ne)if(i.drawBuffers){let ue=w.texture;for(let ge=0,Ce=ue.length;ge<Ce;ge++){let ke=n.get(ue[ge]);ke.__webglTexture===void 0&&(ke.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&_e(w)===!1){let ue=ne?b:[b];B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ge=0;ge<ue.length;ge++){let Ce=ue[ge];B.__webglColorRenderbuffer[ge]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[ge]);let ke=r.convert(Ce.format,Ce.colorSpace),Q=r.convert(Ce.type),Ke=M(Ce.internalFormat,ke,Q,Ce.colorSpace,w.isXRRenderTarget===!0),P=Ie(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,P,Ke,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,B.__webglColorRenderbuffer[ge])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),Ne(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ee){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),G(s.TEXTURE_CUBE_MAP,b,ye);for(let ue=0;ue<6;ue++)if(o&&b.mipmaps&&b.mipmaps.length>0)for(let ge=0;ge<b.mipmaps.length;ge++)xe(B.__webglFramebuffer[ue][ge],w,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge);else xe(B.__webglFramebuffer[ue],w,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);x(b,ye)&&y(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ne){let ue=w.texture;for(let ge=0,Ce=ue.length;ge<Ce;ge++){let ke=ue[ge],Q=n.get(ke);t.bindTexture(s.TEXTURE_2D,Q.__webglTexture),G(s.TEXTURE_2D,ke,ye),xe(B.__webglFramebuffer,w,ke,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,0),x(ke,ye)&&y(s.TEXTURE_2D)}t.unbindTexture()}else{let ue=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?ue=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ue,ie.__webglTexture),G(ue,b,ye),o&&b.mipmaps&&b.mipmaps.length>0)for(let ge=0;ge<b.mipmaps.length;ge++)xe(B.__webglFramebuffer[ge],w,b,s.COLOR_ATTACHMENT0,ue,ge);else xe(B.__webglFramebuffer,w,b,s.COLOR_ATTACHMENT0,ue,0);x(b,ye)&&y(ue),t.unbindTexture()}w.depthBuffer&&Re(w)}function St(w){let b=m(w)||o,B=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let ie=0,ee=B.length;ie<ee;ie++){let ne=B[ie];if(x(ne,b)){let ye=w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ue=n.get(ne).__webglTexture;t.bindTexture(ye,ue),y(ye),t.unbindTexture()}}}function we(w){if(o&&w.samples>0&&_e(w)===!1){let b=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],B=w.width,ie=w.height,ee=s.COLOR_BUFFER_BIT,ne=[],ye=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=n.get(w),ge=w.isWebGLMultipleRenderTargets===!0;if(ge)for(let Ce=0;Ce<b.length;Ce++)t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Ce=0;Ce<b.length;Ce++){ne.push(s.COLOR_ATTACHMENT0+Ce),w.depthBuffer&&ne.push(ye);let ke=ue.__ignoreDepthValues!==void 0?ue.__ignoreDepthValues:!1;if(ke===!1&&(w.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),ge&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ue.__webglColorRenderbuffer[Ce]),ke===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[ye]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[ye])),ge){let Q=n.get(b[Ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Q,0)}s.blitFramebuffer(0,0,B,ie,0,0,B,ie,ee,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ne)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ge)for(let Ce=0;Ce<b.length;Ce++){t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,ue.__webglColorRenderbuffer[Ce]);let ke=n.get(b[Ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,ke,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}}function Ie(w){return Math.min(i.maxSamples,w.samples)}function _e(w){let b=n.get(w);return o&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function at(w){let b=a.render.frame;h.get(w)!==b&&(h.set(w,b),w.update())}function Ue(w,b){let B=w.colorSpace,ie=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Uo||B!==xt&&B!==tn&&(et.getTransfer(B)===ot?o===!1?e.has("EXT_sRGB")===!0&&ie===en?(w.format=Uo,w.minFilter=Ht,w.generateMipmaps=!1):b=Xr.sRGBToLinear(b):(ie!==en||ee!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}this.allocateTextureUnit=L,this.resetTextureUnits=K,this.setTexture2D=W,this.setTexture2DArray=Z,this.setTexture3D=Y,this.setTextureCube=X,this.rebindTextures=qe,this.setupRenderTarget=k,this.updateRenderTargetMipmap=St,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=_e}function J_(s,e,t){let n=t.isWebGL2;function i(r,a=tn){let o,l=et.getTransfer(a);if(r===Jn)return s.UNSIGNED_BYTE;if(r===Eu)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Au)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Lf)return s.BYTE;if(r===Nf)return s.SHORT;if(r===ml)return s.UNSIGNED_SHORT;if(r===wu)return s.INT;if(r===qn)return s.UNSIGNED_INT;if(r===Ln)return s.FLOAT;if(r===ks)return n?s.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Df)return s.ALPHA;if(r===en)return s.RGBA;if(r===Uf)return s.LUMINANCE;if(r===Of)return s.LUMINANCE_ALPHA;if(r===vi)return s.DEPTH_COMPONENT;if(r===ns)return s.DEPTH_STENCIL;if(r===Uo)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===kf)return s.RED;if(r===Ru)return s.RED_INTEGER;if(r===Bf)return s.RG;if(r===Cu)return s.RG_INTEGER;if(r===Pu)return s.RGBA_INTEGER;if(r===Za||r===ja||r===Ja||r===Qa)if(l===ot)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Za)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ja)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ja)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Qa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Za)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ja)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ja)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Qa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Vc||r===Gc||r===Wc||r===Xc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Vc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Gc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Wc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Xc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Iu)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===$c||r===Yc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===$c)return l===ot?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Yc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===qc||r===Kc||r===Zc||r===jc||r===Jc||r===Qc||r===eh||r===th||r===nh||r===ih||r===sh||r===rh||r===ah||r===oh)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===qc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Kc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Zc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===jc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Jc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Qc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===eh)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===th)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===nh)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ih)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===sh)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===rh)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ah)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===oh)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===eo||r===lh||r===ch)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===eo)return l===ot?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===lh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ch)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ff||r===hh||r===uh||r===dh)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===eo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===hh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===uh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===dh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===xi?n?s.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Ko=class extends yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Kt=class extends lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q_={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Q_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zo=class extends Sn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=t.getContextAttributes(),m=null,p=null,x=[],y=[],M=new Te,I=null,R=new yt;R.layers.enable(1),R.viewport=new it;let A=new yt;A.layers.enable(2),A.viewport=new it;let O=[R,A],S=new Ko;S.layers.enable(1),S.layers.enable(2);let E=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=x[G];return J===void 0&&(J=new Us,x[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=x[G];return J===void 0&&(J=new Us,x[G]=J),J.getGripSpace()},this.getHand=function(G){let J=x[G];return J===void 0&&(J=new Us,x[G]=J),J.getHandSpace()};function q(G){let J=y.indexOf(G.inputSource);if(J===-1)return;let de=x[J];de!==void 0&&(de.update(G.inputSource,G.frame,c||a),de.dispatchEvent({type:G.type,data:G.inputSource}))}function K(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",L);for(let G=0;G<x.length;G++){let J=y[G];J!==null&&(y[G]=null,x[G].disconnect(J))}E=null,z=null,e.setRenderTarget(m),d=null,f=null,u=null,i=null,p=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",K),i.addEventListener("inputsourceschange",L),_.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(M),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let J={antialias:i.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,J),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new Un(d.framebufferWidth,d.framebufferHeight,{format:en,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let J=null,de=null,be=null;_.depth&&(be=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=_.stencil?ns:vi,de=_.stencil?xi:qn);let xe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(xe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),p=new Un(f.textureWidth,f.textureHeight,{format:en,type:Jn,depthTexture:new Qr(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let Ne=e.properties.get(p);Ne.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),fe.setContext(i),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function L(G){for(let J=0;J<G.removed.length;J++){let de=G.removed[J],be=y.indexOf(de);be>=0&&(y[be]=null,x[be].disconnect(de))}for(let J=0;J<G.added.length;J++){let de=G.added[J],be=y.indexOf(de);if(be===-1){for(let Ne=0;Ne<x.length;Ne++)if(Ne>=y.length){y.push(de),be=Ne;break}else if(y[Ne]===null){y[Ne]=de,be=Ne;break}if(be===-1)break}let xe=x[be];xe&&xe.connect(de)}}let U=new C,W=new C;function Z(G,J,de){U.setFromMatrixPosition(J.matrixWorld),W.setFromMatrixPosition(de.matrixWorld);let be=U.distanceTo(W),xe=J.projectionMatrix.elements,Ne=de.projectionMatrix.elements,De=xe[14]/(xe[10]-1),Re=xe[14]/(xe[10]+1),qe=(xe[9]+1)/xe[5],k=(xe[9]-1)/xe[5],St=(xe[8]-1)/xe[0],we=(Ne[8]+1)/Ne[0],Ie=De*St,_e=De*we,at=be/(-St+we),Ue=at*-St;J.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ue),G.translateZ(at),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let w=De+at,b=Re+at,B=Ie-Ue,ie=_e+(be-Ue),ee=qe*Re/b*w,ne=k*Re/b*w;G.projectionMatrix.makePerspective(B,ie,ee,ne,w,b),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function Y(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;S.near=A.near=R.near=G.near,S.far=A.far=R.far=G.far,(E!==S.near||z!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),E=S.near,z=S.far);let J=G.parent,de=S.cameras;Y(S,J);for(let be=0;be<de.length;be++)Y(de[be],J);de.length===2?Z(S,R,A):S.projectionMatrix.copy(R.projectionMatrix),X(G,S,J)};function X(G,J,de){de===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(de.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ss*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)};let te=null;function se(G,J){if(h=J.getViewerPose(c||a),g=J,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let be=!1;de.length!==S.cameras.length&&(S.cameras.length=0,be=!0);for(let xe=0;xe<de.length;xe++){let Ne=de[xe],De=null;if(d!==null)De=d.getViewport(Ne);else{let qe=u.getViewSubImage(f,Ne);De=qe.viewport,xe===0&&(e.setRenderTargetTextures(p,qe.colorTexture,f.ignoreDepthValues?void 0:qe.depthStencilTexture),e.setRenderTarget(p))}let Re=O[xe];Re===void 0&&(Re=new yt,Re.layers.enable(xe),Re.viewport=new it,O[xe]=Re),Re.matrix.fromArray(Ne.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ne.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(De.x,De.y,De.width,De.height),xe===0&&(S.matrix.copy(Re.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),be===!0&&S.cameras.push(Re)}}for(let de=0;de<x.length;de++){let be=y[de],xe=x[de];be!==null&&xe!==void 0&&xe.update(be,J,c||a)}te&&te(G,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let fe=new Fu;fe.setAnimationLoop(se),this.setAnimationLoop=function(G){te=G},this.dispose=function(){}}};function ey(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Bu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Et&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Et&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p).envMap;if(x&&(m.envMap.value=x,m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let y=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*y,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Et&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ty(s,e,t,n){let i={},r={},a=[],o=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(x,y){let M=y.program;n.uniformBlockBinding(x,M)}function c(x,y){let M=i[x.id];M===void 0&&(g(x),M=h(x),i[x.id]=M,x.addEventListener("dispose",m));let I=y.program;n.updateUBOMapping(x,I);let R=e.render.frame;r[x.id]!==R&&(f(x),r[x.id]=R)}function h(x){let y=u();x.__bindingPointIndex=y;let M=s.createBuffer(),I=x.__size,R=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,I,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,M),M}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let y=i[x.id],M=x.uniforms,I=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let R=0,A=M.length;R<A;R++){let O=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,E=O.length;S<E;S++){let z=O[S];if(d(z,R,S,I)===!0){let q=z.__offset,K=Array.isArray(z.value)?z.value:[z.value],L=0;for(let U=0;U<K.length;U++){let W=K[U],Z=_(W);typeof W=="number"||typeof W=="boolean"?(z.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,q+L,z.__data)):W.isMatrix3?(z.__data[0]=W.elements[0],z.__data[1]=W.elements[1],z.__data[2]=W.elements[2],z.__data[3]=0,z.__data[4]=W.elements[3],z.__data[5]=W.elements[4],z.__data[6]=W.elements[5],z.__data[7]=0,z.__data[8]=W.elements[6],z.__data[9]=W.elements[7],z.__data[10]=W.elements[8],z.__data[11]=0):(W.toArray(z.__data,L),L+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,q,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,y,M,I){let R=x.value,A=y+"_"+M;if(I[A]===void 0)return typeof R=="number"||typeof R=="boolean"?I[A]=R:I[A]=R.clone(),!0;{let O=I[A];if(typeof R=="number"||typeof R=="boolean"){if(O!==R)return I[A]=R,!0}else if(O.equals(R)===!1)return O.copy(R),!0}return!1}function g(x){let y=x.uniforms,M=0,I=16;for(let A=0,O=y.length;A<O;A++){let S=Array.isArray(y[A])?y[A]:[y[A]];for(let E=0,z=S.length;E<z;E++){let q=S[E],K=Array.isArray(q.value)?q.value:[q.value];for(let L=0,U=K.length;L<U;L++){let W=K[L],Z=_(W),Y=M%I;Y!==0&&I-Y<Z.boundary&&(M+=I-Y),q.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=M,M+=Z.storage}}}let R=M%I;return R>0&&(M+=I-R),x.__size=M,x.__cache={},this}function _(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){let y=x.target;y.removeEventListener("dispose",m);let M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let x in i)s.deleteBuffer(i[x]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Hs=class{constructor(e={}){let{canvas:t=up(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let d=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,p=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nt,this._useLegacyLights=!1,this.toneMapping=jn,this.toneMappingExposure=1;let y=this,M=!1,I=0,R=0,A=null,O=-1,S=null,E=new it,z=new it,q=null,K=new Ae(0),L=0,U=t.width,W=t.height,Z=1,Y=null,X=null,te=new it(0,0,U,W),se=new it(0,0,U,W),fe=!1,G=new zs,J=!1,de=!1,be=null,xe=new He,Ne=new Te,De=new C,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function qe(){return A===null?Z:1}let k=n;function St(T,D){for(let H=0;H<T.length;H++){let V=T[H],F=t.getContext(V,D);if(F!==null)return F}return null}try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",N,!1),t.addEventListener("webglcontextcreationerror",ae,!1),k===null){let D=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&D.shift(),k=St(D,T),k===null)throw St(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let we,Ie,_e,at,Ue,w,b,B,ie,ee,ne,ye,ue,ge,Ce,ke,Q,Ke,P,j,ce,re,ve,We;function Ze(){we=new v0(k),Ie=new p0(k,we,e),we.init(Ie),re=new J_(k,we,Ie),_e=new Z_(k,we,Ie),at=new M0(k),Ue=new B_,w=new j_(k,we,_e,Ue,Ie,re,at),b=new g0(y),B=new x0(y),ie=new Ip(k,Ie),ve=new d0(k,we,ie,Ie),ee=new b0(k,ie,at,ve),ne=new A0(k,ee,ie,at),P=new E0(k,Ie,w),ke=new m0(Ue),ye=new k_(y,b,B,we,Ie,ve,ke),ue=new ey(y,Ue),ge=new z_,Ce=new $_(we,Ie),Ke=new u0(y,b,B,_e,ne,f,l),Q=new K_(y,ne,Ie),We=new ty(k,at,Ie,_e),j=new f0(k,we,at,Ie),ce=new S0(k,we,at,Ie),at.programs=ye.programs,y.capabilities=Ie,y.extensions=we,y.properties=Ue,y.renderLists=ge,y.shadowMap=Q,y.state=_e,y.info=at}Ze();let Ve=new Zo(y,k);this.xr=Ve,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=we.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=we.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(T){T!==void 0&&(Z=T,this.setSize(U,W,!1))},this.getSize=function(T){return T.set(U,W)},this.setSize=function(T,D,H=!0){if(Ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=T,W=D,t.width=Math.floor(T*Z),t.height=Math.floor(D*Z),H===!0&&(t.style.width=T+"px",t.style.height=D+"px"),this.setViewport(0,0,T,D)},this.getDrawingBufferSize=function(T){return T.set(U*Z,W*Z).floor()},this.setDrawingBufferSize=function(T,D,H){U=T,W=D,Z=H,t.width=Math.floor(T*H),t.height=Math.floor(D*H),this.setViewport(0,0,T,D)},this.getCurrentViewport=function(T){return T.copy(E)},this.getViewport=function(T){return T.copy(te)},this.setViewport=function(T,D,H,V){T.isVector4?te.set(T.x,T.y,T.z,T.w):te.set(T,D,H,V),_e.viewport(E.copy(te).multiplyScalar(Z).floor())},this.getScissor=function(T){return T.copy(se)},this.setScissor=function(T,D,H,V){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,D,H,V),_e.scissor(z.copy(se).multiplyScalar(Z).floor())},this.getScissorTest=function(){return fe},this.setScissorTest=function(T){_e.setScissorTest(fe=T)},this.setOpaqueSort=function(T){Y=T},this.setTransparentSort=function(T){X=T},this.getClearColor=function(T){return T.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor.apply(Ke,arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha.apply(Ke,arguments)},this.clear=function(T=!0,D=!0,H=!0){let V=0;if(T){let F=!1;if(A!==null){let pe=A.texture.format;F=pe===Pu||pe===Cu||pe===Ru}if(F){let pe=A.texture.type,Me=pe===Jn||pe===qn||pe===ml||pe===xi||pe===Eu||pe===Au,Pe=Ke.getClearColor(),Le=Ke.getClearAlpha(),Ge=Pe.r,Oe=Pe.g,Be=Pe.b;Me?(d[0]=Ge,d[1]=Oe,d[2]=Be,d[3]=Le,k.clearBufferuiv(k.COLOR,0,d)):(g[0]=Ge,g[1]=Oe,g[2]=Be,g[3]=Le,k.clearBufferiv(k.COLOR,0,g))}else V|=k.COLOR_BUFFER_BIT}D&&(V|=k.DEPTH_BUFFER_BIT),H&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",N,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),ge.dispose(),Ce.dispose(),Ue.dispose(),b.dispose(),B.dispose(),ne.dispose(),ve.dispose(),We.dispose(),ye.dispose(),Ve.dispose(),Ve.removeEventListener("sessionstart",kt),Ve.removeEventListener("sessionend",st),be&&(be.dispose(),be=null),Bt.stop()};function le(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let T=at.autoReset,D=Q.enabled,H=Q.autoUpdate,V=Q.needsUpdate,F=Q.type;Ze(),at.autoReset=T,Q.enabled=D,Q.autoUpdate=H,Q.needsUpdate=V,Q.type=F}function ae(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function oe(T){let D=T.target;D.removeEventListener("dispose",oe),Ee(D)}function Ee(T){Se(T),Ue.remove(T)}function Se(T){let D=Ue.get(T).programs;D!==void 0&&(D.forEach(function(H){ye.releaseProgram(H)}),T.isShaderMaterial&&ye.releaseShaderCache(T))}this.renderBufferDirect=function(T,D,H,V,F,pe){D===null&&(D=Re);let Me=F.isMesh&&F.matrixWorld.determinant()<0,Pe=Td(T,D,H,V,F);_e.setMaterial(V,Me);let Le=H.index,Ge=1;if(V.wireframe===!0){if(Le=ee.getWireframeAttribute(H),Le===void 0)return;Ge=2}let Oe=H.drawRange,Be=H.attributes.position,dt=Oe.start*Ge,Wt=(Oe.start+Oe.count)*Ge;pe!==null&&(dt=Math.max(dt,pe.start*Ge),Wt=Math.min(Wt,(pe.start+pe.count)*Ge)),Le!==null?(dt=Math.max(dt,0),Wt=Math.min(Wt,Le.count)):Be!=null&&(dt=Math.max(dt,0),Wt=Math.min(Wt,Be.count));let Tt=Wt-dt;if(Tt<0||Tt===1/0)return;ve.setup(F,V,Pe,H,Le);let Tn,ct=j;if(Le!==null&&(Tn=ie.get(Le),ct=ce,ct.setIndex(Tn)),F.isMesh)V.wireframe===!0?(_e.setLineWidth(V.wireframeLinewidth*qe()),ct.setMode(k.LINES)):ct.setMode(k.TRIANGLES);else if(F.isLine){let Xe=V.linewidth;Xe===void 0&&(Xe=1),_e.setLineWidth(Xe*qe()),F.isLineSegments?ct.setMode(k.LINES):F.isLineLoop?ct.setMode(k.LINE_LOOP):ct.setMode(k.LINE_STRIP)}else F.isPoints?ct.setMode(k.POINTS):F.isSprite&&ct.setMode(k.TRIANGLES);if(F.isBatchedMesh)ct.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else if(F.isInstancedMesh)ct.renderInstances(dt,Tt,F.count);else if(H.isInstancedBufferGeometry){let Xe=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ka=Math.min(H.instanceCount,Xe);ct.renderInstances(dt,Tt,ka)}else ct.render(dt,Tt)};function je(T,D,H){T.transparent===!0&&T.side===It&&T.forceSinglePass===!1?(T.side=Et,T.needsUpdate=!0,tr(T,D,H),T.side=bn,T.needsUpdate=!0,tr(T,D,H),T.side=It):tr(T,D,H)}this.compile=function(T,D,H=null){H===null&&(H=T),m=Ce.get(H),m.init(),x.push(m),H.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),T!==H&&T.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights(y._useLegacyLights);let V=new Set;return T.traverse(function(F){let pe=F.material;if(pe)if(Array.isArray(pe))for(let Me=0;Me<pe.length;Me++){let Pe=pe[Me];je(Pe,H,F),V.add(Pe)}else je(pe,H,F),V.add(pe)}),x.pop(),m=null,V},this.compileAsync=function(T,D,H=null){let V=this.compile(T,D,H);return new Promise(F=>{function pe(){if(V.forEach(function(Me){Ue.get(Me).currentProgram.isReady()&&V.delete(Me)}),V.size===0){F(T);return}setTimeout(pe,10)}we.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Je=null;function Mt(T){Je&&Je(T)}function kt(){Bt.stop()}function st(){Bt.start()}let Bt=new Fu;Bt.setAnimationLoop(Mt),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(T){Je=T,Ve.setAnimationLoop(T),T===null?Bt.stop():Bt.start()},Ve.addEventListener("sessionstart",kt),Ve.addEventListener("sessionend",st),this.render=function(T,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Ve.enabled===!0&&Ve.isPresenting===!0&&(Ve.cameraAutoUpdate===!0&&Ve.updateCamera(D),D=Ve.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,D,A),m=Ce.get(T,x.length),m.init(),x.push(m),xe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),G.setFromProjectionMatrix(xe),de=this.localClippingEnabled,J=ke.init(this.clippingPlanes,de),_=ge.get(T,p.length),_.init(),p.push(_),gn(T,D,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(Y,X),this.info.render.frame++,J===!0&&ke.beginShadows();let H=m.state.shadowsArray;if(Q.render(H,T,D),J===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ke.render(_,T),m.setupLights(y._useLegacyLights),D.isArrayCamera){let V=D.cameras;for(let F=0,pe=V.length;F<pe;F++){let Me=V[F];ac(_,T,Me,Me.viewport)}}else ac(_,T,D);A!==null&&(w.updateMultisampleRenderTarget(A),w.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(y,T,D),ve.resetDefaultState(),O=-1,S=null,x.pop(),x.length>0?m=x[x.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function gn(T,D,H,V){if(T.visible===!1)return;if(T.layers.test(D.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(D);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||G.intersectsSprite(T)){V&&De.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xe);let Me=ne.update(T),Pe=T.material;Pe.visible&&_.push(T,Me,Pe,H,De.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||G.intersectsObject(T))){let Me=ne.update(T),Pe=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),De.copy(T.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),De.copy(Me.boundingSphere.center)),De.applyMatrix4(T.matrixWorld).applyMatrix4(xe)),Array.isArray(Pe)){let Le=Me.groups;for(let Ge=0,Oe=Le.length;Ge<Oe;Ge++){let Be=Le[Ge],dt=Pe[Be.materialIndex];dt&&dt.visible&&_.push(T,Me,dt,H,De.z,Be)}}else Pe.visible&&_.push(T,Me,Pe,H,De.z,null)}}let pe=T.children;for(let Me=0,Pe=pe.length;Me<Pe;Me++)gn(pe[Me],D,H,V)}function ac(T,D,H,V){let F=T.opaque,pe=T.transmissive,Me=T.transparent;m.setupLightsView(H),J===!0&&ke.setGlobalState(y.clippingPlanes,H),pe.length>0&&Md(F,pe,D,H),V&&_e.viewport(E.copy(V)),F.length>0&&er(F,D,H),pe.length>0&&er(pe,D,H),Me.length>0&&er(Me,D,H),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Md(T,D,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;let pe=Ie.isWebGL2;be===null&&(be=new Un(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")?ks:Jn,minFilter:Qn,samples:pe?4:0})),y.getDrawingBufferSize(Ne),pe?be.setSize(Ne.x,Ne.y):be.setSize(Wr(Ne.x),Wr(Ne.y));let Me=y.getRenderTarget();y.setRenderTarget(be),y.getClearColor(K),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear();let Pe=y.toneMapping;y.toneMapping=jn,er(T,H,V),w.updateMultisampleRenderTarget(be),w.updateRenderTargetMipmap(be);let Le=!1;for(let Ge=0,Oe=D.length;Ge<Oe;Ge++){let Be=D[Ge],dt=Be.object,Wt=Be.geometry,Tt=Be.material,Tn=Be.group;if(Tt.side===It&&dt.layers.test(V.layers)){let ct=Tt.side;Tt.side=Et,Tt.needsUpdate=!0,oc(dt,H,V,Wt,Tt,Tn),Tt.side=ct,Tt.needsUpdate=!0,Le=!0}}Le===!0&&(w.updateMultisampleRenderTarget(be),w.updateRenderTargetMipmap(be)),y.setRenderTarget(Me),y.setClearColor(K,L),y.toneMapping=Pe}function er(T,D,H){let V=D.isScene===!0?D.overrideMaterial:null;for(let F=0,pe=T.length;F<pe;F++){let Me=T[F],Pe=Me.object,Le=Me.geometry,Ge=V===null?Me.material:V,Oe=Me.group;Pe.layers.test(H.layers)&&oc(Pe,D,H,Le,Ge,Oe)}}function oc(T,D,H,V,F,pe){T.onBeforeRender(y,D,H,V,F,pe),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(y,D,H,V,T,pe),F.transparent===!0&&F.side===It&&F.forceSinglePass===!1?(F.side=Et,F.needsUpdate=!0,y.renderBufferDirect(H,D,V,F,T,pe),F.side=bn,F.needsUpdate=!0,y.renderBufferDirect(H,D,V,F,T,pe),F.side=It):y.renderBufferDirect(H,D,V,F,T,pe),T.onAfterRender(y,D,H,V,F,pe)}function tr(T,D,H){D.isScene!==!0&&(D=Re);let V=Ue.get(T),F=m.state.lights,pe=m.state.shadowsArray,Me=F.state.version,Pe=ye.getParameters(T,F.state,pe,D,H),Le=ye.getProgramCacheKey(Pe),Ge=V.programs;V.environment=T.isMeshStandardMaterial?D.environment:null,V.fog=D.fog,V.envMap=(T.isMeshStandardMaterial?B:b).get(T.envMap||V.environment),Ge===void 0&&(T.addEventListener("dispose",oe),Ge=new Map,V.programs=Ge);let Oe=Ge.get(Le);if(Oe!==void 0){if(V.currentProgram===Oe&&V.lightsStateVersion===Me)return cc(T,Pe),Oe}else Pe.uniforms=ye.getUniforms(T),T.onBuild(H,Pe,y),T.onBeforeCompile(Pe,y),Oe=ye.acquireProgram(Pe,Le),Ge.set(Le,Oe),V.uniforms=Pe.uniforms;let Be=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Be.clippingPlanes=ke.uniform),cc(T,Pe),V.needsLights=Ed(T),V.lightsStateVersion=Me,V.needsLights&&(Be.ambientLightColor.value=F.state.ambient,Be.lightProbe.value=F.state.probe,Be.directionalLights.value=F.state.directional,Be.directionalLightShadows.value=F.state.directionalShadow,Be.spotLights.value=F.state.spot,Be.spotLightShadows.value=F.state.spotShadow,Be.rectAreaLights.value=F.state.rectArea,Be.ltc_1.value=F.state.rectAreaLTC1,Be.ltc_2.value=F.state.rectAreaLTC2,Be.pointLights.value=F.state.point,Be.pointLightShadows.value=F.state.pointShadow,Be.hemisphereLights.value=F.state.hemi,Be.directionalShadowMap.value=F.state.directionalShadowMap,Be.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Be.spotShadowMap.value=F.state.spotShadowMap,Be.spotLightMatrix.value=F.state.spotLightMatrix,Be.spotLightMap.value=F.state.spotLightMap,Be.pointShadowMap.value=F.state.pointShadowMap,Be.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Oe,V.uniformsList=null,Oe}function lc(T){if(T.uniformsList===null){let D=T.currentProgram.getUniforms();T.uniformsList=Qi.seqWithValue(D.seq,T.uniforms)}return T.uniformsList}function cc(T,D){let H=Ue.get(T);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function Td(T,D,H,V,F){D.isScene!==!0&&(D=Re),w.resetTextureUnits();let pe=D.fog,Me=V.isMeshStandardMaterial?D.environment:null,Pe=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:xt,Le=(V.isMeshStandardMaterial?B:b).get(V.envMap||Me),Ge=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Oe=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Be=!!H.morphAttributes.position,dt=!!H.morphAttributes.normal,Wt=!!H.morphAttributes.color,Tt=jn;V.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Tt=y.toneMapping);let Tn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ct=Tn!==void 0?Tn.length:0,Xe=Ue.get(V),ka=m.state.lights;if(J===!0&&(de===!0||T!==S)){let Jt=T===S&&V.id===O;ke.setState(V,T,Jt)}let ht=!1;V.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==ka.state.version||Xe.outputColorSpace!==Pe||F.isBatchedMesh&&Xe.batching===!1||!F.isBatchedMesh&&Xe.batching===!0||F.isInstancedMesh&&Xe.instancing===!1||!F.isInstancedMesh&&Xe.instancing===!0||F.isSkinnedMesh&&Xe.skinning===!1||!F.isSkinnedMesh&&Xe.skinning===!0||F.isInstancedMesh&&Xe.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Xe.instancingColor===!1&&F.instanceColor!==null||Xe.envMap!==Le||V.fog===!0&&Xe.fog!==pe||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ke.numPlanes||Xe.numIntersection!==ke.numIntersection)||Xe.vertexAlphas!==Ge||Xe.vertexTangents!==Oe||Xe.morphTargets!==Be||Xe.morphNormals!==dt||Xe.morphColors!==Wt||Xe.toneMapping!==Tt||Ie.isWebGL2===!0&&Xe.morphTargetsCount!==ct)&&(ht=!0):(ht=!0,Xe.__version=V.version);let hi=Xe.currentProgram;ht===!0&&(hi=tr(V,D,F));let hc=!1,xs=!1,Ba=!1,Dt=hi.getUniforms(),ui=Xe.uniforms;if(_e.useProgram(hi.program)&&(hc=!0,xs=!0,Ba=!0),V.id!==O&&(O=V.id,xs=!0),hc||S!==T){Dt.setValue(k,"projectionMatrix",T.projectionMatrix),Dt.setValue(k,"viewMatrix",T.matrixWorldInverse);let Jt=Dt.map.cameraPosition;Jt!==void 0&&Jt.setValue(k,De.setFromMatrixPosition(T.matrixWorld)),Ie.logarithmicDepthBuffer&&Dt.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Dt.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,xs=!0,Ba=!0)}if(F.isSkinnedMesh){Dt.setOptional(k,F,"bindMatrix"),Dt.setOptional(k,F,"bindMatrixInverse");let Jt=F.skeleton;Jt&&(Ie.floatVertexTextures?(Jt.boneTexture===null&&Jt.computeBoneTexture(),Dt.setValue(k,"boneTexture",Jt.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}F.isBatchedMesh&&(Dt.setOptional(k,F,"batchingTexture"),Dt.setValue(k,"batchingTexture",F._matricesTexture,w));let Fa=H.morphAttributes;if((Fa.position!==void 0||Fa.normal!==void 0||Fa.color!==void 0&&Ie.isWebGL2===!0)&&P.update(F,H,hi),(xs||Xe.receiveShadow!==F.receiveShadow)&&(Xe.receiveShadow=F.receiveShadow,Dt.setValue(k,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(ui.envMap.value=Le,ui.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),xs&&(Dt.setValue(k,"toneMappingExposure",y.toneMappingExposure),Xe.needsLights&&wd(ui,Ba),pe&&V.fog===!0&&ue.refreshFogUniforms(ui,pe),ue.refreshMaterialUniforms(ui,V,Z,W,be),Qi.upload(k,lc(Xe),ui,w)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Qi.upload(k,lc(Xe),ui,w),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Dt.setValue(k,"center",F.center),Dt.setValue(k,"modelViewMatrix",F.modelViewMatrix),Dt.setValue(k,"normalMatrix",F.normalMatrix),Dt.setValue(k,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Jt=V.uniformsGroups;for(let za=0,Ad=Jt.length;za<Ad;za++)if(Ie.isWebGL2){let uc=Jt[za];We.update(uc,hi),We.bind(uc,hi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return hi}function wd(T,D){T.ambientLightColor.needsUpdate=D,T.lightProbe.needsUpdate=D,T.directionalLights.needsUpdate=D,T.directionalLightShadows.needsUpdate=D,T.pointLights.needsUpdate=D,T.pointLightShadows.needsUpdate=D,T.spotLights.needsUpdate=D,T.spotLightShadows.needsUpdate=D,T.rectAreaLights.needsUpdate=D,T.hemisphereLights.needsUpdate=D}function Ed(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,D,H){Ue.get(T.texture).__webglTexture=D,Ue.get(T.depthTexture).__webglTexture=H;let V=Ue.get(T);V.__hasExternalTextures=!0,V.__hasExternalTextures&&(V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||we.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,D){let H=Ue.get(T);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(T,D=0,H=0){A=T,I=D,R=H;let V=!0,F=null,pe=!1,Me=!1;if(T){let Le=Ue.get(T);Le.__useDefaultFramebuffer!==void 0?(_e.bindFramebuffer(k.FRAMEBUFFER,null),V=!1):Le.__webglFramebuffer===void 0?w.setupRenderTarget(T):Le.__hasExternalTextures&&w.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);let Ge=T.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Me=!0);let Oe=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Oe[D])?F=Oe[D][H]:F=Oe[D],pe=!0):Ie.isWebGL2&&T.samples>0&&w.useMultisampledRTT(T)===!1?F=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Oe)?F=Oe[H]:F=Oe,E.copy(T.viewport),z.copy(T.scissor),q=T.scissorTest}else E.copy(te).multiplyScalar(Z).floor(),z.copy(se).multiplyScalar(Z).floor(),q=fe;if(_e.bindFramebuffer(k.FRAMEBUFFER,F)&&Ie.drawBuffers&&V&&_e.drawBuffers(T,F),_e.viewport(E),_e.scissor(z),_e.setScissorTest(q),pe){let Le=Ue.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+D,Le.__webglTexture,H)}else if(Me){let Le=Ue.get(T.texture),Ge=D||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.__webglTexture,H||0,Ge)}O=-1},this.readRenderTargetPixels=function(T,D,H,V,F,pe,Me){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(Pe=Pe[Me]),Pe){_e.bindFramebuffer(k.FRAMEBUFFER,Pe);try{let Le=T.texture,Ge=Le.format,Oe=Le.type;if(Ge!==en&&re.convert(Ge)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Be=Oe===ks&&(we.has("EXT_color_buffer_half_float")||Ie.isWebGL2&&we.has("EXT_color_buffer_float"));if(Oe!==Jn&&re.convert(Oe)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Oe===Ln&&(Ie.isWebGL2||we.has("OES_texture_float")||we.has("WEBGL_color_buffer_float")))&&!Be){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=T.width-V&&H>=0&&H<=T.height-F&&k.readPixels(D,H,V,F,re.convert(Ge),re.convert(Oe),pe)}finally{let Le=A!==null?Ue.get(A).__webglFramebuffer:null;_e.bindFramebuffer(k.FRAMEBUFFER,Le)}}},this.copyFramebufferToTexture=function(T,D,H=0){let V=Math.pow(2,-H),F=Math.floor(D.image.width*V),pe=Math.floor(D.image.height*V);w.setTexture2D(D,0),k.copyTexSubImage2D(k.TEXTURE_2D,H,0,0,T.x,T.y,F,pe),_e.unbindTexture()},this.copyTextureToTexture=function(T,D,H,V=0){let F=D.image.width,pe=D.image.height,Me=re.convert(H.format),Pe=re.convert(H.type);w.setTexture2D(H,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment),D.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,V,T.x,T.y,F,pe,Me,Pe,D.image.data):D.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,V,T.x,T.y,D.mipmaps[0].width,D.mipmaps[0].height,Me,D.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,V,T.x,T.y,Me,Pe,D.image),V===0&&H.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),_e.unbindTexture()},this.copyTextureToTexture3D=function(T,D,H,V,F=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let pe=T.max.x-T.min.x+1,Me=T.max.y-T.min.y+1,Pe=T.max.z-T.min.z+1,Le=re.convert(V.format),Ge=re.convert(V.type),Oe;if(V.isData3DTexture)w.setTexture3D(V,0),Oe=k.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)w.setTexture2DArray(V,0),Oe=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);let Be=k.getParameter(k.UNPACK_ROW_LENGTH),dt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Wt=k.getParameter(k.UNPACK_SKIP_PIXELS),Tt=k.getParameter(k.UNPACK_SKIP_ROWS),Tn=k.getParameter(k.UNPACK_SKIP_IMAGES),ct=H.isCompressedTexture?H.mipmaps[F]:H.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,ct.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ct.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,T.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,T.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,T.min.z),H.isDataTexture||H.isData3DTexture?k.texSubImage3D(Oe,F,D.x,D.y,D.z,pe,Me,Pe,Le,Ge,ct.data):H.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(Oe,F,D.x,D.y,D.z,pe,Me,Pe,Le,ct.data)):k.texSubImage3D(Oe,F,D.x,D.y,D.z,pe,Me,Pe,Le,Ge,ct),k.pixelStorei(k.UNPACK_ROW_LENGTH,Be),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,dt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Wt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Tt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Tn),F===0&&V.generateMipmaps&&k.generateMipmap(Oe),_e.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?w.setTextureCube(T,0):T.isData3DTexture?w.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?w.setTexture2DArray(T,0):w.setTexture2D(T,0),_e.unbindTexture()},this.resetState=function(){I=0,R=0,A=null,_e.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===gl?"display-p3":"srgb",t.unpackColorSpace=et.workingColorSpace===xa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===nt?bi:Nu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===bi?nt:xt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},jo=class extends Hs{};jo.prototype.isWebGL1Renderer=!0;var ea=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cs=class extends lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Vs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Do,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ft=new C,Gs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var nu=new C,iu=new it,su=new it,ny=new C,ru=new He,Lr=new C,wo=new Zt,au=new He,Eo=new On,ta=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hc,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lr),this.boundingBox.expandByPoint(Lr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lr),this.boundingSphere.expandByPoint(Lr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(i),e.ray.intersectsSphere(wo)!==!1&&(au.copy(i).invert(),Eo.copy(e.ray).applyMatrix4(au),!(this.boundingBox!==null&&Eo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Eo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===If?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;iu.fromBufferAttribute(i.attributes.skinIndex,e),su.fromBufferAttribute(i.attributes.skinWeight,e),nu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=su.getComponent(r);if(a!==0){let o=iu.getComponent(r);ru.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ny.copy(nu).applyMatrix4(ru),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Ws=class extends lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Jo=class extends Lt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=_t,h=_t,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ou=new He,iy=new He,na=class s{constructor(e=[],t=[]){this.uuid=pn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:iy;ou.multiplyMatrices(o,t[r]),ou.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Jo(t,e,e,en,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ws),this.bones.push(a),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Mi=class extends ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Yi=new He,lu=new He,Nr=[],cu=new nn,sy=new He,Rs=new $e,Cs=new Zt,ei=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yi),cu.copy(e.boundingBox).applyMatrix4(Yi),this.boundingBox.union(cu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yi),Cs.copy(e.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),e.ray.intersectsSphere(Cs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Yi),lu.multiplyMatrices(n,Yi),Rs.matrixWorld=lu,Rs.raycast(e,Nr);for(let a=0,o=Nr.length;a<o;a++){let l=Nr[a];l.instanceId=r,l.object=this,t.push(l)}Nr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Xs=class extends jt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hu=new C,uu=new C,du=new He,Ao=new On,Dr=new Zt,hs=class extends lt{constructor(e=new Nt,t=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)hu.fromBufferAttribute(t,i-1),uu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=hu.distanceTo(uu);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(i),Dr.radius+=r,e.ray.intersectsSphere(Dr)===!1)return;du.copy(i).invert(),Ao.copy(e.ray).applyMatrix4(du);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new C,h=new C,u=new C,f=new C,d=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,a.start),x=Math.min(g.count,a.start+a.count);for(let y=p,M=x-1;y<M;y+=d){let I=g.getX(y),R=g.getX(y+1);if(c.fromBufferAttribute(m,I),h.fromBufferAttribute(m,R),Ao.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let O=e.ray.origin.distanceTo(f);O<e.near||O>e.far||t.push({distance:O,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),x=Math.min(m.count,a.start+a.count);for(let y=p,M=x-1;y<M;y+=d){if(c.fromBufferAttribute(m,y),h.fromBufferAttribute(m,y+1),Ao.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let R=e.ray.origin.distanceTo(f);R<e.near||R>e.far||t.push({distance:R,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},fu=new C,pu=new C,ia=class extends hs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)fu.fromBufferAttribute(t,i),pu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+fu.distanceTo(pu);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},sa=class extends hs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},$s=class extends jt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mu=new He,Qo=new On,Ur=new Zt,Or=new C,ra=class extends lt{constructor(e=new Nt,t=new $s){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(i),Ur.radius+=r,e.ray.intersectsSphere(Ur)===!1)return;mu.copy(i).invert(),Qo.copy(e.ray).applyMatrix4(mu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,_=d;g<_;g++){let m=c.getX(g);Or.fromBufferAttribute(u,m),gu(Or,m,l,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,_=d;g<_;g++)Or.fromBufferAttribute(u,g),gu(Or,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gu(s,e,t,n,i,r,a){let o=Qo.distanceSqToPoint(s);if(o<t){let l=new C;Qo.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var us=class extends Lt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var el=class s extends Nt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let y=new C,M=new C,I=new C;for(let R=0;R<t.length;R+=3)d(t[R+0],y),d(t[R+1],M),d(t[R+2],I),l(y,M,I,x)}function l(x,y,M,I){let R=I+1,A=[];for(let O=0;O<=R;O++){A[O]=[];let S=x.clone().lerp(M,O/R),E=y.clone().lerp(M,O/R),z=R-O;for(let q=0;q<=z;q++)q===0&&O===R?A[O][q]=S:A[O][q]=S.clone().lerp(E,q/z)}for(let O=0;O<R;O++)for(let S=0;S<2*(R-O)-1;S++){let E=Math.floor(S/2);S%2===0?(f(A[O][E+1]),f(A[O+1][E]),f(A[O][E])):(f(A[O][E+1]),f(A[O+1][E+1]),f(A[O+1][E]))}}function c(x){let y=new C;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let x=new C;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let M=m(x)/2/Math.PI+.5,I=p(x)/Math.PI+.5;a.push(M,1-I)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){let y=a[x+0],M=a[x+2],I=a[x+4],R=Math.max(y,M,I),A=Math.min(y,M,I);R>.9&&A<.1&&(y<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),I<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,y){let M=x*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function g(){let x=new C,y=new C,M=new C,I=new C,R=new Te,A=new Te,O=new Te;for(let S=0,E=0;S<r.length;S+=9,E+=6){x.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),R.set(a[E+0],a[E+1]),A.set(a[E+2],a[E+3]),O.set(a[E+4],a[E+5]),I.copy(x).add(y).add(M).divideScalar(3);let z=m(I);_(R,E+0,x,z),_(A,E+2,y,z),_(O,E+4,M,z)}}function _(x,y,M,I){I<0&&x.x===1&&(a[y]=x.x-1),M.x===0&&M.z===0&&(a[y]=I/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var aa=class s extends el{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},oa=class s extends Nt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/i,d=new C,g=new Te;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let p=r+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<i;_++){let m=_*(n+1);for(let p=0;p<n;p++){let x=p+m,y=x,M=x+n+1,I=x+n+2,R=x+1;o.push(y,M,R),o.push(M,I,R)}}this.setIndex(o),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Gt=class extends jt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Du,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rn=class extends Gt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function kr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ry(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ay(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function _u(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Xu(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var ti=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tl=class extends ti{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ph:r=e,o=2*t-n;break;case mh:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ph:a=e,l=2*n-t;break;case mh:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,x=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*_+.5*g,M=d*m-d*_;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+x*a[c+I]+y*a[l+I]+M*a[u+I];return r}},nl=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},il=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},an=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=kr(t,this.TimeBufferType),this.values=kr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:kr(e.times,Array),values:kr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case is:t=this.InterpolantFactoryMethodDiscrete;break;case Si:t=this.InterpolantFactoryMethodLinear;break;case to:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return is;case this.InterpolantFactoryMethodLinear:return Si;case this.InterpolantFactoryMethodSmooth:return to}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&ry(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===to,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=Si;var ni=class extends an{};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=is;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends an{};la.prototype.ValueTypeName="color";var kn=class extends an{};kn.prototype.ValueTypeName="number";var sl=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Vt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Mn=class extends an{InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}};Mn.prototype.ValueTypeName="quaternion";Mn.prototype.DefaultInterpolation=Si;Mn.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends an{};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=is;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Bn=class extends an{};Bn.prototype.ValueTypeName="vector";var ca=class{constructor(e,t=-1,n,i=zf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=pn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(ly(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(an.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=ay(l);l=_u(l,1,h),c=_u(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new kn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,_){if(d.length!==0){let m=[],p=[];Xu(d,m,p,g),m.length!==0&&_.push(new u(f,m,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)d[f[g].morphTargets[_]]=-1;for(let _ in d){let m=[],p=[];for(let x=0;x!==f[g].morphTargets.length;++x){let y=f[g];m.push(y.time),p.push(y.morphTarget===_?1:0)}i.push(new kn(".morphTargetInfluence["+_+"]",m,p))}l=d.length*a}else{let d=".bones["+t[u].name+"]";n(Bn,d+".position",f,"pos",i),n(Mn,d+".quaternion",f,"rot",i),n(Bn,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function oy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return kn;case"vector":case"vector2":case"vector3":case"vector4":return Bn;case"color":return la;case"quaternion":return Mn;case"bool":case"boolean":return ni;case"string":return ii}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ly(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=oy(s.type);if(s.times===void 0){let t=[],n=[];Xu(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Kn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},rl=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},cy=new rl,Fn=class{constructor(e){this.manager=e!==void 0?e:cy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Fn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pn={},al=class extends Error{constructor(e,t){super(e),this.response=t}},Ys=class extends Fn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Kn.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Pn[e]!==void 0){Pn[e].push({onLoad:t,onProgress:n,onError:i});return}Pn[e]=[],Pn[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Pn[e],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=f?parseInt(f):0,g=d!==0,_=0,m=new ReadableStream({start(p){x();function x(){u.read().then(({done:y,value:M})=>{if(y)p.close();else{_+=M.byteLength;let I=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let R=0,A=h.length;R<A;R++){let O=h[R];O.onProgress&&O.onProgress(I)}p.enqueue(M),x()}})}}});return new Response(m)}else throw new al(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Kn.add(e,c);let h=Pn[e];delete Pn[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Pn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Pn[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var ol=class extends Fn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Kn.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Bs("img");function l(){h(),Kn.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var ds=class extends Fn{constructor(e){super(e)}load(e,t,n,i){let r=new Lt,a=new ol(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ti=class extends lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ha=class extends Ti{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ro=new He,yu=new C,xu=new C,qs=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yu.setFromMatrixPosition(e.matrixWorld),t.position.copy(yu),xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xu),t.updateMatrixWorld(),Ro.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ro),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ro)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ll=class extends qs{constructor(){super(new yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=ss*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ua=class extends Ti{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.target=new lt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ll}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},vu=new He,Ps=new C,Co=new C,cl=class extends qs{constructor(){super(new yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ps.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ps),Co.copy(n.position),Co.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Co),n.updateMatrixWorld(),i.makeTranslation(-Ps.x,-Ps.y,-Ps.z),vu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vu)}},fs=class extends Ti{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new cl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},hl=class extends qs{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wi=class extends Ti{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.target=new lt,this.shadow=new hl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},da=class extends Ti{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var si=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var fa=class extends Fn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Kn.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Kn.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Kn.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Kn.add(e,l),r.manager.itemStart(e)}};var pa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=bu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=bu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function bu(){return(typeof performance>"u"?Date:performance).now()}var bl="\\[\\]\\.:\\/",hy=new RegExp("["+bl+"]","g"),Sl="[^"+bl+"]",uy="[^"+bl.replace("\\.","")+"]",dy=/((?:WC+[\/:])*)/.source.replace("WC",Sl),fy=/(WCOD+)?/.source.replace("WCOD",uy),py=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),my=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),gy=new RegExp("^"+dy+fy+py+my+"$"),_y=["material","materials","bones","map"],ul=class{constructor(e,t,n){let i=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hy,"")}static parseTrackName(e){let t=gy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);_y.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=ul;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _x=new Float32Array(1);var ma=class{constructor(e,t,n=0,i=1/0){this.ray=new On(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Fs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return dl(e,this,n,t),n.sort(Su),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)dl(e[i],this,n,t);return n.sort(Su),n}};function Su(s,e){return s.distance-e.distance}function dl(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){let i=s.children;for(let r=0,a=i.length;r<a;r++)dl(i[r],e,t,!0)}}var Ks=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Pt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function Yu(s){let e=[];s.traverse(n=>{n.children.length>1&&n.children.every(i=>i.isMesh&&!i.isSkinnedMesh)&&e.push(n)});let t=new Gt({vertexColors:!0,roughness:.72,side:It});for(let n of e){let i=[],r=[],a=[],o=[];for(let u of n.children){let{geometry:f,material:d}=u,{position:g,normal:_}=f.attributes,m=i.length/3;u.updateMatrix();let p=new ze().getNormalMatrix(u.matrix),x=new C;for(let y=0;y<g.count;y++)x.fromBufferAttribute(g,y).applyMatrix4(u.matrix).toArray(i,i.length),x.fromBufferAttribute(_,y).applyNormalMatrix(p).toArray(r,r.length),d.color.toArray(a,a.length);for(let y=0;y<(f.index?.count??g.count);y++)o.push(m+(f.index?f.index.getX(y):y))}let l=new Nt;for(let[u,f]of[["position",i],["normal",r],["color",a]])l.setAttribute(u,new ut(f,3));l.setIndex(o);let c=new $e(l,t);c.name="distant";let h=new Kt;h.name="detailed",h.add(...n.children),n.add(h,c)}}function yy(s,e){if(!s)return()=>{};let t=s.geometry,n=t.attributes.position,i=t.attributes.normal,r=.08,a=new Float32Array(n.count*3);for(let c=0;c<n.count;c++){let h=n.getX(c),u=n.getZ(c),f=e.findIndex(y=>u>=y.v0&&u<y.v1),d=.11*h+5.4*f+.08*u,g=Math.pow(Math.abs(Math.sin(d+Math.sin(h*.05+f)*.54)),1.25),_=.62+.38*Math.sin(.029*h+f*1.33),m=.91+.13*Math.cos(h*.044+f)-(1-g)*_*.77;n.setY(c,r+(n.getY(c)-r)*m);let p=.62+.65*g+.28*Math.cos(h*.16-u*.37),x=Math.max(0,Math.sin(d*.44+f)-.48);a.set([p,p+x*.86,p+x*.42],3*c)}t.setAttribute("color",new ft(a,3)),s.material.vertexColors=!0,s.material.needsUpdate=!0,t.computeVertexNormals();let o=e.map(c=>({id:c.id,points:[],scale:NaN}));for(let c=0;c<n.count;c++){let h=n.getZ(c),u=e.findIndex(f=>h>=f.v0&&h<f.v1);u<0||o[u].points.push([c,n.getY(c)-r,i.getX(c),i.getY(c),i.getZ(c)])}let l=new C;return n.setUsage(_l),i.setUsage(_l),t.computeBoundingSphere(),t.boundingSphere.radius+=8,c=>{let h=!1;for(let u of o){let f=c.yardById.get(u.id);if(!f)continue;let d=Math.min(1.4,Math.max(0,f.stock/Math.max(1,f.initial)));if(u.scale!==d){h=!0,u.scale=d;for(let[g,_,m,p,x]of u.points)n.setY(g,d>0?r+_*d:-.1),l.set(m*d,p,x*d).normalize(),i.setXYZ(g,l.x,l.y,l.z)}}h&&(n.needsUpdate=i.needsUpdate=!0)}}function xy(s){let e=[],t=(r,a,o,l,c,h,u)=>e.push({x:r,y:a,z:o,w:l,h:c,d:h,color:u});for(let{v:r}of s.stackers){let[a,o]=s.stacker_travel_x;t((a+o)/2,.42,r,o-a,.54,1.65,2504001);for(let l of[-1,1]){t((a+o)/2,.61,r+l*.94,o-a,.37,.18,14850613);for(let c=a;c<=o;c+=12)t(c,.31,r+l*.94,.28,.62,.25,9412518)}}for(let{line_x:r,lane_x:a}of s.hoppers){if(r>s.container_yard.u0)continue;for(let c of[-5,5])t(a+c,.055,117,.32,.025,91,15971370);for(let c=77;c<165;c+=8)t(a,.055,c,.24,.025,4,15856619);let o=r-93;for(let c of[88,144]){t(o,.029,c,117,.05,21,5858154);for(let h=-9;h<=9;h++)t(o+6*h,.061,c,.22,.018,19,14081231);t(o,.061,c+(c===88?-9.5:9.5),109,.018,.26,15711309)}let l=o+15;t(l,4.1,88,64,8.2,20,12372691),t(l,1,88,64.3,2,20.2,6715268);for(let c of[-1,1]){t(l,9.15,88+c*5.3,66,.32,11,4226214),e.at(-1).tilt=c*.175;for(let h=-2;h<=2;h++)t(l+h*12,9.35,88+c*5.3,2,.08,10.5,11389658),e.at(-1).tilt=c*.175}t(l,10.25,88,57,.65,1.55,6520721);for(let c=-2;c<=2;c++)for(let h of[-1,1])t(l+c*12,3.1,88+h*10.18,7,6.2,.16,4741736),t(l+c*12,6.4,88+h*10.21,7.5,.3,.55,16033578),t(l+c*12,7.3,88+h*10.15,6.7,.9,.1,3428452)}for(let[r,a,o]of[[-201,5,9867131],[-212,7,4283201],[-233,3,4349524]])t(520,-.245,r,4200,.04,a,o);for(let r=-1300;r<2200;r+=155)r>0&&r<1100||(t(r,-.21,395,4,.08,815,4218439),t(r-5,-.21,395,3,.08,815,9866610));for(let{x:r}of s.berths){for(let a of[-2,2])t(r+34+a,1.5,4,.15,3,.15,4807270);t(r+34,3.2,4,5.1,2.35,.22,2438472);for(let a=-39;a<40;a+=2)t(r+a,.19,.45,1.98,.24,.58,(a+39)%4===0?16759587:1581612);for(let a of[9,21])for(let o=-38;o<40;o+=4)t(r+o,.044,a,2.4,.018,.24,16500804)}let n=new ei(new sn,new Gt({roughness:.8}),e.length),i=new He;return e.forEach(({x:r,y:a,z:o,w:l,h:c,d:h,color:u,tilt:f=0},d)=>{n.setMatrixAt(d,i.makeRotationX(f).scale(new C(l,c,h)).setPosition(r,a,o)),n.setColorAt(d,new Ae(u))}),n.name="Terminal_Equipment",n.receiveShadow=!0,n}function vy(s){let e=s.berths.length,t=document.createElement("canvas");t.width=256,t.height=112*e;let n=t.getContext("2d");n.textAlign="center",n.font="bold 90px Arial";let i=new Nt,r=[],a=[];s.berths.forEach(({x:l,id:c},h)=>{n.fillStyle="#0c5387",n.fillRect(0,112*h,256,112),n.fillStyle="#ffffff",n.fillText(c,128,h*112+88);let u=l+34;for(let[f,d]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])r.push(u+(.5-f)*4.86,2.14+d*2.12,3.875),a.push(f,1-(h+1-d)/e)}),i.setAttribute("position",new ut(r,3)),i.setAttribute("uv",new ut(a,2));let o=new us(t);return o.colorSpace=nt,new $e(i,new At({map:o,toneMapped:!1}))}var ba=class{constructor(e,t,n){this.world=t;let i=n.getObjectByName("W_Steel_Dark")?.geometry;if(i){let a=i.attributes.position;for(let o=0;o<a.count;o++){let l=a.getZ(o);if(l>=0)continue;let c=t.hoppers.find(h=>Math.abs(l+h.v)<6&&Math.abs(a.getX(o)-h.lane_x)<5);c&&a.setZ(o,l+2*c.v)}a.needsUpdate=!0,i.computeBoundingSphere(),i.computeBoundingBox()}this.updatePiles=yy(n.getObjectByName("W_Coal_Pile"),t.yard.strips);let r=a=>new At({color:a,toneMapped:!1,depthWrite:!1,depthTest:!1,transparent:!0});this.links=new ei(new sn,r(1301444),t.loaders.length*6),this.links.material.opacity=.76,this.dots=new ei(new aa(1),r(16121855),t.loaders.length*32),this.group=new Kt,this.group.add(xy(t),vy(t),this.links,this.dots),this.links.renderOrder=2,this.dots.renderOrder=3,this.links.frustumCulled=this.dots.frustumCulled=!1,e.add(this.group),this.obj=new lt,this.nextUpdate=-1/0}update(e,t,n){(e.now>=this.nextUpdate||this.nextUpdate-e.now>.45)&&(this.updatePiles(e),this.nextUpdate=e.now+.45);let{links:i,dots:r,obj:a,world:o}=this;if(i.visible=r.visible=t,!!t){i.count=r.count=0;for(let l of e.loaders){let c=e.transferFor(l);if(!c.running)continue;let h=o.lines.find(m=>m.id===c.line),u=e.stackerStates.find(m=>m.id===c.stacker),f=o.yard.strips.find(m=>m.id===c.yard);if(!h||!f||!u)continue;let d=C,g=[new d(u.x,14,f.v_mid),new d(u.x,3,u.v),new d(h.x,3,u.v),new d(h.x,h.conveyor_height+2,u.v),new d(h.x,15,26),new d(l.x,13,26),new d(l.x,13,l.railV)],_=0;for(let m=1;m<g.length;m++){let p=g[m-1],x=g[m],y=p.distanceTo(x);if(y<.001)continue;let M=zn.clamp(n.position.distanceTo(p)*.0017,.28,4);a.position.lerpVectors(p,x,.5),a.lookAt(x),a.scale.set(M,M,y),a.updateMatrix(),i.setMatrixAt(i.count++,a.matrix),a.scale.setScalar(M*1.95);for(let I=(e.now*10%75-_%75+75)%75;I<y;I+=75)a.position.lerpVectors(p,x,I/y),a.updateMatrix(),r.setMatrixAt(r.count++,a.matrix);_+=y}}i.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0}}dispose(){for(let e of this.group.children)e.dispose?.(),e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose();this.group.removeFromParent()}};var qu={type:"change"},Ml={type:"start"},Ku={type:"end"},Sa=new On,Zu=new fn,by=Math.cos(70*zn.DEG2RAD),Ma=class extends Sn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ei.ROTATE,MIDDLE:Ei.DOLLY,RIGHT:Ei.PAN},this.touches={ONE:Ai.ROTATE,TWO:Ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(P){P.addEventListener("keydown",ne),this._domElementKeyEvents=P},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ne),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(qu),n.update(),r=i.NONE},this.update=(function(){let P=new C,j=new Vt().setFromUnitVectors(e.up,new C(0,1,0)),ce=j.clone().invert(),re=new C,ve=new Vt,We=new C,Ze=2*Math.PI;return function(le=null){let N=n.object.position;P.copy(N).sub(n.target),P.applyQuaternion(j),o.setFromVector3(P),n.autoRotate&&r===i.NONE&&z(S(le)),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let ae=n.minAzimuthAngle,oe=n.maxAzimuthAngle;isFinite(ae)&&isFinite(oe)&&(ae<-Math.PI?ae+=Ze:ae>Math.PI&&(ae-=Ze),oe<-Math.PI?oe+=Ze:oe>Math.PI&&(oe-=Ze),ae<=oe?o.theta=Math.max(ae,Math.min(oe,o.theta)):o.theta=o.theta>(ae+oe)/2?Math.max(ae,o.theta):Math.min(oe,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&R||n.object.isOrthographicCamera?o.radius=X(o.radius):o.radius=X(o.radius*c),P.setFromSpherical(o),P.applyQuaternion(ce),N.copy(n.target).add(P),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let Ee=!1;if(n.zoomToCursor&&R){let Se=null;if(n.object.isPerspectiveCamera){let je=P.length();Se=X(je*c);let Je=je-Se;n.object.position.addScaledVector(M,Je),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let je=new C(I.x,I.y,0);je.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Ee=!0;let Je=new C(I.x,I.y,0);Je.unproject(n.object),n.object.position.sub(Je).add(je),n.object.updateMatrixWorld(),Se=P.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Se!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Se).add(n.object.position):(Sa.origin.copy(n.object.position),Sa.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Sa.direction))<by?e.lookAt(n.target):(Zu.setFromNormalAndCoplanarPoint(n.object.up,n.target),Sa.intersectPlane(Zu,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Ee=!0);return c=1,R=!1,Ee||re.distanceToSquared(n.object.position)>a||8*(1-ve.dot(n.object.quaternion))>a||We.distanceToSquared(n.target)>0?(n.dispatchEvent(qu),re.copy(n.object.position),ve.copy(n.object.quaternion),We.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",ge),n.domElement.removeEventListener("pointerdown",Ue),n.domElement.removeEventListener("pointercancel",b),n.domElement.removeEventListener("wheel",ee),n.domElement.removeEventListener("pointermove",w),n.domElement.removeEventListener("pointerup",b),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",ne),n._domElementKeyEvents=null)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=i.NONE,a=1e-6,o=new Ks,l=new Ks,c=1,h=new C,u=new Te,f=new Te,d=new Te,g=new Te,_=new Te,m=new Te,p=new Te,x=new Te,y=new Te,M=new C,I=new Te,R=!1,A=[],O={};function S(P){return P!==null?2*Math.PI/60*n.autoRotateSpeed*P:2*Math.PI/60/60*n.autoRotateSpeed}function E(P){let j=Math.abs(P)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*j)}function z(P){l.theta-=P}function q(P){l.phi-=P}let K=(function(){let P=new C;return function(ce,re){P.setFromMatrixColumn(re,0),P.multiplyScalar(-ce),h.add(P)}})(),L=(function(){let P=new C;return function(ce,re){n.screenSpacePanning===!0?P.setFromMatrixColumn(re,1):(P.setFromMatrixColumn(re,0),P.crossVectors(n.object.up,P)),P.multiplyScalar(ce),h.add(P)}})(),U=(function(){let P=new C;return function(ce,re){let ve=n.domElement;if(n.object.isPerspectiveCamera){let We=n.object.position;P.copy(We).sub(n.target);let Ze=P.length();Ze*=Math.tan(n.object.fov/2*Math.PI/180),K(2*ce*Ze/ve.clientHeight,n.object.matrix),L(2*re*Ze/ve.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(K(ce*(n.object.right-n.object.left)/n.object.zoom/ve.clientWidth,n.object.matrix),L(re*(n.object.top-n.object.bottom)/n.object.zoom/ve.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function W(P){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=P:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Z(P){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=P:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Y(P,j){if(!n.zoomToCursor)return;R=!0;let ce=n.domElement.getBoundingClientRect(),re=P-ce.left,ve=j-ce.top,We=ce.width,Ze=ce.height;I.x=re/We*2-1,I.y=-(ve/Ze)*2+1,M.set(I.x,I.y,1).unproject(n.object).sub(n.object.position).normalize()}function X(P){return Math.max(n.minDistance,Math.min(n.maxDistance,P))}function te(P){u.set(P.clientX,P.clientY)}function se(P){Y(P.clientX,P.clientX),p.set(P.clientX,P.clientY)}function fe(P){g.set(P.clientX,P.clientY)}function G(P){f.set(P.clientX,P.clientY),d.subVectors(f,u).multiplyScalar(n.rotateSpeed);let j=n.domElement;z(2*Math.PI*d.x/j.clientHeight),q(2*Math.PI*d.y/j.clientHeight),u.copy(f),n.update()}function J(P){x.set(P.clientX,P.clientY),y.subVectors(x,p),y.y>0?W(E(y.y)):y.y<0&&Z(E(y.y)),p.copy(x),n.update()}function de(P){_.set(P.clientX,P.clientY),m.subVectors(_,g).multiplyScalar(n.panSpeed),U(m.x,m.y),g.copy(_),n.update()}function be(P){Y(P.clientX,P.clientY),P.deltaY<0?Z(E(P.deltaY)):P.deltaY>0&&W(E(P.deltaY)),n.update()}function xe(P){let j=!1;switch(P.code){case n.keys.UP:P.ctrlKey||P.metaKey||P.shiftKey?q(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):U(0,n.keyPanSpeed),j=!0;break;case n.keys.BOTTOM:P.ctrlKey||P.metaKey||P.shiftKey?q(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):U(0,-n.keyPanSpeed),j=!0;break;case n.keys.LEFT:P.ctrlKey||P.metaKey||P.shiftKey?z(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):U(n.keyPanSpeed,0),j=!0;break;case n.keys.RIGHT:P.ctrlKey||P.metaKey||P.shiftKey?z(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):U(-n.keyPanSpeed,0),j=!0;break}j&&(P.preventDefault(),n.update())}function Ne(P){if(A.length===1)u.set(P.pageX,P.pageY);else{let j=Ke(P),ce=.5*(P.pageX+j.x),re=.5*(P.pageY+j.y);u.set(ce,re)}}function De(P){if(A.length===1)g.set(P.pageX,P.pageY);else{let j=Ke(P),ce=.5*(P.pageX+j.x),re=.5*(P.pageY+j.y);g.set(ce,re)}}function Re(P){let j=Ke(P),ce=P.pageX-j.x,re=P.pageY-j.y,ve=Math.sqrt(ce*ce+re*re);p.set(0,ve)}function qe(P){n.enableZoom&&Re(P),n.enablePan&&De(P)}function k(P){n.enableZoom&&Re(P),n.enableRotate&&Ne(P)}function St(P){if(A.length==1)f.set(P.pageX,P.pageY);else{let ce=Ke(P),re=.5*(P.pageX+ce.x),ve=.5*(P.pageY+ce.y);f.set(re,ve)}d.subVectors(f,u).multiplyScalar(n.rotateSpeed);let j=n.domElement;z(2*Math.PI*d.x/j.clientHeight),q(2*Math.PI*d.y/j.clientHeight),u.copy(f)}function we(P){if(A.length===1)_.set(P.pageX,P.pageY);else{let j=Ke(P),ce=.5*(P.pageX+j.x),re=.5*(P.pageY+j.y);_.set(ce,re)}m.subVectors(_,g).multiplyScalar(n.panSpeed),U(m.x,m.y),g.copy(_)}function Ie(P){let j=Ke(P),ce=P.pageX-j.x,re=P.pageY-j.y,ve=Math.sqrt(ce*ce+re*re);x.set(0,ve),y.set(0,Math.pow(x.y/p.y,n.zoomSpeed)),W(y.y),p.copy(x);let We=(P.pageX+j.x)*.5,Ze=(P.pageY+j.y)*.5;Y(We,Ze)}function _e(P){n.enableZoom&&Ie(P),n.enablePan&&we(P)}function at(P){n.enableZoom&&Ie(P),n.enableRotate&&St(P)}function Ue(P){n.enabled!==!1&&(A.length===0&&(n.domElement.setPointerCapture(P.pointerId),n.domElement.addEventListener("pointermove",w),n.domElement.addEventListener("pointerup",b)),Ce(P),P.pointerType==="touch"?ye(P):B(P))}function w(P){n.enabled!==!1&&(P.pointerType==="touch"?ue(P):ie(P))}function b(P){ke(P),A.length===0&&(n.domElement.releasePointerCapture(P.pointerId),n.domElement.removeEventListener("pointermove",w),n.domElement.removeEventListener("pointerup",b)),n.dispatchEvent(Ku),r=i.NONE}function B(P){let j;switch(P.button){case 0:j=n.mouseButtons.LEFT;break;case 1:j=n.mouseButtons.MIDDLE;break;case 2:j=n.mouseButtons.RIGHT;break;default:j=-1}switch(j){case Ei.DOLLY:if(n.enableZoom===!1)return;se(P),r=i.DOLLY;break;case Ei.ROTATE:if(P.ctrlKey||P.metaKey||P.shiftKey){if(n.enablePan===!1)return;fe(P),r=i.PAN}else{if(n.enableRotate===!1)return;te(P),r=i.ROTATE}break;case Ei.PAN:if(P.ctrlKey||P.metaKey||P.shiftKey){if(n.enableRotate===!1)return;te(P),r=i.ROTATE}else{if(n.enablePan===!1)return;fe(P),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Ml)}function ie(P){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;G(P);break;case i.DOLLY:if(n.enableZoom===!1)return;J(P);break;case i.PAN:if(n.enablePan===!1)return;de(P);break}}function ee(P){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(P.preventDefault(),n.dispatchEvent(Ml),be(P),n.dispatchEvent(Ku))}function ne(P){n.enabled===!1||n.enablePan===!1||xe(P)}function ye(P){switch(Q(P),A.length){case 1:switch(n.touches.ONE){case Ai.ROTATE:if(n.enableRotate===!1)return;Ne(P),r=i.TOUCH_ROTATE;break;case Ai.PAN:if(n.enablePan===!1)return;De(P),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case Ai.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;qe(P),r=i.TOUCH_DOLLY_PAN;break;case Ai.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;k(P),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Ml)}function ue(P){switch(Q(P),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;St(P),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;we(P),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;_e(P),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;at(P),n.update();break;default:r=i.NONE}}function ge(P){n.enabled!==!1&&P.preventDefault()}function Ce(P){A.push(P.pointerId)}function ke(P){delete O[P.pointerId];for(let j=0;j<A.length;j++)if(A[j]==P.pointerId){A.splice(j,1);return}}function Q(P){let j=O[P.pointerId];j===void 0&&(j=new Te,O[P.pointerId]=j),j.set(P.pageX,P.pageY)}function Ke(P){let j=P.pointerId===A[0]?A[1]:A[0];return O[j]}n.domElement.addEventListener("contextmenu",ge),n.domElement.addEventListener("pointerdown",Ue),n.domElement.addEventListener("pointercancel",b),n.domElement.addEventListener("wheel",ee,{passive:!1}),this.update()}};function Tl(s,e){if(e===Lu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Zs||e===ya){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Zs)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Ta=class extends Fn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Il(t)}),this.register(function(t){return new zl(t)}),this.register(function(t){return new Hl(t)}),this.register(function(t){return new Vl(t)}),this.register(function(t){return new Nl(t)}),this.register(function(t){return new Dl(t)}),this.register(function(t){return new Ul(t)}),this.register(function(t){return new Ol(t)}),this.register(function(t){return new Pl(t)}),this.register(function(t){return new kl(t)}),this.register(function(t){return new Ll(t)}),this.register(function(t){return new Fl(t)}),this.register(function(t){return new Bl(t)}),this.register(function(t){return new Rl(t)}),this.register(function(t){return new Gl(t)}),this.register(function(t){return new Wl(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=si.extractUrlBase(e);a=si.resolveURL(c,this.path)}else a=si.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ys(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===td){try{a[Ye.KHR_BINARY_GLTF]=new Xl(e)}catch(u){i&&i(u);return}r=JSON.parse(a[Ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Jl(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Ye.KHR_MATERIALS_UNLIT:a[u]=new Cl;break;case Ye.KHR_DRACO_MESH_COMPRESSION:a[u]=new $l(r,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:a[u]=new Yl;break;case Ye.KHR_MESH_QUANTIZATION:a[u]=new ql;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Sy(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Rl=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ae(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],xt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new wi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new fs(h),c.distance=u;break;case"spot":c=new ua(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ai(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Cl=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return At}extendParams(e,t,n){let i=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],xt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,nt))}return Promise.all(i)}},Pl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Il=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(o,o)}return Promise.all(r)}},Ll=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Nl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],xt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,nt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Dl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Ul=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(o[0],o[1],o[2],xt),Promise.all(r)}},Ol=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},kl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(o[0],o[1],o[2],xt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,nt)),Promise.all(r)}},Bl=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Fl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},zl=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Hl=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Vl=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Gl=class{constructor(e){this.name=Ye.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Wl=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==on.TRIANGLES&&c.mode!==on.TRIANGLE_STRIP&&c.mode!==on.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let _=new He,m=new C,p=new Vt,x=new C(1,1,1),y=new ei(g.geometry,g.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&x.fromBufferAttribute(l.SCALE,M),y.setMatrixAt(M,_.compose(m,p,x));for(let M in l)if(M==="_COLOR_0"){let I=l[M];y.instanceColor=new Mi(I.array,I.itemSize,I.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,l[M]);lt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},td="glTF",js=12,ju={JSON:1313821514,BIN:5130562},Xl=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,js),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==td)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-js,r=new DataView(e,js),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===ju.JSON){let c=new Uint8Array(e,js+a,o);this.content=n.decode(c)}else if(l===ju.BIN){let c=js+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},$l=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Zl[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Zl[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=ms[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let _=d.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(d)},o,c,xt,f)})})}},Yl=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ql=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},wa=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,_=g-c,m=-2*d+3*f,p=d-f,x=1-m,y=p-f+u;for(let M=0;M!==o;M++){let I=a[_+M+o],R=a[_+M+l]*h,A=a[g+M+o],O=a[g+M]*h;r[M]=x*I+y*R+m*A+p*O}return r}},My=new Vt,Kl=class extends wa{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return My.fromArray(r).normalize().toArray(r),r}},on={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ms={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ju={9728:_t,9729:Ht,9984:Fr,9985:pl,9986:Is,9987:Qn},Qu={33071:qt,33648:Os,10497:Dn},wl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ri={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ty={CUBICSPLINE:void 0,LINEAR:Si,STEP:is},El={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function wy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Gt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bn})),s.DefaultMaterial}function Ri(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ai(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ey(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Ay(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ry(s){let e,t=s.extensions&&s.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Al(t.attributes):e=s.indices+":"+Al(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Al(s.targets[n]);return e}function Al(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function jl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Cy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Py=new He,Jl=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Sy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new ds(this.options.manager):this.textureLoader=new fa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ys(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ri(r,o,i),ai(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(si.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=wl[i.type],o=ms[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new ft(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=wl[i.type],c=ms[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(d&&d!==u){let p=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(x);y||(_=new c(o,p*d,i.count*d/h),y=new Vs(_,d/h),t.cache.add(x,y)),m=new Gs(y,l,f%d/h,g)}else o===null?_=new c(i.count*l):_=new c(o,f,i.count*l),m=new ft(_,l,g);if(i.sparse!==void 0){let p=wl.SCALAR,x=ms[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,I=new x(a[1],y,i.sparse.count*p),R=new c(a[2],M,i.sparse.count*l);o!==null&&(m=new ft(m.array.slice(),m.itemSize,m.normalized));for(let A=0,O=I.length;A<O;A++){let S=I[A];if(m.setX(S,R[A*l]),l>=2&&m.setY(S,R[A*l+1]),l>=3&&m.setZ(S,R[A*l+2]),l>=4&&m.setW(S,R[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Ju[f.magFilter]||Ht,h.minFilter=Ju[f.minFilter]||Qn,h.wrapS=Qu[f.wrapS]||Dn,h.wrapT=Qu[f.wrapT]||Dn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){let m=new Lt(_);m.needsUpdate=!0,f(m)}),t.load(si.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),u.userData.mimeType=a.mimeType||Cy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new $s,jt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Xs,jt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Gt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Ye.KHR_MATERIALS_UNLIT]){let u=i[Ye.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],xt),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,nt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=It);let h=r.alphaMode||El.OPAQUE;if(h===El.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===El.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==At&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Te(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==At&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==At){let u=r.emissiveFactor;o.emissive=new Ae().setRGB(u[0],u[1],u[2],xt)}return r.emissiveTexture!==void 0&&a!==At&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,nt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),ai(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ri(i,u,r),u})}createUniqueName(e){let t=rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return ed(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Ry(c),u=i[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=ed(new Nt,c,t),i[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?wy(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let _=h[d],m=a[d],p,x=c[d];if(m.mode===on.TRIANGLES||m.mode===on.TRIANGLE_STRIP||m.mode===on.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ta(_,x):new $e(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===on.TRIANGLE_STRIP?p.geometry=Tl(p.geometry,ya):m.mode===on.TRIANGLE_FAN&&(p.geometry=Tl(p.geometry,Zs));else if(m.mode===on.LINES)p=new ia(_,x);else if(m.mode===on.LINE_STRIP)p=new hs(_,x);else if(m.mode===on.LINE_LOOP)p=new sa(_,x);else if(m.mode===on.POINTS)p=new ra(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Ay(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ai(p,r),m.extensions&&Ri(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ri(i,u[0],r),u[0];let f=new Kt;r.extensions&&Ri(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new yt(zn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new os(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new He;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new na(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],_=d.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let x=0,y=f.length;x<y;x++){let M=f[x],I=d[x],R=g[x],A=_[x],O=m[x];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let S=n._createAnimationTracks(M,I,R,A,O);if(S)for(let E=0;E<S.length;E++)p.push(S[E])}return new ca(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Py)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Ws:c.length>1?h=new Kt:c.length===1?h=c[0]:h=new lt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),ai(h,r),r.extensions&&Ri(n,h,r),r.matrix!==void 0){let u=new He;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Kt;n.name&&(r.name=i.createUniqueName(n.name)),ai(r,n),n.extensions&&Ri(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof jt||f instanceof Lt)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];ri[r.path]===ri.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(ri[r.path]){case ri.weights:c=kn;break;case ri.rotation:c=Mn;break;case ri.position:case ri.scale:c=Bn;break;default:switch(n.itemSize){case 1:c=kn;break;case 2:case 3:default:c=Bn;break}break}let h=i.interpolation!==void 0?Ty[i.interpolation]:Si,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+ri[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=jl(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Mn?Kl:wa;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Iy(s,e,t){let n=e.attributes,i=new nn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),o.normalized){let h=jl(ms[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new C,l=new C;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let _=jl(ms[f.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Zt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function ed(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=Zl[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return et.workingColorSpace!==xt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),ai(s,e),Iy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ey(s,e.targets,t):s})}var Js=class s extends $e{constructor(){let e=s.SkyShader,t=new mn({name:e.name,uniforms:xl.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Et,depthWrite:!1});super(new sn(1,1,1),t),this.isSky=!0}};Js.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new C},up:{value:new C(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Ea=class extends cs{constructor(e=null){super();let t=new sn;t.deleteAttribute("uv");let n=new Gt({side:Et}),i=new Gt,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let a=new fs(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new $e(t,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new $e(t,i);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new $e(t,i);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new $e(t,i);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new $e(t,i);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let f=new $e(t,i);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let d=new $e(t,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let g=new $e(t,gs(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let _=new $e(t,gs(50));_.position.set(-16.109,18.021,-8.207),_.scale.set(.1,2.425,2.751),this.add(_);let m=new $e(t,gs(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let p=new $e(t,gs(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let x=new $e(t,gs(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);let y=new $e(t,gs(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function gs(s){let e=new At;return e.color.setScalar(s),e}var Ql=[["world","world.glb"],["ship","ship.glb"],["truck","truck.glb"],["train","train.glb"],["worker","worker.glb"],["shiploader","shiploader.glb"],["stacker","stacker.glb"],["gantry","gantry.glb"]],Ly=new C(820,25,980);function rd(){return typeof window<"u"&&window.devicePixelRatio||1}function tc(){return Math.min(rd(),1)}function ec(){let s=rd(),e=tc();return s>1.15?Math.max(.72,e*.85):e}function nd(){return Math.max(.6,Math.min(.72,tc()*.72))}var id={day:{label:"\u767D\u663C",elevation:39,azimuth:215,turbidity:1.8,rayleigh:1.05,mieCoefficient:.0022,mieDirectionalG:.82,sunColor:16773853,sunIntensity:3.4,hemiSky:12377343,hemiGround:4865586,hemiIntensity:1.02,fillColor:9418751,fillIntensity:.48,exposure:.82,fogColor:11125718,fogNear:820,fogFar:3900,waterColor:3040098,waterRough:.41,envIntensity:.54},dusk:{label:"\u9EC4\u660F",elevation:4.6,azimuth:238,turbidity:7.8,rayleigh:2.5,mieCoefficient:.0075,mieDirectionalG:.86,sunColor:16749648,sunIntensity:3.1,hemiSky:9668792,hemiGround:3942944,hemiIntensity:.36,fillColor:7175368,fillIntensity:.24,exposure:.5,fogColor:13279365,fogNear:1500,fogFar:7800,waterColor:2833740,waterRough:.12,envIntensity:.28},night:{label:"\u591C\u95F4",elevation:-8.5,azimuth:215,turbidity:1.6,rayleigh:.25,mieCoefficient:.002,mieDirectionalG:.55,sunColor:9086719,sunIntensity:.2,hemiSky:2110040,hemiGround:461586,hemiIntensity:.26,fillColor:4350116,fillIntensity:.12,exposure:.7,fogColor:462104,fogNear:1400,fogFar:6500,waterColor:465446,waterRough:.08,envIntensity:.16}};function Ny(s){return(typeof window<"u"&&window.__XZPORT_ASSET_BASE__||"/assets/models/")+s}function Dy(s){return(typeof window<"u"&&window.__XZPORT_TEX_BASE__||"/assets/textures/")+s}function sd(s,e,t,n){let i=e-s;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return s+i*(1-Math.exp(-t*n))}function oi(s,e,t,n){return s+(e-s)*(1-Math.exp(-t*n))}function Uy(s){return s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2}var Aa=class{constructor({container:e,labelLayer:t,world:n,onSelect:i,onProgress:r}){this.container=e,this.labelLayer=t,this.world=n,this.onSelect=i||(()=>{}),this.onProgress=r||(()=>{}),this.loader=new Ta,this.templates={},this.actors=new Map,this.labels=new Map,this.labelTimer=0,this.selection=null,this.selectionInfo=null,this.timePreset="day",this.quality="high",this.autoLowScale=1,this.pointerDown=null,this.cameraTween=null,this.clock=new pa,this.realTime=0,this.autoRotate=!1,this.pickables=[],this.materials=new Set,this.maxAniso=8,this.gantryPhases={},this._ready=!1}async init(){let{container:e}=this,t=new Hs({antialias:!0,powerPreference:"high-performance",logarithmicDepthBuffer:!1,stencil:!1});t.setPixelRatio(ec()),t.setSize(e.clientWidth||window.innerWidth,e.clientHeight||window.innerHeight,!1),t.outputColorSpace=nt,t.toneMapping=fl,t.toneMappingExposure=.5,t.shadowMap.enabled=!0,t.shadowMap.type=ga,t.domElement.id="port-canvas",e.appendChild(t.domElement),this.renderer=t,this.maxAniso=Math.min(8,t.capabilities.getMaxAnisotropy());let n=new cs;this.scene=n;let i=(e.clientWidth||window.innerWidth)/(e.clientHeight||window.innerHeight);this.camera=new yt(40,i,2,16e3),this.camera.position.set(1390,610,-920);let r=new Ma(this.camera,t.domElement);r.target.set(520,12,360),r.enableDamping=!0,r.dampingFactor=.065,r.minDistance=30,r.maxDistance=2500,r.maxPolarAngle=1.495,r.autoRotateSpeed=.32,r.screenSpacePanning=!1,r.update(),this.controls=r;let a=new ls(t);n.environment=a.fromScene(new Ea,.04).texture,this.pmrem=a;let o=new Js;o.scale.setScalar(45e3),n.add(o),this.sky=o,this.sunDir=new C,this.sun=new wi(16773336,2.8),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.camera.near=20,this.sun.shadow.camera.far=2600,this.sun.shadow.camera.left=-700,this.sun.shadow.camera.right=700,this.sun.shadow.camera.top=620,this.sun.shadow.camera.bottom=-620,this.sun.shadow.bias=-35e-5,this.sun.shadow.normalBias=1.1,this.sun.target.position.set(520,0,360),n.add(this.sun),n.add(this.sun.target),this.hemi=new ha(13624831,5063224,.62),n.add(this.hemi),this.fill=new wi(9418751,.55),this.fill.position.set(-600,300,600),n.add(this.fill),this.ambient=new da(2109519,0),n.add(this.ambient),n.fog=new ea(12373723,1300,7600);let l=new ds,c=null;try{let _=typeof window<"u"&&window.__XZPORT_EMBEDDED_TEXTURES__||null,m=_&&_["water_normal.png"]?_["water_normal.png"]:Dy("water_normal.png");c=await l.loadAsync(m),c.wrapS=c.wrapT=Dn,c.repeat.set(34,3.2),c.anisotropy=this.maxAniso}catch(_){console.warn("water normal texture failed",_)}this.waterNormal=c;let h=new Gt({color:1987171,roughness:.14,metalness:.28,normalMap:c||null,normalScale:new Te(.32,.32),envMapIntensity:.8});this.waterMat=h;let u=new $e(new as(9400,194,1,1),h);u.rotation.x=-Math.PI/2,u.position.set(600,this.world.coordinate_system.water_y,-86),u.name="water",n.add(u),this.water=u,this.wakeTexture=this._makeWakeTexture();let f=new At({color:5826815,transparent:!0,opacity:.86,side:It,depthWrite:!1}),d=new $e(new oa(.9,1,72),f);d.rotation.x=-Math.PI/2,d.visible=!1,d.renderOrder=5,n.add(d),this.selectionRing=d;let g=Ql.length;for(let _=0;_<Ql.length;_++){let[m,p]=Ql[_];this.onProgress({step:_,total:g,key:m,label:m==="world"?"\u52A0\u8F7D\u6E2F\u533A\u5B9E\u666F\u6A21\u578B":`\u52A0\u8F7D ${m} \u8D44\u4EA7`}),await new Promise(y=>setTimeout(y,0));let x=await this._loadGltf(p);this._collectMaterials(x.scene),m==="world"?(this._prepWorld(x.scene),this.worldScene=x.scene,n.add(x.scene)):(["shiploader","stacker","gantry"].includes(m)&&Yu(x.scene),this._prepTemplate(x.scene),this.templates[m]=x.scene),this.onProgress({step:_+1,total:g,key:m,label:m==="world"?"\u6E2F\u533A\u6A21\u578B\u5C31\u7EEA":`${m} \u8D44\u4EA7\u5C31\u7EEA`})}for(let _ of["ship","truck","train","worker","shiploader","stacker","gantry"])this.templates[_].traverse(m=>{if(m.isMesh&&m.material){let p=Array.isArray(m.material)?m.material:[m.material];for(let x of p)x.map&&(x.map.anisotropy=this.maxAniso)}});this.showFlow=!0,this.terminal=new ba(n,this.world,this.worldScene),this.applyLightPreset("day"),this._bindPointer(),window.addEventListener("resize",()=>this.resize()),typeof ResizeObserver<"u"&&(this._ro=new ResizeObserver(()=>this.resize()),this._ro.observe(e)),this._ready=!0}async _loadGltf(e){let t=typeof window<"u"&&window.__XZPORT_EMBEDDED_ASSETS__||null;if(t&&t[e]){let n=`data:application/octet-stream;base64,${t[e]}`,i=await fetch(n).then(r=>r.arrayBuffer());return await this.loader.parseAsync(i,"")}return await this.loader.loadAsync(Ny(e))}_collectMaterials(e){e.traverse(t=>{if(t.isMesh&&t.material){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)this.materials.add(i)}})}_prepWorld(e){let t={frames:[],signs:[],trees:[],micro:[]},n=new Set(["W_Rubber","W_Hazard_Yellow","W_Hazard_Black","W_Solar_Panel","W_Trim_Alu","W_Steel_Black","W_Steel_Galv"]);e.traverse(i=>{if(!i.isMesh)return;i.name==="W_Frame_Dark"?t.frames.push(i):i.name==="W_Sign_White"||i.name==="W_Sign_Orange"?t.signs.push(i):/^W_Tree_/.test(i.name)?t.trees.push(i):n.has(i.name)&&t.micro.push(i);let r=(Array.isArray(i.material)?i.material[0]?.name:i.material?.name)||"",a=/Ground_|Farm|Field/.test(r)||/^W_Ground/.test(i.name);if(i.receiveShadow=!0,i.castShadow=!a&&/^(Wall_|Cladding_|Roof_|Coal_Pile|Container_|Steel_Dark|Wood$)/.test(r),i.material){let o=Array.isArray(i.material)?i.material:[i.material];for(let l of o)l.map&&(l.map.anisotropy=this.maxAniso),l.envMapIntensity=.6,l.name==="Coal_Pile"&&(l.side=It,l.color.setRGB(2.5,2.7,3.1),l.roughness=.72),l.name==="Ground_Farmland"&&l.color.setRGB(.83,.72,.88);i.material.needsUpdate=!0}}),this.worldDetail=t,this._detailState={frames:null,signs:null,trees:null,micro:null}}_updateWorldDetail(){let e=this.worldDetail;if(!e||!this.controls)return;let t=this._detailState||(this._detailState={frames:null,signs:null,trees:null,micro:null}),n=this.camera.position,i=n.y<260&&n.distanceTo(Ly)<480,r=n.y<150,a=n.y<320,o=n.y<320;if(t.frames!==i){for(let l of e.frames)l.visible=i;t.frames=i}if(t.signs!==r){for(let l of e.signs)l.visible=r;t.signs=r}if(t.trees!==a){for(let l of e.trees)l.visible=a;t.trees=a}if(t.micro!==o){for(let l of e.micro)l.visible=o;t.micro=o}}_prepTemplate(e){e.traverse(t=>{if(t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0,t.material)){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)i.envMapIntensity=.72}})}_makeWakeTexture(){let e=document.createElement("canvas");e.width=256,e.height=128;let t=e.getContext("2d");t.clearRect(0,0,256,128);let n=t.createLinearGradient(0,0,256,0);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.35,"rgba(235,250,255,0.42)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n;for(let r=0;r<26;r++){let a=240-r*7,o=7+r*1.2;t.globalAlpha=.2+r%5*.05,t.beginPath(),t.ellipse(28+r*8,64,a*.12,o*.5,0,0,Math.PI*2),t.fill()}let i=new us(e);return i.colorSpace=nt,i}applyLightPreset(e){let t=id[e]||id.day;this.timePreset=e;let n=this.sky.material.uniforms,i=zn.degToRad(90-t.elevation),r=zn.degToRad(t.azimuth);this.sunDir.setFromSphericalCoords(1,i,r),n.sunPosition.value.copy(this.sunDir),n.turbidity.value=t.turbidity,n.rayleigh.value=t.rayleigh,n.mieCoefficient.value=t.mieCoefficient,n.mieDirectionalG.value=t.mieDirectionalG,this.sun.color.setHex(t.sunColor),this.sun.intensity=t.sunIntensity;let a=new C(520,0,360);this.sun.target.position.copy(a),this.sun.position.copy(a).addScaledVector(this.sunDir,900),this.hemi.color.setHex(t.hemiSky),this.hemi.groundColor.setHex(t.hemiGround),this.hemi.intensity=t.hemiIntensity,this.fill.color.setHex(t.fillColor),this.fill.intensity=t.fillIntensity,this.ambient.intensity=e==="night"?.36:0,this.renderer.toneMappingExposure=t.exposure,this.scene.fog.color.setHex(t.fogColor),this.scene.fog.near=t.fogNear,this.scene.fog.far=t.fogFar,this.waterMat.color.setHex(t.waterColor),this.waterMat.roughness=t.waterRough,this.waterMat.envMapIntensity=Math.max(.45,t.envIntensity+.2);for(let o of this.materials)"envMapIntensity"in o&&(o.envMapIntensity=t.envIntensity);e==="night"?this.sun.shadow.intensity=.45:this.sun.shadow.intensity=1,this.lightPreset=t}setQuality(e,t={}){let n=!!t.auto;this.quality=e,this.autoScale=1,this.autoLowScale=1;let i;e==="low"?(i=nd(),this.renderer.shadowMap.enabled=!1,this.sun.castShadow=!1):(i=n?ec():tc(),this.renderer.shadowMap.enabled=!0,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.renderer.shadowMap.needsUpdate=!0,this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null)),this.renderer.setPixelRatio(i);for(let r of this.materials)r.needsUpdate=!0;this.resize(),this.renderer.shadowMap.needsUpdate=!0}setAutoRenderScale(e){!this.renderer||this.quality==="low"||(this.autoScale=Math.max(.7,Math.min(1.1,Number(e)||1)),this.renderer.setPixelRatio(ec()*this.autoScale),this.resize())}setLowRenderScale(e){!this.renderer||this.quality!=="low"||(this.autoLowScale=Math.max(.72,Math.min(1,Number(e)||1)),this.renderer.setPixelRatio(nd()*this.autoLowScale),this.resize())}resize(){if(!this.renderer)return;let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}setAutoRotate(e){this.autoRotate=!!e,this.controls.autoRotate=this.autoRotate}setCameraPreset(e,t=1.1){this.focusedYard=null;let n=this.world.cameras&&this.world.cameras[e]||null;n&&this.flyTo(new C(...n.pos),new C(...n.target),t)}focusBerth(e){let t=this.world.berths.find(n=>n.id===e);t&&this.flyTo(new C(t.x+58,55,-105),new C(t.x,4,5))}focusYard(e){let t=this.world.yard.strips.find(n=>n.id===e);t&&(this.focusedYard=e,this.flyTo(new C(765,100,t.v_mid-145),new C(575,5,t.v_mid)))}flyTo(e,t,n=1){this.cameraTween={fromPos:this.camera.position.clone(),toPos:e.clone(),fromTarget:this.controls.target.clone(),toTarget:t.clone(),t:0,dur:Math.max(.05,n)}}setSelection(e){this.selection=e||null}_bindPointer(){let e=this.renderer.domElement;e.addEventListener("pointerdown",t=>{this.pointerDown={x:t.clientX,y:t.clientY,t:performance.now()}}),e.addEventListener("pointerup",t=>{let n=this.pointerDown;this.pointerDown=null,n&&(Math.hypot(t.clientX-n.x,t.clientY-n.y)>5||t.button===0&&this._pick(t.clientX,t.clientY))})}_pick(e,t){if(!this.actors.size)return;let n=this.renderer.domElement.getBoundingClientRect(),i=new Te((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),r=new ma;r.setFromCamera(i,this.camera);let a=[];for(let c of this.actors.values())c.root.visible&&a.push(c.root);let o=r.intersectObjects(a,!0).filter(c=>{for(let h=c.object;h;h=h.parent)if(!h.visible)return!1;return!0});if(!o.length){this.onSelect(null);return}let l=o[0].object;for(;l&&!l.userData.actorId;)l=l.parent;this.onSelect(l?.userData.actorId||null)}_cloneTemplate(e,t,n=1){let i=this.templates[e];if(!i)throw new Error(`missing template ${e}`);let r=i.clone(!0);return r.userData.actorId=t,r.traverse(a=>{a.userData.actorId=t,a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!0)}),r.visible=!1,this.scene.add(r),r}_createShipActor(e){let t=`ship:${e}`;if(this.actors.has(t))return this.actors.get(t);let n=this._cloneTemplate("ship",t);n.name="actor_"+t;let i={hatch:n.getObjectByName("HatchCovers"),cargo:n.getObjectByName("Cargo")},r=new At({map:this.wakeTexture,transparent:!0,opacity:.5,depthWrite:!1,side:It,fog:!1,toneMapped:!1}),a=new $e(new as(64,18),r);a.rotation.x=-Math.PI/2,a.position.set(-44,.04,0),a.visible=!1,a.renderOrder=2,n.add(a);let o={key:t,kind:"ship",id:e,root:n,nodes:i,wake:a,lastU:null,lastV:null};return this.actors.set(t,o),o}_createTruckActor(e){let t=`truck:${e}`;if(this.actors.has(t))return this.actors.get(t);let n=this._cloneTemplate("truck",t);n.name="actor_"+t;let i=n.getObjectByName("Tipper"),r=n.getObjectByName("CoalLoad"),a=[];n.traverse(l=>{/^Wheel_[LR]\d$/.test(l.name)&&a.push(l)});let o={key:t,kind:"truck",id:e,root:n,nodes:{tipper:i,coal:r,wheels:a},lastU:null,lastV:null};return this.actors.set(t,o),o}_createTrainActor(e){let t=`train:${e}`;if(this.actors.has(t))return this.actors.get(t);let n=this._cloneTemplate("train",t);n.name="actor_"+t;let i={key:t,kind:"train",id:e,root:n,nodes:{}};return this.actors.set(t,i),i}_createWorkerActor(e){let t=`worker:${e}`;if(this.actors.has(t))return this.actors.get(t);let n=this._cloneTemplate("worker",t);n.name="actor_"+t;let i={armL:n.getObjectByName("ArmL"),armR:n.getObjectByName("ArmR"),legL:n.getObjectByName("LegL"),legR:n.getObjectByName("LegR")},r={key:t,kind:"worker",id:e,root:n,nodes:i,phase:Math.random()*6.28,lastU:null,lastV:null};return this.actors.set(t,r),r}_createEquipmentActor(e,t){let n=`${e}:${t}`;if(this.actors.has(n))return this.actors.get(n);let i={loader:"shiploader",stacker:"stacker",gantry:"gantry"},r=this._cloneTemplate(i[e],n);r.name="actor_"+n;let a={};e==="loader"?(a.slew=r.getObjectByName("Slew"),a.boom=r.getObjectByName("Boom")):e==="stacker"?(a.slew=r.getObjectByName("Slew"),a.boom=r.getObjectByName("Boom"),a.wheel=r.getObjectByName("BucketWheel")):e==="gantry"&&(a.trolley=r.getObjectByName("Trolley"),a.spreader=r.getObjectByName("Spreader")),r.visible=!0;let o=[];r.traverse(c=>{(c.name==="distant"||c.name==="detailed")&&o.push(c)});let l={key:n,kind:e,id:t,root:r,nodes:a,levels:o};return this.actors.set(n,l),l}resetActors(e){for(let t of this.actors.values())this.scene.remove(t.root);this.actors.clear();for(let t of this.labels.values())t.remove();this.labels.clear(),this.gantryPhases={},this.selection=null,this.selectionRing.visible=!1,this._equipmentInit=!1,this.terminal.nextUpdate=-1/0,this.focusedYard=null,this.ensureActors(e,!0)}ensureActors(e,t=!1){if(t||!this._equipmentInit){for(let n of e.loaders)this._createEquipmentActor("loader",n.id).root.position.set(n.x,n.y??.145,n.railV);for(let n of e.stackerStates)this._createEquipmentActor("stacker",n.id).root.position.set(n.x,n.y??.16,n.v);for(let n=0;n<e.gantries.length;n++){let i=e.gantries[n];this._createEquipmentActor("gantry",i.id).root.position.set(i.x,i.y??.175,i.v),this.gantryPhases[i.id]=n*1.9+.3}this._equipmentInit=!0}for(let n of e.ships)n.visible&&this._createShipActor(n.id);for(let n of e.trucks)n.visible&&this._createTruckActor(n.id);for(let n of e.trains)n.visible&&this._createTrainActor(n.id);for(let n of e.workers)this._createWorkerActor(n.id)}_selectionInfo(e,t){if(!t)return null;let[n,...i]=t.split(":"),r=i.join(":");if(n==="ship"){let a=e.shipById.get(r);return!a||!a.visible?null:{position:new C(a.u,(this.world.coordinate_system.water_y||-1.4)+.07,a.v),radius:10,ellipse:4.1,target:new C(a.u,4,a.v),distance:190}}if(n==="truck"){let a=e.truckById.get(r);return!a||!a.visible?null:{position:new C(a.u,.1,a.v),radius:6.5,ellipse:1,target:new C(a.u,2,a.v),distance:52}}if(n==="train"){let a=e.trainById.get(r);return!a||!a.visible?null:{position:new C(a.u,.5,a.v),radius:42,ellipse:1,target:new C(a.u,4,a.v),distance:240}}if(n==="worker"){let a=e.workers.find(o=>o.id===r);return!a||!a.visible?null:{position:new C(a.u,.1,a.v),radius:1.7,ellipse:1,target:new C(a.u,1.2,a.v),distance:22}}if(n==="loader"){let a=e.loaders.find(o=>o.id===r);return a?{position:new C(a.x,.11,a.railV),radius:12.5,ellipse:1.1,target:new C(a.x,6,a.railV),distance:95}:null}if(n==="stacker"){let a=e.stackerStates.find(o=>o.id===r);return a?{position:new C(a.x,.12,a.v),radius:12,ellipse:1,target:new C(a.x,4,a.v),distance:95}:null}if(n==="gantry"){let a=e.gantries.find(o=>o.id===r);return a?{position:new C(a.x,.12,a.v),radius:23,ellipse:1,target:new C(a.x,8,a.v),distance:150}:null}return null}focusActor(e,t){let n=this._selectionInfo(e,t);if(!n)return;let i=this.camera.position.clone().sub(n.target).normalize();Number.isFinite(i.x)||i.set(1,.6,1).normalize(),t.startsWith("loader:")&&i.set(.82,.48,-1).normalize(),t.startsWith("ship:")&&i.set(.5,.47,-1).normalize();let r=n.target.clone().addScaledVector(i,n.distance);r.y=Math.max(r.y,n.target.y+n.distance*.35),this.flyTo(r,n.target.clone(),.95)}update(e,t,n){if(!this._ready)return;if(t>0&&(this.realTime+=n),this.ensureActors(e),this.cameraTween){let l=this.cameraTween;l.t+=n;let c=Uy(Math.min(1,l.t/l.dur));this.camera.position.lerpVectors(l.fromPos,l.toPos,c),this.controls.target.lerpVectors(l.fromTarget,l.toTarget,c),l.t>=l.dur&&(this.cameraTween=null)}this.controls.update(),this._updateWorldDetail();for(let l of this.actors.values()){if(!l.levels)continue;let c=this.camera.position.distanceToSquared(l.root.position)<300*300;for(let h of l.levels)h.visible=c===(h.name==="detailed")}this.waterNormal&&(this.waterNormal.offset.x=(this.waterNormal.offset.x+n*.008)%1,this.waterNormal.offset.y=(this.waterNormal.offset.y+n*.003)%1);let i=this.world.coordinate_system.water_y??-1.4,r=this.world.coordinate_system.road_y??.035,a=this.world.rail?.rail_y??.44;for(let l of e.ships){let c=this.actors.get(`ship:${l.id}`);if(!c||(c.root.visible=l.visible,!l.visible))continue;c.root.position.set(l.u,i,l.v),c.root.rotation.y=-(l.heading||0);let h=l.status==="loading"||l.status==="berthed"&&!!l.loaderId;if(c.nodes.hatch&&(c.nodes.hatch.visible=!h),c.nodes.cargo&&(c.nodes.cargo.visible=h&&l.status!=="loaded",h)){let f=.22+.78*Math.max(.02,Math.min(1,l.loadedTons/Math.max(1,l.demand)));c.nodes.cargo.scale.y=oi(c.nodes.cargo.scale.y,f,4,n)}if(c.wake){let u=!!l.path&&["inbound_berth","to_anchor","departing"].includes(l.status);c.wake.visible=u,u&&(c.wake.material.opacity=.42+.1*Math.sin(this.realTime*2+(c.phase||0)))}}for(let l of e.trucks){let c=this.actors.get(`truck:${l.id}`);if(!c)continue;c.root.position.set(l.u,r+.008,l.v);let h=l.visible&&this.camera.position.distanceTo(c.root.position)<620;if(c.root.visible=h,!!h){if(c.root.rotation.y=-(l.heading||0),c.lastU!=null){let u=Math.hypot(l.u-c.lastU,l.v-c.lastV);if(u>1e-4&&u<50&&c.nodes.wheels){let f=u/.55;for(let d of c.nodes.wheels)d&&(d.rotation.z-=f)}}c.lastU=l.u,c.lastV=l.v,c.nodes.tipper&&(c.nodes.tipper.rotation.z=oi(c.nodes.tipper.rotation.z,l.tipperAngle||0,9,n)),c.nodes.coal&&(c.nodes.coal.visible=l.loaded&&!(l.status==="unloading"&&l.unloadProgress>.8))}}for(let l of e.trains){let c=this.actors.get(`train:${l.id}`);c&&(c.root.visible=l.visible,l.visible&&(c.root.position.set(l.u,a,l.v),c.root.rotation.y=-(l.heading||0)))}for(let l of e.workers){let c=this.actors.get(`worker:${l.id}`);if(!c)continue;c.root.position.set(l.u,r+.016,l.v);let h=l.visible&&this.camera.position.distanceTo(c.root.position)<290;if(c.root.visible=h,!h)continue;c.root.rotation.y=-(l.heading||0);let u=c.lastU!=null&&Math.hypot(l.u-c.lastU,l.v-c.lastV)>.002;c.lastU=l.u,c.lastV=l.v,u&&(c.phase+=n*9.2);let f=u?.58:0,d=Math.sin(c.phase)*f;c.nodes.armL&&(c.nodes.armL.rotation.z=oi(c.nodes.armL.rotation.z,d,10,n)),c.nodes.armR&&(c.nodes.armR.rotation.z=oi(c.nodes.armR.rotation.z,-d,10,n)),c.nodes.legL&&(c.nodes.legL.rotation.z=oi(c.nodes.legL.rotation.z,-d*.9,10,n)),c.nodes.legR&&(c.nodes.legR.rotation.z=oi(c.nodes.legR.rotation.z,d*.9,10,n)),c.root.position.y+=u?Math.abs(Math.sin(c.phase))*.035:0}for(let l of e.loaders){let c=this.actors.get(`loader:${l.id}`);if(!c)continue;c.root.position.set(l.x,l.y??.145,l.railV);let h=Math.PI+(l.manualYaw||0);if(l.shipId){let f=e.shipById.get(l.shipId);f&&(h=Math.atan2(f.u-l.x,f.v-l.railV)+(l.manualYaw||0))}let u=(l.state==="loading"?.295:l.state==="to_ship"?.19:-.025)+(l.manualBoom||0);c.nodes.slew&&(c.nodes.slew.rotation.y=c.posed?sd(c.nodes.slew.rotation.y,h,2.8,n):h),c.nodes.boom&&(c.nodes.boom.rotation.x=c.posed?oi(c.nodes.boom.rotation.x,u,2.4,n):u),c.posed=!0}for(let l of e.stackerStates){let c=this.actors.get(`stacker:${l.id}`);if(!c)continue;c.root.position.set(l.x,l.y??.16,l.v);let h=(l.manualYaw||0)+(l.activeYard===l.yards[0]?Math.PI:0),u=(l.active?.08:-.13)+(l.manualBoom||0);c.nodes.slew&&!l.paused&&(c.nodes.slew.rotation.y=c.posed?sd(c.nodes.slew.rotation.y,h,1.6,n):h),c.nodes.boom&&!l.paused&&(c.nodes.boom.rotation.x=c.posed?oi(c.nodes.boom.rotation.x,u,1.8,n):u),c.posed=!0,t>0&&l.active&&c.nodes.wheel&&(c.nodes.wheel.rotation.x+=n*2.2)}for(let l of e.gantries){let c=this.actors.get(`gantry:${l.id}`);if(!c)continue;let h=this.gantryPhases[l.id]||0,u=this.realTime;c.nodes.trolley&&(c.nodes.trolley.position.z=Math.sin(u*.34+h)*12.4),c.nodes.spreader&&(c.nodes.spreader.position.y=-5.7+Math.sin(u*.58+h*1.7)*1.15)}let o=this._selectionInfo(e,this.selection);if(o){this.selectionRing.visible=!0,this.selectionRing.position.copy(o.position);let l=1+Math.sin(this.realTime*4.2)*.025;this.selectionRing.scale.set(o.radius*(o.ellipse||1)*l,o.radius*l,1),this.selectionRing.material.opacity=.66+.24*Math.sin(this.realTime*4.2)}else this.selectionRing.visible=!1;this.terminal.update(e,this.showFlow,this.camera),this.labelTimer-=n,this.labelTimer<=0&&(this.labelTimer=.1,this._updateLabels(e)),this.quality!=="low"?(this.shadowTick=(this.shadowTick||0)+1,this.renderer.shadowMap.autoUpdate=!1,(this.shadowTick===1||this.shadowTick%2===0)&&(this.renderer.shadowMap.needsUpdate=!0)):this.renderer.shadowMap.autoUpdate=!0,this.renderer.render(this.scene,this.camera)}_updateLabels(e){if(!this.labelLayer||this.labelLayer.hidden)return;let t=this.container.clientWidth,n=this.container.clientHeight,i=this.camera.position.y>490,r=[],a=(h,u,f,d,g,_,m,p)=>{let x=new C(d,g,_),y=this.camera.position.distanceTo(x);if(y>2350||u==="worker"&&y>170||(x.project(this.camera),Math.abs(x.z)>1||Math.abs(x.x)>1||Math.abs(x.y)>1))return;let M=h===this.selection;r.push({id:h,type:u,label:f,x:(x.x+1)*t/2,y:(1-x.y)*n/2,rank:M?999:m,action:p,selected:M})},o=new Map;for(let h of e.loaders){let u=e.transferFor(h);if(u.shipId&&o.set(u.shipId,u),i&&u.running&&this.showFlow){let f=e.stackerStates.find(g=>g.id===u.stacker),d=this.world.yard.strips.find(g=>g.id===u.yard);a("source:"+h.id,"flow",u.yard+" \u2192 "+u.line+" \u2192 "+h.id,f.x,14,d.v_mid,88,()=>this.onSelect("loader:"+h.id))}(!i||this.selection==="loader:"+h.id)&&a("loader:"+h.id,"equipment",h.id+" \u88C5\u8239\u673A \xB7 "+u.label,h.x,26,h.railV,72)}for(let h of e.ships){if(!h.visible)continue;let u=o.get(h.id),f=Math.round(h.loadedTons/Math.max(1,h.demand)*100),d=u?.stopped||h.paused?"\u6682\u505C":h.waitingMaterial?"\u5F85\u6599":h.status==="loading"?f+"%":h.status==="berthed"?"\u9760\u6CCA":h.status==="loaded"?"\u5B8C\u8239":h.status==="departing"?"\u79BB\u6E2F":h.status==="inbound_berth"?"\u8FDB\u6E2F":"\u5F85\u6CCA";(!i||h.berth||this.selection==="ship:"+h.id)&&a("ship:"+h.id,"vessel",(h.berth||h.alias)+" \xB7 "+d,h.u,6,h.v,h.berth?94:78)}if(i)for(let[h,u,f,d]of[["rail","\u94C1\u8DEF\u5378\u8F66\u7AD9",528,770],["yard","\u7164\u70AD\u5806\u573A",810,545],["containers","\u96C6\u88C5\u7BB1\u533A",840,120],["campus","\u529E\u516C\u533A",912,995],["quay","\u88C5\u8239\u7801\u5934",160,15]])a("zone:"+h,"zone",u,f,12,d,60,()=>document.querySelector('[data-camera="'+h+'"]').click());else{for(let h of e.stackerStates)a("stacker:"+h.id,"equipment",h.id+" \xB7 "+h.operation,h.x,20,h.v,h.active?81:50);if(this.camera.position.y>70)for(let h of this.world.yard.strips){let u=e.yardById.get(h.id),f=this.focusedYard===h.id;a("yard:"+h.id,f?"flow":"yard",h.id+" \xB7 "+Math.round(u.stock)+" t",590,14,h.v_mid,f?98:30,()=>this.focusYard(h.id))}for(let h of e.gantries)a("gantry:"+h.id,"equipment",h.id+" \u8F68\u9053\u540A",h.x,29,h.v,48);for(let h of e.workers)h.visible&&a("worker:"+h.id,"worker",h.role,h.u,2.5,h.v,20);for(let h of e.trains)h.visible&&a("train:"+h.id,"equipment",h.id+" \xB7 "+(h.status==="unloading"?"\u7FFB\u5378 "+Math.round(h.unloadProgress*100)+"%":h.status==="exiting"?"\u51FA\u573A":"\u8FDB\u6E2F"),h.u,9,h.v,82)}let l=new Set,c=[];for(let h of r.sort((u,f)=>f.rank-u.rank)){let u=Math.min(176,21+Array.from(h.label).reduce((x,y)=>x+(y.charCodeAt(0)>255?13:7.6),0)),f=h.type==="vessel",d=h.y+(f?18:-44),g={l:h.x-u/2,r:h.x+u/2,t:f?h.y:d,b:f?d+28:h.y};if(g.l<5||g.r>t-5||g.t<56||g.b>n-10)continue;let _=x=>c.some(y=>x.l<y.r+3&&x.r+3>y.l&&x.t<y.b+2&&x.b+2>y.t),m=0;if(_(g)&&(!f||(m=33,g.t=d+m,g.b+=m,g.b>n-10||_(g))))continue;c.push(g);let p=this.labels.get(h.id);p||(p=document.createElement("button"),this.labelLayer.appendChild(p),this.labels.set(h.id,p)),p.onclick=h.action||(()=>this.onSelect(h.id)),p.className="world-label "+h.type+(h.selected?" selected":""),p.textContent!==h.label&&(p.textContent=h.label),p.style.transform="translate3d("+Math.round(h.x)+"px,"+Math.round(d+m)+"px,0) translateX(-50%)",p.style.setProperty("--stem",15+m+"px"),p.hidden=!1,l.add(h.id)}for(let[h,u]of this.labels)l.has(h)||(u.hidden=!0)}dispose(){for(let e of this.actors.values())this.scene.remove(e.root);this.actors.clear(),this.terminal.dispose(),this.renderer.dispose()}};var $=s=>document.getElementById(s),me=s=>String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),cd=s=>me(s).replace(/\n/g,"<br>"),Rt=s=>Number(s||0).toLocaleString("zh-CN",{maximumFractionDigits:0}),Da=(s,e,t)=>Math.max(e,Math.min(t,s)),v={engine:null,scene:null,paused:!1,speed:4,selected:null,tab:"monitor",chatBusy:!1,billBusy:!1,aiSettings:Lc(),envKey:!1,aiLastError:null,aiServerChecked:!1,chatHistory:[],chatUI:[],snapshot:null,lastInspectorRender:0,inspectorInteracting:!1,lastFpsUpdate:0,frames:0,_slowFrames:0,slowPct:0,fps:0,lastTickerAt:0,lastTickerText:"",autoPatrolAt:0,timePreset:"day",cameraPreset:"overview",booted:!1,loading:{step:0,total:1},autoQuality:!1,perfSamples:[],qualityMode:"auto",autoStage:0,autoScale:1,autoTuneAfter:0,autoCooldownUntil:0,autoWindow:3,autoSlowStrikes:0,autoLowTuning:!1,autoLowStage:0},ad=[1,.86,.8],od=[1,.88,.78];function Pa(s,e){s=Da(Math.round(s),0,100);let t=$("loading-bar");t&&(t.style.width=s+"%");let n=$("loading-pct");n&&(n.textContent=s+"%");let i=$("loading-text");i&&e&&(i.textContent=e)}function Oy(){Pa(100,"\u6240\u6709\u7CFB\u7EDF\u5C31\u7EEA");let s=$("loading-overlay");s&&s.classList.add("loaded"),v.booted=!0}function ky(s){let e=$("loading-error");e&&(e.textContent="\u52A0\u8F7D\u5931\u8D25\uFF1A"+(s?.message||s)+`
\u8BF7\u786E\u8BA4\u901A\u8FC7\u672C\u5730\u670D\u52A1\u5730\u5740\u6253\u5F00\uFF08\u5982 http://127.0.0.1:8765\uFF09\uFF0C\u4E14 assets/models \u76EE\u5F55\u5B8C\u6574\u3002`),console.error(s)}function gt(s,e=""){let t=$("toast-container");if(!t)return;let n=document.createElement("div");n.className="toast "+e,n.textContent=s,t.appendChild(n),setTimeout(()=>{n.style.opacity="0",n.style.transition="opacity .3s",setTimeout(()=>n.remove(),320)},3300)}async function By(){qy(),fc(v,li,_s);try{let s=new Aa({container:$("canvas-container"),labelLayer:$("label-layer"),world:nr,onSelect:t=>li(t),onProgress:t=>{let n=t.step/t.total*88+4;Pa(n,t.label||"\u52A0\u8F7D\u4E2D\u2026")}});v.scene=s,await s.init(),Pa(92,"\u542F\u52A8\u6E2F\u53E3\u8C03\u5EA6\u5F15\u64CE\u4E0E\u6808\u5F0F\u4EFB\u52A1\u7CFB\u7EDF");let e=new lr(nr,{demo:!0});v.engine=e,s.resetActors(e),s.setCameraPreset("overview",.01),v.snapshot=e.getSnapshot(),_s(),fd(),Hn(),Pa(98,"\u6821\u51C6\u754C\u9762\u4E0E\u667A\u80FD\u8C03\u5EA6\u901A\u9053"),await qa().then(t=>{v.aiServerChecked=!0,v.envKey=!!t.envKeyConfigured,Hn()}),Oy(),v.autoTuneAfter=performance.now()+4200,v.autoWindow=3,v.lastTickerAt=performance.now(),requestAnimationFrame(hd),window.__app={sim:e,scene:s,state:v,functions:{selectActor:li,submitBillFromText:Na,submitBillWithAI:gd,handleBillSubmit:yd,sendChat:ic,resetScenario:xd,applyLightPreset:bd,setCameraPreset:Sd}}}catch(s){ky(s)}}function hd(s){let e=v._lastFrame||s,t=Math.min(.12,Math.max(0,(s-e)/1e3));if(v._lastFrame=s,v.frames++,t>.0235&&v._slowFrames++,s-v.lastFpsUpdate>600){v.fps=Math.round(v.frames*1e3/(s-v.lastFpsUpdate));let n=v.frames>0?v._slowFrames/v.frames:0;v.slowPct=n,v._slowFrames=0,v.frames=0,v.lastFpsUpdate=s;let i=$("fps");i&&(i.textContent=v.fps+" FPS");let r=$("stat-info");if(r&&v.scene?.renderer){let a=v.scene.renderer.info.render;r.textContent=`CALL ${a.calls} \xB7 TRI ${(a.triangles/1e3).toFixed(1)}k`}Fy(v.fps,n)}if(v.engine&&v.scene){let n=v.paused?0:t*v.speed,i=0;for(;n>1e-6&&i<8;){let r=Math.min(.5,n);v.engine.tick(r),n-=r,i++}v.scene.update(v.engine,v.paused?0:t*v.speed,t)}v.booted&&v.aiSettings.autoPatrol&&v.engine&&!v.paused&&!v.chatBusy&&!v.billBusy&&s-v.autoPatrolAt>6e4&&document.visibilityState!=="hidden"&&(v.autoPatrolAt=s,Wy()),requestAnimationFrame(hd)}function Fy(s,e=0){if(!v.booted||v.paused||!v.scene)return;let t=v.autoLowTuning&&v.qualityMode==="low";if(!t&&(v.autoQuality||v.qualityMode!=="auto")||!(s>0)||document.visibilityState==="hidden")return;let n=performance.now();if(n<v.autoTuneAfter||n<v.autoCooldownUntil||(v.perfSamples.push({fps:s,slow:e}),v.perfSamples.length<(v.autoWindow||3)))return;let i=v.perfSamples.reduce((l,c)=>l+c.fps,0)/v.perfSamples.length,r=v.perfSamples.reduce((l,c)=>l+c.slow,0)/v.perfSamples.length;v.perfSamples=[];let a=i>=57&&r<=.05||i>=53&&r<=.02,o=$("btn-quality");if(t){if(a){v.autoSlowStrikes=0;return}if(v.autoLowStage<od.length-1){v.autoLowStage++;let l=od[v.autoLowStage];v.scene.setLowRenderScale(l),v.autoCooldownUntil=n+900,v.autoTuneAfter=n+900,o&&(o.title=`\u753B\u8D28\u6A21\u5F0F \xB7 \u6027\u80FD\uFF08\u81EA\u52A8\u964D\u7EA7 \xB7 \u5F53\u524D ${Math.round(l*100)}% \u6E32\u67D3\u6BD4\u4F8B\uFF09`)}return}if(a){v.autoSlowStrikes=0;return}if(v.autoStage===0&&i>=40&&v.autoSlowStrikes<1){v.autoSlowStrikes=1,v.autoCooldownUntil=n+450,v.autoTuneAfter=n+450;return}if(v.autoSlowStrikes=0,i<24||v.autoStage>=ad.length-1){zy();return}v.autoStage++,v.autoScale=ad[v.autoStage],v.scene.setAutoRenderScale(v.autoScale),v.autoCooldownUntil=n+900,v.autoTuneAfter=n+900,o&&(o.title=`\u753B\u8D28\u6A21\u5F0F \xB7 \u81EA\u52A8\uFF08\u5F53\u524D\u6E32\u67D3\u6BD4\u4F8B ${Math.round(v.autoScale*100)}%\uFF09`)}function zy(){v.qualityMode="low",v.autoQuality=!0,v.autoLowTuning=!0,v.autoLowStage=0,v.perfSamples=[],v.autoSlowStrikes=0,v.autoWindow=2,v.scene.setQuality("low"),v.autoCooldownUntil=0,v.autoTuneAfter=performance.now()+1300;let s=$("btn-quality");s&&(s.textContent="\u753B\u8D28 \xB7 \u6027\u80FD\uFF08\u81EA\u52A8\uFF09",s.title="\u753B\u8D28\u6A21\u5F0F \xB7 \u6027\u80FD\uFF08\u81EA\u52A8\u964D\u7EA7\uFF1A\u5173\u95ED\u9634\u5F71\uFF1B\u5FC5\u8981\u65F6\u7EE7\u7EED\u964D\u4F4E\u6E32\u67D3\u6BD4\u4F8B\uFF09"),gt("\u68C0\u6D4B\u5230\u5F53\u524D\u8BBE\u5907\u5E27\u7387\u504F\u4F4E\uFF0C\u5DF2\u81EA\u52A8\u5207\u6362\u5230\u6027\u80FD\u753B\u8D28\uFF1B\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u753B\u8D28\u300D\u53EF\u5207\u56DE\u81EA\u52A8/\u9AD8\u753B\u8D28\u3002","warn")}function Ua(s=!0){if(!v.scene)return;let e=performance.now();if(v.autoLowTuning){v.autoLowTuning=!1,v.autoLowStage=0,v.autoQuality=!1,v.qualityMode="auto",v.autoStage=0,v.autoScale=1,v.perfSamples=[],v.autoCooldownUntil=0,v.autoSlowStrikes=0,v.autoWindow=s?2:3,v.autoTuneAfter=e+(s?1300:2400),v.scene.setQuality("high",{auto:!0});let n=$("btn-quality");n&&(n.textContent="\u753B\u8D28 \xB7 \u81EA\u52A8",n.title="\u753B\u8D28\u6A21\u5F0F \xB7 \u81EA\u52A8\uFF08\u6309\u5E27\u7387\u81EA\u9002\u5E94\u6E32\u67D3\u6BD4\u4F8B\uFF0C\u5FC5\u8981\u65F6\u5173\u95ED\u9634\u5F71\uFF09");return}if(v.qualityMode!=="auto"||v.autoQuality)return;v.autoStage=0,v.autoScale=1,v.perfSamples=[],v.autoCooldownUntil=0,v.autoSlowStrikes=0,v.autoWindow=s?2:3,v.autoTuneAfter=e+(s?1300:2400),v.scene.setAutoRenderScale(1);let t=$("btn-quality");t&&(t.title="\u753B\u8D28\u6A21\u5F0F \xB7 \u81EA\u52A8\uFF08\u6309\u5E27\u7387\u81EA\u9002\u5E94\u6E32\u67D3\u6BD4\u4F8B\uFF0C\u5FC5\u8981\u65F6\u5173\u95ED\u9634\u5F71\uFF09")}function _s(){let s=v.engine;if(!s)return;let e=s.getSnapshot();v.snapshot=e,Ia(e),Hy(e),v.tab==="monitor"&&pc(e,nr,me),ud(e.ships),v.tab==="yard"&&(Vy(e.yards),dd(e)),Gy(e),Oa(e)}setInterval(()=>{!v.engine||document.visibilityState==="hidden"||_s()},260);function Ia(s){let e=$("sim-clock");e&&(e.textContent=s.clock);let t=Math.floor(s.time%86400/3600),n=$("sim-shift");n&&(n.textContent=t>=6&&t<14?"\u65E9\u73ED":t>=14&&t<22?"\u4E2D\u73ED":"\u591C\u73ED");let i=$("sim-speed-label");i&&(i.textContent=v.paused?"\u5DF2\u6682\u505C":`\xD7${v.speed}`),$("shift-tag").textContent=`\u5217\u8F66 ${s.kpis.activeTrain} \u5217 \xB7 \u53D7\u7164\u5751 ${s.kpis.activeHoppers} \u5904`,$("viewport-caption").classList.toggle("paused",v.paused);let r=$("vp-status");r&&(r.textContent=v.paused?"\u4EFF\u771F\u5DF2\u6682\u505C":`\u4EFF\u771F\u8FD0\u884C \xD7${v.speed}`),document.querySelectorAll("#speed-group button").forEach(o=>o.classList.toggle("active",Number(o.dataset.speed)===v.speed));let a=$("btn-pause");if(a){a.classList.toggle("paused",v.paused),a.querySelector(".pause-glyph").textContent=v.paused?"\u25B6":"\u275A\u275A";let o=$("pause-label");o&&(o.textContent=v.paused?"\u7EE7\u7EED":"\u6682\u505C")}}function Hy(s){let e=s.kpis,t=(n,i)=>{let r=$(n);r&&(r.textContent=i)};t("kpi-ships",e.shipsInPort),t("kpi-ships-sub",`\u88C5\u8239 ${e.shipsLoading} \xB7 \u8FDB\u6E2F\u5F85\u6CCA ${e.shipsInbound}`),t("kpi-progress",Math.round(e.loadingProgress*100)),t("kpi-progress-sub",`\u88C5\u8239 ${s.loaders.filter(n=>n.transfer.running).length} \u53F0\u8FD0\u884C`),t("kpi-loaded",Rt(e.todayLoaded)),t("kpi-stock",Rt(e.stockTotal)),t("kpi-trucks",e.trucksActive),t("kpi-trucks-sub",`\u5DF2\u51FA\u573A ${e.trucksDone} / \u8BA1\u5212 ${e.trucksTotal}`),t("kpi-stack",e.stackDepth)}var Qs=new Map;function ud(s){let e=$("ship-list");if(!e)return;let t=s.filter(r=>Ha(r.status,$("ship-filter").value));$("vessel-count").textContent=t.length,e.classList.toggle("empty",!t.length);let n=new Set(t.map(r=>r.id));for(let[r,a]of Qs)n.has(r)||(a.el.remove(),Qs.delete(r));for(let r of t){let a=Qs.get(r.id);if(!a){let c=document.createElement("button");c.type="button",c.className="ship-item",c.addEventListener("click",()=>li(`ship:${r.id}`)),a={el:c,sig:null,bar:null},Qs.set(r.id,a)}let o=v.snapshot.loaders.find(c=>c.shipId===r.id)?.transfer.stopped,l=[o,r.name,r.alias,r.status,r.coalType,r.demand,r.plannedBerth,r.plannedLoader,r.arriveClock,r.plannedStartClock,r.waitingMaterial,r.paused,r.tag,r.cargoStack.map(c=>c.yardId).join(",")].join("|");if(a.sig!==l){let c=r.waitingMaterial?"\u5F85\u6599":o||r.paused?"\u5DF2\u6682\u505C":r.statusLabel;a.el.innerHTML=`
        <div class="ship-head"><span class="ship-name"><b>${me(r.alias)}</b>${me(r.name)}</span><span class="status-pill ${o||r.paused||r.waitingMaterial?"hold":me(r.status)}">${me(c)}</span></div>
        <div class="ship-meta"><span>${me(r.plannedBerth||"-")} \xB7 ${me(r.plannedLoader||"-")} \xB7 ${me(r.coalType)}</span><span class="tonnage"></span></div>
        <div class="ship-progress"><i></i></div>`,a.bar=a.el.querySelector(".ship-progress i"),a.tons=a.el.querySelector(".tonnage"),a.sig=l}a.el.className="ship-item status-"+r.status+(v.selected===`ship:${r.id}`?" selected":""),a.tons.textContent=r.status==="scheduled"?`${r.arriveClock} \u5230\u6E2F`:`${Rt(r.loadedTons)} / ${Rt(r.demand)} t`,a.bar&&(a.bar.style.width=Math.round(Da(r.progress,0,1)*100)+"%")}let i=t.map(r=>r.id).join(",");if(e.dataset.order!==i){for(let r of t){let a=Qs.get(r.id);a&&e.appendChild(a.el)}e.dataset.order=i}}function Vy(s){let e=$("yard-list");if(!e)return;let t=s.map(r=>[r.id,r.coalType,r.stock,r.reserved,r.received].join(":")).join("|");if(e.dataset.key===t)return;e.dataset.key=t;let n=s.map(r=>{let a=Da(Math.round(r.percent*100),0,100);return`<button data-yard="${me(r.id)}" class="yard-card ${r.available<600?"low":""}">
        <div class="yard-card-head"><span class="yard-id">${me(r.id)}</span><span class="yard-coal">${me(r.coalType)}</span></div>
        <div class="yard-stock">${Rt(r.stock)}<small>t \xB7 \u53EF\u7528 ${Rt(r.available)}</small></div>
        <div class="yard-meta">\u5DF2\u5360 ${Rt(r.reserved)}t \xB7 \u7D2F\u8BA1\u5165\u5E93 ${Rt(r.received)}t</div>
        <div class="yard-bar"><i style="width:${a}%"></i></div>
      </button>`}).join(""),i=document.createElement("template");i.innerHTML=n,e.childElementCount!==s.length?e.replaceChildren(i.content):Array.from(i.content.children).forEach((r,a)=>{let o=e.children[a];o.className=r.className,o.innerHTML!==r.innerHTML&&o.replaceChildren(...r.childNodes)})}var Ra=new Map;function dd(s){let e=$("equipment-list");if(!e)return;let t=[];for(let i of s.loaders){let r=i.shipId?s.ships.find(a=>a.id===i.shipId):null;t.push({id:`loader:${i.id}`,name:i.id,desc:`\u88C5\u8239\u673A \xB7 ${r?`${r.alias} ${r.name}`:"\u5F85\u547D"}`,state:i.transfer.label,cls:i.transfer.stopped?"paused":i.state!=="idle"?"active":""})}for(let i of s.stackers)t.push({id:`stacker:${i.id}`,name:i.id,desc:`\u6597\u8F6E\u5806\u53D6\u6599\u673A \xB7 ${i.yards.join("/")}`,state:i.operation,cls:i.paused?"paused":i.active?"active":""});for(let i of s.gantries)t.push({id:`gantry:${i.id}`,name:i.id,desc:"\u8F68\u9053\u540A \xB7 \u96C6\u88C5\u7BB1\u5806\u573A",state:"\u81EA\u52A8",cls:""});let n=new Set(t.map(i=>i.id));for(let[i,r]of Ra)n.has(i)||(r.el.remove(),Ra.delete(i));for(let i of t){let r=Ra.get(i.id);if(!r){let a=document.createElement("button");a.type="button",a.className="equip-row",a.addEventListener("click",()=>li(i.id));let o=document.createElement("span");o.className="equip-name";let l=document.createElement("span");l.className="equip-desc";let c=document.createElement("span");c.className="equip-state",a.append(o,l,c),r={el:a,name:o,desc:l,st:c},Ra.set(i.id,r),e.appendChild(a)}r.name.textContent=i.name,r.desc.textContent=i.desc,r.st.textContent=i.state,r.st.className="equip-state "+i.cls,r.el.classList.toggle("selected",v.selected===i.id)}}function Gy(s){let e=s.logs[s.logs.length-1];if(e){let n=$("left-latest");n&&(n.textContent=`${e.clock} ${e.message}`)}let t=performance.now();if(e&&e.message!==v.lastTickerText&&t-v.lastTickerAt>1700){let n=$("log-ticker");n&&(n.textContent=`${e.clock} \xB7 ${e.message}`,n.style.animation="none",n.offsetWidth,n.style.animation=""),v.lastTickerText=e.message,v.lastTickerAt=t}}function rc(s,e){if(!e)return null;let[t,...n]=e.split(":"),i=n.join(":");return t==="ship"?s.ships.find(r=>r.id===i):t==="truck"?s.trucks.find(r=>r.id===i):t==="train"?s.trains.find(r=>r.id===i):t==="worker"?s.workers.find(r=>r.id===i):t==="loader"?s.loaders.find(r=>r.id===i):t==="stacker"?s.stackers.find(r=>r.id===i):t==="gantry"?s.gantries.find(r=>r.id===i):null}function li(s,e={}){if(!s){v.selected=null,v.scene&&v.scene.setSelection(null);let r=$("inspector");r&&r.classList.add("hidden"),document.querySelectorAll(".ship-item.selected").forEach(a=>a.classList.remove("selected")),document.querySelectorAll(".equip-row.selected").forEach(a=>a.classList.remove("selected"));return}if(!v.engine)return;let t=v.engine.getSnapshot();if(!rc(t,s))return;v.selected=s,$("app").removeAttribute("data-drawer"),v.inspectorInteracting=!1,v.scene&&v.scene.setSelection(s),e.fly&&v.scene&&sc(s),Oa(t,!0);let i=$("inspector");i&&i.classList.remove("hidden"),ud(t.ships),dd(t)}function Oa(s,e=!1){let t=$("inspector"),n=$("inspector-body");if(!t||!n)return;if(!v.selected){t.classList.add("hidden");return}if(v.inspectorInteracting&&!e)return;let i=performance.now();if(!e&&i-v.lastInspectorRender<200)return;v.lastInspectorRender=i;let r=rc(s,v.selected);if(!r){li(null);return}let[a,...o]=v.selected.split(":"),l=o.join(":"),c=$("inspector-title"),h=$("inspector-kicker"),u=(p,x)=>`<div class="insp-row"><span>${me(p)}</span><span>${me(x)}</span></div>`,f="",d="",g="";if(a==="ship"){let p=r;f="SHIP / \u8239\u8236\u4F5C\u4E1A\u5BF9\u8C61",d=`${p.alias} \xB7 ${p.name}`;let x=Math.round(Da(p.progress,0,1)*100);g+=u("\u5F53\u524D\u72B6\u6001",p.statusLabel+(p.waitingMaterial?" \xB7 \u5F85\u6599":"")+(p.paused?" \xB7 \u5DF2\u6682\u505C":"")),g+=u("\u7164\u79CD / \u8BA1\u5212",`${p.coalType} \xB7 ${Rt(p.demand)} t`),g+=u("\u5DF2\u88C5\u8239",`${Rt(p.loadedTons)} t (${x}%)`),g+=u("\u8BA1\u5212\u5230\u573A",p.arriveClock),g+=u("\u9760\u6CCA\u7A97\u53E3",`${p.plannedStartClock} \u2014 ${p.plannedEndClock}`),g+=u("\u6CCA\u4F4D / \u88C5\u8239\u673A",`${p.plannedBerth||"-"} / ${p.plannedLoader||"-"}`),g+=u("\u73B0\u573A\u4F4D\u7F6E",p.visible?`u ${p.u.toFixed(0)} \xB7 v ${p.v.toFixed(0)}`:"\u672A\u8FDB\u5165\u573A\u666F"),g+=`<div class="insp-progress"><i style="width:${x}%"></i></div>`,p.cargoStack.length&&(g+=`<div style="color:#7899a9;font-size:10px">\u8D27\u5806\u6808\uFF08\u81EA\u6808\u9876\u5411\u4E0B\u88C5\u8239\uFF09\uFF1A</div><div class="insp-lots">${p.cargoStack.slice().reverse().map(M=>`<span class="insp-lot">${me(M.yardId)} \xB7 ${Rt(M.tons)}t</span>`).join("")}</div>`);let y=p.paused?"\u6062\u590D\u88C5\u8239":"\u6682\u505C\u88C5\u8239";g+=`<div class="insp-actions"><button class="insp-btn warn" data-action="toggle-pause" data-id="${me(v.selected)}">${y}</button><button class="insp-btn" data-action="focus" data-id="${me(v.selected)}">\u5B9A\u4F4D\u89C6\u89D2</button></div>`,(p.status==="loaded"||p.status==="departing")&&(g=g.replace(y,"\u4F5C\u4E1A\u5DF2\u5B8C\u6210")),g+='<div class="insp-note">\u88C5\u8239\u6279\u6B21\u6309 LIFO \u987A\u5E8F\u4ECE\u8D27\u5806\u6808\u5F39\u51FA\uFF1B\u8F66\u8F86/\u5217\u8F66\u5165\u573A\u53EF\u5B9E\u65F6\u8865\u5145\u5BF9\u5E94\u5806\u573A\u5E93\u5B58\u3002</div>'}else if(a==="loader"){let p=r,x=p.shipId?s.ships.find(y=>y.id===p.shipId):null;f="EQUIPMENT / \u88C5\u8239\u673A",d=`${p.id} \u88C5\u8239\u673A`,g+=u("\u72B6\u6001",p.transfer.label),p.transfer.yard&&(g+=u("\u672C\u6279\u7164\u6D41",[p.transfer.yard,p.transfer.stacker,p.transfer.line,p.id,p.transfer.berth].join(" \u2192 "))),g+=u("\u5F53\u524D\u8239\u8236",x?`${x.alias} ${x.name}`:"\u65E0"),g+=u("\u8D70\u884C\u4F4D\u7F6E",p.x.toFixed(1)+" m"),g+=u("\u4F5C\u4E1A\u8303\u56F4",p.zones.join(" / ")),g+=u("\u63A7\u5236\u6743","\u81EA\u52A8\u8C03\u5EA6 + \u4EBA\u5DE5\u504F\u79FB"),g+=`<div class="slider-row"><span>\u56DE\u8F6C\u504F\u79FB</span><input type="range" min="-1" max="1" step="0.01" value="${Number(p.manualYaw).toFixed(2)}" data-action="loader-yaw" data-id="${me(p.id)}" /><output>${Number(p.manualYaw).toFixed(2)}</output></div>`,g+=`<div class="slider-row"><span>\u4FEF\u4EF0\u504F\u79FB</span><input type="range" min="-0.35" max="0.45" step="0.01" value="${Number(p.manualBoom).toFixed(2)}" data-action="loader-boom" data-id="${me(p.id)}" /><output>${Number(p.manualBoom).toFixed(2)}</output></div>`,g+=`<div class="insp-actions"><button class="insp-btn warn" data-action="toggle-pause" data-id="${me(v.selected)}">${p.paused?"\u6062\u590D\u8BBE\u5907":"\u6682\u505C\u8BBE\u5907"}</button><button class="insp-btn" data-action="reset-offset" data-id="${me(v.selected)}">\u504F\u79FB\u5F52\u96F6</button><button class="insp-btn" data-action="focus" data-id="${me(v.selected)}">\u5B9A\u4F4D\u89C6\u89D2</button></div>`,g+='<div class="insp-note">\u81EA\u52A8\u72B6\u6001\u4E0B\u6309\u8239\u8236\u6CCA\u4F4D\u5BF9\u4F4D\u5E76\u63A7\u5236\u4FEF\u4EF0\uFF1B\u6ED1\u5757\u7528\u4E8E\u4EBA\u5DE5\u5FAE\u8C03\u6A21\u578B\u59FF\u6001\u3002\u6682\u505C\u4F1A\u540C\u65F6\u51BB\u7ED3\u88C5\u8239\u8FDB\u5EA6\u3002</div>'}else if(a==="stacker"){let p=r;f="EQUIPMENT / \u5806\u53D6\u6599\u673A",d=`${p.id} \u6597\u8F6E\u5806\u53D6\u6599\u673A`,g+=u("\u72B6\u6001",p.operation+(p.activeYard?" \xB7 "+p.activeYard:"")),g+=u("\u670D\u52A1\u5806\u573A",p.yards.join(" / ")),g+=u("\u8D70\u884C\u4F4D\u7F6E",p.x.toFixed(1)+" m"),g+=u("\u8F68\u9053\u4F4D\u7F6E","v = "+p.v.toFixed(2)+" m"),g+=`<div class="slider-row"><span>\u56DE\u8F6C\u504F\u79FB</span><input type="range" min="-1.4" max="1.4" step="0.01" value="${Number(p.manualYaw).toFixed(2)}" data-action="stacker-yaw" data-id="${me(p.id)}" /><output>${Number(p.manualYaw).toFixed(2)}</output></div>`,g+=`<div class="slider-row"><span>\u4FEF\u4EF0\u504F\u79FB</span><input type="range" min="-0.3" max="0.4" step="0.01" value="${Number(p.manualBoom).toFixed(2)}" data-action="stacker-boom" data-id="${me(p.id)}" /><output>${Number(p.manualBoom).toFixed(2)}</output></div>`,g+=`<div class="insp-actions"><button class="insp-btn warn" data-action="toggle-pause" data-id="${me(v.selected)}">${p.paused?"\u6062\u590D\u8BBE\u5907":"\u6682\u505C\u8BBE\u5907"}</button><button class="insp-btn" data-action="reset-offset" data-id="${me(v.selected)}">\u504F\u79FB\u5F52\u96F6</button><button class="insp-btn" data-action="focus" data-id="${me(v.selected)}">\u5B9A\u4F4D\u89C6\u89D2</button></div>`,g+='<div class="insp-note">\u6682\u505C\u8BBE\u5907\u5C06\u505C\u6B62\u76F8\u5E94\u5806\u573A\u7684\u88C5\u8239\u51FA\u6599\u3002\u5165\u5E93\u4ECD\u6309\u53D7\u7164\u5751\u53CA\u7FFB\u8F66\u673A\u7684\u4EFF\u771F\u8BA1\u5212\u7ED3\u7B97\u3002</div>'}else if(a==="gantry"){let p=r;f="EQUIPMENT / \u8F68\u9053\u540A",d=`${p.id} \u96C6\u88C5\u7BB1\u8F68\u9053\u540A`,g+=u("\u72B6\u6001","\u81EA\u52A8\u4F5C\u4E1A\u4E2D"),g+=u("\u4F5C\u4E1A\u533A\u57DF","\u96C6\u88C5\u7BB1\u5806\u573A \xB7 40 m \u8DE8\u8DDD"),g+=u("\u8D70\u884C\u4F4D\u7F6E",p.x.toFixed(1)+" m"),g+=`<div class="insp-actions"><button class="insp-btn" data-action="focus" data-id="${me(v.selected)}">\u5B9A\u4F4D\u89C6\u89D2</button></div>`,g+='<div class="insp-note">\u8F68\u9053\u540A\u6309\u6F14\u793A\u8282\u594F\u81EA\u52A8\u5B8C\u6210\u5C0F\u8F66\u884C\u8D70\u4E0E\u540A\u5177\u5347\u964D\uFF0C\u4E3A\u540E\u65B9\u96C6\u88C5\u7BB1\u5806\u573A\u63D0\u4F9B\u52A8\u6001\u80CC\u666F\u4F5C\u4E1A\u3002</div>'}else if(a==="truck"){let p=r;f="VEHICLE / \u8FD0\u7164\u5361\u8F66",d=p.plate,g+=u("\u5F53\u524D\u72B6\u6001",p.statusLabel+(p.paused?" \xB7 \u5DF2\u6682\u505C":"")),g+=u("\u7164\u79CD / \u8F7D\u91CD",`${p.coalType} \xB7 ${Rt(p.tons)} t`),g+=u("\u8BA1\u5212\u5230\u573A",p.arriveClock),g+=u("\u76EE\u6807\u5806\u573A / \u5751\u4F4D",`${p.plannedYard||"-"} / ${p.hopperId||"-"}`),g+=u("\u73B0\u573A\u4F4D\u7F6E",p.visible?`u ${p.u.toFixed(0)} \xB7 v ${p.v.toFixed(0)}`:"\u672A\u8FDB\u5165\u573A\u666F"),p.status==="unloading"&&(g+=u("\u5378\u7164\u8FDB\u5EA6",Math.round(p.unloadProgress*100)+"%")),g+=`<div class="insp-actions"><button class="insp-btn warn" data-action="toggle-pause" data-id="${me(v.selected)}">${p.paused?"\u6062\u590D\u8F66\u8F86":"\u6682\u505C\u8F66\u8F86"}</button><button class="insp-btn" data-action="focus" data-id="${me(v.selected)}">\u5B9A\u4F4D\u89C6\u89D2</button></div>`,g+='<div class="insp-note">\u8F66\u8F86\u8FDB\u573A\u540E\u6309\u9053\u8DEF\u7F51\u81EA\u52A8\u884C\u9A76\uFF1B\u53D7\u7164\u5751\u6392\u961F\u91C7\u7528 LIFO \u6808\u5F0F\u8C03\u5EA6\uFF0C\u5378\u5B8C\u7164\u540E\u81EA\u52A8\u51FA\u573A\u3002</div>'}else if(a==="train"){let p=r;f="VEHICLE / \u94C1\u8DEF\u5217\u8F66",d=p.id,g+=u("\u5F53\u524D\u72B6\u6001",p.statusLabel+(p.paused?" \xB7 \u5DF2\u6682\u505C":"")),g+=u("\u7164\u79CD / \u5378\u7164\u91CF",`${p.coalType} \xB7 ${Rt(p.tons)} t`),g+=u("\u8BA1\u5212\u5230\u573A",p.arriveClock),g+=u("\u76EE\u6807\u5806\u573A",p.plannedYard||"-"),p.status==="unloading"&&(g+=u("\u7FFB\u5378\u8FDB\u5EA6",`${Rt(p.unloadedTons)} / ${Rt(p.tons)} t`)),g+=`<div class="insp-actions"><button class="insp-btn warn" data-action="toggle-pause" data-id="${me(v.selected)}">${p.paused?"\u6062\u590D\u5217\u8F66":"\u6682\u505C\u5217\u8F66"}</button><button class="insp-btn" data-action="focus" data-id="${me(v.selected)}">\u5B9A\u4F4D\u89C6\u89D2</button></div>`,g+='<div class="insp-note">\u5217\u8F66\u7ECF\u7FFB\u8F66\u673A\u623F\u5378\u7164\uFF0C\u76F4\u63A5\u8865\u5145\u5BF9\u5E94\u5806\u573A\u5E93\u5B58\uFF1B\u5378\u5B8C\u540E\u6CBF\u94C1\u8DEF\u51FA\u573A\u3002</div>'}else if(a==="worker"){let p=r;f="CREW / \u73B0\u573A\u89D2\u8272",d=p.name,g+=u("\u5C97\u4F4D",p.role),g+=u("\u5F53\u524D\u72B6\u6001",p.status==="walking"?"\u6B65\u884C\u524D\u5F80\u4EFB\u52A1\u70B9":p.assigned?"\u73B0\u573A\u503C\u5B88":"\u5F85\u547D"),g+=u("\u4EFB\u52A1\u7ED1\u5B9A",p.assigned||"\u65E0"),g+=u("\u73B0\u573A\u4F4D\u7F6E",`u ${p.u.toFixed(0)} \xB7 v ${p.v.toFixed(0)}`),g+=`<div class="insp-actions"><button class="insp-btn" data-action="focus" data-id="${me(v.selected)}">\u5B9A\u4F4D\u89C6\u89D2</button></div>`,g+='<div class="insp-note">\u7CFB\u7EDF\u6839\u636E\u8239\u8236\u3001\u53D7\u7164\u5751\u3001\u5217\u8F66\u4E0E\u5730\u78C5\u4E8B\u4EF6\u81EA\u52A8\u6D3E\u5DE5\uFF0C\u89D2\u8272\u6CBF\u9053\u8DEF/\u7801\u5934\u6B65\u884C\u8DEF\u7EBF\u81EA\u52A8\u524D\u5F80\u5E76\u503C\u5B88\u3002</div>'}let _=$("inspector-title"),m=$("inspector-kicker");_&&(_.textContent=d),m&&(m.textContent=f),n.innerHTML!==g&&(n.innerHTML=g)}function ci(s){let e=$("chat-messages");if(!e)return;let t=document.createElement("div");t.className="msg "+(s.role==="user"?"user":"assistant")+(s.source==="local"?" local":"");let n=s.role==="user"?"\u4F60":s.source==="local"?"\u672C\u5730\u89C4\u5219\u5F15\u64CE":s.source==="ai"?"DeepSeek Flash":s.source==="system"?"\u7CFB\u7EDF":"\u8C03\u5EA6\u526F\u9A7E\u9A76",i=s.meta||(s.role==="user"?"OPERATOR":"COPILOT"),r=s.toolLines&&s.toolLines.length?`<div class="tool-lines">${s.toolLines.map(a=>`<div class="${a.ok?"ok":"fail"}">${me(a.text)}</div>`).join("")}</div>`:"";return t.innerHTML=`<div class="msg-meta"><b>${me(n)}</b><span>${me(i)}</span></div><div class="msg-body">${cd(s.content||"")}</div>${r}`,e.appendChild(t),e.scrollTop=e.scrollHeight,t}function fd(){let s=$("chat-messages");s&&(s.innerHTML=""),v.chatHistory=[],v.chatUI=[],ci({role:"assistant",source:"local",content:`\u4F60\u597D\uFF0C\u6211\u662F\u987A\u5824\u6CB3\u4F5C\u4E1A\u533A\u667A\u80FD\u8C03\u5EA6\u526F\u9A7E\u9A76\u3002
\u4F60\u53EF\u4EE5\u76F4\u63A5\u7528\u4E00\u53E5\u8BDD\u544A\u8BC9\u6211\u73B0\u573A\u53D1\u751F\u4E86\u4EC0\u4E48\uFF1A\u6539\u914D\u7164\u6E90\u3001\u8239\u671F\u53D8\u5316\u3001\u4E34\u65F6\u52A0\u8F66\u3001\u6682\u505C/\u6062\u590D\u88C5\u8239\u3002
\u7CFB\u7EDF\u4F1A\u5148\u7528\u201C\u89C4\u5219\u5F15\u64CE + \u6808\u5F0F\u8C03\u5EA6\u7B97\u6CD5\u201D\u5224\u65AD\uFF1B\u914D\u7F6E API Key \u540E\u7531 DeepSeek Flash \u53C2\u4E0E\u7406\u89E3\u4E0E\u51B3\u7B56\uFF0C\u4EBA\u5DE5\u4ECD\u53EF\u968F\u65F6\u5728\u5DE6\u4FA7\u5217\u8868\u6216\u4E09\u7EF4\u573A\u666F\u4E2D\u5E72\u9884\u3002`,meta:"SYSTEM READY \xB7 08:00"});let e=$("chat-hints");e&&(e.innerHTML="",Tc.forEach(t=>{let n=document.createElement("button");n.type="button",n.className="chat-hint",n.textContent=t,n.addEventListener("click",()=>{let i=$("chat-input");i&&(i.value=t,i.focus())}),e.appendChild(n)}))}function ys(){return!!(v.aiSettings.enabled&&(v.aiSettings.apiKey||v.envKey))}function Hn(){let s=$("ai-mode-badge"),e=$("ai-badge-text"),t=$("ai-strip-title"),n=$("ai-strip-sub"),i=v.aiSettings;if(!s||!e)return;s.classList.remove("local","offline");let r=i.model||"deepseek-flash";i.enabled?ys()?v.aiLastError?(s.classList.add("offline"),e.textContent="AI \u6682\u4E0D\u53EF\u7528 \xB7 \u672C\u5730\u89C4\u5219\u515C\u5E95",t&&(t.textContent="DeepSeek Flash \u6682\u4E0D\u53EF\u7528"),n&&(n.textContent="\u6700\u8FD1\u4E00\u6B21\u8C03\u7528\u5931\u8D25\uFF0C\u89C4\u5219\u5F15\u64CE\u4ECD\u5728\u8FD0\u884C\uFF1B\u53EF\u5728 API \u8BBE\u7F6E\u4E2D\u6D4B\u8BD5\u8FDE\u63A5")):(e.textContent=`\u89C4\u5219\u5F15\u64CE + ${r}`,t&&(t.textContent=`DeepSeek Flash \u534F\u540C\u8C03\u5EA6 \xB7 ${r}`),n&&(n.textContent=v.envKey&&!i.apiKey?"\u4F7F\u7528\u670D\u52A1\u5668\u73AF\u5883\u53D8\u91CF\u5BC6\u94A5 \xB7 \u7ED3\u6784\u5316\u52A8\u4F5C\u76F4\u63A5\u9A71\u52A8\u573A\u666F":"\u89C4\u5219\u5F15\u64CE\u5148\u884C \xB7 \u5927\u6A21\u578B\u7406\u89E3\u4E8B\u4EF6 \xB7 \u4EBA\u5DE5\u53EF\u968F\u65F6\u5E72\u9884")):(s.classList.add("local"),e.textContent="\u672C\u5730\u89C4\u5219\u5F15\u64CE",t&&(t.textContent="\u672C\u5730\u89C4\u5219\u5F15\u64CE\u5728\u7EBF \xB7 \u672A\u63A5\u5165\u5927\u6A21\u578B"),n&&(n.textContent="\u70B9\u51FB\u914D\u7F6E\uFF0C\u586B\u5165 DeepSeek API Key \u540E\u542F\u7528 Flash \u667A\u80FD\u5224\u65AD")):(s.classList.add("local"),e.textContent="\u672C\u5730\u89C4\u5219\u5F15\u64CE",t&&(t.textContent="\u672C\u5730\u89C4\u5219\u5F15\u64CE + \u6808\u5F0F\u8C03\u5EA6"),n&&(n.textContent="\u53EF\u5728 API \u8BBE\u7F6E\u4E2D\u91CD\u65B0\u542F\u7528 DeepSeek Flash \u534F\u540C"));let a=!!(i.enabled&&ys()),o=document.querySelector(".ai-strip");o&&(o.style.opacity=a?"1":"0.9"),_d()}function La(s,e="AI"){let t=[];return s.forEach(n=>{let i=n.action?.type||"action";t.push({ok:!!n.ok,text:`${n.ok?"\u2713":"\u2717"} ${i} \xB7 ${n.message}`})}),t}async function ic(){let s=$("chat-input");if(!s)return;let e=s.value.trim();if(!e||v.chatBusy||!v.engine)return;s.value="",pd(),v.chatBusy=!0;let t=$("chat-send");t&&(t.disabled=!0),ci({role:"user",content:e});let n=v.chatHistory.slice();v.chatHistory.push({role:"user",content:e});let i=ci({role:"assistant",source:"local",content:"\u6B63\u5728\u5206\u6790\u73B0\u573A\u4E8B\u4EF6\u5E76\u751F\u6210\u8C03\u5EA6\u52A8\u4F5C\u2026",meta:"THINKING"});i&&i.classList.add("thinking");let r="",a="local",o=[],l="LOCAL RULE ENGINE",c="";try{if(v.aiSettings.enabled&&ys())try{let h=Ka(v.engine,e,n),u=await Ms(h,v.aiSettings),f=cr(u.content),d=v.engine.applyActions(f.actions||[],"AI");r=f.reply||"\u5DF2\u6839\u636E\u73B0\u573A\u4E8B\u4EF6\u5B8C\u6210\u8C03\u5EA6\u3002",o=La(d),a="ai",l=`${(u.model||v.aiSettings.model||"deepseek-flash").toUpperCase()} \xB7 AI DECISION`,v.aiLastError=null,c=r,f.parsed||o.push({ok:!0,text:"AI \u8FD4\u56DE\u4E3A\u81EA\u7136\u8BED\u8A00\uFF0C\u672A\u5305\u542B\u7ED3\u6784\u5316\u52A8\u4F5C"})}catch(h){v.aiLastError=String(h?.message||h);let u=Ya(v.engine,e);r=u.reply,o=La(u.results),o.unshift({ok:!1,text:`AI \u8C03\u7528\u5931\u8D25\uFF1A${v.aiLastError}`}),o.push({ok:!0,text:"\u5DF2\u81EA\u52A8\u5207\u6362\u672C\u5730\u89C4\u5219\u5F15\u64CE\u5B8C\u6210\u5904\u7406"}),a="local",l="LOCAL FALLBACK",c=u.reply}else{let h=Ya(v.engine,e);r=h.reply,o=La(h.results),a="local",l="LOCAL RULE ENGINE",c=h.reply}}finally{i&&i.remove(),v.chatHistory.push({role:"assistant",content:c||r}),v.chatHistory.length>16&&v.chatHistory.splice(0,v.chatHistory.length-16);let h=ci({role:"assistant",source:a,content:r,toolLines:o,meta:l});if(v.chatBusy=!1,t&&(t.disabled=!1),Hn(),v.engine.logs[v.engine.logs.length-1]&&o.some(f=>f.ok)&&o.filter(d=>d.ok&&!/自然语言/.test(d.text)).length>0){let d=o.find(g=>g.ok&&!/自然语言|切换本地/.test(g.text));d&&gt(d.text,"ok")}}}async function Wy(){if(!(!v.engine||v.chatBusy||!ys()||!v.aiSettings.autoPatrol)){v.chatBusy=!0;try{let e=Ka(v.engine,"\u81EA\u52A8\u5DE1\u68C0\uFF1A\u8BF7\u5FEB\u901F\u68C0\u67E5\u5F53\u524D\u6E2F\u53E3\u4F5C\u4E1A\u72B6\u6001\uFF0C\u5224\u65AD\u662F\u5426\u5B58\u5728\u8239\u8236\u5F85\u6599\u3001\u88C5\u8239\u673A/\u6CCA\u4F4D\u51B2\u7A81\u3001\u8F66\u8F86/\u5217\u8F66\u4E25\u91CD\u79EF\u538B\u6216\u660E\u663E\u53EF\u4F18\u5316\u9879\u3002\u6CA1\u6709\u5FC5\u8981\u65F6 actions \u4E3A\u7A7A\uFF1B\u5982\u6709\u5FC5\u8981\uFF0C\u7ED9\u51FA\u6700\u5C11\u4E14\u5B89\u5168\u7684 actions\u3002",[]),t=await Ms(e,v.aiSettings),n=cr(t.content),i=v.engine.applyActions(n.actions||[],"AI"),r=La(i);v.aiLastError=null,ci({role:"assistant",source:"ai",content:n.reply||"\u81EA\u52A8\u5DE1\u68C0\u5B8C\u6210\u3002",toolLines:r,meta:"AUTO PATROL \xB7 DEEPSEEK FLASH"}),i.some(a=>a.ok)&&gt("AI \u81EA\u52A8\u5DE1\u68C0\u5DF2\u8C03\u6574\u8C03\u5EA6\uFF1A"+i.filter(a=>a.ok).map(a=>a.action?.type).join(" / "),"ok")}catch(s){v.aiLastError=String(s?.message||s),Hn(),ci({role:"assistant",source:"local",content:"\u81EA\u52A8\u5DE1\u68C0\u8C03\u7528\u5931\u8D25\uFF0C\u4ECD\u6309\u672C\u5730\u89C4\u5219\u8FD0\u884C\u3002",meta:"AUTO PATROL \xB7 FAILED",toolLines:[{ok:!1,text:v.aiLastError}]})}finally{v.chatBusy=!1}}}function pd(){let s=$("chat-input");s&&(s.style.height="auto",s.style.height=Math.min(98,Math.max(40,s.scrollHeight))+"px")}function md(s){let e=s.plan;if(!e)return"";let t=(a,o)=>`<div class="plan-group"><b>${a}</b>${o||'<span class="plan-line">\u65E0</span>'}</div>`,n=e.ships.map(a=>`<span class="plan-line">\u25C8 <b>${me(a.alias)} ${me(a.name)}</b> ${me(a.coalType)} ${Rt(a.tons)}t \xB7 ${me(a.arriveClock)} \u5230\u573A \u2192 ${me(a.berth)}/${me(a.loader)}\uFF0C\u9884\u8BA1 ${me(a.startClock)} \u9760\u6CCA \xB7 \u7164\u6E90 ${me((a.lots||[]).map(o=>`${o.yardId}:${Math.round(o.tons)}t`).join(" + ")||"\u5F85\u8865")}</span>`).join(""),i=e.trucks.map(a=>`<span class="plan-line">\u25B8 ${me(a.plate)} ${me(a.arriveClock)} \u5230\u573A \xB7 ${me(a.coalType)} ${Rt(a.tons)}t \u2192 ${me(a.yard||"\u5F85\u5B9A")} / ${me(a.hopper||"-")}</span>`).join(""),r=e.trains.map(a=>`<span class="plan-line">\u25A4 ${me(a.id)} ${me(a.arriveClock)} \u5230\u573A \xB7 ${me(a.coalType)} ${Rt(a.tons)}t \u2192 ${me(a.yard||"\u5F85\u5B9A")}</span>`).join("");return t("\u8239\u8236\u6392\u7A0B",n)+t("\u8F66\u8F86\u6392\u7A0B",i)+t("\u5217\u8F66\u6392\u7A0B",r)}function Na(s){if(!v.engine)return{ok:!1,errors:["\u5F15\u64CE\u672A\u5C31\u7EEA"]};let e=Wa(s,v.engine.now),t=$("bill-result");if(!e.ok)return t&&(t.classList.remove("empty"),t.innerHTML=`<div class="plan-title">\u8D26\u5355\u6821\u9A8C\u672A\u901A\u8FC7</div>${e.errors.map(r=>`<span class="plan-line err">\u2717 ${me(r)}</span>`).join("")}`),gt("\u8D26\u5355\u683C\u5F0F\u6709\u8BEF\uFF0C\u8BF7\u68C0\u67E5\u9EC4\u8272\u63D0\u793A","err"),e;let n={...e.bill,__normalized:!0},i=v.engine.submitBill(n,{});if(t)if(t.classList.remove("empty"),!i.ok)t.innerHTML=`<div class="plan-title">\u6392\u7A0B\u5931\u8D25</div>${i.errors.map(r=>`<span class="plan-line err">\u2717 ${me(r)}</span>`).join("")}`,gt("\u6392\u7A0B\u5931\u8D25\uFF1A"+i.errors[0],"err");else{let r=(e.warnings||[]).concat(i.warnings||[]);t.innerHTML=`<div class="plan-title">\u2713 \u5DF2\u63A5\u6536\u8D26\u5355\u300C${me(e.bill.title)}\u300D\u5E76\u5B8C\u6210\u81EA\u52A8\u6392\u7A0B</div>`+r.map(a=>`<span class="plan-line warn">\u25B3 ${me(a)}</span>`).join("")+md(i)+'<span class="plan-line ok">\u8BA1\u5212\u5DF2\u5199\u5165\u8C03\u5EA6\u6808\uFF0C\u5230\u70B9\u81EA\u52A8\u6267\u884C\uFF1B\u53EF\u5728\u201C\u8C03\u5EA6\u5BF9\u8BDD\u201D\u4E2D\u7EE7\u7EED\u7528\u4E8B\u4EF6\u8C03\u6574\u3002</span>',gt(`\u8D26\u5355\u5DF2\u6392\u7A0B\uFF1A\u8239 ${i.plan.ships.length} / \u8F66 ${i.plan.trucks.length} / \u5217\u8F66 ${i.plan.trains.length}`,"ok")}return i}function nc(s){return Array.isArray(s)?s.filter(e=>e&&typeof e=="object"):s&&typeof s=="object"?Object.entries(s).map(([e,t])=>t&&typeof t=="object"?{id:e,...t}:{id:e,value:t}):[]}function Ca(s,e){for(let t of e)if(s[t]!=null&&s[t]!=="")return String(s[t]).trim().toUpperCase();return""}function Xy(s,e){let t=v.engine,n=[],i=[],r=0,a=0,o=nc(e.ships),l=nc(e.trucks),c=nc(e.trains),h=new Set,u=new Set,f=new Set,d=new Map((s.ships||[]).map(m=>[m.id,m]));for(let m of o){let p=String(m.id||"").trim(),x=d.get(p);if(!x){i.push(`\u672A\u77E5\u8239\u8236 ${p||"?"}`);continue}let y=Ca(m,["berth","berthId","value"]);if(!/^B[1-9]$/.test(y)||!t.berthX[y]){i.push(`${x.alias||x.name} \u7684\u6CCA\u4F4D ${y||"\uFF08\u7A7A\uFF09"} \u65E0\u6548`);continue}x.berth=y,h.add(p);let M=t.berthLoader[y];n.push(`\u8239 \xB7 ${x.alias||x.name} \u2192 ${y} \u6CCA\u4F4D\uFF08${M} \u88C5\u8239\u673A\uFF09`),r++}for(let m of s.ships||[])h.has(m.id)||(a++,n.push(`\u8239 \xB7 ${m.alias||m.name} \u2192 \u81EA\u52A8\u5206\u914D\u6CCA\u4F4D/\u88C5\u8239\u673A`));let g=new Map((s.trucks||[]).map(m=>[m.id,m]));for(let m of l){let p=String(m.id||"").trim(),x=g.get(p);if(!x){i.push(`\u672A\u77E5\u8F66\u8F86 ${p||"?"}`);continue}let y=Ca(m,["yard","target","yardId","value"]),M=/^Y\d{1,2}$/.test(y)?t.yardById.get(y):null;if(!M){let R=Ca(m,["hopper","hopperId"]);if(/^H[1-4]$/.test(R)){let A=t.yards.filter(O=>O.coalType===x.coalType&&t.lineHopper[O.line]===R);A.sort((O,S)=>S.stock-S.reserved-(O.stock-O.reserved)),A.length&&(M=A[0])}}if(!M||M.coalType!==x.coalType){i.push(`${x.plate||p} \u7684\u76EE\u6807\u5806\u573A ${y||"\uFF08\u7A7A\uFF09"} \u65E0\u6548\u6216\u4E0E${x.coalType}\u4E0D\u7B26`);continue}x.target=M.id,u.add(p);let I=t.lineHopper[M.line];n.push(`\u8F66 \xB7 ${x.plate||p}\uFF08${x.coalType}\uFF09\u2192 ${M.id} \u5806\u573A / ${I} \u53D7\u7164\u5751`),r++}for(let m of s.trucks||[])u.has(m.id)||(a++,n.push(`\u8F66 \xB7 ${m.plate||m.id} \u2192 \u81EA\u52A8\u5206\u914D\u5806\u573A/\u53D7\u7164\u5751`));let _=new Map((s.trains||[]).map(m=>[m.id,m]));for(let m of c){let p=String(m.id||"").trim(),x=_.get(p);if(!x){i.push(`\u672A\u77E5\u5217\u8F66 ${p||"?"}`);continue}let y=Ca(m,["target","yard","yardId","value"]),M=/^Y\d{1,2}$/.test(y)?t.yardById.get(y):null;if(!M||M.coalType!==x.coalType){i.push(`\u5217\u8F66 ${p} \u7684\u76EE\u6807\u5806\u573A ${y||"\uFF08\u7A7A\uFF09"} \u65E0\u6548\u6216\u4E0E${x.coalType}\u4E0D\u7B26`);continue}x.target=M.id,f.add(p),n.push(`\u5217 \xB7 ${x.id}\uFF08${x.coalType}\uFF09\u2192 ${M.id} \u5806\u573A\u7FFB\u5378`),r++}for(let m of s.trains||[])f.has(m.id)||(a++,n.push(`\u5217 \xB7 ${m.id} \u2192 \u81EA\u52A8\u5206\u914D\u5378\u7164\u5806\u573A`));return{lines:n,rejected:i,aiApplied:r,autoCount:a}}async function gd(s){if(!v.engine||v.billBusy)return{ok:!1,errors:["\u5F15\u64CE\u5FD9\u788C\u6216\u672A\u5C31\u7EEA"],plan:null};let e=Wa(s,v.engine.now),t=$("bill-result"),n=$("bill-submit");if(!e.ok)return t&&(t.classList.remove("empty"),t.innerHTML=`<div class="plan-title">\u8D26\u5355\u6821\u9A8C\u672A\u901A\u8FC7</div>${e.errors.map(i=>`<span class="plan-line err">\u2717 ${me(i)}</span>`).join("")}`),gt("\u8D26\u5355\u683C\u5F0F\u6709\u8BEF\uFF0C\u8BF7\u68C0\u67E5\u63D0\u793A","err"),e;v.billBusy=!0,n&&(n.disabled=!0),t&&(t.classList.remove("empty"),t.innerHTML=`<div class="plan-title">DeepSeek Flash \u6B63\u5728\u901A\u8FC7 API \u5168\u6743\u8C03\u5EA6\u2026</div><span class="plan-line">\u5DF2\u8BFB\u53D6\u8D26\u5355\uFF1A\u8239 ${e.bill.ships.length} / \u8F66 ${e.bill.trucks.length} / \u5217\u8F66 ${e.bill.trains.length}\uFF1B\u6A21\u578B\u6B63\u5728\u5206\u914D\u6CCA\u4F4D\u3001\u76EE\u6807\u5806\u573A\u4E0E\u53D7\u7164\u5751\u2026</span>`);try{let i=Dc(v.engine,e.bill),r=await Ms(i,v.aiSettings),a=cr(r.content),o=(a.actions||[]).find(d=>d&&d.type==="dispatch_bill");if(!o)throw new Error("\u6A21\u578B\u672A\u8FD4\u56DE dispatch_bill \u8C03\u5EA6\u51B3\u7B56");let l=Xy(e.bill,o),c=v.engine.submitBill({...e.bill,__normalized:!0},{});if(!c.ok)return t&&(t.innerHTML=`<div class="plan-title">\u6392\u7A0B\u5931\u8D25\uFF08AI \u51B3\u7B56\u5DF2\u8FD4\u56DE\uFF0C\u4F46\u5F15\u64CE\u6821\u9A8C\u672A\u901A\u8FC7\uFF09</div>${c.errors.map(d=>`<span class="plan-line err">\u2717 ${me(d)}</span>`).join("")}`),gt("\u6392\u7A0B\u5931\u8D25\uFF1A"+c.errors[0],"err"),c;v.aiLastError=null,Hn();let h=r.model||v.aiSettings.model||"deepseek-flash",u=(e.warnings||[]).concat(c.warnings||[]).concat(l.rejected.map(d=>`AI \u51B3\u7B56\u672A\u91C7\u7528\uFF1A${d}\uFF08\u5DF2\u81EA\u52A8\u8865\u4F4D\uFF09`)),f=l.lines.map(d=>`<span class="plan-line ${/自动分配/.test(d)?"warn":"ok"}">${/自动分配/.test(d)?"\u25B3":"\u2713"} ${me(d)}</span>`).join("");return t&&(t.innerHTML=`<div class="plan-title">\u2713 ${me(h)} \u5DF2\u901A\u8FC7 API \u5168\u6743\u8C03\u5EA6\u8D26\u5355\u300C${me(e.bill.title)}\u300D</div><div class="bill-ai-reply">${cd(a.reply||"\u5DF2\u5B8C\u6210\u8239/\u8F66/\u5217\u8D44\u6E90\u5206\u914D\u3002")}</div><div class="plan-group"><b>AI \u5206\u914D\u51B3\u7B56\uFF08${l.aiApplied} \u9879\u7531\u6A21\u578B\u6307\u5B9A${l.autoCount?`\uFF0C${l.autoCount} \u9879\u81EA\u52A8\u8865\u4F4D`:""}\uFF09</b>${f}</div>`+u.map(d=>`<span class="plan-line warn">\u25B3 ${me(d)}</span>`).join("")+md(c)+'<span class="plan-line ok">\u6A21\u578B\u53EA\u8D1F\u8D23\u201C\u9009\u8D44\u6E90\u201D\uFF0C\u5F15\u64CE\u8D1F\u8D23\u201C\u7B97\u65F6\u523B\u3001\u7559\u7A97\u53E3\u3001\u6392 LIFO \u961F\u5217\u201D\uFF1B\u7ED3\u679C\u5DF2\u5199\u5165\u4F5C\u4E1A\u6808\u5E76\u5F00\u59CB\u8C03\u5EA6\u3002</span>'),v.engine.log("plan",`AI \u5168\u6743\u8C03\u5EA6\uFF08${h}\uFF09\uFF1A\u8239 ${c.plan.ships.length} / \u8F66 ${c.plan.trucks.length} / \u5217\u8F66 ${c.plan.trains.length}\uFF0C\u6A21\u578B\u51B3\u7B56 ${l.aiApplied} \u9879`),ci({role:"assistant",source:"ai",content:a.reply||"\u5DF2\u5B8C\u6210\u8D26\u5355\u5168\u6743\u8C03\u5EA6\u3002",toolLines:l.lines.map(d=>({ok:!0,text:d})),meta:`AI DISPATCH \xB7 BILL \xB7 ${h.toUpperCase()}`}),v.chatHistory.push({role:"user",content:`\u3010AI \u5168\u6743\u8C03\u5EA6\u8D26\u5355\u3011${e.bill.title}`},{role:"assistant",content:a.reply||"\u5DF2\u5B8C\u6210\u5168\u6743\u8C03\u5EA6"}),v.chatHistory.length>16&&v.chatHistory.splice(0,v.chatHistory.length-16),gt(`AI \u5168\u6743\u8C03\u5EA6\u5B8C\u6210\uFF1A\u8239 ${c.plan.ships.length} / \u8F66 ${c.plan.trucks.length} / \u5217\u8F66 ${c.plan.trains.length}`,"ok"),_s(),c}catch(i){v.aiLastError=String(i?.message||i),Hn();let r=Na(s);return t&&r?.ok&&t.insertAdjacentHTML("afterbegin",`<div class="bill-ai-reply" style="border-left-color:#ff6b70;background:rgba(255,107,112,.08);color:#992a32">AI \u5168\u6743\u8C03\u5EA6\u5931\u8D25\uFF1A${me(v.aiLastError)}<br/>\u5DF2\u81EA\u52A8\u56DE\u9000\u672C\u5730\u89C4\u5219\u6392\u7A0B\uFF08\u6CCA\u4F4D/\u5806\u573A\u4ECD\u7531\u5F15\u64CE\u81EA\u52A8\u5206\u914D\uFF09\u3002</div>`),ci({role:"assistant",source:"local",content:"AI \u5168\u6743\u8C03\u5EA6\u5931\u8D25\uFF0C\u5DF2\u56DE\u9000\u672C\u5730\u89C4\u5219\u5B8C\u6210\u6392\u7A0B\u3002",meta:"AI DISPATCH \xB7 FALLBACK",toolLines:[{ok:!1,text:v.aiLastError}]}),gt("AI \u8C03\u5EA6\u5931\u8D25\uFF0C\u5DF2\u56DE\u9000\u672C\u5730\u89C4\u5219","warn"),r}finally{v.billBusy=!1,n&&(n.disabled=!1)}}function _d(){let s=$("bill-submit");if(!s)return;let t=!!$("bill-use-ai")?.checked&&ys();s.innerHTML=t?"AI \u5168\u6743\u8C03\u5EA6\u5E76\u6392\u7A0B <span>\u2192</span>":"\u89E3\u6790\u5E76\u81EA\u52A8\u6392\u7A0B <span>\u2192</span>",s.title=t?"\u5C06\u8D26\u5355\u53D1\u9001\u7ED9 DeepSeek Flash \u5206\u914D\u6CCA\u4F4D/\u5806\u573A\uFF0C\u518D\u7531\u5F15\u64CE\u6821\u9A8C\u6392\u7A0B":"\u4F7F\u7528\u672C\u5730\u89C4\u5219\u81EA\u52A8\u6392\u7A0B\uFF1B\u914D\u7F6E API Key \u5E76\u52FE\u9009 AI \u5168\u6743\u8C03\u5EA6\u540E\u7531\u6A21\u578B\u51B3\u7B56"}async function yd(){let s=$("bill-textarea");if(!s||!v.engine||v.billBusy)return;let e=s.value;if(!!!$("bill-use-ai")?.checked){Na(e);return}if(!v.aiSettings.enabled||!ys()){let n=v.aiSettings.enabled?"\u672A\u914D\u7F6E DeepSeek API Key":"AI \u534F\u540C\u5DF2\u5173\u95ED";if(Na(e)?.ok){let r=$("bill-result");r&&r.insertAdjacentHTML("beforeend",`<span class="plan-line warn">\u25B3 ${me(n)}\uFF1A\u672C\u6B21\u5DF2\u6309\u672C\u5730\u89C4\u5219\u81EA\u52A8\u6392\u7A0B\uFF08\u6CCA\u4F4D/\u5806\u573A\u7531\u5F15\u64CE\u81EA\u52A8\u5206\u914D\uFF09\uFF1B\u5728\u300CAPI \u8BBE\u7F6E\u300D\u914D\u7F6E Key \u540E\uFF0C\u53EF\u7531 DeepSeek Flash \u5168\u6743\u51B3\u7B56\u3002</span>`),gt(`${n}\uFF0C\u5DF2\u56DE\u9000\u672C\u5730\u89C4\u5219\u6392\u7A0B`,"warn")}return}await gd(e)}function xd(){if(!v.engine||!v.scene)return;v.engine.reset({demo:!0}),v.scene.resetActors(v.engine),v.selected=null,v.scene.setSelection(null),v.inspectorInteracting=!1,v.chatBusy=!1,v.billBusy=!1,v.aiLastError=null,v.paused=!1,v.autoPatrolAt=performance.now(),v.perfSamples=[],v.autoTuneAfter=performance.now()+2400,Ua(!1);let s=$("inspector");s&&s.classList.add("hidden"),fd();let e=$("bill-result");e&&(e.classList.add("empty"),e.textContent="\u7B49\u5F85\u63D0\u4EA4\u8D26\u5355\u3002\u9ED8\u8BA4\u300CAI \u5168\u6743\u8C03\u5EA6\u300D\uFF1ADeepSeek Flash \u4E3A\u8239\u9009\u6CCA\u4F4D\u3001\u4E3A\u8F66/\u5217\u8F66\u9009\u5806\u573A\uFF0C\u968F\u540E\u7531\u89C4\u5219\u5F15\u64CE\u6821\u9A8C\u5E76\u6392\u7A0B\uFF1B\u672A\u914D\u7F6E API Key \u65F6\u81EA\u52A8\u56DE\u9000\u672C\u5730\u89C4\u5219\u3002"),v.snapshot=v.engine.getSnapshot(),_s(),Hn(),gt("\u573A\u666F\u5DF2\u91CD\u7F6E\u81F3 08:00 \u9884\u7F6E\u4F5C\u4E1A\u72B6\u6001","ok")}async function ld(){let s=v.aiSettings;$("ai-enabled").checked=!!s.enabled,$("ai-key").value=s.apiKey||"",$("ai-model").value=s.model||"deepseek-flash",$("ai-baseurl").value=s.baseUrl||"https://api.deepseek.com",$("ai-autopilot").checked=!!s.autoPatrol,$("ai-test-result").textContent="",$("ai-test-result").className="test-result",$("settings-modal").classList.remove("hidden");let e=$("settings-env-status");e.textContent="\u6B63\u5728\u68C0\u67E5\u672C\u5730\u4EE3\u7406\u4E0E\u670D\u52A1\u5668\u5BC6\u94A5\u2026";let t=await qa();v.envKey=!!t.envKeyConfigured,v.aiServerChecked=!0,t.ok?e.innerHTML=t.envKeyConfigured?"\u672C\u5730\u4EE3\u7406\u5728\u7EBF \xB7 <b>\u670D\u52A1\u5668\u5DF2\u914D\u7F6E DEEPSEEK_API_KEY</b>\uFF08\u6D4F\u89C8\u5668\u4E0D\u586B Key \u4E5F\u53EF\u76F4\u63A5\u4F7F\u7528\uFF09":"\u672C\u5730\u4EE3\u7406\u5728\u7EBF \xB7 \u670D\u52A1\u5668\u672A\u914D\u7F6E DEEPSEEK_API_KEY\uFF0C\u8BF7\u5728\u4E0B\u65B9\u586B\u5199\u6D4F\u89C8\u5668\u672C\u5730 Key\uFF0C\u6216\u8BBE\u7F6E\u73AF\u5883\u53D8\u91CF\u540E\u91CD\u542F\u670D\u52A1":e.innerHTML="\u672A\u68C0\u6D4B\u5230\u672C\u5730\u4EE3\u7406\uFF08\u53EF\u80FD\u4EE5 file:// \u76F4\u63A5\u6253\u5F00\uFF09\xB7 \u5C06\u5C1D\u8BD5\u6D4F\u89C8\u5668\u76F4\u8FDE DeepSeek API\uFF0C\u53EF\u80FD\u53D7\u8DE8\u57DF\u9650\u5236\uFF1B\u5EFA\u8BAE\u901A\u8FC7\u542F\u52A8\u811A\u672C\u8BBF\u95EE\u3002"}function vd(){return{enabled:$("ai-enabled").checked,apiKey:$("ai-key").value.trim(),model:$("ai-model").value.trim()||"deepseek-flash",baseUrl:($("ai-baseurl").value.trim()||"https://api.deepseek.com").replace(/\/+$/,""),autoPatrol:$("ai-autopilot").checked}}async function $y(){let s=vd();v.aiSettings={...Vn,...s},Nc(v.aiSettings),v.aiLastError=null,v.autoPatrolAt=performance.now(),$("settings-modal").classList.add("hidden"),Hn(),gt("AI \u63A5\u5165\u8BBE\u7F6E\u5DF2\u4FDD\u5B58\u5230\u672C\u673A\u6D4F\u89C8\u5668","ok")}async function Yy(){let s=vd(),e=$("ai-test-result"),t=$("btn-ai-test");e.className="test-result",e.textContent="\u6B63\u5728\u8BF7\u6C42\u6A21\u578B\u2026",t.disabled=!0;let n=performance.now();try{let i=await Ms([{role:"system",content:"\u4F60\u662F\u6E2F\u53E3\u8C03\u5EA6\u7CFB\u7EDF\u7684\u8FDE\u63A5\u6D4B\u8BD5\u7AEF\u3002\u53EA\u56DE\u590D\u56DB\u4E2A\u5B57\uFF1A\u8FDE\u63A5\u6210\u529F\u3002"},{role:"user",content:"\u8BF7\u56DE\u590D\uFF1A\u8FDE\u63A5\u6210\u529F"}],s),r=Math.round(performance.now()-n);e.className="test-result ok",e.textContent=`\u8FDE\u63A5\u6210\u529F \xB7 ${i.model||s.model} \xB7 ${r} ms \xB7 \u56DE\u590D\uFF1A${(i.content||"").trim().slice(0,40)}`,v.aiLastError=null,v.aiSettings={...Vn,...s,enabled:!0},Hn()}catch(i){e.className="test-result err",e.textContent="\u8FDE\u63A5\u5931\u8D25\uFF1A"+String(i?.message||i)}finally{t.disabled=!1}}function qy(){document.querySelectorAll("#speed-group button").forEach(e=>{e.addEventListener("click",()=>{v.speed=Number(e.dataset.speed)||4,v.paused&&(v.paused=!1),v.engine&&Ia(v.engine.getSnapshot())})}),$("btn-pause").addEventListener("click",()=>{v.paused=!v.paused,v.engine&&Ia(v.engine.getSnapshot())}),document.querySelectorAll("#time-group button").forEach(e=>{e.addEventListener("click",()=>{bd(e.dataset.time)})}),$("btn-quality").addEventListener("click",()=>{let e=["auto","high","low"],t=e[(e.indexOf(v.qualityMode)+1)%e.length];Zy(t)}),$("btn-fullscreen").addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(e){gt("\u5168\u5C4F\u8BF7\u6C42\u88AB\u6D4F\u89C8\u5668\u62D2\u7EDD\uFF1A"+e.message,"warn")}}),document.querySelectorAll("#right-tabs .tab-btn").forEach(e=>{e.addEventListener("click",()=>{document.querySelectorAll("#right-tabs .tab-btn").forEach(t=>t.classList.toggle("active",t===e)),document.querySelectorAll("#right-panel .tab-pane").forEach(t=>t.classList.toggle("active",t.id==="tab-"+e.dataset.tab)),v.tab=e.dataset.tab,_s()})}),document.querySelectorAll("#cam-group button").forEach(e=>{e.addEventListener("click",()=>{Sd(e.dataset.camera)})}),$("btn-autorotate").addEventListener("click",()=>{let e=v.scene;e&&(e.setAutoRotate(!e.autoRotate),$("btn-autorotate").classList.toggle("active",e.autoRotate))}),$("btn-reset").addEventListener("click",()=>xd()),$("chat-send").addEventListener("click",()=>ic()),$("chat-input").addEventListener("keydown",e=>{e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),ic())}),$("chat-input").addEventListener("input",pd),$("bill-load-sample").addEventListener("click",()=>{let e=$("bill-textarea");e&&(e.value=Sc,e.focus())}),$("bill-load-ai-sample").addEventListener("click",()=>{let e=$("bill-textarea");e&&(e.value=Mc,e.focus()),gt("\u5DF2\u8F7D\u5165 AI \u5168\u6743\u8C03\u5EA6\u793A\u4F8B\u8D26\u5355\uFF083 \u8239 / 6 \u8F66 / 2 \u5217\uFF09\uFF1B\u914D\u7F6E API Key \u540E\u70B9\u51FB\u300CAI \u5168\u6743\u8C03\u5EA6\u5E76\u6392\u7A0B\u300D","ok")}),$("bill-use-ai").addEventListener("change",()=>_d()),$("bill-clear").addEventListener("click",()=>{let e=$("bill-textarea");e&&(e.value="",e.focus())}),$("bill-submit").addEventListener("click",()=>{yd()}),$("bill-file").addEventListener("change",async e=>{let t=e.target.files&&e.target.files[0];if(t){try{let n=await t.text();$("bill-textarea").value=n,gt(`\u5DF2\u5BFC\u5165 ${t.name}`,"ok")}catch(n){gt("\u6587\u4EF6\u8BFB\u53D6\u5931\u8D25\uFF1A"+n.message,"err")}e.target.value=""}}),$("inspector-close").addEventListener("click",()=>li(null)),$("inspector-focus").addEventListener("click",()=>{v.selected&&v.scene&&sc(v.selected)});let s=$("inspector-body");s.addEventListener("click",e=>{let t=e.target.closest("[data-action]");if(!t)return;let n=t.dataset.action,i=t.dataset.id;if(n==="focus"){v.scene&&sc(i);return}if(n==="toggle-pause"){Ky(i);return}if(n==="reset-offset"){if(i.startsWith("loader:"))v.engine.setLoaderOverride(i.slice(7),{slew:0,boom:0});else{let r=v.engine.stackerStates.find(a=>a.id===i.slice(8));r&&(r.manualYaw=0,r.manualBoom=0)}Oa(v.engine.getSnapshot(),!0);return}}),s.addEventListener("input",e=>{let t=e.target;if(!t.matches||!t.matches('input[type="range"]'))return;let n=t.dataset.id,i=Number(t.value),r=t.parentElement?.querySelector("output");if(r&&(r.textContent=i.toFixed(2)),t.dataset.action==="loader-yaw")v.engine.setLoaderOverride(n,{slew:i});else if(t.dataset.action==="loader-boom")v.engine.setLoaderOverride(n,{boom:i});else if(t.dataset.action==="stacker-yaw"){let a=v.engine.stackerStates.find(o=>o.id===n);a&&(a.manualYaw=i)}else if(t.dataset.action==="stacker-boom"){let a=v.engine.stackerStates.find(o=>o.id===n);a&&(a.manualBoom=i)}}),s.addEventListener("pointerdown",e=>{e.target.matches&&e.target.matches('input[type="range"]')&&(v.inspectorInteracting=!0)}),window.addEventListener("pointerup",()=>{v.inspectorInteracting=!1}),$("btn-settings").addEventListener("click",ld),$("btn-open-settings-2").addEventListener("click",ld),$("settings-close").addEventListener("click",()=>$("settings-modal").classList.add("hidden")),$("btn-settings-cancel").addEventListener("click",()=>$("settings-modal").classList.add("hidden")),$("btn-settings-save").addEventListener("click",$y),$("btn-ai-test").addEventListener("click",Yy),$("settings-modal").addEventListener("mousedown",e=>{e.target===$("settings-modal")&&$("settings-modal").classList.add("hidden")}),window.addEventListener("keydown",e=>{let t=e.target,n=t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable);e.code==="Space"&&!n&&$("settings-modal").classList.contains("hidden")&&(e.preventDefault(),v.paused=!v.paused,v.engine&&Ia(v.engine.getSnapshot())),e.key==="Escape"&&($("settings-modal").classList.contains("hidden")?li(null):$("settings-modal").classList.add("hidden"))})}function Ky(s){if(!v.engine||!s)return;let e=v.engine.getSnapshot(),t=rc(e,s);if(!t)return;let n=s.split(":")[0];if(n==="ship"){let i=v.engine.shipById.get(s.slice(5));if(!i)return;let r=!t.paused;v.engine.applyAction({type:r?"pause_ship":"resume_ship",ship:i.id})}else if(n==="loader"){let i=v.engine.loaders.find(r=>r.id===s.slice(7));i&&v.engine.setPaused(i.id,!i.paused)}else if(n==="stacker"){let i=v.engine.stackerStates.find(r=>r.id===s.slice(8));i&&v.engine.setPaused(i.id,!i.paused)}else(n==="truck"||n==="train"||n==="worker")&&v.engine.setPaused(s.split(":").slice(1).join(":"),!t.paused);Oa(v.engine.getSnapshot(),!0)}function Zy(s,e={}){if(!v.scene)return;v.qualityMode=s,v.perfSamples=[],v.autoScale=1,v.autoCooldownUntil=0,v.autoLowTuning=!1,v.autoLowStage=0,v.autoSlowStrikes=0,v.autoWindow=3;let t=$("btn-quality");s==="auto"?(v.autoQuality=!1,v.autoStage=0,v.scene.setQuality("high",{auto:!0}),Ua(!1),v.autoTuneAfter=performance.now()+3e3,t&&(t.textContent="\u753B\u8D28 \xB7 \u81EA\u52A8",t.title="\u753B\u8D28\u6A21\u5F0F \xB7 \u81EA\u52A8\uFF08\u6309\u5E27\u7387\u81EA\u9002\u5E94\u6E32\u67D3\u6BD4\u4F8B\uFF0C\u5FC5\u8981\u65F6\u5173\u95ED\u9634\u5F71\uFF09"),e.silent||gt("\u753B\u8D28\uFF1A\u81EA\u52A8\uFF08\u4F18\u5148\u4FDD\u6301 45\u201360 FPS\uFF0C\u5FC5\u8981\u65F6\u81EA\u52A8\u5FAE\u8C03\u6E32\u67D3\u6BD4\u4F8B\uFF09","ok")):s==="high"?(v.autoQuality=!0,v.scene.setQuality("high"),t&&(t.textContent="\u753B\u8D28 \xB7 \u9AD8",t.title="\u753B\u8D28\u6A21\u5F0F \xB7 \u9AD8\uFF08\u5B8C\u6574\u9634\u5F71 + \u539F\u751F\u5206\u8FA8\u7387\uFF09"),e.silent||gt("\u753B\u8D28\uFF1A\u9AD8\uFF08\u5B8C\u6574\u9634\u5F71\u4E0E\u539F\u751F\u5206\u8FA8\u7387\uFF1B\u5E27\u7387\u504F\u4F4E\u65F6\u53EF\u5207\u56DE\u81EA\u52A8/\u6027\u80FD\uFF09","ok")):(v.autoQuality=!0,v.scene.setQuality("low"),t&&(t.textContent="\u753B\u8D28 \xB7 \u6027\u80FD",t.title="\u753B\u8D28\u6A21\u5F0F \xB7 \u6027\u80FD\uFF08\u5173\u95ED\u9634\u5F71\uFF0C\u4F18\u5148\u6D41\u7545\uFF09"),e.silent||gt("\u753B\u8D28\uFF1A\u6027\u80FD\uFF08\u5173\u95ED\u9634\u5F71\u4E0E\u9AD8\u5206\u8FA8\u7387\uFF0C\u4F18\u5148\u6D41\u7545\uFF09","ok"))}function bd(s){v.scene&&(v.timePreset=s,v.scene.applyLightPreset(s),document.querySelectorAll("#time-group button").forEach(e=>e.classList.toggle("active",e.dataset.time===s)))}function Sd(s){v.scene&&(v.cameraPreset=s,v.scene.setCameraPreset(s),Ua(),document.querySelectorAll("#cam-group button").forEach(e=>e.classList.toggle("active",e.dataset.camera===s)))}function sc(s){!v.scene||!v.engine||!s||(v.scene.focusActor(v.engine,s),Ua())}By();window.__xzport=v;})();
