(()=>{var ka={project:"\u5F90\u5DDE\u6E2F\u987A\u5824\u6CB3\u4F5C\u4E1A\u533A\u4E00\u671F \xB7 \u6570\u5B57\u8FD0\u8425\u4E2D\u67A2",coordinate_system:{unit:"m",x:"east along quay (site u)",z:"three.js z = site v (inland positive, water at negative z)",ground_y:0,road_y:.035,rail_y:.44,water_y:-1.4,site_v_to_z:1},quay:{x0:0,x1:1050,front_v:0,width_v:40},berths:[{id:"B1",x:80,v:0,ship_v:-11},{id:"B2",x:160,v:0,ship_v:-11},{id:"B3",x:240,v:0,ship_v:-11},{id:"B4",x:320,v:0,ship_v:-11},{id:"B5",x:400,v:0,ship_v:-11},{id:"B6",x:480,v:0,ship_v:-11},{id:"B7",x:560,v:0,ship_v:-11},{id:"B8",x:640,v:0,ship_v:-11},{id:"B9",x:720,v:0,ship_v:-11}],layberths:[{id:"L1",x:800,v:0},{id:"L2",x:880,v:0},{id:"L3",x:960,v:0}],ship:{center_v:-11,length:72,beam:13.2,water_y:-1.4,model:"ship.glb"},loaders:[{id:"L1",home_x:160,rail_v:15,y:.145,zones:["B1","B2","B3"],model:"shiploader.glb"},{id:"L2",home_x:360,rail_v:15,y:.145,zones:["B4","B5"],model:"shiploader.glb"},{id:"L3",home_x:560,rail_v:15,y:.145,zones:["B6","B7"],model:"shiploader.glb"},{id:"L4",home_x:760,rail_v:15,y:.145,zones:["B8","B9"],model:"shiploader.glb"}],loader_travel_x:[50,1e3],stackers:[{id:"D1",home_x:300,v:241.65,y:.16,yards:["Y1","Y2"],model:"stacker.glb"},{id:"D2",home_x:520,v:352.95,y:.16,yards:["Y3","Y4"],model:"stacker.glb"},{id:"D3",home_x:760,v:464.25,y:.16,yards:["Y5","Y6"],model:"stacker.glb"},{id:"D4",home_x:480,v:575.55,y:.16,yards:["Y7","Y8"],model:"stacker.glb"},{id:"D5",home_x:820,v:686.8499999999999,y:.16,yards:["Y9","Y10"],model:"stacker.glb"}],stacker_travel_x:[50,1e3],gantries:[{id:"G1",home_x:800,v:120,y:.16,model:"gantry.glb"},{id:"G2",home_x:880,v:120,y:.16,model:"gantry.glb"}],gantry_travel_x:[760,915],container_yard:{u0:735,u1:932,v0:62,v1:168.5},yard:{v0:186,v1:742.5,strip_width:55.65,strips:[{id:"Y1",v0:186,v1:241.65,v_mid:213.825},{id:"Y2",v0:241.65,v1:297.3,v_mid:269.475},{id:"Y3",v0:297.3,v1:352.95,v_mid:325.125},{id:"Y4",v0:352.95,v1:408.6,v_mid:380.775},{id:"Y5",v0:408.6,v1:464.25,v_mid:436.425},{id:"Y6",v0:464.25,v1:519.9,v_mid:492.075},{id:"Y7",v0:519.9,v1:575.55,v_mid:547.7249999999999},{id:"Y8",v0:575.55,v1:631.2,v_mid:603.375},{id:"Y9",v0:631.2,v1:686.8499999999999,v_mid:659.025},{id:"Y10",v0:686.8499999999999,v1:742.5,v_mid:714.675}],pile_blocks_u:[[25,165],[250,430],[500,685],[750,925]]},hoppers:[{id:"H1",line_x:210,lane_x:194,v:58,line:"P1"},{id:"H2",line_x:465,lane_x:449,v:58,line:"P2"},{id:"H3",line_x:720,lane_x:704,v:58,line:"P3"},{id:"H4",line_x:960,lane_x:944,v:58,line:"P4"}],lines:[{id:"P1",x:210,conveyor_height:13},{id:"P2",x:465,conveyor_height:13},{id:"P3",x:720,conveyor_height:13},{id:"P4",x:960,conveyor_height:13}],rail:{tracks_v:[752,770,788,806],use_track_v:770,dumper_x:528,train_stop_center_x:516.5,rail_y:.44,train_model:"train.glb",train_length:90.1,entry_west_x:-700,exit_east_x:1500},gate:{v:1164,weigh_v:1150,lane_in_x:647.5,lane_out_x:657.5,island_x:652.5,entry_road_v0:1132,entry_road_v1:1450},workers:{home:{quay_office:[392,49],control_center:[1002.5,900.5],gate:[690,1155],station:[528,786]}},cameras:{overview:{pos:[1050,470,-980],target:[470,0,320]},quay:{pos:[350,80,-205],target:[440,6,28]},yard:{pos:[280,250,-320],target:[500,0,460]},rail:{pos:[80,58,745],target:[520,10,774]},gate:{pos:[800,48,1310],target:[650,6,1165]},campus:{pos:[1280,210,1390],target:[820,10,970]},containers:{pos:[905,120,245],target:[840,5,122]}}};var fn=(s,e,t)=>Math.max(e,Math.min(t,s)),ac=(s,e,t)=>s+(e-s)*t,By=Math.PI*2;function pn(s){if(typeof s!="string")return null;let e=s.trim().match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);if(!e)return null;let t=Number(e[1]),n=Number(e[2]),i=e[3]?Number(e[3]):0;return t>23||n>59||i>59?null:t*3600+n*60+i}function Qe(s,e=!0){let t=Math.floor((s%86400+86400)%86400),n=Math.floor(t/3600);t-=n*3600;let i=Math.floor(t/60),r=t-i*60,a=String(n).padStart(2,"0"),o=String(i).padStart(2,"0");return e?`${a}:${o}:${String(r).padStart(2,"0")}`:`${a}:${o}`}function dt(s,e=0){return Number.isFinite(s)?Number(s).toLocaleString("zh-CN",{maximumFractionDigits:e,minimumFractionDigits:e}):"-"}function Qs(s,e){let t=s[0]-e[0],n=s[1]-e[1];return Math.sqrt(t*t+n*n)}function sn(s,e=6,t=3){let n=[];for(let a of s)(!n.length||Qs(a,n[n.length-1])>.01)&&n.push([a[0],a[1]]);if(n.length<=2)return n;let i=[n[0].slice()];for(let a=1;a<n.length-1;a++){let o=n[a],l=n[a-1],c=n[a+1],d=Math.hypot(o[0]-l[0],o[1]-l[1]),u=Math.hypot(c[0]-o[0],c[1]-o[1]);if(d<1e-4||u<1e-4)continue;let f=Math.min(e,d*.42,u*.42),h=[o[0]+(l[0]-o[0])/d*f,o[1]+(l[1]-o[1])/d*f],g=[o[0]+(c[0]-o[0])/u*f,o[1]+(c[1]-o[1])/u*f];Qs(i[i.length-1],h)>.01&&i.push(h);for(let _=1;_<=t;_++){let m=_/t,p=[(1-m)*(1-m)*h[0]+2*(1-m)*m*o[0]+m*m*g[0],(1-m)*(1-m)*h[1]+2*(1-m)*m*o[1]+m*m*g[1]];Qs(i[i.length-1],p)>.005&&i.push(p)}}let r=n[n.length-1];return Qs(i[i.length-1],r)>.005&&i.push(r.slice()),i}function gs(s){let e=[0],t=0;for(let n=1;n<s.length;n++)t+=Math.hypot(s[n][0]-s[n-1][0],s[n][1]-s[n-1][1]),e.push(t);return{length:t,cum:e}}function oc(s,e,t){let n=s.length;if(n===0)return{u:0,v:0,heading:0,index:0,done:!0};if(n===1)return{u:s[0][0],v:s[0][1],heading:0,index:0,done:!0};let i=e[e.length-1],r=fn(t,0,i),a=0,o=n-1;for(;a<o-1;){let g=a+o>>1;e[g]<=r?a=g:o=g}let l=e[o]-e[a]||1,c=(r-e[a])/l,d=s[a],u=s[o],f=ac(d[0],u[0],c),h=ac(d[1],u[1],c);return{u:f,v:h,heading:Math.atan2(u[1]-d[1],u[0]-d[0]),index:a,done:r>=i-1e-6}}var er=class{constructor(){this.items=[],this.seq=0,this.history=[]}push(e,t=0){return e.seq=++this.seq,e.pushedAt=t,e.blocked=!1,this.items.push(e),this._remember({op:"PUSH",seq:e.seq,type:e.type,label:e.label,now:t}),e}pop(){return this.items.pop()}requeueBottom(e,t){e.blocked=!0,e.retryAt=t+2,this.items.unshift(e),this._remember({op:"HOLD",seq:e.seq,type:e.type,label:e.label,now:t})}remove(e){let t=this.items.indexOf(e);t>=0&&this.items.splice(t,1)}clear(){this.items.length=0}_remember(e){this.history.push(e),this.history.length>160&&this.history.splice(0,this.history.length-160)}snapshot(e=10){return this.items.slice(-e).map(t=>({seq:t.seq,type:t.type,label:t.label,blocked:!!t.blocked,readyAt:t.retryAt||t.readyAt||0}))}};var cc=["\u52A8\u529B\u7164","\u7CBE\u7164","\u65E0\u70DF\u7164","\u6C14\u80A5\u7164"],lc={\u52A8\u529B\u7164:"\u52A8\u529B\u7164",\u7535\u7164:"\u52A8\u529B\u7164",\u6DF7\u7164:"\u52A8\u529B\u7164",thermal:"\u52A8\u529B\u7164",\u7CBE\u7164:"\u7CBE\u7164",\u6D17\u7CBE\u7164:"\u7CBE\u7164",coking:"\u7CBE\u7164",\u65E0\u70DF\u7164:"\u65E0\u70DF\u7164",\u767D\u7164:"\u65E0\u70DF\u7164",anthracite:"\u65E0\u70DF\u7164",\u6C14\u80A5\u7164:"\u6C14\u80A5\u7164",\u6C14\u7164:"\u6C14\u80A5\u7164"};function _s(s){if(s==null||s==="")return"\u52A8\u529B\u7164";let e=String(s).trim();return lc[e]||lc[e.toLowerCase()]||null}function Ba(s){return String(s??"").trim()}function Fa(s,e){let t=[],n=[],i=Array.isArray(s)?{ships:s}:s;if(!i||typeof i!="object")return{ok:!1,errors:["\u8D26\u5355\u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61\u6216\u6570\u7EC4"],warnings:n,bill:null};let r={title:String(i.title||i.name||"\u672A\u547D\u540D\u4F5C\u4E1A\u8D26\u5355").trim().slice(0,60),date:String(i.date||"").trim(),ships:[],trucks:[],trains:[],source:String(i.source||"\u7528\u6237\u8D26\u5355")},a=new Set,o=f=>a.has(f)?!1:(a.add(f),!0),l=(f,h)=>{let g=pn(f);if(g==null)return t.push(`${h}: \u65F6\u95F4\u683C\u5F0F\u5E94\u4E3A HH:MM \u6216 HH:MM:SS\uFF08\u6536\u5230 ${JSON.stringify(f)}\uFF09`),null;let _=g;return e!=null&&_<e-.5&&(_=e+2,n.push(`${h}: ${f} \u65E9\u4E8E\u5F53\u524D\u65F6\u949F\uFF0C\u6309\u7ACB\u5373\u5230\u573A\u5904\u7406\uFF08\u5982\u9700\u6B21\u65E5\u8BF7\u4F7F\u7528\u540E\u7EED\u65F6\u6BB5\uFF09`)),_};return(Array.isArray(i.ships)?i.ships:i.vessel?[i.vessel]:[]).forEach((f,h)=>{if(!f||typeof f!="object"){t.push(`ships[${h}] \u4E0D\u662F\u5BF9\u8C61`);return}let g=Ba(f.id)||`SHIP-${String(h+1).padStart(2,"0")}`;o(g)||t.push(`\u8239\u8236\u7F16\u53F7\u91CD\u590D: ${g}`);let _=Number(f.tons??f.demandTons??f.amount??f.load);_>0||t.push(`\u8239\u8236 ${g}: \u88C5\u7164\u91CF tons \u5FC5\u987B\u5927\u4E8E 0`);let m=_s(f.coalType??f.coal??f.cargo);m||t.push(`\u8239\u8236 ${g}: \u4E0D\u652F\u6301\u7684\u7164\u79CD ${JSON.stringify(f.coalType??f.coal??f.cargo)}`);let p=f.arrive??f.arrival??f.eta,x=l(p,`\u8239\u8236 ${g} \u5230\u573A\u65F6\u95F4`);x!=null&&r.ships.push({id:g,name:String(f.name||f.shipName||g).trim(),alias:String(f.alias||"").trim(),arrive:x,arriveText:p,tons:_,coalType:m,berth:String(f.berth||"auto").trim(),deadline:f.deadline||null,priority:Number(f.priority)||0,tag:f.tag||""})}),(Array.isArray(i.trucks)?i.trucks:[]).forEach((f,h)=>{if(!f||typeof f!="object"){t.push(`trucks[${h}] \u4E0D\u662F\u5BF9\u8C61`);return}let g=Ba(f.id)||`TRK-${String(h+1).padStart(2,"0")}`;o(g)||t.push(`\u8F66\u8F86\u7F16\u53F7\u91CD\u590D: ${g}`);let _=Number(f.tons??f.loadTons??f.payload??35);_>0||t.push(`\u8F66\u8F86 ${g}: \u8F7D\u7164\u91CF tons \u5FC5\u987B\u5927\u4E8E 0`);let m=_s(f.coalType??f.coal);m||t.push(`\u8F66\u8F86 ${g}: \u4E0D\u652F\u6301\u7684\u7164\u79CD ${JSON.stringify(f.coalType??f.coal)}`);let p=f.arrive??f.arrival??f.eta,x=l(p,`\u8F66\u8F86 ${g} \u5230\u573A\u65F6\u95F4`);x!=null&&r.trucks.push({id:g,plate:String(f.plate||f.name||`\u82CFC\xB7${g}`).trim(),arrive:x,arriveText:p,tons:_,coalType:m,target:String(f.target||f.yard||f.destination||"auto").trim(),tag:f.tag||""})}),(Array.isArray(i.trains)?i.trains:[]).forEach((f,h)=>{if(!f||typeof f!="object"){t.push(`trains[${h}] \u4E0D\u662F\u5BF9\u8C61`);return}let g=Ba(f.id)||`TRN-${String(h+1).padStart(2,"0")}`;o(g)||t.push(`\u5217\u8F66\u7F16\u53F7\u91CD\u590D: ${g}`);let _=Number(f.tons??f.unloadTons??f.amount??1e3);_>0||t.push(`\u5217\u8F66 ${g}: \u5378\u7164\u91CF tons \u5FC5\u987B\u5927\u4E8E 0`);let m=_s(f.coalType??f.coal);m||t.push(`\u5217\u8F66 ${g}: \u4E0D\u652F\u6301\u7684\u7164\u79CD ${JSON.stringify(f.coalType??f.coal)}`);let p=f.arrive??f.arrival??f.eta,x=l(p,`\u5217\u8F66 ${g} \u5230\u573A\u65F6\u95F4`);x!=null&&r.trains.push({id:g,name:String(f.name||`XZ \u8D27\u8FD0 ${g}`).trim(),arrive:x,arriveText:p,tons:_,coalType:m,target:String(f.target||f.yard||"auto").trim(),tag:f.tag||""})}),!r.ships.length&&!r.trucks.length&&!r.trains.length&&t.push("\u8D26\u5355\u4E2D\u6CA1\u6709 ships / trucks / trains \u4EFB\u4F55\u4E00\u9879"),{ok:t.length===0,errors:t,warnings:n,bill:r}}function za(s,e){let t;try{t=JSON.parse(s)}catch(n){return{ok:!1,errors:[`JSON \u89E3\u6790\u5931\u8D25\uFF1A${n.message}`],warnings:[],bill:null}}return Fa(t,e)}var hc="07:56:00",tr="08:00:00",uc={title:"\u65E9\u73ED\u5728\u6E2F\u9884\u7F6E\u4F5C\u4E1A\uFF08\u7CFB\u7EDF\uFF09",source:"\u7CFB\u7EDF\u9884\u7F6E",ships:[{id:"SHIP-01",name:"\u82CF\u5F90\u8D27 1028",alias:"1\u53F7\u8239",arrive:"07:56:55",tons:1500,coalType:"\u52A8\u529B\u7164",berth:"B5"},{id:"SHIP-02",name:"\u82CF\u5F90\u8D27 1166",alias:"2\u53F7\u8239",arrive:"07:57:15",tons:1200,coalType:"\u7CBE\u7164",berth:"B6"},{id:"SHIP-03",name:"\u82CF\u5F90\u8D27 1208",alias:"3\u53F7\u8239",arrive:"07:57:35",tons:900,coalType:"\u52A8\u529B\u7164",berth:"B8"},{id:"SHIP-04",name:"\u82CF\u5F90\u8D27 1316",alias:"4\u53F7\u8239",arrive:"07:57:55",tons:1100,coalType:"\u6C14\u80A5\u7164",berth:"B7"},{id:"SHIP-05",name:"\u82CF\u5F90\u8D27 0668",alias:"5\u53F7\u8239",arrive:"07:58:15",tons:800,coalType:"\u65E0\u70DF\u7164",berth:"B9"}],trucks:[{id:"TRK-01",plate:"\u82CFC\xB7A668",arrive:"07:57:10",tons:35,coalType:"\u52A8\u529B\u7164"},{id:"TRK-02",plate:"\u82CFC\xB7B236",arrive:"07:57:35",tons:35,coalType:"\u7CBE\u7164"},{id:"TRK-03",plate:"\u82CFC\xB7C901",arrive:"07:57:55",tons:35,coalType:"\u52A8\u529B\u7164"},{id:"TRK-04",plate:"\u82CFC\xB7D315",arrive:"07:58:15",tons:35,coalType:"\u6C14\u80A5\u7164"},{id:"TRK-05",plate:"\u82CFC\xB7E720",arrive:"07:58:35",tons:35,coalType:"\u65E0\u70DF\u7164"},{id:"TRK-06",plate:"\u82CFC\xB7F118",arrive:"07:58:55",tons:35,coalType:"\u52A8\u529B\u7164"},{id:"TRK-07",plate:"\u82CFC\xB7G512",arrive:"07:59:15",tons:35,coalType:"\u7CBE\u7164"},{id:"TRK-08",plate:"\u82CFC\xB7H803",arrive:"07:59:35",tons:35,coalType:"\u52A8\u529B\u7164"}],trains:[{id:"TRN-01",arrive:"07:58:30",tons:1200,coalType:"\u7CBE\u7164",target:"Y4"}]},dc={title:"08:00 \u540E\u7EED\u4F5C\u4E1A\uFF08\u7CFB\u7EDF\u9884\u7F6E\uFF09",source:"\u7CFB\u7EDF\u9884\u7F6E",ships:[{id:"SHIP-06",name:"\u82CF\u5F90\u8D27 1377",alias:"6\u53F7\u8239",arrive:"08:01:10",tons:1e3,coalType:"\u52A8\u529B\u7164",berth:"B4"},{id:"SHIP-07",name:"\u90B3\u5DDE\u8D27 2066",alias:"7\u53F7\u8239",arrive:"08:02:20",tons:800,coalType:"\u7CBE\u7164",berth:"B3"}],trucks:[{id:"TRK-09",plate:"\u82CFC\xB7J206",arrive:"08:00:15",tons:35,coalType:"\u52A8\u529B\u7164"},{id:"TRK-10",plate:"\u82CFC\xB7K517",arrive:"08:00:35",tons:35,coalType:"\u7CBE\u7164"},{id:"TRK-11",plate:"\u82CFC\xB7L882",arrive:"08:00:55",tons:35,coalType:"\u6C14\u80A5\u7164"},{id:"TRK-12",plate:"\u82CFC\xB7M035",arrive:"08:01:25",tons:35,coalType:"\u52A8\u529B\u7164"},{id:"TRK-13",plate:"\u82CFC\xB7N641",arrive:"08:02:05",tons:35,coalType:"\u65E0\u70DF\u7164"},{id:"TRK-14",plate:"\u82CFC\xB7P904",arrive:"08:03:10",tons:35,coalType:"\u52A8\u529B\u7164"}],trains:[{id:"TRN-02",arrive:"08:04:00",tons:1e3,coalType:"\u52A8\u529B\u7164",target:"Y7"}]},yd={title:"\u4E34\u65F6\u8FFD\u52A0\u4F5C\u4E1A",source:"\u7528\u6237\u8D26\u5355",ships:[{id:"SHIP-08",name:"\u82CF\u5F90\u8D27 1518",alias:"8\u53F7\u8239",arrive:"08:02:40",tons:1e3,coalType:"\u52A8\u529B\u7164"}],trucks:[{id:"TRK-15",plate:"\u82CFC\xB7Q318",arrive:"08:01:05",tons:35,coalType:"\u52A8\u529B\u7164"},{id:"TRK-16",plate:"\u82CFC\xB7R772",arrive:"08:01:50",tons:35,coalType:"\u7CBE\u7164"},{id:"TRK-17",plate:"\u82CFC\xB7S640",arrive:"08:02:30",tons:35,coalType:"\u6C14\u80A5\u7164"}],trains:[]},fc=JSON.stringify(yd,null,2),xd={title:"12\u670823\u65E5 \u591C\u95F4\u8865\u91CF\u8BA1\u5212\uFF08\u6F14\u793A\u865A\u6784\uFF09",source:"\u8C03\u5EA6\u4E2D\u5FC3\xB7AI \u5168\u6743\u8C03\u5EA6\u6F14\u793A",ships:[{id:"SHIP-21",name:"\u82CF\u5F90\u8D27 2108",alias:"9\u53F7\u8239",arrive:"08:03:10",tons:1200,coalType:"\u52A8\u529B\u7164"},{id:"SHIP-22",name:"\u82CF\u5F90\u8D27 2116",alias:"10\u53F7\u8239",arrive:"08:04:20",tons:900,coalType:"\u7CBE\u7164"},{id:"SHIP-23",name:"\u90B3\u5DDE\u8D27 2126",alias:"11\u53F7\u8239",arrive:"08:06:00",tons:800,coalType:"\u6C14\u80A5\u7164"}],trucks:[{id:"TRK-31",plate:"\u82CFC\xB7X101",arrive:"08:03:30",tons:35,coalType:"\u52A8\u529B\u7164"},{id:"TRK-32",plate:"\u82CFC\xB7X102",arrive:"08:04:00",tons:35,coalType:"\u7CBE\u7164"},{id:"TRK-33",plate:"\u82CFC\xB7X103",arrive:"08:04:40",tons:35,coalType:"\u7CBE\u7164"},{id:"TRK-34",plate:"\u82CFC\xB7X104",arrive:"08:05:20",tons:35,coalType:"\u6C14\u80A5\u7164"},{id:"TRK-35",plate:"\u82CFC\xB7X105",arrive:"08:06:40",tons:35,coalType:"\u65E0\u70DF\u7164"},{id:"TRK-36",plate:"\u82CFC\xB7X106",arrive:"08:07:20",tons:35,coalType:"\u52A8\u529B\u7164"}],trains:[{id:"TRN-03",arrive:"08:05:40",tons:1e3,coalType:"\u7CBE\u7164"},{id:"TRN-04",arrive:"08:09:30",tons:1200,coalType:"\u52A8\u529B\u7164"}]},pc=JSON.stringify(xd,null,2),mc=["\u628A Y3 \u7684\u7164\u7ED9 2 \u53F7\u8239","3\u53F7\u8239\u665A\u5230 5 \u5206\u949F","\u6682\u505C 1 \u53F7\u8239\u88C5\u8239","\u6062\u590D 1 \u53F7\u8239\u88C5\u8239","\u518D\u52A0\u4E00\u8F86\u8F66\uFF0C08:01:30 \u5230\uFF0C35 \u5428\u52A8\u529B\u7164"];var At={SHIP_SPEED:5.5,TRUCK_SPEED:11.5,TRUCK_BAY_SPEED:4,TRAIN_SPEED:10.5,TRAIN_UNLOAD:30,WORKER_SPEED:3.2,LOADER_TRAVEL:2.6,LOAD_RATE:20,TRUCK_UNLOAD_TIME:5,LOADER_HOME_DWELL:4},qy=Math.PI*2,Ei=[647.5,1460],gc=[657.5,1460],Ri=1038,vd=-11,Sd=-88,bd=525,Md=[{id:"Y1",coalType:"\u52A8\u529B\u7164",stock:9200,line:0,stacker:0},{id:"Y2",coalType:"\u52A8\u529B\u7164",stock:7600,line:1,stacker:0},{id:"Y3",coalType:"\u7CBE\u7164",stock:5200,line:2,stacker:1},{id:"Y4",coalType:"\u7CBE\u7164",stock:6600,line:3,stacker:1},{id:"Y5",coalType:"\u52A8\u529B\u7164",stock:8600,line:0,stacker:2},{id:"Y6",coalType:"\u6C14\u80A5\u7164",stock:5400,line:1,stacker:2},{id:"Y7",coalType:"\u52A8\u529B\u7164",stock:7200,line:2,stacker:3},{id:"Y8",coalType:"\u65E0\u70DF\u7164",stock:4900,line:3,stacker:3},{id:"Y9",coalType:"\u52A8\u529B\u7164",stock:8100,line:0,stacker:4},{id:"Y10",coalType:"\u6C14\u80A5\u7164",stock:5600,line:1,stacker:4}],nr={scheduled:"\u5F85\u5230\u573A",holding:"\u7B49\u5F85\u8C03\u5EA6",to_hopper:"\u9A76\u5411\u53D7\u7164\u5751",queued:"\u53D7\u7164\u5751\u6392\u961F",to_bay:"\u9A76\u5165\u5378\u7164\u4F4D",unloading:"\u5378\u7164\u4E2D",outbound:"\u51FA\u573A",done:"\u5DF2\u5B8C\u6210",to_anchor:"\u9A76\u5411\u951A\u6CCA\u533A",waiting:"\u951A\u5730\u5F85\u6CCA",inbound_berth:"\u8FDB\u6E2F\u9760\u6CCA",berthed:"\u9760\u6CCA\u5F85\u88C5",loading:"\u88C5\u8239\u4E2D",loaded:"\u88C5\u8239\u5B8C\u6210",departing:"\u79BB\u6E2F",departed:"\u5DF2\u79BB\u6E2F",inbound:"\u8FDB\u6E2F",exiting:"\u51FA\u573A"};function Td(s){return s.loaders.map(e=>({id:e.id,zones:e.zones.slice(),homeX:e.home_x,x:e.home_x,railV:e.rail_v,y:e.y,state:"idle",shipId:null,targetX:e.home_x,manualYaw:0,manualBoom:0,paused:!1,dwell:0}))}function wd(s){return s.stackers.map(e=>({id:e.id,yards:e.yards.slice(),homeX:e.home_x,x:e.home_x,v:e.v,y:e.y,targetX:e.home_x,active:!1,paused:!1,manualYaw:0,manualBoom:0}))}function Ad(s){return[{id:"W-DISP",name:"\u8C03\u5EA6\u5458 \u5468\u5DE5",role:"\u8C03\u5EA6",roleKey:"dispatch",home:[1002.5,906]},{id:"W-WEIGH",name:"\u5730\u78C5\u5458 \u674E\u5DE5",role:"\u53F8\u78C5",roleKey:"weigh",home:[643.4,1153.4]},{id:"W-TALLY-1",name:"\u7406\u8D27\u5458 \u5F20\u5DE5",role:"\u7406\u8D27",roleKey:"tally",home:[392,49]},{id:"W-TALLY-2",name:"\u7406\u8D27\u5458 \u5218\u5DE5",role:"\u7406\u8D27",roleKey:"tally",home:[392,49]},{id:"W-SAFETY",name:"\u5B89\u5168\u5458 \u738B\u5DE5",role:"\u5B89\u5168",roleKey:"safety",home:[690,1152]},{id:"W-YARD",name:"\u5806\u573A\u5DE1\u68C0 \u8D75\u5DE5",role:"\u5DE1\u68C0",roleKey:"yard",home:[392,49]},{id:"W-RAIL",name:"\u94C1\u8DEF\u503C\u5B88 \u5B59\u5DE5",role:"\u94C1\u8DEF",roleKey:"rail",home:[572,786]}].map(t=>({...t,u:t.home[0],v:t.home[1],heading:t.roleKey==="dispatch"?Math.PI*.5:0,visible:!0,status:"idle",assigned:null,path:null,pathCum:null,pathLen:0,pathDist:0,walking:!1}))}function xc(s){return[s-2.3,45.5]}function vc(s){return[s,56.5]}function Ed(s){let e=xc(s);return sn([Ei,[Ei[0],1141.5],[Ri+2.5,1141.5],[Ri+2.5,36.4],[e[0],36.4],e],4,3)}function Rd(s){return sn([xc(s),[s,50.5],vc(s)],2,2)}function Cd(s){return sn([vc(s),[s+2.3,50.5],[s+2.3,31.6],[Ri-2.5,31.6],[Ri-2.5,1138.5],[gc[0],1138.5],[gc[0],1460]],4,3)}function Ha(s,e){let t=s==="W"?[[-180,-88],[e-140,-88],[e-100,-60],[e-55,-27],[e-18,-11],[e,-11]]:[[1230,-88],[e+140,-88],[e+100,-60],[e+55,-27],[e+18,-11],[e,-11]];return sn(t,26,4)}function Pd(s,e){return s==="W"?[e-140,-88]:[e+140,-88]}function _c(s,e,t,n){let i=s==="W"?[[t,n],[e-100,-60],[e-55,-27],[e-18,-11],[e,-11]]:[[t,n],[e+100,-60],[e+55,-27],[e+18,-11],[e,-11]];return sn(i,22,4)}function Id(s,e){let t=s==="W"?[[e,-11],[e+18,-11],[e+55,-27],[e+100,-60],[e+140,-88],[1300,-88]]:[[e,-11],[e-18,-11],[e-55,-27],[e-100,-60],[e-140,-88],[-320,-88]];return sn(t,26,4)}function yc(s){return s==="W"?[-180,-88]:[1230,-88]}function mn(s,e){s.path=e;let t=gs(e);s.pathCum=t.cum,s.pathLen=t.length,s.pathDist=0,e.length&&(s.u=e[0][0],s.v=e[0][1],s.heading=e.length>1?Math.atan2(e[1][1]-e[0][1],e[1][0]-e[0][0]):s.heading||0)}function ys(s,e,t){if(!s.path||s.pathDist>=s.pathLen||s.paused)return!1;s.pathDist=Math.min(s.pathLen,s.pathDist+e*t);let n=oc(s.path,s.pathCum,s.pathDist);return s.u=n.u,s.v=n.v,s.heading=n.heading,n.done}function ir(s,e,t){let n=e;for(let i of s.slice().sort((r,a)=>r.start-a.start))if(!(i.end<=n+1e-6)){if(n+t<=i.start+1e-6)break;n=Math.max(n,i.end)}return n}var sr=class{constructor(e,t={}){if(!e)throw new Error("PortSim requires the parsed world.json config");this.world=e,this.berthX=Object.fromEntries(e.berths.map(n=>[n.id,n.x])),this.berthLoader={};for(let n of e.loaders)for(let i of n.zones)this.berthLoader[i]=n.id;this.loaderById=Object.fromEntries(e.loaders.map(n=>[n.id,n])),this.hopperLineX=Object.fromEntries(e.hoppers.map(n=>[n.id,n.line_x])),this.lineHopper=Object.fromEntries(e.hoppers.map((n,i)=>[i,n.id])),this.autoWarmup=t.demo!==!1,this.reset({demo:this.autoWarmup})}reset({demo:e=!0}={}){this.now=e?pn(hc):pn(tr),this.startClock=e?pn(tr):this.now,this.simulationClock=fn(this.now,0,86399),this.ships=[],this.shipById=new Map,this.trucks=[],this.truckById=new Map,this.trains=[],this.trainById=new Map,this.workers=Ad(this.world),this.loaders=Td(this.world),this.stackerStates=wd(this.world),this.gantries=this.world.gantries.map(t=>({id:t.id,x:t.home_x,v:t.v,y:t.y||.175,state:"auto"})),this.yards=Md.map(t=>({...t,reserved:0,received:0,shipped:0,initial:t.stock})),this.yardById=new Map(this.yards.map(t=>[t.id,t])),this.hoppers=this.world.hoppers.map(t=>({id:t.id,lineX:t.line_x,laneX:t.lane_x,v:t.v,stack:[],pending:0,currentTruckId:null,cooldown:0,activeSince:null,totalUnloaded:0})),this.hopperById=new Map(this.hoppers.map(t=>[t.id,t])),this.reservations={berths:Object.fromEntries(this.world.berths.map(t=>[t.id,[]])),loaders:Object.fromEntries(this.world.loaders.map(t=>[t.id,[]]))},this.bills=[],this.logs=[],this.taskStack=new er,this.counters={lots:0,tasksDone:0,plans:0,coaliLoaded:0},this.taskSeq=0,this.lastStackSignature="",this.log("system",`${Qe(this.now,!1)} \u8FD0\u8425\u4E2D\u67A2\u542F\u52A8\uFF0C\u89C4\u5219\u5F15\u64CE\u5728\u7EBF\uFF08${e?"\u65E9\u73ED\u9884\u7F6E\u573A\u666F":"\u7A7A\u767D\u573A\u666F"}\uFF09`),e&&(this.submitBill(uc,{silent:!1}),this.warmup(pn(tr)),this.submitBill(dc,{silent:!1}))}warmup(e){let n=0;for(;this.now<e-1e-6&&n<1e5;)this.tick(Math.min(.25,e-this.now),!0),n++;this.now=Math.max(this.now,e),this.logs.length>130&&this.logs.splice(0,this.logs.length-130)}log(e,t,n=null){let i={t:this.now,clock:Qe(this.now,!1),kind:e,message:t,meta:n};return this.logs.push(i),this.logs.length>260&&this.logs.splice(0,this.logs.length-260),i}nextAlias(){let e=0;for(let t of this.ships){let n=/^(\d+)号船$/.exec(t.alias||"");n&&(e=Math.max(e,Number(n[1])))}return`${e+1}\u53F7\u8239`}_sideForBerth(e){return e<bd?"W":"E"}_shipTransitDirect(e,t){let n=Ha(e,t);return gs(n).length/At.SHIP_SPEED}_planShip(e){let n=e.demand/At.LOAD_RATE+30,i=/^B[1-9]$/.test(e.requestedBerth||"")?e.requestedBerth:null,r=i?[i]:this.world.berths.map(c=>c.id),a=null;for(let c of r){let d=this.berthX[c],u=this._sideForBerth(d),f=this._shipTransitDirect(u,d),h=e.arrive+f+2.5,g=this.berthLoader[c],_=h;for(let m=0;m<5;m++){let p=ir(this.reservations.berths[c],_,n),x=ir(this.reservations.loaders[g],p,n);if(x===p)break;_=x}_=Math.max(ir(this.reservations.berths[c],_,n),ir(this.reservations.loaders[g],_,n)),(!a||_<a.start-1e-6||Math.abs(_-a.start)<1e-6&&r.indexOf(c)<r.indexOf(a.berth))&&(a={berth:c,loader:g,start:_,end:_+n,side:u,transit:f,dockEarliest:h})}if(!a)return null;let o={shipId:e.id,start:a.start,end:a.end,berth:a.berth,loader:a.loader,duration:n};this.reservations.berths[a.berth].push({...o});let l={...o};return this.reservations.loaders[a.loader].push(l),this.reservations.berths[a.berth][this.reservations.berths[a.berth].length-1]._ref=l,e.reservation=o,e.plannedBerth=a.berth,e.plannedLoader=a.loader,e.plannedStart=a.start,e.plannedEnd=a.end,e.side=a.side,e.transitDirect=a.transit,e.reservedDuration=n,a}_availableYards(e){return this.yards.filter(t=>t.coalType===e).map(t=>({yard:t,available:Math.max(0,t.stock-t.reserved)})).filter(t=>t.available>.01).sort((t,n)=>n.available-t.available)}_shipRemainingDemand(e){let t=e.cargoStack.reduce((n,i)=>n+i.tons,0);return Math.max(0,e.demand-e.loadedTons-t)}_allocateCargo(e,t){let n=t,i=[];for(let{yard:r,available:a}of this._availableYards(e.coalType)){if(n<=.005)break;let o=Math.min(n,a);if(o<=.005)continue;let l={id:`LOT-${++this.counters.lots}`,yardId:r.id,tons:o,coalType:e.coalType};r.reserved+=o,e.cargoStack.push(l),i.push({yardId:r.id,tons:o}),n-=o}return{lots:i,missing:n}}_ensureCargo(e){let t=this._shipRemainingDemand(e);if(t<=.01)return 0;let n=this._allocateCargo(e,t);return n.lots.length&&this.log("stack",`\u8D27\u5806\u6808 PUSH ${n.lots.map(i=>`${i.yardId} ${dt(i.tons)}t`).join(" + ")} \u2192 ${e.alias} ${e.name}`),t-n.missing}_planTruck(e){let t=/^Y\d{1,2}$/i.test(e.target||"")?e.target.toUpperCase():null,n=t?this.yardById.get(t):null,i=this.yards.filter(a=>a.coalType===e.coalType);if(!n||n.coalType!==e.coalType){let a=e.target&&!/^auto$/i.test(e.target)&&!/^y\d+$/i.test(e.target)?this.resolveShip(e.target):null;if(a){let o=a.cargoStack.filter(l=>l.coalType===e.coalType&&l.tons>0).sort((l,c)=>c.tons-l.tons);o.length&&(n=this.yardById.get(o[0].yardId))}if(!n){let o=i.map(l=>{let c=0;for(let d of this.ships)if(!(d.status==="departed"||d.status==="cancelled"))for(let u of d.cargoStack)u.yardId===l.id&&(c+=u.tons);return{y:l,score:c*1e3+(l.stock-l.reserved)}}).sort((l,c)=>c.score-l.score);n=o.length?o[0].y:i[0]}}if(!n)return{yard:null,hopper:null};let r=this.lineHopper[n.line];return{yard:n,hopper:r}}_planTrain(e){let t=null;if(/^Y\d{1,2}$/i.test(e.target||"")){let n=this.yardById.get(e.target.toUpperCase());n&&n.coalType===e.coalType&&(t=n)}return t||(t=this.yards.filter(i=>i.coalType===e.coalType).sort((i,r)=>r.stock-r.reserved-(i.stock-i.reserved))[0]||null),t}_newShip(e,t){return{kind:"ship",id:e.id,name:e.name,alias:e.alias||this.nextAlias(),arrive:e.arrive,arriveText:e.arriveText,demand:e.tons,requestedBerth:e.berth||"auto",loadedTons:0,coalType:e.coalType,status:"scheduled",visible:!1,u:-180,v:Sd,heading:0,plannedBerth:null,plannedLoader:null,plannedStart:0,plannedEnd:0,berth:null,loaderId:null,cargoStack:[],path:null,pathCum:null,pathLen:0,pathDist:0,paused:!1,side:"W",spawnQueued:!1,approachQueued:!1,waitAnchor:null,loadedAt:null,departAt:null,sourceBill:t.title,tag:e.tag||"",reservation:null}}_newTruck(e,t){return{kind:"truck",id:e.id,plate:e.plate,arrive:e.arrive,arriveText:e.arriveText,tons:e.tons,coalType:e.coalType,target:e.target,targetSpec:e.target,status:"scheduled",visible:!1,u:Ei[0],v:Ei[1],heading:-Math.PI/2,plannedYard:null,hopperId:null,laneX:null,loaded:!0,unloadProgress:0,tipperAngle:0,path:null,pathCum:null,pathLen:0,pathDist:0,paused:!1,spawnQueued:!1,sourceBill:t.title,tag:e.tag||"",unloadStartedAt:null}}_newTrain(e,t){return{kind:"train",id:e.id,name:e.name,arrive:e.arrive,arriveText:e.arriveText,tons:e.tons,coalType:e.coalType,target:e.target,targetSpec:e.target,status:"scheduled",visible:!1,u:-700,v:this.world.rail.use_track_v,heading:0,plannedYard:null,unloadProgress:0,unloadedTons:0,path:null,pathCum:null,pathLen:0,pathDist:0,paused:!1,spawnQueued:!1,sourceBill:t.title,tag:e.tag||"",unloadStartedAt:null,departPendingAt:null,exitQueued:!1,outbound:!1}}submitBill(e,t={}){let n=e&&e.__normalized?{ok:!0,errors:[],warnings:[],bill:e}:Fa(e,this.now);if(!n.ok)return{ok:!1,errors:n.errors,warnings:n.warnings||[],plan:null};let i=n.bill,r=[],a=n.warnings.slice(),o=new Set([...this.ships.map(f=>f.id),...this.trucks.map(f=>f.id),...this.trains.map(f=>f.id)]),l=[],c=[],d=[];for(let f of i.ships)o.has(f.id)?r.push(`\u7F16\u53F7\u5DF2\u5B58\u5728: ${f.id}`):o.add(f.id);for(let f of i.trucks)o.has(f.id)?r.push(`\u7F16\u53F7\u5DF2\u5B58\u5728: ${f.id}`):o.add(f.id);for(let f of i.trains)o.has(f.id)?r.push(`\u7F16\u53F7\u5DF2\u5B58\u5728: ${f.id}`):o.add(f.id);if(r.length)return{ok:!1,errors:r,warnings:a,plan:null};let u={ships:[],trucks:[],trains:[]};for(let f of i.ships){let h=this._newShip(f,i),g=this._planShip(h);h.alias||(h.alias=this.nextAlias());let _=this._allocateCargo(h,h.demand);_.missing>.5&&a.push(`\u8239\u8236 ${h.name}: \u5339\u914D\u7164\u79CD\u5E93\u5B58\u4E0D\u8DB3\uFF0C\u7F3A\u53E3 ${dt(_.missing)} \u5428\uFF0C\u5C06\u5728\u8F66\u8F86\u8865\u5145\u540E\u52A8\u6001\u8865\u91CF`),this.ships.push(h),this.shipById.set(h.id,h),l.push(h),u.ships.push({id:h.id,name:h.name,alias:h.alias,arriveClock:Qe(h.arrive),berth:g?g.berth:"\u5F85\u5B9A",loader:g?g.loader:"\u5F85\u5B9A",startClock:Qe(h.plannedStart),endClock:Qe(h.plannedEnd),tons:h.demand,coalType:h.coalType,lots:_.lots}),g&&this.log("plan",`\u6392\u7A0B \u8239\u8236 ${h.alias} ${h.name} \u2192 ${g.berth} \u6CCA\u4F4D / ${g.loader} \u88C5\u8239\u673A\uFF0C\u9884\u8BA1 ${Qe(h.plannedStart,!1)} \u9760\u6CCA`)}for(let f of i.trucks){let h=this._newTruck(f,i),{yard:g,hopper:_}=this._planTruck(h);h.plannedYard=g?g.id:null,h.hopperId=_,h.laneX=_?this.world.hoppers.find(m=>m.id===_).lane_x:null,this.trucks.push(h),this.truckById.set(h.id,h),c.push(h),u.trucks.push({id:h.id,plate:h.plate,arriveClock:Qe(h.arrive),tons:h.tons,coalType:h.coalType,yard:h.plannedYard,hopper:h.hopperId})}for(let f of i.trains){let h=this._newTrain(f,i),g=this._planTrain(h);h.plannedYard=g?g.id:null,this.trains.push(h),this.trainById.set(h.id,h),d.push(h),u.trains.push({id:h.id,arriveClock:Qe(h.arrive),tons:h.tons,coalType:h.coalType,yard:h.plannedYard})}return this.counters.plans++,this.bills.push({title:i.title,source:i.source,submittedAt:this.now,summary:u}),t.silent||this.log("plan",`\u6536\u5230\u8D26\u5355\u300C${i.title}\u300D\uFF1A\u8239 ${l.length} \u8258 / \u8F66 ${c.length} \u8F86 / \u5217\u8F66 ${d.length} \u5217\uFF0C\u5DF2\u5B8C\u6210\u81EA\u52A8\u6392\u7A0B`),{ok:!0,errors:[],warnings:a,plan:u}}pushTask(e,t,n,i={}){let r={type:e,actorId:t,label:n,readyAt:i.readyAt??this.now,...i};return this.taskStack.push(r,this.now),this.log("stack",`\u4F5C\u4E1A\u6808 PUSH [${e}] ${n}`),r}_drainStack(){let e=this.taskStack.items.length+4;for(;this.taskStack.items.length&&e-- >0;){let t=this.taskStack.pop();if((t.retryAt!=null?t.retryAt:t.readyAt||0)>this.now+1e-6){this.taskStack.items.unshift(t);break}this._handleTask(t)===!1?this.taskStack.requeueBottom(t,this.now):this.counters.tasksDone++}}_handleTask(e){switch(e.type){case"dispatch_ship":{let t=this.shipById.get(e.actorId);return!t||t.status!=="scheduled"||!t.plannedBerth||this._startShipDispatch(t),!0}case"ship_approach":{let t=this.shipById.get(e.actorId);if(!t||t.status!=="waiting")return t&&(t.approachQueued=!1),!0;if(!this._berthFree(t.plannedBerth,t))return!1;t.approachQueued=!1;let n=_c(t.side,this.berthX[t.plannedBerth],t.u,t.v);return mn(t,n),t.status="inbound_berth",t.visible=!0,this.log("ship",`${t.alias} ${t.name} \u79BB\u5F00\u951A\u5730\uFF0C\u9A76\u5411 ${t.plannedBerth} \u6CCA\u4F4D`),!0}case"dispatch_truck":{let t=this.truckById.get(e.actorId);if(!t||t.status!=="holding")return!0;let n=this.hopperById.get(t.hopperId);return n?(n.currentTruckId?1:0)+n.stack.length+n.pending>=2?!1:(n.pending++,t.status="to_hopper",mn(t,Ed(t.laneX)),t.visible=!0,this.log("truck",`\u8F66\u8F86 ${t.plate} \u8FDB\u573A \u2192 ${t.hopperId} \u53D7\u7164\u5751\uFF08${t.plannedYard} ${t.coalType}\uFF09`),!0):!0}case"dispatch_train":{let t=this.trainById.get(e.actorId);return!t||t.status!=="holding"?!0:this.trains.some(i=>i!==t&&["inbound","unloading","exiting"].includes(i.status))?!1:(t.status="inbound",t.visible=!0,mn(t,sn([[-700,this.world.rail.use_track_v],[this.world.rail.train_stop_center_x,this.world.rail.use_track_v]],1,1)),this.log("train",`\u5217\u8F66 ${t.id} \u8FDB\u6E2F\uFF0C\u9A76\u5411\u7FFB\u8F66\u673A\u623F`),!0)}default:return!0}}_berthOccupant(e,t=null){return this.ships.find(n=>n!==t&&n.berth===e&&["berthed","loading","loaded"].includes(n.status))}_berthFree(e,t=null){return!this._berthOccupant(e,t)}_startShipDispatch(e){let t=this.berthX[e.plannedBerth],n=this._sideForBerth(t);e.side=n;let i=yc(n),r=gs(Ha(n,t)).length/At.SHIP_SPEED;if(!this._berthFree(e.plannedBerth,e)||this.now+r+3<e.plannedStart){let o=Pd(n,t),l=sn([i,o],24,3);mn(e,l),e.waitAnchor=o,e.status="to_anchor",e.visible=!0,e.heading=n==="W"?0:Math.PI,this.log("ship",`${e.alias} ${e.name} \u62B5\u8FBE\u6CB3\u53E3\uFF0C\u56E0\u6CCA\u4F4D/\u88C5\u8239\u673A\u8BA1\u5212\u987A\u5EF6\uFF0C\u5148\u9A76\u5F80\u951A\u6CCA\u533A`)}else mn(e,Ha(n,t)),e.status="inbound_berth",e.visible=!0,this.log("ship",`${e.alias} ${e.name} \u8FDB\u6E2F\uFF0C\u9A76\u5411 ${e.plannedBerth} \u6CCA\u4F4D\uFF08${e.plannedLoader} \u88C5\u8239\u673A\uFF09`)}_spawnDue(){for(let e of this.ships)if(e.status==="scheduled"&&e.arrive<=this.now&&!e.spawnQueued){e.spawnQueued=!0,e.visible=!0,e.side=this._sideForBerth(this.berthX[e.plannedBerth]);let t=yc(e.side);e.u=t[0],e.v=t[1],e.heading=e.side==="W"?0:Math.PI,this.pushTask("dispatch_ship",e.id,`${e.alias} ${e.name} \u8FDB\u6E2F\u8C03\u5EA6`)}for(let e of this.trucks)e.status==="scheduled"&&e.arrive<=this.now&&!e.spawnQueued&&(e.spawnQueued=!0,e.status="holding",e.visible=!1,e.u=Ei[0],e.v=Ei[1],e.heading=-Math.PI/2,this.pushTask("dispatch_truck",e.id,`${e.plate} \u8FDB\u573A\u8C03\u5EA6`));for(let e of this.trains)e.status==="scheduled"&&e.arrive<=this.now&&!e.spawnQueued&&(e.spawnQueued=!0,e.status="holding",e.visible=!0,e.u=-700,e.v=this.world.rail.use_track_v,this.pushTask("dispatch_train",e.id,`${e.id} \u8FDB\u6E2F\u8C03\u5EA6`))}tick(e,t=!1){e>0&&(e=Math.min(e,2),this.now+=e,this._moveActors(e),this._spawnDue(),this._drainStack(),this._processHoppers(e),this._updateLoaders(e),this._updateShipLoading(e),this._updateTrains(e),this._updateShipDepartures(),this._queueWaitingApproaches(),this._updateStackers(e),this._maintainWorkerAssignments(),this._drainStack())}_moveActors(e){for(let t of this.ships)if(["inbound_berth","to_anchor","departing"].includes(t.status)&&t.path){if(t.holdUntil&&this.now<t.holdUntil)continue;ys(t,At.SHIP_SPEED,e)&&this._onShipMoveDone(t)}for(let t of this.trucks)if(["to_hopper","to_bay","outbound"].includes(t.status)&&t.path){let n=t.status==="to_bay"?At.TRUCK_BAY_SPEED:At.TRUCK_SPEED;ys(t,n,e)&&this._onTruckMoveDone(t)}for(let t of this.trains)["inbound","exiting"].includes(t.status)&&t.path&&ys(t,At.TRAIN_SPEED,e)&&this._onTrainMoveDone(t);for(let t of this.workers)t.status==="walking"&&t.path&&ys(t,At.WORKER_SPEED,e)&&(t.path=null,t.status="idle",t.walking=!1)}_onShipMoveDone(e){e.path=null,e.status==="inbound_berth"?(e.status="berthed",e.berth=e.plannedBerth,e.loaderId=e.plannedLoader,e.u=this.berthX[e.plannedBerth],e.v=vd,this.log("ship",`${e.alias} ${e.name} \u9760\u59A5 ${e.plannedBerth} \u6CCA\u4F4D\uFF0C\u7B49\u5F85 ${e.plannedLoader} \u88C5\u8239\u673A`)):e.status==="to_anchor"?(e.status="waiting",this.log("ship",`${e.alias} ${e.name} \u5728\u951A\u5730\u5F85\u6CCA\uFF0C\u7B49\u5F85\u6CCA\u4F4D\u4E0E\u88C5\u8239\u673A\u7A97\u53E3`)):e.status==="departing"&&(e.status="departed",e.visible=!1,e.berth=null,e.loaderId=null,this.log("ship",`${e.alias} ${e.name} \u79BB\u6E2F\u5B8C\u6210\uFF0C\u822A\u884C\u51FA\u6E2F`))}_onTruckMoveDone(e){if(e.path=null,e.status==="to_hopper"){e.status="queued";let t=this.hopperById.get(e.hopperId);t.pending=Math.max(0,t.pending-1),t.stack.push(e.id),this.log("stack",`\u4F5C\u4E1A\u6808 PUSH ${e.plate} \u5230\u8FBE ${t.id} \u53D7\u7164\u5751\u6392\u961F\uFF08\u6808\u6DF1 ${t.stack.length+(t.currentTruckId?1:0)}\uFF09`)}else e.status==="to_bay"?(e.status="unloading",e.unloadProgress=0,e.unloadStartedAt=this.now,this.log("truck",`${e.plate} \u9A76\u5165\u5378\u7164\u4F4D\uFF0C\u5F00\u59CB\u4E3E\u5347\u5378\u7164`)):e.status==="outbound"&&(e.status="done",e.visible=!1,e.tipperAngle=0,this.log("truck",`${e.plate} \u51FA\u573A\u5B8C\u6210`))}_onTrainMoveDone(e){e.path=null,e.status==="inbound"?(e.status="unloading",e.unloadProgress=0,e.unloadedTons=0,e.unloadStartedAt=this.now,e.departPendingAt=null,this.log("train",`\u5217\u8F66 ${e.id} \u505C\u59A5\u7FFB\u8F66\u673A\u623F\uFF0C\u5F00\u59CB\u81EA\u52A8\u7FFB\u5378\uFF08${dt(e.tons)} \u5428 ${e.coalType}\uFF09`)):e.status==="exiting"&&(e.status="done",e.visible=!1,this.log("train",`\u5217\u8F66 ${e.id} \u51FA\u573A\u5B8C\u6210`))}_processHoppers(e){for(let t of this.hoppers){if(t.cooldown=Math.max(0,t.cooldown-e),t.currentTruckId){let n=this.truckById.get(t.currentTruckId);if(n&&n.status==="unloading"){if(!n.paused&&(n.unloadProgress=fn(n.unloadProgress+e/At.TRUCK_UNLOAD_TIME,0,1),n.tipperAngle=n.unloadProgress<.16?n.unloadProgress/.16*.82:n.unloadProgress<.8?.82:(1-n.unloadProgress)/.2*.82,n.unloadProgress>=1)){n.unloadProgress=0,n.tipperAngle=0,n.loaded=!1,n.status="outbound";let i=this.yardById.get(n.plannedYard);i&&(i.stock+=n.tons,i.received+=n.tons),t.totalUnloaded+=n.tons,t.currentTruckId=null,t.cooldown=2.2,mn(n,Cd(n.laneX)),this.log("truck",`${n.plate} \u5378\u7164\u5B8C\u6210 +${dt(n.tons)}t \u2192 ${n.plannedYard}\uFF08${n.coalType}\uFF09\uFF0C\u9A76\u5411\u51FA\u573A\u53E3`)}}else n&&n.status==="done"&&(t.currentTruckId=null)}if(!t.currentTruckId&&t.stack.length&&t.cooldown<=1e-6){let n=t.stack.pop(),i=this.truckById.get(n);i&&i.status==="queued"&&(t.currentTruckId=n,i.status="to_bay",mn(i,Rd(i.laneX)),this.log("stack",`\u4F5C\u4E1A\u6808 POP ${i.plate} \u81EA ${t.id} \u6392\u961F\u6808\u9876\u51FA\u6808\uFF0C\u9A76\u5165\u5378\u7164\u4F4D`))}}}_updateLoaders(e){for(let t of this.loaders){if(t.state==="idle"&&!t.paused){let n=this.ships.filter(i=>i.status==="berthed"&&i.plannedLoader===t.id&&i.berth===i.plannedBerth).sort((i,r)=>i.plannedStart-r.plannedStart);if(n.length){let i=n[0];t.shipId=i.id,t.state="to_ship",t.targetX=this.berthX[i.plannedBerth],i.loaderId=t.id,this.log("equip",`${t.id} \u88C5\u8239\u673A\u53D7\u4EE4 \u2192 ${i.plannedBerth} \u6CCA\u4F4D\uFF08${i.alias} ${i.name}\uFF09`)}}if(t.shipId){let n=this.shipById.get(t.shipId);if(!n||!["berthed","loading"].includes(n.status)||n.berth!==n.plannedBerth){t.state==="loading"&&n&&n.status,t.shipId=null,t.state="idle",t.targetX=t.homeX;continue}}if(!t.paused)if(t.state==="to_ship"){let n=this.shipById.get(t.shipId),i=n?this.berthX[n.plannedBerth]:t.homeX,r=i-t.x,a=At.LOADER_TRAVEL*e;if(Math.abs(r)<=a+.01){t.x=i;let o=this.shipById.get(t.shipId);o&&o.status==="berthed"&&(o.status="loading",o.loadingStartedAt=this.now,t.state="loading",this.log("ship",`${o.alias} ${o.name} \u5F00\u59CB\u88C5\u8239\uFF08${t.id} \u88C5\u8239\u673A\u5230\u4F4D\uFF0C\u8BA1\u5212 ${dt(o.demand)} \u5428\uFF09`))}else t.x+=Math.sign(r)*a;t.targetX=i}else t.state==="idle"&&(t.x+=fn(t.homeX-t.x,-At.LOADER_TRAVEL*e,At.LOADER_TRAVEL*e),t.targetX=t.homeX)}}_consumeCargo(e,t){let n=t,i=0;for(;n>1e-6&&e.cargoStack.length;){let r=e.cargoStack[e.cargoStack.length-1],a=Math.min(r.tons,n);if(a<=1e-9)break;r.tons-=a,n-=a,i+=a,e.loadedTons+=a;let o=this.yardById.get(r.yardId);o&&(o.stock=Math.max(0,o.stock-a),o.reserved=Math.max(0,o.reserved-a),o.shipped+=a),r.tons<=.01&&(e.cargoStack.pop(),this.log("stack",`\u8D27\u5806\u6808 POP ${r.yardId} ${dt(r.tons+a)}t \u2192 ${e.alias} ${e.name}\uFF08\u5B8C\u6210\u8BE5\u6279\u6B21\u88C5\u8239\uFF09`))}return i}_updateShipLoading(e){for(let t of this.loaders){if(t.state!=="loading"||t.paused)continue;let n=this.shipById.get(t.shipId);if(!n||n.status!=="loading"||n.paused||n.pauseUntil&&this.now<n.pauseUntil)continue;let i=n.demand-n.loadedTons;if(i<=.01){this._completeShipLoading(n,t);continue}let r=n.cargoStack.reduce((l,c)=>l+c.tons,0);if(r<i-.01){let l=this._ensureCargo(n)}if(r=n.cargoStack.reduce((l,c)=>l+c.tons,0),r<=.01){n.waitingMaterial||(n.waitingMaterial=!0,this.log("warn",`${n.alias} ${n.name} \u5F85\u6599\uFF1A${n.coalType} \u5806\u573A\u5E93\u5B58\u544A\u7F44\uFF0C\u7B49\u5F85\u8F66\u8F86/\u5217\u8F66\u8865\u7164`));continue}n.waitingMaterial=!1;let a=Math.min(At.LOAD_RATE*e,i),o=this._consumeCargo(n,a);n.loadedTons>=n.demand-.02&&this._completeShipLoading(n,t)}}_completeShipLoading(e,t){e.loadedTons=e.demand,e.status="loaded",e.loadedAt=this.now,e.departAt=this.now+8,e.loaderId=null,t.state="idle",t.shipId=null,t.targetX=t.homeX;for(let n of e.cargoStack){let i=this.yardById.get(n.yardId);i&&(i.reserved=Math.max(0,i.reserved-n.tons))}e.cargoStack=[],this.log("ship",`${e.alias} ${e.name} \u88C5\u8239\u5B8C\u6210 ${dt(e.demand)} \u5428\uFF0C${t.id} \u88C5\u8239\u673A\u5F52\u4F4D`)}_updateTrains(e){for(let t of this.trains)if(t.status==="unloading"&&!t.paused)if(t.unloadedTons<t.tons){let n=Math.min(At.TRAIN_UNLOAD*e,t.tons-t.unloadedTons);if(t.unloadedTons+=n,t.unloadProgress=fn(t.unloadedTons/t.tons,0,1),t.unloadedTons>=t.tons-.01){t.unloadedTons=t.tons,t.unloadProgress=1;let i=this.yardById.get(t.plannedYard);i&&(i.stock+=t.tons,i.received+=t.tons),t.departPendingAt=this.now+2.5,this.log("train",`\u5217\u8F66 ${t.id} \u7FFB\u5378\u5B8C\u6210 +${dt(t.tons)}t \u2192 ${t.plannedYard}\uFF08${t.coalType}\uFF09`)}}else t.departPendingAt!=null&&this.now>=t.departPendingAt&&(t.status="exiting",t.unloadProgress=0,t.visible=!0,mn(t,sn([[this.world.rail.train_stop_center_x,this.world.rail.use_track_v],[1500,this.world.rail.use_track_v]],1,1)),this.log("train",`\u5217\u8F66 ${t.id} \u5378\u8F66\u5B8C\u6BD5\uFF0C\u9A76\u79BB\u7FFB\u8F66\u673A\u623F`))}_updateShipDepartures(){for(let e of this.ships)if(e.status==="loaded"&&e.departAt!=null&&this.now>=e.departAt){let t=this.berthX[e.plannedBerth];e.status="departing",e.berth=null,e.loaderId=null,e.visible=!0,mn(e,Id(e.side,t)),e.pathStart=[t,-11],e.heading=e.side==="W"?0:Math.PI,this.log("ship",`${e.alias} ${e.name} \u88C5\u8239\u5B8C\u6BD5\u79BB\u6CCA\u51FA\u6E2F`)}}_queueWaitingApproaches(){for(let e of this.ships){if(e.status!=="waiting"||e.approachQueued)continue;let t=this.berthX[e.plannedBerth],n=e.side||this._sideForBerth(t),i=_c(n,t,e.u,e.v),r=gs(i).length/At.SHIP_SPEED;this.now+r+1.5>=e.plannedStart&&(e.approachQueued=!0,this.pushTask("ship_approach",e.id,`${e.alias} ${e.name} \u8D77\u951A\u9760\u6CCA`))}}_updateStackers(e){for(let t of this.stackerStates){let n=this.ships.some(o=>["berthed","loading"].includes(o.status)&&o.cargoStack.some(l=>t.yards.includes(l.yardId))),i=this.trucks.some(o=>t.yards.includes(o.plannedYard)&&["to_hopper","queued","to_bay","unloading"].includes(o.status)),r=n||i,a=r?590:t.homeX;if(!t.paused){let o=a-t.x,l=Math.min(Math.abs(o),1.1*e);t.x+=Math.sign(o)*l}t.active=r,t.targetX=a}}_workerRoute(e,t,n,i){let r=e.u,a=e.v,o;return i==="short"?o=[[r,a],[t,n]]:i==="gate"&&a>500?o=[[r,a],[r,1140],[Ri,1140],[Ri,34],[t,34],[t,n]]:o=[[r,a],[r,34],[t,34],[t,n]],sn(o,3,2)}_assignWorker(e,t,n,i,r="quay"){if(this.workers.some(l=>l.assigned===t))return null;let a=this.workers.find(l=>l.roleKey===e&&!l.assigned);if(!a)return null;a.assigned=t;let o=this._workerRoute(a,n,i,r);return mn(a,o),a.pathLen<.4?(a.path=null,a.status="idle",a.walking=!1,a.u=n,a.v=i):(a.status="walking",a.walking=!0),a}_maintainWorkerAssignments(){for(let e of this.workers){if(!e.assigned)continue;let t=e.assigned,n=!1;if(t.startsWith("ship:")){let i=this.shipById.get(t.slice(5));n=!!(i&&i.status==="loading")}else if(t.startsWith("hopper:")){let i=this.hopperById.get(t.slice(7));n=!!(i&&(i.currentTruckId||i.stack.length||i.pending))}else if(t==="weigh")n=this.trucks.some(i=>["holding","to_hopper","queued","to_bay","unloading"].includes(i.status));else if(t.startsWith("train:")){let i=this.trainById.get(t.slice(6));n=!!(i&&i.status==="unloading")}n||(e.assigned=null)}for(let e of this.ships){if(e.status!=="loading")continue;let t=`ship:${e.id}`,n=this.berthX[e.plannedBerth];this._assignWorker("tally",t,n+5,20.5,"quay")}for(let e of this.hoppers){if(!(e.currentTruckId||e.stack.length||e.pending))continue;let t=e.laneX-4.6;this._assignWorker("safety",`hopper:${e.id}`,t,47.5,"gate"),this._assignWorker("yard",`hopper:${e.id}`,t+8,49,"quay")}this.trucks.some(e=>["holding","to_hopper","queued","to_bay","unloading"].includes(e.status))&&this._assignWorker("weigh","weigh",643.4,1153.4,"short");for(let e of this.trains)e.status==="unloading"&&this._assignWorker("rail",`train:${e.id}`,532,786,"short")}_updateWorkers(e){for(let t of this.workers)t.status==="walking"&&t.path&&ys(t,At.WORKER_SPEED,e)&&(t.path=null,t.status="idle",t.walking=!1)}resolveShip(e){if(e==null)return null;let t=String(e).trim();if(!t)return null;let n=t.toLowerCase(),i=this.ships.filter(o=>!["departed","cancelled"].includes(o.status)),r=i.find(o=>o.id.toLowerCase()===n);if(r||(r=i.find(o=>o.alias===t||o.name===t||o.name.toLowerCase()===n),r))return r;let a=/^(\d+)\s*号?船?$/.exec(t);if(a){let o=`${a[1]}\u53F7\u8239`;if(r=i.find(l=>l.alias===o),r||(r=this.ships.find(l=>l.alias===o||l.id===`SHIP-${String(a[1]).padStart(2,"0")}`),r))return r}return/^\d+$/.test(t)&&(r=i.find(o=>o.alias===`${t}\u53F7\u8239`),r)||(r=i.find(o=>o.name.includes(t)),r)?r:this.ships.find(o=>o.id.toLowerCase()===n)||null}resolveTruck(e){if(e==null)return null;let t=String(e).trim(),n=t.toLowerCase();return this.trucks.find(i=>i.id.toLowerCase()===n||i.plate===t||i.plate.toLowerCase()===n)||null}resolveYard(e){if(e==null)return null;let t=/Y\s*(\d{1,2})/i.exec(String(e));return t&&this.yardById.get(`Y${Number(t[1])}`)||null}_shiftReservations(e,t){if(!e.reservation)return;let n=e.reservation;for(let i of["berths","loaders"]){let r=i==="berths"?n.berth:n.loader,a=this.reservations[i][r];if(a)for(let o=a.length-1;o>=0;o--)a[o].shipId===e.id&&a.splice(o,1)}n.start+=t,n.end+=t,this.reservations.berths[n.berth].push({...n}),this.reservations.loaders[n.loader].push({...n})}_releaseShipCargo(e){for(let t of e.cargoStack){let n=this.yardById.get(t.yardId);n&&(n.reserved=Math.max(0,n.reserved-t.tons))}e.cargoStack=[]}_removeReservation(e){if(!e.reservation)return;let t=e.reservation;for(let n of["berths","loaders"]){let i=n==="berths"?t.berth:t.loader,r=this.reservations[n][i];if(r)for(let a=r.length-1;a>=0;a--)r[a].shipId===e.id&&r.splice(a,1)}}reassignCoal(e,t,n){let i=this.resolveYard(e),r=this.resolveShip(t);if(!i)return{ok:!1,message:`\u672A\u627E\u5230\u5806\u573A ${e}`};if(!r)return{ok:!1,message:`\u672A\u627E\u5230\u8239\u8236 ${t}`};if(["departed","loaded","departing","cancelled"].includes(r.status))return{ok:!1,message:`${r.alias} \u5F53\u524D\u72B6\u6001\u4E3A\u300C${nr[r.status]||r.status}\u300D\uFF0C\u65E0\u6CD5\u6539\u914D\u672A\u88C5\u7164\u70AD`};let a=this.ships.filter(q=>q!==r&&!["departed","cancelled"].includes(q.status)),o=Math.max(0,i.stock-i.reserved),l=[];for(let q of a)for(let I of q.cargoStack)I.yardId===i.id&&I.tons>.01&&l.push({ship:q,lot:I});let c=l.reduce((q,I)=>q+I.lot.tons,0),d=o+c;if(d<=.01)return{ok:!1,message:`${i.id} \u7684${i.coalType}\u5E93\u5B58\u5DF2\u5168\u90E8\u88AB\u5360\u7528\uFF0C\u6682\u65E0\u53EF\u8C03\u62E8\u7164\u91CF`};let u=r.cargoStack.reduce((q,I)=>q+I.tons,0),f=Math.max(0,r.demand-r.loadedTons-u),h=r.cargoStack.reduce((q,I)=>q+(I.yardId===i.id?0:I.tons),0),g=f+h;if(g<=.01)return{ok:!1,message:`${r.alias} \u7684\u8D27\u91CF\u5DF2\u5168\u90E8\u7531 ${i.id} \u8986\u76D6\uFF0C\u4E14\u9700\u6C42\u5DF2\u6392\u6EE1\uFF0C\u65E0\u9700\u91CD\u590D\u6539\u914D`};let _=n!=null&&Number(n)>0?Number(n):d,m=Math.min(_,d,g);if(m<=.01)return{ok:!1,message:`${i.id} \u53EF\u7528\u7164\u91CF\u4E0D\u8DB3\u6216 ${r.alias} \u9700\u6C42\u4F59\u91CF\u4E0D\u8DB3`};let p=Math.min(m,f),x=m-p,y=Math.min(m,o),w=m-y,L=w,C=[];for(let q=l.length-1;q>=0&&L>.01;q--){let{ship:I,lot:U}=l[q];if(!I.cargoStack.includes(U))continue;let W=Math.min(U.tons,L);if(U.tons-=W,U.tons<=.01){let K=I.cargoStack.indexOf(U);K>=0&&I.cargoStack.splice(K,1)}C.includes(I)||C.push(I),L-=W}w=w-L;let E=y+w;if(E<=.01)return{ok:!1,message:`${i.id} \u6CA1\u6709\u53EF\u8C03\u62E8\u7684\u7164\u91CF`};y>.01&&(i.reserved+=y),r.cargoStack.push({id:`LOT-${++this.counters.lots}`,yardId:i.id,tons:E,coalType:i.coalType});let V=x,b=[];for(let q=r.cargoStack.length-1;q>=0&&V>.01;q--){let I=r.cargoStack[q];if(I.yardId===i.id)continue;let U=Math.min(I.tons,V);I.tons-=U,I.tons<=.01&&r.cargoStack.splice(q,1),b.push({yardId:I.yardId,coalType:I.coalType,tons:U}),V-=U}let A=w,z=0;for(let q of b){let I=0;A>.01&&C.length&&(I=Math.min(q.tons,A),C[z%C.length].cargoStack.push({id:`LOT-${++this.counters.lots}`,yardId:q.yardId,tons:I,coalType:q.coalType}),A-=I,z++);let U=q.tons-I;if(U>.01){let W=this.yardById.get(q.yardId);W&&(W.reserved=Math.max(0,W.reserved-U))}}let Z=`${i.id} \u7684 ${dt(E)} \u5428${i.coalType}\u6539\u914D\u7ED9 ${r.alias} ${r.name}\uFF08\u5E93\u5B58\u5212\u62E8 ${dt(y)}t\uFF0C\u5176\u4ED6\u8239\u8C03\u62E8 ${dt(w)}t\uFF0C\u7F6E\u6362\u539F\u8BA1\u5212\u7164 ${dt(x)}t\uFF09`;return this.log("ai",`\u4EBA\u5DE5/AI \u5E72\u9884\uFF1A${Z}`),{ok:!0,message:Z,moved:E,swapped:x,target:r.alias}}_uniqueTruckPlate(){return`\u82CFC\xB7AI${String(Math.floor(Math.random()*900)+100)}`}addTruckAction(e){let t=e.coalType||"\u52A8\u529B\u7164",n=new Set(this.trucks.map(c=>c.id)),i=this.trucks.length+1,r=e.id;if(!r)do r=`TRK-A${String(i).padStart(2,"0")}`,i++;while(n.has(r));if(n.has(r)||this.ships.some(c=>c.id===r)||this.trains.some(c=>c.id===r))return{ok:!1,message:`\u7F16\u53F7\u5DF2\u5B58\u5728: ${r}`};let a;if(typeof e.arrive=="string"){let c=pn(e.arrive);if(c==null)return{ok:!1,message:`\u5230\u573A\u65F6\u95F4\u683C\u5F0F\u9519\u8BEF: ${e.arrive}`};a=c<this.now-.5?this.now+2:c}else typeof e.arrive=="number"?a=this.now+Math.max(0,e.arrive):a=this.now+5;let o={title:"\u667A\u80FD\u52A0\u8F66",source:"AI/\u4EBA\u5DE5",trucks:[{id:r,plate:e.plate||this._uniqueTruckPlate(),arrive:Qe(a),tons:Number(e.tons)>0?Number(e.tons):35,coalType:t,target:e.target||"auto"}]},l=this.submitBill(o,{silent:!1});return l.ok?{ok:!0,message:`\u5DF2\u8FFD\u52A0\u8F66\u8F86 ${o.trucks[0].plate}\uFF0C\u9884\u8BA1 ${Qe(a,!1)} \u5230\u573A\uFF0C${dt(o.trucks[0].tons)} \u5428${t}`,plan:l.plan}:{ok:!1,message:l.errors.join("\uFF1B")}}applyAction(e,t={}){if(!e||typeof e!="object")return{ok:!1,message:"\u65E0\u6548\u52A8\u4F5C"};let n=String(e.type||"").trim();switch(n){case"reassign_coal":return this.reassignCoal(e.yard,e.ship,e.tons);case"delay_ship":case"advance_ship":{let i=this.resolveShip(e.ship??e.shipId);if(!i)return{ok:!1,message:`\u672A\u627E\u5230\u8239\u8236 ${e.ship??e.shipId}`};let r=n==="delay_ship"?1:-1,a=Number(e.seconds||0)+Number(e.minutes||0)*60;if(!(a>0))return{ok:!1,message:"\u5EF6\u8FDF/\u63D0\u524D\u65F6\u95F4\u5FC5\u987B\u5927\u4E8E 0"};let o=r*a;if(i.status==="scheduled"){i.arrive=Math.max(this.now+1,i.arrive+o);let l=Math.max(this.now+i.transitDirect+2.5,i.plannedStart+o);return this._shiftReservations(i,l-i.plannedStart),i.plannedEnd+=l-i.plannedStart,i.plannedStart=l,this.log("ai",`\u5E72\u9884\uFF1A${i.alias} ${i.name} ${r>0?"\u63A8\u8FDF":"\u63D0\u524D"} ${dt(a/60,1)} \u5206\u949F\uFF0C\u9884\u8BA1 ${Qe(i.arrive,!1)} \u5230\u573A`),{ok:!0,message:`${i.alias} \u5DF2${r>0?"\u63A8\u8FDF":"\u63D0\u524D"} ${dt(a/60,1)} \u5206\u949F\uFF0C\u9884\u8BA1 ${Qe(i.arrive,!1)} \u5230\u573A`}}return["to_anchor","waiting","inbound_berth","berthed"].includes(i.status)?(r>0?(i.holdUntil=Math.max(i.holdUntil||0,this.now+a),i.status==="waiting"&&(i.plannedStart+=a)):(i.holdUntil=Math.max(this.now,(i.holdUntil||this.now)-a),i.status==="waiting"&&(i.plannedStart=Math.max(this.now+1,i.plannedStart-a)),i.approachQueued=i.approachQueued&&i.status==="waiting"),this.log("ai",`\u5E72\u9884\uFF1A${i.alias} ${i.name} ${r>0?"\u4F5C\u4E1A\u987A\u5EF6":"\u4F5C\u4E1A\u63D0\u524D"} ${dt(a/60,1)} \u5206\u949F`),{ok:!0,message:`${i.alias} \u73B0\u573A\u4F5C\u4E1A\u5DF2${r>0?"\u987A\u5EF6":"\u63D0\u524D"} ${dt(a/60,1)} \u5206\u949F`}):["loading","loaded"].includes(i.status)?(r>0?(i.pauseUntil=Math.max(i.pauseUntil||0,this.now+a),i.status==="loaded"&&(i.departAt+=a)):(i.pauseUntil=Math.max(this.now,(i.pauseUntil||this.now)-a),i.status==="loaded"&&(i.departAt=Math.max(this.now,i.departAt-a))),this.log("ai",`\u5E72\u9884\uFF1A${i.alias} ${i.name} \u88C5\u8239/\u79BB\u6CCA\u8BA1\u5212${r>0?"\u987A\u5EF6":"\u63D0\u524D"} ${dt(a/60,1)} \u5206\u949F`),{ok:!0,message:`${i.alias} \u4F5C\u4E1A\u5DF2${r>0?"\u987A\u5EF6":"\u63D0\u524D"} ${dt(a/60,1)} \u5206\u949F`}):{ok:!1,message:`${i.alias} \u5F53\u524D\u72B6\u6001\u65E0\u6CD5\u8C03\u6574\u5230\u573A\u65F6\u95F4`}}case"cancel_ship":{let i=this.resolveShip(e.ship??e.shipId);return i?["berthed","loading","loaded","departing"].includes(i.status)?{ok:!1,message:`${i.alias} \u5DF2\u5728\u6E2F\u4F5C\u4E1A\uFF0C\u4E0D\u80FD\u76F4\u63A5\u53D6\u6D88\uFF1B\u53EF\u5148\u6682\u505C\u88C5\u8239\u6216\u8C03\u6574\u8BA1\u5212`}:(i.status="cancelled",i.visible=!1,i.path=null,this._releaseShipCargo(i),this._removeReservation(i),this.log("ai",`\u5E72\u9884\uFF1A\u53D6\u6D88\u8239\u8236 ${i.alias} ${i.name} \u7684\u4F5C\u4E1A\u8BA1\u5212`),{ok:!0,message:`\u5DF2\u53D6\u6D88 ${i.alias} ${i.name} \u7684\u4F5C\u4E1A\u8BA1\u5212`}):{ok:!1,message:`\u672A\u627E\u5230\u8239\u8236 ${e.ship??e.shipId}`}}case"pause_ship":{let i=this.resolveShip(e.ship??e.shipId);return i?(i.paused=!0,this.log("ai",`\u4EBA\u5DE5\u5E72\u9884\uFF1A\u6682\u505C ${i.alias} ${i.name} \u88C5\u8239/\u822A\u884C`),{ok:!0,message:`\u5DF2\u6682\u505C ${i.alias} \u4F5C\u4E1A`}):{ok:!1,message:`\u672A\u627E\u5230\u8239\u8236 ${e.ship??e.shipId}`}}case"resume_ship":{let i=this.resolveShip(e.ship??e.shipId);return i?(i.paused=!1,i.pauseUntil=0,i.holdUntil=0,this.log("ai",`\u4EBA\u5DE5\u5E72\u9884\uFF1A\u6062\u590D ${i.alias} ${i.name} \u4F5C\u4E1A`),{ok:!0,message:`\u5DF2\u6062\u590D ${i.alias} \u4F5C\u4E1A`}):{ok:!1,message:`\u672A\u627E\u5230\u8239\u8236 ${e.ship??e.shipId}`}}case"add_truck":return this.addTruckAction(e);case"assign_yard":return{ok:!1,message:"\u6682\u4E0D\u652F\u6301\u76F4\u63A5\u6539\u6D3E\u5806\u573A\uFF0C\u53EF\u4F7F\u7528 reassign_coal \u8C03\u6574\u7164\u6E90"};case"note":{let i=String(e.text||e.message||"").slice(0,200);return i?(this.log("ai",`AI \u5EFA\u8BAE\uFF1A${i}`),{ok:!0,message:i}):{ok:!1,message:"\u5907\u6CE8\u4E3A\u7A7A"}}default:return{ok:!1,message:`\u672A\u77E5\u52A8\u4F5C\u7C7B\u578B: ${n}`}}}applyActions(e,t="AI"){let n=[];if(!Array.isArray(e))return n;for(let i of e)try{n.push({action:i,...this.applyAction(i)})}catch(r){n.push({action:i,ok:!1,message:String(r?.message||r)})}return n}setPaused(e,t){let n=this.shipById.get(e)||this.truckById.get(e)||this.trainById.get(e)||this.loaders.find(i=>i.id===e)||this.stackerStates.find(i=>i.id===e)||this.workers.find(i=>i.id===e);return n?(n.paused=!!t,t&&n.pauseUntil&&(n.pauseUntil=0),this.log("manual",`${t?"\u6682\u505C":"\u6062\u590D"} ${e}\uFF08\u4EBA\u5DE5\u5E72\u9884\uFF09`),!0):!1}setLoaderOverride(e,t={}){let n=this.loaders.find(i=>i.id===e);return n?(Number.isFinite(t.slew)&&(n.manualYaw=fn(Number(t.slew),-1.2,1.2)),Number.isFinite(t.boom)&&(n.manualBoom=fn(Number(t.boom),-.35,.45)),!0):!1}getKpis(){let e=this.ships.filter(u=>!["departed","cancelled"].includes(u.status)),t=this.ships.filter(u=>["berthed","loading","loaded","departing"].includes(u.status)),n=this.ships.filter(u=>["to_anchor","waiting","inbound_berth"].includes(u.status)),i=this.ships.filter(u=>u.status==="loading"),r=this.ships.reduce((u,f)=>u+f.loadedTons,0),a=this.yards.reduce((u,f)=>u+f.stock,0),o=this.trucks.filter(u=>["holding","to_hopper","queued","to_bay","unloading","outbound"].includes(u.status)),l=this.trucks.filter(u=>u.status==="done").length,c=this.trains.filter(u=>["inbound","unloading","exiting"].includes(u.status)),d=this.loaders.filter(u=>u.state!=="idle").length;return{shipsPlanned:e.length,shipsInPort:t.length,shipsInbound:n.length,shipsLoading:i.length,todayLoaded:r,stockTotal:a,trucksActive:o.length,trucksDone:l,trucksTotal:this.trucks.filter(u=>u.status!=="cancelled").length,activeTrain:c.length,loadersActive:d,stackDepth:this.taskStack.items.length,activeHoppers:this.hoppers.filter(u=>u.currentTruckId||u.stack.length||u.pending).length,loadingProgress:i.length?i.reduce((u,f)=>u+f.loadedTons/f.demand,0)/i.length:0}}getSnapshot(){let e=this.getKpis(),t=h=>Math.round(h*10)/10,n=this.ships.map(h=>({id:h.id,kind:"ship",name:h.name,alias:h.alias,coalType:h.coalType,demand:h.demand,loadedTons:t(h.loadedTons),progress:h.demand>0?fn(h.loadedTons/h.demand,0,1):0,status:h.status,statusLabel:nr[h.status]||h.status,arrive:h.arrive,arriveClock:Qe(h.arrive,!1),plannedStart:h.plannedStart,plannedStartClock:Qe(h.plannedStart,!1),plannedEndClock:Qe(h.plannedEnd,!1),plannedBerth:h.plannedBerth,plannedLoader:h.plannedLoader,berth:h.berth,loaderId:h.loaderId,waitingMaterial:!!h.waitingMaterial,paused:!!(h.paused||h.pauseUntil&&h.pauseUntil>this.now),visible:h.visible,u:h.u,v:h.v,heading:h.heading,eta:h.arrive,cargoStack:h.cargoStack.map(g=>({yardId:g.yardId,tons:t(g.tons),coalType:g.coalType})),sourceBill:h.sourceBill,tag:h.tag||""}));n.sort((h,g)=>{let _=x=>["departed","cancelled"].includes(x.status);if(_(h)!==_(g))return _(h)?1:-1;let m=h.status==="scheduled"?1:0,p=g.status==="scheduled"?1:0;return m!==p?m-p:h.plannedStart-g.plannedStart});let i=this.trucks.map(h=>({id:h.id,kind:"truck",plate:h.plate,coalType:h.coalType,tons:h.tons,status:h.status,statusLabel:nr[h.status]||h.status,arrive:h.arrive,arriveClock:Qe(h.arrive,!1),plannedYard:h.plannedYard,hopperId:h.hopperId,laneX:h.laneX,targetSpec:h.targetSpec,visible:h.visible,loaded:h.loaded,unloadProgress:h.unloadProgress,tipperAngle:h.tipperAngle,u:h.u,v:h.v,heading:h.heading,paused:!!h.paused,sourceBill:h.sourceBill,tag:h.tag||""})),r=this.trains.map(h=>({id:h.id,kind:"train",name:h.name,coalType:h.coalType,tons:h.tons,unloadedTons:t(h.unloadedTons),unloadProgress:h.unloadProgress,status:h.status,statusLabel:nr[h.status]||h.status,arriveClock:Qe(h.arrive,!1),plannedYard:h.plannedYard,visible:h.visible,u:h.u,v:h.v,heading:h.heading,paused:!!h.paused,sourceBill:h.sourceBill})),a=this.workers.map(h=>({id:h.id,name:h.name,role:h.role,roleKey:h.roleKey,status:h.status,assigned:h.assigned,u:h.u,v:h.v,heading:h.heading,visible:h.visible})),o=this.loaders.map(h=>({id:h.id,zones:h.zones,x:h.x,state:h.state,shipId:h.shipId,targetX:h.targetX,homeX:h.homeX,manualYaw:h.manualYaw,manualBoom:h.manualBoom,paused:h.paused})),l=this.stackerStates.map(h=>({id:h.id,yards:h.yards,x:h.x,homeX:h.homeX,v:h.v,active:h.active,paused:h.paused,manualYaw:h.manualYaw,manualBoom:h.manualBoom})),c=this.gantries.map(h=>({...h})),d=this.yards.map(h=>({id:h.id,coalType:h.coalType,stock:h.stock,reserved:h.reserved,available:Math.max(0,h.stock-h.reserved),initial:h.initial,received:h.received,shipped:h.shipped,line:h.line,stacker:h.stacker,percent:fn(h.stock/Math.max(h.initial,1),0,1.4)})),u=this.hoppers.map(h=>({id:h.id,lineX:h.lineX,laneX:h.laneX,currentTruckId:h.currentTruckId,stack:h.stack.slice(),pending:h.pending,cooldown:h.cooldown,totalUnloaded:h.totalUnloaded})),f=this.logs.slice(-90).map(h=>({clock:h.clock,kind:h.kind,message:h.message,t:h.t}));return{time:this.now,clock:Qe(this.now),kpis:e,ships:n,trucks:i,trains:r,workers:a,loaders:o,stackers:l,gantries:c,yards:d,hoppers:u,stackItems:this.taskStack.snapshot(12),stackDepth:this.taskStack.items.length,stackHistory:this.taskStack.history.slice(-24).map(h=>({...h,clock:Qe(h.now,!1)})),logs:f,bills:this.bills.map(h=>({title:h.title,source:h.source,submittedClock:Qe(h.submittedAt,!1),summary:{ships:h.summary.ships.map(g=>({...g})),trucks:h.summary.trucks.map(g=>({...g})),trains:h.summary.trains.map(g=>({...g}))}}))}}aiContext(){let e=this.getSnapshot();return{clock:e.clock,rates:{loadRateTonnesPerSimSecond:At.LOAD_RATE,note:"\u65F6\u95F4\u4EE5\u4EFF\u771F\u65F6\u949F\u8BA1\uFF1B\u5EF6\u8FDF\u53C2\u6570\u4F7F\u7528 minutes\uFF08\u5206\u949F\uFF09"},kpis:e.kpis,ships:e.ships.filter(t=>!["departed","cancelled"].includes(t.status)).map(t=>({id:t.id,alias:t.alias,name:t.name,status:t.status,coalType:t.coalType,demandTons:t.demand,loadedTons:t.loadedTons,arrive:t.arriveClock,plannedStart:t.plannedStartClock,berth:t.plannedBerth,loader:t.plannedLoader,cargoLots:t.cargoStack,note:t.waitingMaterial?"\u5F85\u6599":void 0})),trucks:e.trucks.filter(t=>t.status!=="done").slice(0,30).map(t=>({id:t.id,plate:t.plate,status:t.status,coalType:t.coalType,tons:t.tons,arrive:t.arriveClock,yard:t.plannedYard,hopper:t.hopperId})),trains:e.trains.filter(t=>t.status!=="done").map(t=>({id:t.id,status:t.status,arrive:t.arriveClock,tons:t.tons,coalType:t.coalType,yard:t.plannedYard})),yards:e.yards.map(t=>({id:t.id,coalType:t.coalType,stockTons:t.stock,reservedTons:t.reserved,availableTons:t.available})),loaders:e.loaders,hopperQueues:e.hoppers.map(t=>({id:t.id,current:t.currentTruckId,stack:t.stack,pending:t.pending})),taskStack:e.stackItems,recentEvents:e.logs.slice(-18).map(t=>`${t.clock} ${t.message}`),allowedActions:['{type:"reassign_coal", yard:"Y3", ship:"2\u53F7\u8239", tons:300} \uFF08\u53EF\u7701\u7565 tons \u8868\u793A\u8BE5\u5806\u573A\u5168\u90E8\u53EF\u8C03\u7164\u70AD\uFF09','{type:"delay_ship", ship:"2\u53F7\u8239", minutes:5}','{type:"advance_ship", ship:"2\u53F7\u8239", minutes:2}','{type:"cancel_ship", ship:"7\u53F7\u8239"}','{type:"pause_ship", ship:"1\u53F7\u8239"}','{type:"resume_ship", ship:"1\u53F7\u8239"}','{type:"add_truck", arrive:"08:01:30", tons:35, coalType:"\u52A8\u529B\u7164"}','{type:"note", text:"\u5224\u65AD\u4F9D\u636E"}']}}};function Va(s){return String(s||"").replace(/\s+/g,"")}function Ld(s,e){let t=Va(e).toLowerCase(),n=s.ships.filter(o=>!["departed","cancelled"].includes(o.status)),i=[];for(let o of n){let l=[o.alias,o.id,o.name,Va(o.name)].filter(Boolean).map(d=>Va(d).toLowerCase()),c=!1;for(let d of l)if(d&&t.includes(d)){c=!0;break}c&&i.push({ship:o,score:o.name.length+(o.alias||"").length})}let r=/(\d+)\s*号船/.exec(e);if(r){let o=`${Number(r[1])}\u53F7\u8239`,l=n.find(c=>c.alias===o);l&&!i.some(c=>c.ship===l)&&i.push({ship:l,score:99})}i.sort((o,l)=>l.score-o.score);let a=[];for(let o of i)a.some(l=>l.ship===o.ship)||a.push(o);return a.map(o=>o.ship)}function Dd(s,e){let t=/Y\s*(\d{1,2})/i.exec(e);if(t||(t=/(\d{1,2})\s*号(?:堆场|场|煤堆|堆区|料场)/.exec(e)),!t)return null;let n=`Y${Number(t[1])}`;return s.yards.find(i=>i.id===n)||null}function Sc(s){let e=/(\d+(?:\.\d+)?)\s*(小时|h|分钟|分|min|秒|s)/i.exec(s);if(!e)return 5;let t=Number(e[1]),n=e[2].toLowerCase();return n.startsWith("\u5C0F\u65F6")||n==="h"?t*60:n.startsWith("\u79D2")||n==="s"?t/60:t}function Nd(s,e){let t=cc.find(c=>e.includes(c)),n=_s(t||"\u52A8\u529B\u7164"),i=/(\d+(?:\.\d+)?)\s*吨/.exec(e),r=i?Number(i[1]):35,a=null,o=/(\d{1,2}:\d{2}(?::\d{2})?)/.exec(e);if(o){let c=pn(o[1]);c!=null&&(a=Qe(c<s.now-.5?s.now+2:c))}if(!a){let c=/(\d+(?:\.\d+)?)\s*分钟后/.exec(e);c&&(a=Qe(s.now+Number(c[1])*60))}a||(/现在|立刻|马上|立即/.test(e)?a=Qe(s.now+2):a=Qe(s.now+8));let l=/(苏[^，。,.;；\s]{1,10})/.exec(e);return{type:"add_truck",plate:l?l[1]:void 0,arrive:a,tons:r,coalType:n}}function Ud(s,e){let t=String(e||"").trim();if(!t)return{intent:"none",actions:[],reply:"\u8BF7\u8F93\u5165\u4E8B\u4EF6\u5185\u5BB9\uFF0C\u4F8B\u5982\uFF1A\u628A Y3 \u7684\u7164\u7ED9 2 \u53F7\u8239"};let n=Ld(s,t),i=Dd(s,t),r=n[0]||null,a=[],o=t.toLowerCase();if(/(加|增加|新增|追加|调|派).{0,6}(车|车辆|卡车|货车)|来(了)?一?辆?车/.test(t)&&/吨|煤|车/.test(t)){let c=Nd(s,t);return a.push(c),{intent:"add_truck",actions:a,reply:`\u5DF2\u6536\u5230\u52A0\u8F66\u4E8B\u4EF6\uFF1A${c.tons} \u5428${c.coalType}\uFF0C${c.arrive} \u5230\u573A\u3002`}}let l=/(给|改给|调给|转给|运到|运给|改配|划给|送到|装到|调到|拉到)/.test(t);if(i&&r&&(l||/煤/.test(t))){let c=/(\d+(?:\.\d+)?)\s*吨/.exec(t),d=c?Number(c[1]):void 0;return a.push({type:"reassign_coal",yard:i.id,ship:r.alias||r.id,tons:d}),{intent:"reassign_coal",actions:a,reply:`\u6536\u5230\uFF1A\u628A ${i.id} \u7684${i.coalType}\u6539\u914D\u7ED9 ${r.alias} ${r.name}${d?`\uFF08${d} \u5428\uFF09`:""}\uFF0C\u6B63\u5728\u8C03\u6574\u8D27\u5806\u6808\u4E0E\u88C5\u8239\u8BA1\u5212\u3002`}}if(r&&l&&/(这些煤|这批煤|那批煤|这堆煤|煤)/.test(t)&&!i){let c=null;for(let d of s.ships)if(d!==r&&d.cargoStack&&d.cargoStack.length&&(c=s.yardById.get(d.cargoStack[d.cargoStack.length-1].yardId),c))break;if(c){let d=/(\d+(?:\.\d+)?)\s*吨/.exec(t);return a.push({type:"reassign_coal",yard:c.id,ship:r.alias||r.id,tons:d?Number(d[1]):void 0}),{intent:"reassign_coal",actions:a,reply:`\u672A\u6307\u660E\u5806\u573A\uFF0C\u6309\u5F53\u524D\u5728\u88C5/\u5F85\u88C5\u6279\u6B21\u63A8\u65AD\u4E3A ${c.id}\uFF0C\u6539\u914D\u7ED9 ${r.alias}\u3002`,inferredYard:c.id}}}if(r&&/(晚到|延误|推迟|顺延|晚点|迟到|delay)/i.test(t)){let c=Sc(t);return a.push({type:"delay_ship",ship:r.alias,minutes:c}),{intent:"delay_ship",actions:a,reply:`\u6536\u5230\uFF1A${r.alias} \u665A\u5230/\u987A\u5EF6\u7EA6 ${c} \u5206\u949F\uFF0C\u6B63\u5728\u66F4\u65B0\u5230\u573A\u4E0E\u6CCA\u4F4D\u8BA1\u5212\u3002`}}if(r&&/(提前|早到|加速到场|提前到|advance)/i.test(t)){let c=Sc(t);return a.push({type:"advance_ship",ship:r.alias,minutes:c}),{intent:"advance_ship",actions:a,reply:`\u6536\u5230\uFF1A${r.alias} \u63D0\u524D\u7EA6 ${c} \u5206\u949F\uFF0C\u6B63\u5728\u6821\u9A8C\u6CCA\u4F4D\u4E0E\u88C5\u8239\u673A\u7A97\u53E3\u3002`}}return r&&/(取消|撤销|不来了|不作业|删掉)/.test(t)?(a.push({type:"cancel_ship",ship:r.alias}),{intent:"cancel_ship",actions:a,reply:`\u6536\u5230\uFF1A\u53D6\u6D88 ${r.alias} ${r.name} \u7684\u4F5C\u4E1A\u8BA1\u5212\u3002`}):r&&/(暂停|停止|停下|停装|暂停装船|先别装|停一下)/.test(t)?(a.push({type:"pause_ship",ship:r.alias}),{intent:"pause_ship",actions:a,reply:`\u6536\u5230\uFF1A\u6682\u505C ${r.alias} \u7684\u88C5\u8239/\u4F5C\u4E1A\uFF0C\u7B49\u5F85\u6062\u590D\u6307\u4EE4\u3002`}):r&&/(恢复|继续|复工|接着装|resume)/i.test(t)?(a.push({type:"resume_ship",ship:r.alias}),{intent:"resume_ship",actions:a,reply:`\u6536\u5230\uFF1A\u6062\u590D ${r.alias} \u4F5C\u4E1A\u3002`}):{intent:"unknown",actions:[],reply:"\u5DF2\u6536\u5230\u4E8B\u4EF6\uFF0C\u4F46\u672C\u5730\u89C4\u5219\u6682\u65F6\u6CA1\u6709\u5339\u914D\u5230\u53EF\u6267\u884C\u6307\u4EE4\u3002\u53EF\u4EE5\u8BD5\u8BD5\uFF1A\u300C\u628A Y3 \u7684\u7164\u7ED9 2 \u53F7\u8239\u300D\u300C3\u53F7\u8239\u665A\u5230 5 \u5206\u949F\u300D\u300C\u6682\u505C 1 \u53F7\u8239\u88C5\u8239\u300D\u300C\u518D\u52A0\u4E00\u8F86\u8F66\uFF0C08:01:30 \u5230\uFF0C35 \u5428\u52A8\u529B\u7164\u300D\u3002\u914D\u7F6E DeepSeek API Key \u540E\uFF0CAI \u8FD8\u80FD\u7406\u89E3\u66F4\u81EA\u7531\u7684\u4E8B\u4EF6\u63CF\u8FF0\u3002"}}function Ga(s,e){let t=Ud(s,e),n=t.actions.length?s.applyActions(t.actions,"local"):[],i=t.reply,r=n.filter(a=>!a.ok);return r.length?i+=`
\u672A\u80FD\u6267\u884C\uFF1A${r.map(a=>a.message).join("\uFF1B")}`:n.length&&(i+=`
\u6267\u884C\u7ED3\u679C\uFF1A${n.map(a=>a.message).join("\uFF1B")}`),{...t,results:n,reply:i,source:"local"}}var zn={enabled:!0,apiKey:"",baseUrl:"https://api.deepseek.com",model:"deepseek-flash",autoPatrol:!1},bc="xzport.ai.settings.v1";function Mc(){try{let s=localStorage.getItem(bc);if(!s)return{...zn};let e=JSON.parse(s);return{...zn,...e}}catch{return{...zn}}}function Tc(s){try{localStorage.setItem(bc,JSON.stringify(s))}catch{}}async function Od(s,e,t=65e3){let n=new AbortController,i=setTimeout(()=>n.abort(),t);try{let r;try{r=await fetch(s,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e),signal:n.signal})}catch(o){if(o?.name==="AbortError")throw new Error("AI \u8BF7\u6C42\u8D85\u65F6\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");let l=new Error("\u65E0\u6CD5\u8FDE\u63A5\u672C\u5730 AI \u4EE3\u7406");throw l.isNetworkError=!0,l}let a=await r.json().catch(()=>({ok:!1,error:`HTTP ${r.status}`}));if(!r.ok){let o=new Error(a?.error||`HTTP ${r.status}`);throw o.isHttpError=!0,o.status=r.status,o}return a}finally{clearTimeout(i)}}async function Wa(){if(typeof location<"u"&&location.protocol==="file:")return{ok:!1,fileMode:!0,envKeyConfigured:!1};try{let s=await fetch("/api/health",{cache:"no-store"});return s.ok?await s.json():{ok:!1,envKeyConfigured:!1}}catch{return{ok:!1,envKeyConfigured:!1}}}async function xs(s,e={}){let t=e.model||zn.model,n=(e.baseUrl||zn.baseUrl).replace(/\/+$/,""),i=e.apiKey||"",r={apiKey:i,baseUrl:n,model:t,messages:s,temperature:.15,maxTokens:1400};if(typeof location<"u"&&/^https?:$/.test(location.protocol))try{let u=await Od("/api/ai/chat",r);if(u?.ok)return{ok:!0,content:u.content||"",reasoning:u.reasoning||"",model:u.model||t,usage:u.usage,source:"local-proxy"};let f=new Error(u?.error||"AI \u670D\u52A1\u8FD4\u56DE\u5F02\u5E38");throw f.isHttpError=!0,f}catch(u){if(u?.isHttpError)throw u}if(!i)throw new Error("\u672A\u914D\u7F6E DeepSeek API Key\u3002\u8BF7\u5728\u300CAPI \u8BBE\u7F6E\u300D\u4E2D\u586B\u5199\uFF0C\u6216\u5728\u542F\u52A8\u670D\u52A1\u524D\u8BBE\u7F6E\u73AF\u5883\u53D8\u91CF DEEPSEEK_API_KEY\u3002");let a=new AbortController,o=setTimeout(()=>a.abort(),65e3),l;try{l=await fetch(`${n}/chat/completions`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${i}`},body:JSON.stringify({model:t,messages:s,temperature:.15,max_tokens:1400,stream:!1}),signal:a.signal})}catch(u){throw new Error(u?.name==="AbortError"?"\u76F4\u8FDE DeepSeek API \u8D85\u65F6":"\u76F4\u8FDE DeepSeek API \u5931\u8D25\uFF08\u6D4F\u89C8\u5668\u8DE8\u57DF\u9650\u5236\u6216\u7F51\u7EDC\u4E0D\u53EF\u8FBE\uFF09\u3002\u5EFA\u8BAE\u901A\u8FC7\u672C\u5730\u542F\u52A8\u811A\u672C\u8FD0\u884C\uFF0C\u7531\u5185\u7F6E\u4EE3\u7406\u8F6C\u53D1\u8BF7\u6C42\u3002")}finally{clearTimeout(o)}let c=await l.json().catch(()=>null);if(!l.ok){let u=c?.error?.message||c?.error||`AI API HTTP ${l.status}`;throw new Error(String(u))}let d=c?.choices?.[0]?.message;return{ok:!0,content:d?.content||"",reasoning:d?.reasoning_content||"",model:c?.model||t,usage:c?.usage,source:"direct"}}var kd=`\u4F60\u662F\u300C\u5F90\u5DDE\u6E2F\u987A\u5824\u6CB3\u4F5C\u4E1A\u533A\u6570\u5B57\u8FD0\u8425\u4E2D\u67A2\u300D\u7684\u667A\u80FD\u8C03\u5EA6\u526F\u9A7E\u9A76\uFF0C\u63A5\u5165 DeepSeek Flash \u53C2\u4E0E\u4F5C\u4E1A\u5224\u65AD\u4E0E\u64CD\u63A7\u3002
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
{"reply":"\u7ED9\u7528\u6237\u770B\u7684\u4E2D\u6587\u56DE\u590D","actions":[]}`;function Xa(s,e,t=[]){let n=s.aiContext(),i=[{role:"system",content:kd},{role:"system",content:`\u5F53\u524D\u6E2F\u53E3\u72B6\u6001\uFF08\u4EFF\u771F\u65F6\u949F\u3001\u8239\u8236\u3001\u8F66\u8F86\u3001\u5806\u573A\u3001\u88C5\u8239\u673A\u4E0E\u4F5C\u4E1A\u6808\uFF09\uFF1A
`+JSON.stringify(n,null,1)+`
\u8BF7\u57FA\u4E8E\u4EE5\u4E0A\u72B6\u6001\u56DE\u5E94\u7528\u6237\u3002\u8BB0\u4F4F\u53EA\u8F93\u51FA JSON \u5BF9\u8C61\u3002`}];for(let r of t.slice(-6))(r.role==="user"||r.role==="assistant")&&i.push({role:r.role,content:String(r.content).slice(0,1200)});return i.push({role:"user",content:String(e)}),i}var Bd=`\u4F60\u662F\u300C\u5F90\u5DDE\u6E2F\u987A\u5824\u6CB3\u4F5C\u4E1A\u533A\u6570\u5B57\u8FD0\u8425\u4E2D\u67A2\u300D\u7684\u300C\u5168\u6743\u8C03\u5EA6\u51B3\u7B56\u6A21\u578B\u300D\uFF0C\u63A5\u5165 DeepSeek Flash\u3002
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

\u5B57\u6BB5\u540D\u56FA\u5B9A\uFF1Aships[].berth\u3001trucks[].yard\u3001trains[].target\uFF1B\u8D26\u5355\u4E2D\u6BCF\u4E00\u6761\u8BB0\u5F55\u5FC5\u987B\u4E14\u53EA\u80FD\u51FA\u73B0\u4E00\u6B21\u3002\u53EA\u5141\u8BB8\u8FD9\u4E00\u4E2A action\u3002`;function wc(s,e){let t=s.aiContext(),n=s.world.berths.map(a=>({berth:a.id,loader:s.berthLoader[a.id],x:a.x})),i=s.yards.map(a=>({id:a.id,coalType:a.coalType,available:Math.round(Math.max(0,a.stock-a.reserved)),stock:Math.round(a.stock),hopper:s.lineHopper[a.line],line:a.line})),r={title:e.title,source:e.source,ships:(e.ships||[]).map(a=>({id:a.id,name:a.name,alias:a.alias||"",arrive:Qe(a.arrive),tons:a.tons,coalType:a.coalType})),trucks:(e.trucks||[]).map(a=>({id:a.id,plate:a.plate,arrive:Qe(a.arrive),tons:a.tons,coalType:a.coalType})),trains:(e.trains||[]).map(a=>({id:a.id,arrive:Qe(a.arrive),tons:a.tons,coalType:a.coalType}))};return[{role:"system",content:Bd},{role:"system",content:`\u5F53\u524D\u6E2F\u53E3\u72B6\u6001\uFF08\u4EFF\u771F\u65F6\u949F\u3001\u8239\u8236\u3001\u8F66\u8F86\u3001\u5806\u573A\u3001\u88C5\u8239\u673A\u3001\u53D7\u7164\u5751\u4E0E\u4F5C\u4E1A\u6808\uFF09\uFF1A
`+JSON.stringify(t,null,1)+`
\u4EE5\u4E0A\u4E3A\u5B9E\u65F6\u72B6\u6001\uFF1B\u53EA\u53EF\u5F15\u7528\u5176\u4E2D\u771F\u5B9E\u5B58\u5728\u7684\u7F16\u53F7\u4E0E\u8D44\u6E90\u3002`},{role:"system",content:`\u6CCA\u4F4D\u2014\u88C5\u8239\u673A\u6620\u5C04\u4E0E\u5806\u573A\u53EF\u7528\u91CF\uFF1A
`+JSON.stringify({berths:n,yards:i},null,1)+`
\u8BF7\u4E3A\u5F85\u6392\u7A0B\u8D26\u5355\u4E2D\u7684\u6BCF\u6761\u8BB0\u5F55\u9009\u62E9\u5408\u6CD5\u8D44\u6E90\uFF0C\u53EA\u8F93\u51FA JSON\u3002`},{role:"user",content:"\u5F85\u6392\u7A0B\u8D26\u5355\uFF08JSON\uFF09\uFF1A\n```json\n"+JSON.stringify(r,null,2)+"\n```\n\u8BF7\u4E3A\u5168\u90E8 "+r.ships.length+" \u8258\u8239\u3001 "+r.trucks.length+" \u8F86\u5361\u8F66\u3001 "+r.trains.length+" \u5217\u706B\u8F66\u7ED9\u51FA\u8C03\u5EA6\u51B3\u7B56\uFF08ships/trucks/trains \u5168\u90E8\u5206\u914D\uFF0C\u4E0D\u9057\u6F0F\u4EFB\u4F55 id\uFF09\uFF0C\u53EA\u8F93\u51FA JSON\u3002"}]}function rr(s){let e=String(s??"").trim();if(!e)return{reply:"",actions:[],parsed:!1};let t=e.replace(/^```(?:json)?\s*/i,"").replace(/```\s*$/i,"").trim(),n=null;try{n=JSON.parse(t)}catch{let a=t.indexOf("{"),o=t.lastIndexOf("}");if(a>=0&&o>a)try{n=JSON.parse(t.slice(a,o+1))}catch{n=null}}if(!n||typeof n!="object")return{reply:e.slice(0,1200),actions:[],parsed:!1};let i=String(n.reply??n.message??"").trim(),r=Array.isArray(n.actions)?n.actions.filter(a=>a&&typeof a=="object"&&a.type):[];return{reply:i||(r.length?"\u5DF2\u751F\u6210\u8C03\u5EA6\u52A8\u4F5C\u3002":"\uFF08\u6A21\u578B\u672A\u8FD4\u56DE\u6587\u5B57\u8BF4\u660E\uFF09"),actions:r,parsed:!0}}var bi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Mi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fd=0,Ac=1,zd=2;var fa=1,Hd=2,Cn=3,xn=0,wt=1,Bt=2;var qn=0,Ki=1,Ec=2,Rc=3,Cc=4,Vd=5,fi=100,Gd=101,Wd=102,Pc=103,Ic=104,Xd=200,$d=201,Yd=202,qd=203,Ao=204,Eo=205,Kd=206,Zd=207,jd=208,Jd=209,Qd=210,ef=211,tf=212,nf=213,sf=214,rf=0,af=1,of=2,Nr=3,lf=4,cf=5,hf=6,uf=7,pu=0,df=1,ff=2,Kn=0,pf=1,mf=2,gf=3,ll=4,_f=5,yf=6,Lc="attached",xf="detached",mu=300,Ji=301,Qi=302,Ro=303,Co=304,pa=306,Ln=1e3,Xt=1001,Ls=1002,mt=1003,Ur=1004;var Es=1005;var kt=1006,cl=1007;var jn=1008;var Zn=1009,vf=1010,Sf=1011,hl=1012,gu=1013,$n=1014,Pn=1015,Ds=1016,_u=1017,yu=1018,mi=1020,bf=1021,jt=1023,Mf=1024,Tf=1025,gi=1026,es=1027,wf=1028,xu=1029,Af=1030,vu=1031,Su=1033,$a=33776,Ya=33777,qa=33778,Ka=33779,Dc=35840,Nc=35841,Uc=35842,Oc=35843,bu=36196,kc=37492,Bc=37496,Fc=37808,zc=37809,Hc=37810,Vc=37811,Gc=37812,Wc=37813,Xc=37814,$c=37815,Yc=37816,qc=37817,Kc=37818,Zc=37819,jc=37820,Jc=37821,Za=36492,Qc=36494,eh=36495,Ef=36283,th=36284,nh=36285,ih=36286;var ts=2300,yi=2301,ja=2302,sh=2400,rh=2401,ah=2402,Rf=2500;var Mu=0,ma=1,$s=2,Tu=3e3,_i=3001,Cf=3200,Pf=3201,wu=0,If=1,Jt="",rt="srgb",yt="srgb-linear",ul="display-p3",ga="display-p3-linear",Or="linear",ot="srgb",kr="rec709",Br="p3";var Ci=7680;var oh=519,Lf=512,Df=513,Nf=514,Au=515,Uf=516,Of=517,kf=518,Bf=519,Po=35044;var lh="300 es",Io=1035,In=2e3,Fr=2001,vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ch=1234567,Rs=Math.PI/180,ns=180/Math.PI;function cn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pt[s&255]+Pt[s>>8&255]+Pt[s>>16&255]+Pt[s>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toLowerCase()}function Et(s,e,t){return Math.max(e,Math.min(t,s))}function dl(s,e){return(s%e+e)%e}function Ff(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function zf(s,e,t){return s!==e?(t-s)/(e-s):0}function Cs(s,e,t){return(1-t)*s+t*e}function Hf(s,e,t,n){return Cs(s,e,1-Math.exp(-t*n))}function Vf(s,e=1){return e-Math.abs(dl(s,e*2)-e)}function Gf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Wf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Xf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function $f(s,e){return s+Math.random()*(e-s)}function Yf(s){return s*(.5-Math.random())}function qf(s){s!==void 0&&(ch=s);let e=ch+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kf(s){return s*Rs}function Zf(s){return s*ns}function Lo(s){return(s&s-1)===0&&s!==0}function jf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function zr(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Jf(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),d=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),h=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*d,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*d,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*d,o*c);break;case"XZX":s.set(o*d,l*g,l*h,o*c);break;case"YXY":s.set(l*h,o*d,l*g,o*c);break;case"ZYZ":s.set(l*g,l*h,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function _n(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function tt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ti={DEG2RAD:Rs,RAD2DEG:ns,generateUUID:cn,clamp:Et,euclideanModulo:dl,mapLinear:Ff,inverseLerp:zf,lerp:Cs,damp:Hf,pingpong:Vf,smoothstep:Gf,smootherstep:Wf,randInt:Xf,randFloat:$f,randFloatSpread:Yf,seededRandom:qf,degToRad:Kf,radToDeg:Zf,isPowerOfTwo:Lo,ceilPowerOfTwo:jf,floorPowerOfTwo:zr,setQuaternionFromProperEuler:Jf,normalize:tt,denormalize:_n},we=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],f=n[2],h=n[5],g=n[8],_=i[0],m=i[3],p=i[6],x=i[1],y=i[4],w=i[7],L=i[2],C=i[5],E=i[8];return r[0]=a*_+o*x+l*L,r[3]=a*m+o*y+l*C,r[6]=a*p+o*w+l*E,r[1]=c*_+d*x+u*L,r[4]=c*m+d*y+u*C,r[7]=c*p+d*w+u*E,r[2]=f*_+h*x+g*L,r[5]=f*m+h*y+g*C,r[8]=f*p+h*w+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,f=o*l-d*r,h=c*r-a*l,g=t*u+n*f+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*c-d*n)*_,e[2]=(o*n-i*a)*_,e[3]=f*_,e[4]=(d*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=h*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ja.makeScale(e,t)),this}rotate(e){return this.premultiply(Ja.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ja=new We;function Eu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ns(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Qf(){let s=Ns("canvas");return s.style.display="block",s}var hh={};function Ps(s){s in hh||(hh[s]=!0,console.warn(s))}var uh=new We().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),dh=new We().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ar={[yt]:{transfer:Or,primaries:kr,toReference:s=>s,fromReference:s=>s},[rt]:{transfer:ot,primaries:kr,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ga]:{transfer:Or,primaries:Br,toReference:s=>s.applyMatrix3(dh),fromReference:s=>s.applyMatrix3(uh)},[ul]:{transfer:ot,primaries:Br,toReference:s=>s.convertSRGBToLinear().applyMatrix3(dh),fromReference:s=>s.applyMatrix3(uh).convertLinearToSRGB()}},ep=new Set([yt,ga]),et={enabled:!0,_workingColorSpace:yt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!ep.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=ar[e].toReference,i=ar[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return ar[s].primaries},getTransfer:function(s){return s===Jt?Or:ar[s].transfer}};function Zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Pi,Hr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Pi===void 0&&(Pi=Ns("canvas")),Pi.width=e.width,Pi.height=e.height;let n=Pi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Pi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tp=0,Vr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=cn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(eo(i[a].image)):r.push(eo(i[a]))}else r=eo(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function eo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var np=0,Rt=class s extends vn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Xt,i=Xt,r=kt,a=jn,o=jt,l=Zn,c=s.DEFAULT_ANISOTROPY,d=Jt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=cn(),this.name="",this.source=new Vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof d=="string"?this.colorSpace=d:(Ps("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=d===_i?rt:Jt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ln:e.x=e.x-Math.floor(e.x);break;case Xt:e.x=e.x<0?0:1;break;case Ls:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ln:e.y=e.y-Math.floor(e.y);break;case Xt:e.y=e.y<0?0:1;break;case Ls:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ps("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===rt?_i:Tu}set encoding(e){Ps("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===_i?rt:Jt}};Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=mu;Rt.DEFAULT_ANISOTROPY=1;var nt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],d=l[4],u=l[8],f=l[1],h=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(d-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,w=(h+1)/2,L=(p+1)/2,C=(d+f)/4,E=(u+_)/4,V=(g+m)/4;return y>w&&y>L?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=C/n,r=E/n):w>L?w<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(w),n=C/i,r=V/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=E/r,i=V/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-d)*(f-d));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(f-d)/x,this.w=Math.acos((c+h+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Do=class extends vn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Ps("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===_i?rt:Jt),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Rt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Vr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Do{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gr=class extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=mt,this.minFilter=mt,this.wrapR=Xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var No=class extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=mt,this.minFilter=mt,this.wrapR=Xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ht=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],d=n[i+2],u=n[i+3],f=r[a+0],h=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=h,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==f||c!==h||d!==g){let m=1-o,p=l*f+c*h+d*g+u*_,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let L=Math.sqrt(y),C=Math.atan2(L,p*x);m=Math.sin(m*C)/L,o=Math.sin(o*C)/L}let w=o*x;if(l=l*m+f*w,c=c*m+h*w,d=d*m+g*w,u=u*m+_*w,m===1-o){let L=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=L,c*=L,d*=L,u*=L}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],d=n[i+3],u=r[a],f=r[a+1],h=r[a+2],g=r[a+3];return e[t]=o*g+d*u+l*h-c*f,e[t+1]=l*g+d*f+c*u-o*h,e[t+2]=c*g+d*h+o*f-l*u,e[t+3]=d*g-o*u-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(i/2),u=o(r/2),f=l(n/2),h=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*d*u+c*h*g,this._y=c*h*u-f*d*g,this._z=c*d*g+f*h*u,this._w=c*d*u-f*h*g;break;case"YXZ":this._x=f*d*u+c*h*g,this._y=c*h*u-f*d*g,this._z=c*d*g-f*h*u,this._w=c*d*u+f*h*g;break;case"ZXY":this._x=f*d*u-c*h*g,this._y=c*h*u+f*d*g,this._z=c*d*g+f*h*u,this._w=c*d*u-f*h*g;break;case"ZYX":this._x=f*d*u-c*h*g,this._y=c*h*u+f*d*g,this._z=c*d*g-f*h*u,this._w=c*d*u+f*h*g;break;case"YZX":this._x=f*d*u+c*h*g,this._y=c*h*u+f*d*g,this._z=c*d*g-f*h*u,this._w=c*d*u-f*h*g;break;case"XZY":this._x=f*d*u-c*h*g,this._y=c*h*u-f*d*g,this._z=c*d*g+f*h*u,this._w=c*d*u+f*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],f=n+o+u;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(d-l)*h,this._y=(r-c)*h,this._z=(a-i)*h}else if(n>o&&n>u){let h=2*Math.sqrt(1+n-o-u);this._w=(d-l)/h,this._x=.25*h,this._y=(i+a)/h,this._z=(r+c)/h}else if(o>u){let h=2*Math.sqrt(1+o-n-u);this._w=(r-c)/h,this._x=(i+a)/h,this._y=.25*h,this._z=(l+d)/h}else{let h=2*Math.sqrt(1+u-n-o);this._w=(a-i)/h,this._x=(r+c)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+i*c-r*l,this._y=i*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-i*o,this._w=a*d-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-t;return this._w=h*a+t*this._w,this._x=h*n+t*this._x,this._y=h*i+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,o),u=Math.sin((1-t)*d)/c,f=Math.sin(t*d)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),d=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*d,this.y=n+l*d+o*c-r*u,this.z=i+l*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return to.copy(this).projectOnVector(e),this.sub(to)}reflect(e){return this.sub(to.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},to=new P,fh=new Ht,Qt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rn):rn.fromBufferAttribute(r,a),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),or.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)),or.applyMatrix4(e.matrixWorld),this.union(or)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vs),lr.subVectors(this.max,vs),Ii.subVectors(e.a,vs),Li.subVectors(e.b,vs),Di.subVectors(e.c,vs),Hn.subVectors(Li,Ii),Vn.subVectors(Di,Li),li.subVectors(Ii,Di);let t=[0,-Hn.z,Hn.y,0,-Vn.z,Vn.y,0,-li.z,li.y,Hn.z,0,-Hn.x,Vn.z,0,-Vn.x,li.z,0,-li.x,-Hn.y,Hn.x,0,-Vn.y,Vn.x,0,-li.y,li.x,0];return!no(t,Ii,Li,Di,lr)||(t=[1,0,0,0,1,0,0,0,1],!no(t,Ii,Li,Di,lr))?!1:(cr.crossVectors(Hn,Vn),t=[cr.x,cr.y,cr.z],no(t,Ii,Li,Di,lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Mn=[new P,new P,new P,new P,new P,new P,new P,new P],rn=new P,or=new Qt,Ii=new P,Li=new P,Di=new P,Hn=new P,Vn=new P,li=new P,vs=new P,lr=new P,cr=new P,ci=new P;function no(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ci.fromArray(s,r);let o=i.x*Math.abs(ci.x)+i.y*Math.abs(ci.y)+i.z*Math.abs(ci.z),l=e.dot(ci),c=t.dot(ci),d=n.dot(ci);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var ip=new Qt,Ss=new P,io=new P,$t=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ip.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);let t=Ss.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ss,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(io)),this.expandByPoint(Ss.copy(e.center).sub(io))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Tn=new P,so=new P,hr=new P,Gn=new P,ro=new P,ur=new P,ao=new P,Nn=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){so.copy(e).add(t).multiplyScalar(.5),hr.copy(t).sub(e).normalize(),Gn.copy(this.origin).sub(so);let r=e.distanceTo(t)*.5,a=-this.direction.dot(hr),o=Gn.dot(this.direction),l=-Gn.dot(hr),c=Gn.lengthSq(),d=Math.abs(1-a*a),u,f,h,g;if(d>0)if(u=a*l-o,f=a*o-l,g=r*d,u>=0)if(f>=-g)if(f<=g){let _=1/d;u*=_,f*=_,h=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),h=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),h=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),h=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),h=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),h=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),h=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(so).addScaledVector(hr,f),h}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);let n=Tn.dot(this.direction),i=Tn.dot(Tn)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,i,r){ro.subVectors(t,e),ur.subVectors(n,e),ao.crossVectors(ro,ur);let a=this.direction.dot(ao),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gn.subVectors(this.origin,e);let l=o*this.direction.dot(ur.crossVectors(Gn,ur));if(l<0)return null;let c=o*this.direction.dot(ro.cross(Gn));if(c<0||l+c>a)return null;let d=-o*Gn.dot(ao);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class s{constructor(e,t,n,i,r,a,o,l,c,d,u,f,h,g,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,d,u,f,h,g,_,m)}set(e,t,n,i,r,a,o,l,c,d,u,f,h,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=f,p[3]=h,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ni.setFromMatrixColumn(e,0).length(),r=1/Ni.setFromMatrixColumn(e,1).length(),a=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*d,h=a*u,g=o*d,_=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=h+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+h*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*d,h=l*u,g=c*d,_=c*u;t[0]=f+_*o,t[4]=g*o-h,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=h*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*d,h=l*u,g=c*d,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*d,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*d,h=a*u,g=o*d,_=o*u;t[0]=l*d,t[4]=g*c-h,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=h*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,h=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=_-f*u,t[8]=g*u+h,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=h*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*l,h=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=f*u+_,t[5]=a*d,t[9]=h*u-g,t[2]=g*u-h,t[6]=o*d,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sp,e,rp)}lookAt(e,t,n){let i=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),Wn.crossVectors(n,Gt),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),Wn.crossVectors(n,Gt)),Wn.normalize(),dr.crossVectors(Gt,Wn),i[0]=Wn.x,i[4]=dr.x,i[8]=Gt.x,i[1]=Wn.y,i[5]=dr.y,i[9]=Gt.y,i[2]=Wn.z,i[6]=dr.z,i[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],f=n[9],h=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],y=n[7],w=n[11],L=n[15],C=i[0],E=i[4],V=i[8],b=i[12],A=i[1],z=i[5],Z=i[9],q=i[13],I=i[2],U=i[6],W=i[10],K=i[14],$=i[3],X=i[7],te=i[11],se=i[15];return r[0]=a*C+o*A+l*I+c*$,r[4]=a*E+o*z+l*U+c*X,r[8]=a*V+o*Z+l*W+c*te,r[12]=a*b+o*q+l*K+c*se,r[1]=d*C+u*A+f*I+h*$,r[5]=d*E+u*z+f*U+h*X,r[9]=d*V+u*Z+f*W+h*te,r[13]=d*b+u*q+f*K+h*se,r[2]=g*C+_*A+m*I+p*$,r[6]=g*E+_*z+m*U+p*X,r[10]=g*V+_*Z+m*W+p*te,r[14]=g*b+_*q+m*K+p*se,r[3]=x*C+y*A+w*I+L*$,r[7]=x*E+y*z+w*U+L*X,r[11]=x*V+y*Z+w*W+L*te,r[15]=x*b+y*q+w*K+L*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],f=e[10],h=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*o*f+n*c*f+i*o*h-n*l*h)+_*(+t*l*h-t*c*f+r*a*f-i*a*h+i*c*d-r*l*d)+m*(+t*c*u-t*o*h-r*a*u+n*a*h+r*o*d-n*c*d)+p*(-i*o*d-t*l*u+t*o*f+i*a*u-n*a*f+n*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],f=e[10],h=e[11],g=e[12],_=e[13],m=e[14],p=e[15],x=u*m*c-_*f*c+_*l*h-o*m*h-u*l*p+o*f*p,y=g*f*c-d*m*c-g*l*h+a*m*h+d*l*p-a*f*p,w=d*_*c-g*u*c+g*o*h-a*_*h-d*o*p+a*u*p,L=g*u*l-d*_*l-g*o*f+a*_*f+d*o*m-a*u*m,C=t*x+n*y+i*w+r*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/C;return e[0]=x*E,e[1]=(_*f*r-u*m*r-_*i*h+n*m*h+u*i*p-n*f*p)*E,e[2]=(o*m*r-_*l*r+_*i*c-n*m*c-o*i*p+n*l*p)*E,e[3]=(u*l*r-o*f*r-u*i*c+n*f*c+o*i*h-n*l*h)*E,e[4]=y*E,e[5]=(d*m*r-g*f*r+g*i*h-t*m*h-d*i*p+t*f*p)*E,e[6]=(g*l*r-a*m*r-g*i*c+t*m*c+a*i*p-t*l*p)*E,e[7]=(a*f*r-d*l*r+d*i*c-t*f*c-a*i*h+t*l*h)*E,e[8]=w*E,e[9]=(g*u*r-d*_*r-g*n*h+t*_*h+d*n*p-t*u*p)*E,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*p+t*o*p)*E,e[11]=(d*o*r-a*u*r-d*n*c+t*u*c+a*n*h-t*o*h)*E,e[12]=L*E,e[13]=(d*_*i-g*u*i+g*n*f-t*_*f-d*n*m+t*u*m)*E,e[14]=(g*o*i-a*_*i-g*n*l+t*_*l+a*n*m-t*o*m)*E,e[15]=(a*u*i-d*o*i+d*n*l-t*u*l-a*n*f+t*o*f)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,d*o+n,d*l-i*a,0,c*l-i*o,d*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,u=o+o,f=r*c,h=r*d,g=r*u,_=a*d,m=a*u,p=o*u,x=l*c,y=l*d,w=l*u,L=n.x,C=n.y,E=n.z;return i[0]=(1-(_+p))*L,i[1]=(h+w)*L,i[2]=(g-y)*L,i[3]=0,i[4]=(h-w)*C,i[5]=(1-(f+p))*C,i[6]=(m+x)*C,i[7]=0,i[8]=(g+y)*E,i[9]=(m-x)*E,i[10]=(1-(f+_))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ni.set(i[0],i[1],i[2]).length(),a=Ni.set(i[4],i[5],i[6]).length(),o=Ni.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],an.copy(this);let c=1/r,d=1/a,u=1/o;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=d,an.elements[5]*=d,an.elements[6]*=d,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,t.setFromRotationMatrix(an),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=In){let l=this.elements,c=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),h,g;if(o===In)h=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Fr)h=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=In){let l=this.elements,c=1/(t-e),d=1/(n-i),u=1/(a-r),f=(t+e)*c,h=(n+i)*d,g,_;if(o===In)g=(a+r)*u,_=-2*u;else if(o===Fr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ni=new P,an=new Xe,sp=new P(0,0,0),rp=new P(1,1,1),Wn=new P,dr=new P,Gt=new P,ph=new Xe,mh=new Ht,Wr=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],d=i[9],u=i[2],f=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ph,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mh.setFromEuler(this),this.setFromQuaternion(mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wr.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ap=0,gh=new P,Ui=new Ht,wn=new Xe,fr=new P,bs=new P,op=new P,lp=new Ht,_h=new P(1,0,0),yh=new P(0,1,0),xh=new P(0,0,1),cp={type:"added"},hp={type:"removed"},ct=class s extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new Wr,n=new Ht,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new We}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(_h,e)}rotateY(e){return this.rotateOnAxis(yh,e)}rotateZ(e){return this.rotateOnAxis(xh,e)}translateOnAxis(e,t){return gh.copy(e).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_h,e)}translateY(e){return this.translateOnAxis(yh,e)}translateZ(e){return this.translateOnAxis(xh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fr.copy(e):fr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(bs,fr,this.up):wn.lookAt(fr,bs,this.up),this.quaternion.setFromRotationMatrix(wn),i&&(wn.extractRotation(i.matrixWorld),Ui.setFromRotationMatrix(wn),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(cp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,lp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),f=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ct.DEFAULT_UP=new P(0,1,0);ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=new P,An=new P,oo=new P,En=new P,Oi=new P,ki=new P,vh=new P,lo=new P,co=new P,ho=new P,pr=!1,$i=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),on.subVectors(e,t),i.cross(on);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){on.subVectors(i,t),An.subVectors(n,t),oo.subVectors(e,t);let a=on.dot(on),o=on.dot(An),l=on.dot(oo),c=An.dot(An),d=An.dot(oo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,h=(c*l-o*d)*f,g=(a*d-o*l)*f;return r.set(1-h-g,g,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getUV(e,t,n,i,r,a,o,l){return pr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),pr=!0),this.getInterpolation(e,t,n,i,r,a,o,l)}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,En.x),l.addScaledVector(a,En.y),l.addScaledVector(o,En.z),l)}static isFrontFacing(e,t,n,i){return on.subVectors(n,t),An.subVectors(e,t),on.cross(An).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),An.subVectors(this.a,this.b),on.cross(An).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return pr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),pr=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Oi.subVectors(i,n),ki.subVectors(r,n),lo.subVectors(e,n);let l=Oi.dot(lo),c=ki.dot(lo);if(l<=0&&c<=0)return t.copy(n);co.subVectors(e,i);let d=Oi.dot(co),u=ki.dot(co);if(d>=0&&u<=d)return t.copy(i);let f=l*u-d*c;if(f<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(Oi,a);ho.subVectors(e,r);let h=Oi.dot(ho),g=ki.dot(ho);if(g>=0&&h<=g)return t.copy(r);let _=h*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ki,o);let m=d*g-h*u;if(m<=0&&u-d>=0&&h-g>=0)return vh.subVectors(r,i),o=(u-d)/(u-d+(h-g)),t.copy(i).addScaledVector(vh,o);let p=1/(m+_+f);return a=_*p,o=f*p,t.copy(n).addScaledVector(Oi,a).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},mr={h:0,s:0,l:0};function uo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=dl(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=uo(a,r,e+1/3),this.g=uo(a,r,e),this.b=uo(a,r,e-1/3)}return et.toWorkingColorSpace(this,i),this}setStyle(e,t=rt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rt){let n=Ru[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Qa(e.r),this.g=Qa(e.g),this.b=Qa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rt){return et.fromWorkingColorSpace(It.copy(this),e),Math.round(Et(It.r*255,0,255))*65536+Math.round(Et(It.g*255,0,255))*256+Math.round(Et(It.b*255,0,255))}getHexString(e=rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(It.copy(this),t);let n=It.r,i=It.g,r=It.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=rt){et.fromWorkingColorSpace(It.copy(this),e);let t=It.r,n=It.g,i=It.b;return e!==rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(mr);let n=Cs(Xn.h,mr.h,t),i=Cs(Xn.s,mr.s,t),r=Cs(Xn.l,mr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},It=new Pe;Pe.NAMES=Ru;var up=0,Yt=class extends vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=cn(),this.name="",this.type="Material",this.blending=Ki,this.side=xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=Eo,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ao&&(n.blendSrc=this.blendSrc),this.blendDst!==Eo&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zt=class extends Yt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ft=new P,gr=new we,_t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Po,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXY(t,gr.x,gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_n(t,this.array)),t}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_n(t,this.array)),t}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_n(t,this.array)),t}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Po&&(e.usage=this.usage),e}};var Xr=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $r=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ft=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}};var dp=0,Zt=new Xe,fo=new ct,Bi=new P,Wt=new Qt,Ms=new Qt,Tt=new P,qt=class s extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=cn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eu(e)?$r:Xr)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,n){return Zt.makeTranslation(e,t,n),this.applyMatrix4(Zt),this}scale(e,t,n){return Zt.makeScale(e,t,n),this.applyMatrix4(Zt),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ft(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Wt.setFromBufferAttribute(r),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors(Wt.min,Ms.min),Wt.expandByPoint(Tt),Tt.addVectors(Wt.max,Ms.max),Wt.expandByPoint(Tt)):(Wt.expandByPoint(Ms.min),Wt.expandByPoint(Ms.max))}Wt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Tt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Tt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Tt.fromBufferAttribute(o,c),l&&(Bi.fromBufferAttribute(e,c),Tt.add(Bi)),i=Math.max(i,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,r=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],d=[];for(let A=0;A<o;A++)c[A]=new P,d[A]=new P;let u=new P,f=new P,h=new P,g=new we,_=new we,m=new we,p=new P,x=new P;function y(A,z,Z){u.fromArray(i,A*3),f.fromArray(i,z*3),h.fromArray(i,Z*3),g.fromArray(a,A*2),_.fromArray(a,z*2),m.fromArray(a,Z*2),f.sub(u),h.sub(u),_.sub(g),m.sub(g);let q=1/(_.x*m.y-m.x*_.y);isFinite(q)&&(p.copy(f).multiplyScalar(m.y).addScaledVector(h,-_.y).multiplyScalar(q),x.copy(h).multiplyScalar(_.x).addScaledVector(f,-m.x).multiplyScalar(q),c[A].add(p),c[z].add(p),c[Z].add(p),d[A].add(x),d[z].add(x),d[Z].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:n.length}]);for(let A=0,z=w.length;A<z;++A){let Z=w[A],q=Z.start,I=Z.count;for(let U=q,W=q+I;U<W;U+=3)y(n[U+0],n[U+1],n[U+2])}let L=new P,C=new P,E=new P,V=new P;function b(A){E.fromArray(r,A*3),V.copy(E);let z=c[A];L.copy(z),L.sub(E.multiplyScalar(E.dot(z))).normalize(),C.crossVectors(V,z);let q=C.dot(d[A])<0?-1:1;l[A*4]=L.x,l[A*4+1]=L.y,l[A*4+2]=L.z,l[A*4+3]=q}for(let A=0,z=w.length;A<z;++A){let Z=w[A],q=Z.start,I=Z.count;for(let U=q,W=q+I;U<W;U+=3)b(n[U+0]),b(n[U+1]),b(n[U+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,d=new P,u=new P;if(e)for(let f=0,h=e.count;f<h;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(i,r),d.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),u.subVectors(i,r),d.cross(u),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,u=o.normalized,f=new c.constructor(l.length*d),h=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?h=l[_]*o.data.stride+o.offset:h=l[_]*d;for(let p=0;p<d;p++)f[g++]=c[h++]}return new _t(f,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){let f=c[d],h=e(f,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,f=c.length;u<f;u++){let h=c[u];d.push(h.toJSON(e.data))}d.length>0&&(i[l]=d,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let d=i[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],u=r[c];for(let f=0,h=u.length;f<h;f++)d.push(u[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sh=new Xe,hi=new Nn,_r=new $t,bh=new P,Fi=new P,zi=new P,Hi=new P,po=new P,yr=new P,xr=new we,vr=new we,Sr=new we,Mh=new P,Th=new P,wh=new P,br=new P,Mr=new P,Ze=class extends ct{constructor(e=new qt,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],u=r[l];d!==0&&(po.fromBufferAttribute(u,e),a?yr.addScaledVector(po,d):yr.addScaledVector(po.sub(t),d))}t.add(yr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(r),hi.copy(e.ray).recast(e.near),!(_r.containsPoint(hi.origin)===!1&&(hi.intersectSphere(_r,bh)===null||hi.origin.distanceToSquared(bh)>(e.far-e.near)**2))&&(Sh.copy(r).invert(),hi.copy(e.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,f=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,h.start),y=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let w=x,L=y;w<L;w+=3){let C=o.getX(w),E=o.getX(w+1),V=o.getX(w+2);i=Tr(this,p,e,n,c,d,u,C,E,V),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){let x=o.getX(m),y=o.getX(m+1),w=o.getX(m+2);i=Tr(this,a,e,n,c,d,u,x,y,w),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,h.start),y=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let w=x,L=y;w<L;w+=3){let C=w,E=w+1,V=w+2;i=Tr(this,p,e,n,c,d,u,C,E,V),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){let x=m,y=m+1,w=m+2;i=Tr(this,a,e,n,c,d,u,x,y,w),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function fp(s,e,t,n,i,r,a,o){let l;if(e.side===wt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===xn,o),l===null)return null;Mr.copy(o),Mr.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Mr);return c<t.near||c>t.far?null:{distance:c,point:Mr.clone(),object:s}}function Tr(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Fi),s.getVertexPosition(l,zi),s.getVertexPosition(c,Hi);let d=fp(s,e,t,n,Fi,zi,Hi,br);if(d){i&&(xr.fromBufferAttribute(i,o),vr.fromBufferAttribute(i,l),Sr.fromBufferAttribute(i,c),d.uv=$i.getInterpolation(br,Fi,zi,Hi,xr,vr,Sr,new we)),r&&(xr.fromBufferAttribute(r,o),vr.fromBufferAttribute(r,l),Sr.fromBufferAttribute(r,c),d.uv1=$i.getInterpolation(br,Fi,zi,Hi,xr,vr,Sr,new we),d.uv2=d.uv1),a&&(Mh.fromBufferAttribute(a,o),Th.fromBufferAttribute(a,l),wh.fromBufferAttribute(a,c),d.normal=$i.getInterpolation(br,Fi,zi,Hi,Mh,Th,wh,new P),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};$i.getNormal(Fi,zi,Hi,u.normal),d.face=u}return d}var Un=class s extends qt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],u=[],f=0,h=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(u,2));function g(_,m,p,x,y,w,L,C,E,V,b){let A=w/E,z=L/V,Z=w/2,q=L/2,I=C/2,U=E+1,W=V+1,K=0,$=0,X=new P;for(let te=0;te<W;te++){let se=te*z-q;for(let fe=0;fe<U;fe++){let G=fe*A-Z;X[_]=G*x,X[m]=se*y,X[p]=I,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[p]=C>0?1:-1,d.push(X.x,X.y,X.z),u.push(fe/E),u.push(1-te/V),K+=1}}for(let te=0;te<V;te++)for(let se=0;se<E;se++){let fe=f+se+U*te,G=f+se+U*(te+1),J=f+(se+1)+U*(te+1),de=f+(se+1)+U*te;l.push(fe,G,de),l.push(G,J,de),$+=6}o.addGroup(h,$,b),h+=$,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function is(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ot(s){let e={};for(let t=0;t<s.length;t++){let n=is(s[t]);for(let i in n)e[i]=n[i]}return e}function pp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Cu(s){return s.getRenderTarget()===null?s.outputColorSpace:et.workingColorSpace}var fl={clone:is,merge:Ot},mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Yt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Yr=class extends ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=In}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gt=class extends Yr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ns*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vi=-90,Gi=1,Uo=class extends ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new gt(Vi,Gi,e,t);i.layers=this.layers,this.add(i);let r=new gt(Vi,Gi,e,t);r.layers=this.layers,this.add(r);let a=new gt(Vi,Gi,e,t);a.layers=this.layers,this.add(a);let o=new gt(Vi,Gi,e,t);o.layers=this.layers,this.add(o);let l=new gt(Vi,Gi,e,t);l.layers=this.layers,this.add(l);let c=new gt(Vi,Gi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,d),e.setRenderTarget(u,f,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qr=class extends Rt{constructor(e,t,n,i,r,a,o,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:Ji,super(e,t,n,i,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oo=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Ps("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===_i?rt:Jt),this.texture=new qr(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Un(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wt,blending:qn});r.uniforms.tEquirect.value=t;let a=new Ze(i,r),o=t.minFilter;return t.minFilter===jn&&(t.minFilter=kt),new Uo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},mo=new P,_p=new P,yp=new We,ln=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=mo.subVectors(n,t).cross(_p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(mo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yp.getNormalMatrix(e),i=this.coplanarPoint(mo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ui=new $t,wr=new P,Os=class{constructor(e=new ln,t=new ln,n=new ln,i=new ln,r=new ln,a=new ln){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],d=i[5],u=i[6],f=i[7],h=i[8],g=i[9],_=i[10],m=i[11],p=i[12],x=i[13],y=i[14],w=i[15];if(n[0].setComponents(l-r,f-c,m-h,w-p).normalize(),n[1].setComponents(l+r,f+c,m+h,w+p).normalize(),n[2].setComponents(l+a,f+d,m+g,w+x).normalize(),n[3].setComponents(l-a,f-d,m-g,w-x).normalize(),n[4].setComponents(l-o,f-u,m-_,w-y).normalize(),t===In)n[5].setComponents(l+o,f+u,m+_,w+y).normalize();else if(t===Fr)n[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(wr.x=i.normal.x>0?e.max.x:e.min.x,wr.y=i.normal.y>0?e.max.y:e.min.y,wr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(wr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Pu(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function xp(s,e){let t=e.isWebGL2,n=new WeakMap;function i(c,d){let u=c.array,f=c.usage,h=u.byteLength,g=s.createBuffer();s.bindBuffer(d,g),s.bufferData(d,u,f),c.onUploadCallback();let _;if(u instanceof Float32Array)_=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=s.SHORT;else if(u instanceof Uint32Array)_=s.UNSIGNED_INT;else if(u instanceof Int32Array)_=s.INT;else if(u instanceof Int8Array)_=s.BYTE;else if(u instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function r(c,d,u){let f=d.array,h=d._updateRange,g=d.updateRanges;if(s.bindBuffer(u,c),h.count===-1&&g.length===0&&s.bufferSubData(u,0,f),g.length!==0){for(let _=0,m=g.length;_<m;_++){let p=g[_];t?s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}d.clearUpdateRanges()}h.count!==-1&&(t?s.bufferSubData(u,h.offset*f.BYTES_PER_ELEMENT,f,h.offset,h.count):s.bufferSubData(u,h.offset*f.BYTES_PER_ELEMENT,f.subarray(h.offset,h.offset+h.count)),h.count=-1),d.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let d=n.get(c);d&&(s.deleteBuffer(d.buffer),n.delete(c))}function l(c,d){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,d));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,d),u.version=c.version}}return{get:a,remove:o,update:l}}var ss=class s extends qt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,d=l+1,u=e/o,f=t/l,h=[],g=[],_=[],m=[];for(let p=0;p<d;p++){let x=p*f-a;for(let y=0;y<c;y++){let w=y*u-r;g.push(w,-x,0),_.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let y=x+c*p,w=x+c*(p+1),L=x+1+c*(p+1),C=x+1+c*p;h.push(y,w,C),h.push(w,L,C)}this.setIndex(h),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sp=`#ifdef USE_ALPHAHASH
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
#endif`,bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ap=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rp=`#ifdef USE_BATCHING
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
#endif`,Cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dp=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Gp=`#define PI 3.141592653589793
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
} // validated`,Wp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xp=`vec3 transformedNormal = objectNormal;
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
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",jp=`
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
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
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
}`,lm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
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
#endif`,xm=`struct PhysicalMaterial {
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
}`,vm=`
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Am=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pm=`#if defined( USE_POINTS_UV )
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
#endif`,Im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nm=`#ifdef USE_MORPHNORMALS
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
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Om=`#ifdef USE_MORPHTARGETS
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
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vm=`#ifdef USE_NORMALMAP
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
#endif`,Gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sg=`float getShadowMask() {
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
}`,rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vg=`uniform sampler2D t2D;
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`#include <common>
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
}`,Ag=`#if DEPTH_PACKING == 3200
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
}`,Eg=`#define DISTANCE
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
}`,Rg=`#define DISTANCE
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`uniform float scale;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Ug=`#define LAMBERT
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
}`,Og=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,Bg=`#define MATCAP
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
}`,Fg=`#define NORMAL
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
}`,zg=`#define NORMAL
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
}`,Hg=`#define PHONG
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
}`,Vg=`#define PHONG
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
}`,Gg=`#define STANDARD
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define TOON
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
}`,$g=`#define TOON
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
}`,Yg=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Zg=`uniform vec3 color;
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
}`,jg=`uniform float rotation;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:vp,alphahash_pars_fragment:Sp,alphamap_fragment:bp,alphamap_pars_fragment:Mp,alphatest_fragment:Tp,alphatest_pars_fragment:wp,aomap_fragment:Ap,aomap_pars_fragment:Ep,batching_pars_vertex:Rp,batching_vertex:Cp,begin_vertex:Pp,beginnormal_vertex:Ip,bsdfs:Lp,iridescence_fragment:Dp,bumpmap_pars_fragment:Np,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Op,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Bp,color_fragment:Fp,color_pars_fragment:zp,color_pars_vertex:Hp,color_vertex:Vp,common:Gp,cube_uv_reflection_fragment:Wp,defaultnormal_vertex:Xp,displacementmap_pars_vertex:$p,displacementmap_vertex:Yp,emissivemap_fragment:qp,emissivemap_pars_fragment:Kp,colorspace_fragment:Zp,colorspace_pars_fragment:jp,envmap_fragment:Jp,envmap_common_pars_fragment:Qp,envmap_pars_fragment:em,envmap_pars_vertex:tm,envmap_physical_pars_fragment:fm,envmap_vertex:nm,fog_vertex:im,fog_pars_vertex:sm,fog_fragment:rm,fog_pars_fragment:am,gradientmap_pars_fragment:om,lightmap_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:dm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:_m,lights_physical_fragment:ym,lights_physical_pars_fragment:xm,lights_fragment_begin:vm,lights_fragment_maps:Sm,lights_fragment_end:bm,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:wm,logdepthbuf_vertex:Am,map_fragment:Em,map_pars_fragment:Rm,map_particle_fragment:Cm,map_particle_pars_fragment:Pm,metalnessmap_fragment:Im,metalnessmap_pars_fragment:Lm,morphcolor_vertex:Dm,morphnormal_vertex:Nm,morphtarget_pars_vertex:Um,morphtarget_vertex:Om,normal_fragment_begin:km,normal_fragment_maps:Bm,normal_pars_fragment:Fm,normal_pars_vertex:zm,normal_vertex:Hm,normalmap_pars_fragment:Vm,clearcoat_normal_fragment_begin:Gm,clearcoat_normal_fragment_maps:Wm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:$m,opaque_fragment:Ym,packing:qm,premultiplied_alpha_fragment:Km,project_vertex:Zm,dithering_fragment:jm,dithering_pars_fragment:Jm,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:eg,shadowmap_pars_fragment:tg,shadowmap_pars_vertex:ng,shadowmap_vertex:ig,shadowmask_pars_fragment:sg,skinbase_vertex:rg,skinning_pars_vertex:ag,skinning_vertex:og,skinnormal_vertex:lg,specularmap_fragment:cg,specularmap_pars_fragment:hg,tonemapping_fragment:ug,tonemapping_pars_fragment:dg,transmission_fragment:fg,transmission_pars_fragment:pg,uv_pars_fragment:mg,uv_pars_vertex:gg,uv_vertex:_g,worldpos_vertex:yg,background_vert:xg,background_frag:vg,backgroundCube_vert:Sg,backgroundCube_frag:bg,cube_vert:Mg,cube_frag:Tg,depth_vert:wg,depth_frag:Ag,distanceRGBA_vert:Eg,distanceRGBA_frag:Rg,equirect_vert:Cg,equirect_frag:Pg,linedashed_vert:Ig,linedashed_frag:Lg,meshbasic_vert:Dg,meshbasic_frag:Ng,meshlambert_vert:Ug,meshlambert_frag:Og,meshmatcap_vert:kg,meshmatcap_frag:Bg,meshnormal_vert:Fg,meshnormal_frag:zg,meshphong_vert:Hg,meshphong_frag:Vg,meshphysical_vert:Gg,meshphysical_frag:Wg,meshtoon_vert:Xg,meshtoon_frag:$g,points_vert:Yg,points_frag:qg,shadow_vert:Kg,shadow_frag:Zg,sprite_vert:jg,sprite_frag:Jg},he={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},gn={basic:{uniforms:Ot([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Ot([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Ot([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Ot([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Ot([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Ot([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Ot([he.points,he.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Ot([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Ot([he.common,he.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Ot([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Ot([he.sprite,he.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Ot([he.common,he.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Ot([he.lights,he.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};gn.physical={uniforms:Ot([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var Ar={r:0,b:0,g:0};function Qg(s,e,t,n,i,r,a){let o=new Pe(0),l=r===!0?0:1,c,d,u=null,f=0,h=null;function g(m,p){let x=!1,y=p.isScene===!0?p.background:null;y&&y.isTexture&&(y=(p.backgroundBlurriness>0?t:e).get(y)),y===null?_(o,l):y&&y.isColor&&(_(y,1),x=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),y&&(y.isCubeTexture||y.mapping===pa)?(d===void 0&&(d=new Ze(new Un(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:is(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,d.material.toneMapped=et.getTransfer(y.colorSpace)!==ot,(u!==y||f!==y.version||h!==s.toneMapping)&&(d.material.needsUpdate=!0,u=y,f=y.version,h=s.toneMapping),d.layers.enableAll(),m.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ze(new ss(2,2),new hn({name:"BackgroundMaterial",uniforms:is(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=et.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,h=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,p){m.getRGB(Ar,Cu(s)),n.buffers.color.setClear(Ar.r,Ar.g,Ar.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),l=p,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(o,l)},render:g}}function e0(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=m(null),c=l,d=!1;function u(I,U,W,K,$){let X=!1;if(a){let te=_(K,W,U);c!==te&&(c=te,h(c.object)),X=p(I,K,W,$),X&&x(I,K,W,$)}else{let te=U.wireframe===!0;(c.geometry!==K.id||c.program!==W.id||c.wireframe!==te)&&(c.geometry=K.id,c.program=W.id,c.wireframe=te,X=!0)}$!==null&&t.update($,s.ELEMENT_ARRAY_BUFFER),(X||d)&&(d=!1,V(I,U,W,K),$!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function h(I){return n.isWebGL2?s.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?s.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function _(I,U,W){let K=W.wireframe===!0,$=o[I.id];$===void 0&&($={},o[I.id]=$);let X=$[U.id];X===void 0&&(X={},$[U.id]=X);let te=X[K];return te===void 0&&(te=m(f()),X[K]=te),te}function m(I){let U=[],W=[],K=[];for(let $=0;$<i;$++)U[$]=0,W[$]=0,K[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:W,attributeDivisors:K,object:I,attributes:{},index:null}}function p(I,U,W,K){let $=c.attributes,X=U.attributes,te=0,se=W.getAttributes();for(let fe in se)if(se[fe].location>=0){let J=$[fe],de=X[fe];if(de===void 0&&(fe==="instanceMatrix"&&I.instanceMatrix&&(de=I.instanceMatrix),fe==="instanceColor"&&I.instanceColor&&(de=I.instanceColor)),J===void 0||J.attribute!==de||de&&J.data!==de.data)return!0;te++}return c.attributesNum!==te||c.index!==K}function x(I,U,W,K){let $={},X=U.attributes,te=0,se=W.getAttributes();for(let fe in se)if(se[fe].location>=0){let J=X[fe];J===void 0&&(fe==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),fe==="instanceColor"&&I.instanceColor&&(J=I.instanceColor));let de={};de.attribute=J,J&&J.data&&(de.data=J.data),$[fe]=de,te++}c.attributes=$,c.attributesNum=te,c.index=K}function y(){let I=c.newAttributes;for(let U=0,W=I.length;U<W;U++)I[U]=0}function w(I){L(I,0)}function L(I,U){let W=c.newAttributes,K=c.enabledAttributes,$=c.attributeDivisors;W[I]=1,K[I]===0&&(s.enableVertexAttribArray(I),K[I]=1),$[I]!==U&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,U),$[I]=U)}function C(){let I=c.newAttributes,U=c.enabledAttributes;for(let W=0,K=U.length;W<K;W++)U[W]!==I[W]&&(s.disableVertexAttribArray(W),U[W]=0)}function E(I,U,W,K,$,X,te){te===!0?s.vertexAttribIPointer(I,U,W,$,X):s.vertexAttribPointer(I,U,W,K,$,X)}function V(I,U,W,K){if(n.isWebGL2===!1&&(I.isInstancedMesh||K.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let $=K.attributes,X=W.getAttributes(),te=U.defaultAttributeValues;for(let se in X){let fe=X[se];if(fe.location>=0){let G=$[se];if(G===void 0&&(se==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),se==="instanceColor"&&I.instanceColor&&(G=I.instanceColor)),G!==void 0){let J=G.normalized,de=G.itemSize,Se=t.get(G);if(Se===void 0)continue;let xe=Se.buffer,De=Se.type,Ne=Se.bytesPerElement,Ee=n.isWebGL2===!0&&(De===s.INT||De===s.UNSIGNED_INT||G.gpuType===gu);if(G.isInterleavedBufferAttribute){let Ye=G.data,O=Ye.stride,St=G.offset;if(Ye.isInstancedInterleavedBuffer){for(let Te=0;Te<fe.locationSize;Te++)L(fe.location+Te,Ye.meshPerAttribute);I.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Ye.meshPerAttribute*Ye.count)}else for(let Te=0;Te<fe.locationSize;Te++)w(fe.location+Te);s.bindBuffer(s.ARRAY_BUFFER,xe);for(let Te=0;Te<fe.locationSize;Te++)E(fe.location+Te,de/fe.locationSize,De,J,O*Ne,(St+de/fe.locationSize*Te)*Ne,Ee)}else{if(G.isInstancedBufferAttribute){for(let Ye=0;Ye<fe.locationSize;Ye++)L(fe.location+Ye,G.meshPerAttribute);I.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Ye=0;Ye<fe.locationSize;Ye++)w(fe.location+Ye);s.bindBuffer(s.ARRAY_BUFFER,xe);for(let Ye=0;Ye<fe.locationSize;Ye++)E(fe.location+Ye,de/fe.locationSize,De,J,de*Ne,de/fe.locationSize*Ye*Ne,Ee)}}else if(te!==void 0){let J=te[se];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(fe.location,J);break;case 3:s.vertexAttrib3fv(fe.location,J);break;case 4:s.vertexAttrib4fv(fe.location,J);break;default:s.vertexAttrib1fv(fe.location,J)}}}}C()}function b(){Z();for(let I in o){let U=o[I];for(let W in U){let K=U[W];for(let $ in K)g(K[$].object),delete K[$];delete U[W]}delete o[I]}}function A(I){if(o[I.id]===void 0)return;let U=o[I.id];for(let W in U){let K=U[W];for(let $ in K)g(K[$].object),delete K[$];delete U[W]}delete o[I.id]}function z(I){for(let U in o){let W=o[U];if(W[I.id]===void 0)continue;let K=W[I.id];for(let $ in K)g(K[$].object),delete K[$];delete W[I.id]}}function Z(){q(),d=!0,c!==l&&(c=l,h(c.object))}function q(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:Z,resetDefaultState:q,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfProgram:z,initAttributes:y,enableAttribute:w,disableUnusedAttributes:C}}function t0(s,e,t,n){let i=n.isWebGL2,r;function a(d){r=d}function o(d,u){s.drawArrays(r,d,u),t.update(u,r,1)}function l(d,u,f){if(f===0)return;let h,g;if(i)h=s,g="drawArraysInstanced";else if(h=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",h===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}h[g](r,d,u,f),t.update(u,r,f)}function c(d,u,f){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<f;g++)this.render(d[g],u[g]);else{h.multiDrawArraysWEBGL(r,d,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function n0(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),d=t.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,w=a||e.has("OES_texture_float"),L=y&&w,C=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:d,maxTextures:u,maxVertexTextures:f,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:x,vertexTextures:y,floatFragmentTextures:w,floatVertexTextures:L,maxSamples:C}}function i0(s){let e=this,t=null,n=0,i=!1,r=!1,a=new ln,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let h=u.length!==0||f||n!==0||i;return i=f,n=u.length,h},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=d(u,f,0)},this.setState=function(u,f,h){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?d(null):c();else{let x=r?0:n,y=x*4,w=p.clippingState||null;l.value=w,w=d(g,f,y,h);for(let L=0;L!==y;++L)w[L]=t[L];p.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,f,h,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=h+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,w=h;y!==_;++y,w+=4)a.copy(u[y]).applyMatrix4(x,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function s0(s){let e=new WeakMap;function t(a,o){return o===Ro?a.mapping=Ji:o===Co&&(a.mapping=Qi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ro||o===Co)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Oo(l.height/2);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var rs=class extends Yr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yi=4,Ah=[.125,.215,.35,.446,.526,.582],pi=20,go=new rs,Eh=new Pe,_o=null,yo=0,xo=0,di=(1+Math.sqrt(5))/2,Wi=1/di,Rh=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,di,Wi),new P(0,di,-Wi),new P(Wi,0,di),new P(-Wi,0,di),new P(di,Wi,0),new P(-di,Wi,0)],as=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){_o=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_o,yo,xo),e.scissorTest=!1,Er(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ji||e.mapping===Qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_o=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:Ds,format:jt,colorSpace:yt,depthBuffer:!1},i=Ch(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ch(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r0(r)),this._blurMaterial=a0(r,e,t)}return i}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,go)}_sceneToCubeUV(e,t,n,i){let o=new gt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Eh),d.toneMapping=Kn,d.autoClear=!1;let h=new zt({name:"PMREM.Background",side:wt,depthWrite:!1,depthTest:!1}),g=new Ze(new Un,h),_=!1,m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,_=!0):(h.color.copy(Eh),_=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let y=this._cubeSize;Er(i,x*y,p>2?y:0,y,y),d.setRenderTarget(i),_&&d.render(g,o),d.render(e,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ji||e.mapping===Qi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ph());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Er(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,go)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Rh[(i-1)%Rh.length];this._blur(e,i-1,i,r,a)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new Ze(this._lodPlanes[i],c),f=c.uniforms,h=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*pi-1),_=r/g,m=isFinite(r)?1+Math.floor(d*_):pi;m>pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pi}`);let p=[],x=0;for(let E=0;E<pi;++E){let V=E/_,b=Math.exp(-V*V/2);p.push(b),E===0?x+=b:E<m&&(x+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let w=this._sizeLods[i],L=3*w*(i>y-Yi?i-y+Yi:0),C=4*(this._cubeSize-w);Er(t,L,C,3*w,2*w),l.setRenderTarget(t),l.render(u,go)}};function r0(s){let e=[],t=[],n=[],i=s,r=s-Yi+1+Ah.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>s-Yi?l=Ah[a-s+Yi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),d=-c,u=1+c,f=[d,d,u,d,u,u,d,d,u,u,d,u],h=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*h),y=new Float32Array(m*g*h),w=new Float32Array(p*g*h);for(let C=0;C<h;C++){let E=C%3*2/3-1,V=C>2?0:-1,b=[E,V,0,E+2/3,V,0,E+2/3,V+1,0,E,V,0,E+2/3,V+1,0,E,V+1,0];x.set(b,_*g*C),y.set(f,m*g*C);let A=[C,C,C,C,C,C];w.set(A,p*g*C)}let L=new qt;L.setAttribute("position",new _t(x,_)),L.setAttribute("uv",new _t(y,m)),L.setAttribute("faceIndex",new _t(w,p)),e.push(L),i>Yi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ch(s,e,t){let n=new Dn(s,e,t);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Er(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function a0(s,e,t){let n=new Float32Array(pi),i=new P(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:pl(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Ph(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pl(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Ih(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function pl(){return`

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
	`}function o0(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ro||l===Co,d=l===Ji||l===Qi;if(c||d)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new as(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||d&&u&&i(u)){t===null&&(t=new as(s));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function i(o){let l=0,c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function l0(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function c0(s,e,t,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}f.removeEventListener("dispose",a),delete i[f.id];let h=r.get(f);h&&(e.remove(h),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],s.ARRAY_BUFFER);let h=u.morphAttributes;for(let g in h){let _=h[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],s.ARRAY_BUFFER)}}function c(u){let f=[],h=u.index,g=u.attributes.position,_=0;if(h!==null){let x=h.array;_=h.version;for(let y=0,w=x.length;y<w;y+=3){let L=x[y+0],C=x[y+1],E=x[y+2];f.push(L,C,C,E,E,L)}}else if(g!==void 0){let x=g.array;_=g.version;for(let y=0,w=x.length/3-1;y<w;y+=3){let L=y+0,C=y+1,E=y+2;f.push(L,C,C,E,E,L)}}else return;let m=new(Eu(f)?$r:Xr)(f,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function d(u){let f=r.get(u);if(f){let h=u.index;h!==null&&f.version<h.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function h0(s,e,t,n){let i=n.isWebGL2,r;function a(h){r=h}let o,l;function c(h){o=h.type,l=h.bytesPerElement}function d(h,g){s.drawElements(r,g,o,h*l),t.update(g,r,1)}function u(h,g,_){if(_===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,o,h*l,_),t.update(g,r,_)}function f(h,g,_){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(h[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,o,h,0,_);let p=0;for(let x=0;x<_;x++)p+=g[x];t.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=d,this.renderInstances=u,this.renderMultiDraw=f}function u0(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function d0(s,e){return s[0]-e[0]}function f0(s,e){return Math.abs(e[1])-Math.abs(s[1])}function p0(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,a=new nt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,d,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let h=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=h!==void 0?h.length:0,_=r.get(d);if(_===void 0||_.count!==g){let I=function(){Z.dispose(),r.delete(d),d.removeEventListener("dispose",I)};_!==void 0&&_.texture.dispose();let x=d.morphAttributes.position!==void 0,y=d.morphAttributes.normal!==void 0,w=d.morphAttributes.color!==void 0,L=d.morphAttributes.position||[],C=d.morphAttributes.normal||[],E=d.morphAttributes.color||[],V=0;x===!0&&(V=1),y===!0&&(V=2),w===!0&&(V=3);let b=d.attributes.position.count*V,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let z=new Float32Array(b*A*4*g),Z=new Gr(z,b,A,g);Z.type=Pn,Z.needsUpdate=!0;let q=V*4;for(let U=0;U<g;U++){let W=L[U],K=C[U],$=E[U],X=b*A*4*U;for(let te=0;te<W.count;te++){let se=te*q;x===!0&&(a.fromBufferAttribute(W,te),z[X+se+0]=a.x,z[X+se+1]=a.y,z[X+se+2]=a.z,z[X+se+3]=0),y===!0&&(a.fromBufferAttribute(K,te),z[X+se+4]=a.x,z[X+se+5]=a.y,z[X+se+6]=a.z,z[X+se+7]=0),w===!0&&(a.fromBufferAttribute($,te),z[X+se+8]=a.x,z[X+se+9]=a.y,z[X+se+10]=a.z,z[X+se+11]=$.itemSize===4?a.w:1)}}_={count:g,texture:Z,size:new we(b,A)},r.set(d,_),d.addEventListener("dispose",I)}let m=0;for(let x=0;x<f.length;x++)m+=f[x];let p=d.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",p),u.getUniforms().setValue(s,"morphTargetInfluences",f),u.getUniforms().setValue(s,"morphTargetsTexture",_.texture,t),u.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}else{let h=f===void 0?0:f.length,g=n[d.id];if(g===void 0||g.length!==h){g=[];for(let y=0;y<h;y++)g[y]=[y,0];n[d.id]=g}for(let y=0;y<h;y++){let w=g[y];w[0]=y,w[1]=f[y]}g.sort(f0);for(let y=0;y<8;y++)y<h&&g[y][1]?(o[y][0]=g[y][0],o[y][1]=g[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(d0);let _=d.morphAttributes.position,m=d.morphAttributes.normal,p=0;for(let y=0;y<8;y++){let w=o[y],L=w[0],C=w[1];L!==Number.MAX_SAFE_INTEGER&&C?(_&&d.getAttribute("morphTarget"+y)!==_[L]&&d.setAttribute("morphTarget"+y,_[L]),m&&d.getAttribute("morphNormal"+y)!==m[L]&&d.setAttribute("morphNormal"+y,m[L]),i[y]=C,p+=C):(_&&d.hasAttribute("morphTarget"+y)===!0&&d.deleteAttribute("morphTarget"+y),m&&d.hasAttribute("morphNormal"+y)===!0&&d.deleteAttribute("morphNormal"+y),i[y]=0)}let x=d.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",x),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function m0(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,d=l.geometry,u=e.get(l,d);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Kr=class extends Rt{constructor(e,t,n,i,r,a,o,l,c,d){if(d=d!==void 0?d:gi,d!==gi&&d!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===gi&&(n=$n),n===void 0&&d===es&&(n=mi),super(null,i,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:mt,this.minFilter=l!==void 0?l:mt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Iu=new Rt,Lu=new Kr(1,1);Lu.compareFunction=Au;var Du=new Gr,Nu=new No,Uu=new qr,Lh=[],Dh=[],Nh=new Float32Array(16),Uh=new Float32Array(9),Oh=new Float32Array(4);function us(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Lh[i];if(r===void 0&&(r=new Float32Array(i),Lh[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function xt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function vt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function _a(s,e){let t=Dh[e];t===void 0&&(t=new Int32Array(e),Dh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function g0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function _0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2fv(this.addr,e),vt(t,e)}}function y0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;s.uniform3fv(this.addr,e),vt(t,e)}}function x0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4fv(this.addr,e),vt(t,e)}}function v0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(xt(t,n))return;Oh.set(n),s.uniformMatrix2fv(this.addr,!1,Oh),vt(t,n)}}function S0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(xt(t,n))return;Uh.set(n),s.uniformMatrix3fv(this.addr,!1,Uh),vt(t,n)}}function b0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(xt(t,n))return;Nh.set(n),s.uniformMatrix4fv(this.addr,!1,Nh),vt(t,n)}}function M0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function T0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2iv(this.addr,e),vt(t,e)}}function w0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;s.uniform3iv(this.addr,e),vt(t,e)}}function A0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4iv(this.addr,e),vt(t,e)}}function E0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function R0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2uiv(this.addr,e),vt(t,e)}}function C0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;s.uniform3uiv(this.addr,e),vt(t,e)}}function P0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4uiv(this.addr,e),vt(t,e)}}function I0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Lu:Iu;t.setTexture2D(e||r,i)}function L0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Nu,i)}function D0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Uu,i)}function N0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Du,i)}function U0(s){switch(s){case 5126:return g0;case 35664:return _0;case 35665:return y0;case 35666:return x0;case 35674:return v0;case 35675:return S0;case 35676:return b0;case 5124:case 35670:return M0;case 35667:case 35671:return T0;case 35668:case 35672:return w0;case 35669:case 35673:return A0;case 5125:return E0;case 36294:return R0;case 36295:return C0;case 36296:return P0;case 35678:case 36198:case 36298:case 36306:case 35682:return I0;case 35679:case 36299:case 36307:return L0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return N0}}function O0(s,e){s.uniform1fv(this.addr,e)}function k0(s,e){let t=us(e,this.size,2);s.uniform2fv(this.addr,t)}function B0(s,e){let t=us(e,this.size,3);s.uniform3fv(this.addr,t)}function F0(s,e){let t=us(e,this.size,4);s.uniform4fv(this.addr,t)}function z0(s,e){let t=us(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function H0(s,e){let t=us(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function V0(s,e){let t=us(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function G0(s,e){s.uniform1iv(this.addr,e)}function W0(s,e){s.uniform2iv(this.addr,e)}function X0(s,e){s.uniform3iv(this.addr,e)}function $0(s,e){s.uniform4iv(this.addr,e)}function Y0(s,e){s.uniform1uiv(this.addr,e)}function q0(s,e){s.uniform2uiv(this.addr,e)}function K0(s,e){s.uniform3uiv(this.addr,e)}function Z0(s,e){s.uniform4uiv(this.addr,e)}function j0(s,e,t){let n=this.cache,i=e.length,r=_a(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),vt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Iu,r[a])}function J0(s,e,t){let n=this.cache,i=e.length,r=_a(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),vt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Nu,r[a])}function Q0(s,e,t){let n=this.cache,i=e.length,r=_a(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),vt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Uu,r[a])}function e_(s,e,t){let n=this.cache,i=e.length,r=_a(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),vt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Du,r[a])}function t_(s){switch(s){case 5126:return O0;case 35664:return k0;case 35665:return B0;case 35666:return F0;case 35674:return z0;case 35675:return H0;case 35676:return V0;case 5124:case 35670:return G0;case 35667:case 35671:return W0;case 35668:case 35672:return X0;case 35669:case 35673:return $0;case 5125:return Y0;case 36294:return q0;case 36295:return K0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return e_}}var ko=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=U0(t.type)}},Bo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t_(t.type)}},Fo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},vo=/(\w+)(\])?(\[|\.)?/g;function kh(s,e){s.seq.push(e),s.map[e.id]=e}function n_(s,e,t){let n=s.name,i=n.length;for(vo.lastIndex=0;;){let r=vo.exec(n),a=vo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){kh(t,c===void 0?new ko(o,s,e):new Bo(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Fo(o),kh(t,u)),t=u}}}var ji=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);n_(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Bh(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var i_=37297,s_=0;function r_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function a_(s){let e=et.getPrimaries(et.workingColorSpace),t=et.getPrimaries(s),n;switch(e===t?n="":e===Br&&t===kr?n="LinearDisplayP3ToLinearSRGB":e===kr&&t===Br&&(n="LinearSRGBToLinearDisplayP3"),s){case yt:case ga:return[n,"LinearTransferOETF"];case rt:case ul:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Fh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+r_(s.getShaderSource(e),a)}else return i}function o_(s,e){let t=a_(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function l_(s,e){let t;switch(e){case pf:t="Linear";break;case mf:t="Reinhard";break;case gf:t="OptimizedCineon";break;case ll:t="ACESFilmic";break;case yf:t="AgX";break;case _f:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function c_(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(qi).join(`
`)}function h_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(qi).join(`
`)}function u_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function d_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function qi(s){return s!==""}function zh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var f_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zo(s){return s.replace(f_,m_)}var p_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function m_(s,e){let t=Fe[e];if(t===void 0){let n=p_.get(e);if(n!==void 0)t=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zo(t)}var g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(s){return s.replace(g_,__)}function __(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Gh(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function y_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===fa?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Hd?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Cn&&(e="SHADOWMAP_TYPE_VSM"),e}function x_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ji:case Qi:e="ENVMAP_TYPE_CUBE";break;case pa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function v_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Qi:e="ENVMAP_MODE_REFRACTION";break}return e}function S_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case pu:e="ENVMAP_BLENDING_MULTIPLY";break;case df:e="ENVMAP_BLENDING_MIX";break;case ff:e="ENVMAP_BLENDING_ADD";break}return e}function b_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function M_(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=y_(t),c=x_(t),d=v_(t),u=S_(t),f=b_(t),h=t.isWebGL2?"":c_(t),g=h_(t),_=u_(r),m=i.createProgram(),p,x,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(qi).join(`
`),p.length>0&&(p+=`
`),x=[h,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(qi).join(`
`),x.length>0&&(x+=`
`)):(p=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qi).join(`
`),x=[h,Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?Fe.tonemapping_pars_fragment:"",t.toneMapping!==Kn?l_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,o_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qi).join(`
`)),a=zo(a),a=zh(a,t),a=Hh(a,t),o=zo(o),o=zh(o,t),o=Hh(o,t),a=Vh(a),o=Vh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,x=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let w=y+p+a,L=y+x+o,C=Bh(i,i.VERTEX_SHADER,w),E=Bh(i,i.FRAGMENT_SHADER,L);i.attachShader(m,C),i.attachShader(m,E),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function V(Z){if(s.debug.checkShaderErrors){let q=i.getProgramInfoLog(m).trim(),I=i.getShaderInfoLog(C).trim(),U=i.getShaderInfoLog(E).trim(),W=!0,K=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,C,E);else{let $=Fh(i,C,"vertex"),X=Fh(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+q+`
`+$+`
`+X)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(I===""||U==="")&&(K=!1);K&&(Z.diagnostics={runnable:W,programLog:q,vertexShader:{log:I,prefix:p},fragmentShader:{log:U,prefix:x}})}i.deleteShader(C),i.deleteShader(E),b=new ji(i,m),A=d_(i,m)}let b;this.getUniforms=function(){return b===void 0&&V(this),b};let A;this.getAttributes=function(){return A===void 0&&V(this),A};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=i.getProgramParameter(m,i_)),z},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=E,this}var T_=0,Ho=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vo(e),t.set(e,n)),n}},Vo=class{constructor(e){this.id=T_++,this.code=e,this.usedTimes=0}};function w_(s,e,t,n,i,r,a){let o=new Us,l=new Ho,c=[],d=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,h=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return b===0?"uv":`uv${b}`}function m(b,A,z,Z,q){let I=Z.fog,U=q.geometry,W=b.isMeshStandardMaterial?Z.environment:null,K=(b.isMeshStandardMaterial?t:e).get(b.envMap||W),$=K&&K.mapping===pa?K.image.height:null,X=g[b.type];b.precision!==null&&(h=i.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));let te=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,se=te!==void 0?te.length:0,fe=0;U.morphAttributes.position!==void 0&&(fe=1),U.morphAttributes.normal!==void 0&&(fe=2),U.morphAttributes.color!==void 0&&(fe=3);let G,J,de,Se;if(X){let Dt=gn[X];G=Dt.vertexShader,J=Dt.fragmentShader}else G=b.vertexShader,J=b.fragmentShader,l.update(b),de=l.getVertexShaderID(b),Se=l.getFragmentShaderID(b);let xe=s.getRenderTarget(),De=q.isInstancedMesh===!0,Ne=q.isBatchedMesh===!0,Ee=!!b.map,Ye=!!b.matcap,O=!!K,St=!!b.aoMap,Te=!!b.lightMap,Ie=!!b.bumpMap,_e=!!b.normalMap,at=!!b.displacementMap,Ue=!!b.emissiveMap,T=!!b.metalnessMap,S=!!b.roughnessMap,k=b.anisotropy>0,ie=b.clearcoat>0,ee=b.iridescence>0,ne=b.sheen>0,ye=b.transmission>0,ue=k&&!!b.anisotropyMap,me=ie&&!!b.clearcoatMap,Re=ie&&!!b.clearcoatNormalMap,ke=ie&&!!b.clearcoatRoughnessMap,Q=ee&&!!b.iridescenceMap,qe=ee&&!!b.iridescenceThicknessMap,R=ne&&!!b.sheenColorMap,j=ne&&!!b.sheenRoughnessMap,ce=!!b.specularMap,re=!!b.specularColorMap,ve=!!b.specularIntensityMap,Ve=ye&&!!b.transmissionMap,Ke=ye&&!!b.thicknessMap,ze=!!b.gradientMap,le=!!b.alphaMap,D=b.alphaTest>0,ae=!!b.alphaHash,oe=!!b.extensions,Ae=!!U.attributes.uv1,be=!!U.attributes.uv2,je=!!U.attributes.uv3,Je=Kn;return b.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Je=s.toneMapping),{isWebGL2:d,shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:G,fragmentShader:J,defines:b.defines,customVertexShaderID:de,customFragmentShaderID:Se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:Ne,instancing:De,instancingColor:De&&q.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:xe===null?s.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:yt,map:Ee,matcap:Ye,envMap:O,envMapMode:O&&K.mapping,envMapCubeUVHeight:$,aoMap:St,lightMap:Te,bumpMap:Ie,normalMap:_e,displacementMap:f&&at,emissiveMap:Ue,normalMapObjectSpace:_e&&b.normalMapType===If,normalMapTangentSpace:_e&&b.normalMapType===wu,metalnessMap:T,roughnessMap:S,anisotropy:k,anisotropyMap:ue,clearcoat:ie,clearcoatMap:me,clearcoatNormalMap:Re,clearcoatRoughnessMap:ke,iridescence:ee,iridescenceMap:Q,iridescenceThicknessMap:qe,sheen:ne,sheenColorMap:R,sheenRoughnessMap:j,specularMap:ce,specularColorMap:re,specularIntensityMap:ve,transmission:ye,transmissionMap:Ve,thicknessMap:Ke,gradientMap:ze,opaque:b.transparent===!1&&b.blending===Ki,alphaMap:le,alphaTest:D,alphaHash:ae,combine:b.combine,mapUv:Ee&&_(b.map.channel),aoMapUv:St&&_(b.aoMap.channel),lightMapUv:Te&&_(b.lightMap.channel),bumpMapUv:Ie&&_(b.bumpMap.channel),normalMapUv:_e&&_(b.normalMap.channel),displacementMapUv:at&&_(b.displacementMap.channel),emissiveMapUv:Ue&&_(b.emissiveMap.channel),metalnessMapUv:T&&_(b.metalnessMap.channel),roughnessMapUv:S&&_(b.roughnessMap.channel),anisotropyMapUv:ue&&_(b.anisotropyMap.channel),clearcoatMapUv:me&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Re&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:R&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:j&&_(b.sheenRoughnessMap.channel),specularMapUv:ce&&_(b.specularMap.channel),specularColorMapUv:re&&_(b.specularColorMap.channel),specularIntensityMapUv:ve&&_(b.specularIntensityMap.channel),transmissionMapUv:Ve&&_(b.transmissionMap.channel),thicknessMapUv:Ke&&_(b.thicknessMap.channel),alphaMapUv:le&&_(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(_e||k),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:Ae,vertexUv2s:be,vertexUv3s:je,pointsUvs:q.isPoints===!0&&!!U.attributes.uv&&(Ee||le),fog:!!I,useFog:b.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:q.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:fe,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:Je,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Ee&&b.map.isVideoTexture===!0&&et.getTransfer(b.map.colorSpace)===ot,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Bt,flipSided:b.side===wt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:oe&&b.extensions.derivatives===!0,extensionFragDepth:oe&&b.extensions.fragDepth===!0,extensionDrawBuffers:oe&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:oe&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:oe&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:d||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function p(b){let A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(let z in b.defines)A.push(z),A.push(b.defines[z]);return b.isRawShaderMaterial===!1&&(x(A,b),y(A,b),A.push(s.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function x(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function y(b,A){o.disableAll(),A.isWebGL2&&o.enable(0),A.supportsVertexTextures&&o.enable(1),A.instancing&&o.enable(2),A.instancingColor&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),b.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.skinning&&o.enable(4),A.morphTargets&&o.enable(5),A.morphNormals&&o.enable(6),A.morphColors&&o.enable(7),A.premultipliedAlpha&&o.enable(8),A.shadowMapEnabled&&o.enable(9),A.useLegacyLights&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function w(b){let A=g[b.type],z;if(A){let Z=gn[A];z=fl.clone(Z.uniforms)}else z=b.uniforms;return z}function L(b,A){let z;for(let Z=0,q=c.length;Z<q;Z++){let I=c[Z];if(I.cacheKey===A){z=I,++z.usedTimes;break}}return z===void 0&&(z=new M_(s,A,b,r),c.push(z)),z}function C(b){if(--b.usedTimes===0){let A=c.indexOf(b);c[A]=c[c.length-1],c.pop(),b.destroy()}}function E(b){l.remove(b)}function V(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:w,acquireProgram:L,releaseProgram:C,releaseShaderCache:E,programs:c,dispose:V}}function A_(){let s=new WeakMap;function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function t(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function E_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Wh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Xh(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,f,h,g,_,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:h,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=h,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function o(u,f,h,g,_,m){let p=a(u,f,h,g,_,m);h.transmission>0?n.push(p):h.transparent===!0?i.push(p):t.push(p)}function l(u,f,h,g,_,m){let p=a(u,f,h,g,_,m);h.transmission>0?n.unshift(p):h.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||E_),n.length>1&&n.sort(f||Wh),i.length>1&&i.sort(f||Wh)}function d(){for(let u=e,f=s.length;u<f;u++){let h=s[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:d,sort:c}}function R_(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Xh,s.set(n,[a])):i>=r.length?(a=new Xh,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function C_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Pe};break;case"SpotLight":t={position:new P,direction:new P,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function P_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var I_=0;function L_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function D_(s,e){let t=new C_,n=P_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new P);let r=new P,a=new Xe,o=new Xe;function l(d,u){let f=0,h=0,g=0;for(let Z=0;Z<9;Z++)i.probe[Z].set(0,0,0);let _=0,m=0,p=0,x=0,y=0,w=0,L=0,C=0,E=0,V=0,b=0;d.sort(L_);let A=u===!0?Math.PI:1;for(let Z=0,q=d.length;Z<q;Z++){let I=d[Z],U=I.color,W=I.intensity,K=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=U.r*W*A,h+=U.g*W*A,g+=U.b*W*A;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],W);b++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity*A),I.castShadow){let te=I.shadow,se=n.get(I);se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,i.directionalShadow[_]=se,i.directionalShadowMap[_]=$,i.directionalShadowMatrix[_]=I.shadow.matrix,w++}i.directional[_]=X,_++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(U).multiplyScalar(W*A),X.distance=K,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[p]=X;let te=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,te.updateMatrices(I),I.castShadow&&V++),i.spotLightMatrix[p]=te.matrix,I.castShadow){let se=n.get(I);se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,i.spotShadow[p]=se,i.spotShadowMap[p]=$,C++}p++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(U).multiplyScalar(W),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[x]=X,x++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity*A),X.distance=I.distance,X.decay=I.decay,I.castShadow){let te=I.shadow,se=n.get(I);se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,se.shadowCameraNear=te.camera.near,se.shadowCameraFar=te.camera.far,i.pointShadow[m]=se,i.pointShadowMap[m]=$,i.pointShadowMatrix[m]=I.shadow.matrix,L++}i.point[m]=X,m++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(W*A),X.groundColor.copy(I.groundColor).multiplyScalar(W*A),i.hemi[y]=X,y++}}x>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=g;let z=i.hash;(z.directionalLength!==_||z.pointLength!==m||z.spotLength!==p||z.rectAreaLength!==x||z.hemiLength!==y||z.numDirectionalShadows!==w||z.numPointShadows!==L||z.numSpotShadows!==C||z.numSpotMaps!==E||z.numLightProbes!==b)&&(i.directional.length=_,i.spot.length=p,i.rectArea.length=x,i.point.length=m,i.hemi.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=L,i.pointShadowMap.length=L,i.spotShadow.length=C,i.spotShadowMap.length=C,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=L,i.spotLightMatrix.length=C+E-V,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=V,i.numLightProbes=b,z.directionalLength=_,z.pointLength=m,z.spotLength=p,z.rectAreaLength=x,z.hemiLength=y,z.numDirectionalShadows=w,z.numPointShadows=L,z.numSpotShadows=C,z.numSpotMaps=E,z.numLightProbes=b,i.version=I_++)}function c(d,u){let f=0,h=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let x=0,y=d.length;x<y;x++){let w=d[x];if(w.isDirectionalLight){let L=i.directional[f];L.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(p),f++}else if(w.isSpotLight){let L=i.spot[g];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(p),L.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(p),g++}else if(w.isRectAreaLight){let L=i.rectArea[_];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(p),o.identity(),a.copy(w.matrixWorld),a.premultiply(p),o.extractRotation(a),L.halfWidth.set(w.width*.5,0,0),L.halfHeight.set(0,w.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){let L=i.point[h];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(p),h++}else if(w.isHemisphereLight){let L=i.hemi[m];L.direction.setFromMatrixPosition(w.matrixWorld),L.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:i}}function $h(s,e){let t=new D_(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function a(u){n.push(u)}function o(u){i.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function N_(s,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new $h(s,e),t.set(r,[l])):a>=o.length?(l=new $h(s,e),o.push(l)):l=o[a],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var Go=class extends Yt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wo=class extends Yt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},U_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O_=`uniform sampler2D shadow_pass;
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
}`;function k_(s,e,t){let n=new Os,i=new we,r=new we,a=new nt,o=new Go({depthPacking:Pf}),l=new Wo,c={},d=t.maxTextureSize,u={[xn]:wt,[wt]:xn,[Bt]:Bt},f=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:U_,fragmentShader:O_}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let g=new qt;g.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ze(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let p=this.type;this.render=function(C,E,V){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let b=s.getRenderTarget(),A=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),Z=s.state;Z.setBlending(qn),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let q=p!==Cn&&this.type===Cn,I=p===Cn&&this.type!==Cn;for(let U=0,W=C.length;U<W;U++){let K=C[U],$=K.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);let X=$.getFrameExtents();if(i.multiply(X),r.copy($.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/X.x),i.x=r.x*X.x,$.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/X.y),i.y=r.y*X.y,$.mapSize.y=r.y)),$.map===null||q===!0||I===!0){let se=this.type!==Cn?{minFilter:mt,magFilter:mt}:{};$.map!==null&&$.map.dispose(),$.map=new Dn(i.x,i.y,se),$.map.texture.name=K.name+".shadowMap",$.camera.updateProjectionMatrix()}s.setRenderTarget($.map),s.clear();let te=$.getViewportCount();for(let se=0;se<te;se++){let fe=$.getViewport(se);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),Z.viewport(a),$.updateMatrices(K,se),n=$.getFrustum(),w(E,V,$.camera,K,this.type)}$.isPointLightShadow!==!0&&this.type===Cn&&x($,V),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,A,z)};function x(C,E){let V=e.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Dn(i.x,i.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(E,null,V,f,_,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(E,null,V,h,_,null)}function y(C,E,V,b){let A=null,z=V.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(z!==void 0)A=z;else if(A=V.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let Z=A.uuid,q=E.uuid,I=c[Z];I===void 0&&(I={},c[Z]=I);let U=I[q];U===void 0&&(U=A.clone(),I[q]=U,E.addEventListener("dispose",L)),A=U}if(A.visible=E.visible,A.wireframe=E.wireframe,b===Cn?A.side=E.shadowSide!==null?E.shadowSide:E.side:A.side=E.shadowSide!==null?E.shadowSide:u[E.side],A.alphaMap=E.alphaMap,A.alphaTest=E.alphaTest,A.map=E.map,A.clipShadows=E.clipShadows,A.clippingPlanes=E.clippingPlanes,A.clipIntersection=E.clipIntersection,A.displacementMap=E.displacementMap,A.displacementScale=E.displacementScale,A.displacementBias=E.displacementBias,A.wireframeLinewidth=E.wireframeLinewidth,A.linewidth=E.linewidth,V.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let Z=s.properties.get(A);Z.light=V}return A}function w(C,E,V,b,A){if(C.visible===!1)return;if(C.layers.test(E.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&A===Cn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,C.matrixWorld);let q=e.update(C),I=C.material;if(Array.isArray(I)){let U=q.groups;for(let W=0,K=U.length;W<K;W++){let $=U[W],X=I[$.materialIndex];if(X&&X.visible){let te=y(C,X,b,A);C.onBeforeShadow(s,C,E,V,q,te,$),s.renderBufferDirect(V,null,q,te,C,$),C.onAfterShadow(s,C,E,V,q,te,$)}}}else if(I.visible){let U=y(C,I,b,A);C.onBeforeShadow(s,C,E,V,q,U,null),s.renderBufferDirect(V,null,q,U,C,null),C.onAfterShadow(s,C,E,V,q,U,null)}}let Z=C.children;for(let q=0,I=Z.length;q<I;q++)w(Z[q],E,V,b,A)}function L(C){C.target.removeEventListener("dispose",L);for(let V in c){let b=c[V],A=C.target.uuid;A in b&&(b[A].dispose(),delete b[A])}}}function B_(s,e,t){let n=t.isWebGL2;function i(){let D=!1,ae=new nt,oe=null,Ae=new nt(0,0,0,0);return{setMask:function(be){oe!==be&&!D&&(s.colorMask(be,be,be,be),oe=be)},setLocked:function(be){D=be},setClear:function(be,je,Je,bt,Dt){Dt===!0&&(be*=bt,je*=bt,Je*=bt),ae.set(be,je,Je,bt),Ae.equals(ae)===!1&&(s.clearColor(be,je,Je,bt),Ae.copy(ae))},reset:function(){D=!1,oe=null,Ae.set(-1,0,0,0)}}}function r(){let D=!1,ae=null,oe=null,Ae=null;return{setTest:function(be){be?Ne(s.DEPTH_TEST):Ee(s.DEPTH_TEST)},setMask:function(be){ae!==be&&!D&&(s.depthMask(be),ae=be)},setFunc:function(be){if(oe!==be){switch(be){case rf:s.depthFunc(s.NEVER);break;case af:s.depthFunc(s.ALWAYS);break;case of:s.depthFunc(s.LESS);break;case Nr:s.depthFunc(s.LEQUAL);break;case lf:s.depthFunc(s.EQUAL);break;case cf:s.depthFunc(s.GEQUAL);break;case hf:s.depthFunc(s.GREATER);break;case uf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}oe=be}},setLocked:function(be){D=be},setClear:function(be){Ae!==be&&(s.clearDepth(be),Ae=be)},reset:function(){D=!1,ae=null,oe=null,Ae=null}}}function a(){let D=!1,ae=null,oe=null,Ae=null,be=null,je=null,Je=null,bt=null,Dt=null;return{setTest:function(it){D||(it?Ne(s.STENCIL_TEST):Ee(s.STENCIL_TEST))},setMask:function(it){ae!==it&&!D&&(s.stencilMask(it),ae=it)},setFunc:function(it,Nt,dn){(oe!==it||Ae!==Nt||be!==dn)&&(s.stencilFunc(it,Nt,dn),oe=it,Ae=Nt,be=dn)},setOp:function(it,Nt,dn){(je!==it||Je!==Nt||bt!==dn)&&(s.stencilOp(it,Nt,dn),je=it,Je=Nt,bt=dn)},setLocked:function(it){D=it},setClear:function(it){Dt!==it&&(s.clearStencil(it),Dt=it)},reset:function(){D=!1,ae=null,oe=null,Ae=null,be=null,je=null,Je=null,bt=null,Dt=null}}}let o=new i,l=new r,c=new a,d=new WeakMap,u=new WeakMap,f={},h={},g=new WeakMap,_=[],m=null,p=!1,x=null,y=null,w=null,L=null,C=null,E=null,V=null,b=new Pe(0,0,0),A=0,z=!1,Z=null,q=null,I=null,U=null,W=null,K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,X=0,te=s.getParameter(s.VERSION);te.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(te)[1]),$=X>=1):te.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),$=X>=2);let se=null,fe={},G=s.getParameter(s.SCISSOR_BOX),J=s.getParameter(s.VIEWPORT),de=new nt().fromArray(G),Se=new nt().fromArray(J);function xe(D,ae,oe,Ae){let be=new Uint8Array(4),je=s.createTexture();s.bindTexture(D,je),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Je=0;Je<oe;Je++)n&&(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)?s.texImage3D(ae,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,be):s.texImage2D(ae+Je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,be);return je}let De={};De[s.TEXTURE_2D]=xe(s.TEXTURE_2D,s.TEXTURE_2D,1),De[s.TEXTURE_CUBE_MAP]=xe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(De[s.TEXTURE_2D_ARRAY]=xe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),De[s.TEXTURE_3D]=xe(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ne(s.DEPTH_TEST),l.setFunc(Nr),Ue(!1),T(Ac),Ne(s.CULL_FACE),_e(qn);function Ne(D){f[D]!==!0&&(s.enable(D),f[D]=!0)}function Ee(D){f[D]!==!1&&(s.disable(D),f[D]=!1)}function Ye(D,ae){return h[D]!==ae?(s.bindFramebuffer(D,ae),h[D]=ae,n&&(D===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ae),D===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ae)),!0):!1}function O(D,ae){let oe=_,Ae=!1;if(D)if(oe=g.get(ae),oe===void 0&&(oe=[],g.set(ae,oe)),D.isWebGLMultipleRenderTargets){let be=D.texture;if(oe.length!==be.length||oe[0]!==s.COLOR_ATTACHMENT0){for(let je=0,Je=be.length;je<Je;je++)oe[je]=s.COLOR_ATTACHMENT0+je;oe.length=be.length,Ae=!0}}else oe[0]!==s.COLOR_ATTACHMENT0&&(oe[0]=s.COLOR_ATTACHMENT0,Ae=!0);else oe[0]!==s.BACK&&(oe[0]=s.BACK,Ae=!0);Ae&&(t.isWebGL2?s.drawBuffers(oe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(oe))}function St(D){return m!==D?(s.useProgram(D),m=D,!0):!1}let Te={[fi]:s.FUNC_ADD,[Gd]:s.FUNC_SUBTRACT,[Wd]:s.FUNC_REVERSE_SUBTRACT};if(n)Te[Pc]=s.MIN,Te[Ic]=s.MAX;else{let D=e.get("EXT_blend_minmax");D!==null&&(Te[Pc]=D.MIN_EXT,Te[Ic]=D.MAX_EXT)}let Ie={[Xd]:s.ZERO,[$d]:s.ONE,[Yd]:s.SRC_COLOR,[Ao]:s.SRC_ALPHA,[Qd]:s.SRC_ALPHA_SATURATE,[jd]:s.DST_COLOR,[Kd]:s.DST_ALPHA,[qd]:s.ONE_MINUS_SRC_COLOR,[Eo]:s.ONE_MINUS_SRC_ALPHA,[Jd]:s.ONE_MINUS_DST_COLOR,[Zd]:s.ONE_MINUS_DST_ALPHA,[ef]:s.CONSTANT_COLOR,[tf]:s.ONE_MINUS_CONSTANT_COLOR,[nf]:s.CONSTANT_ALPHA,[sf]:s.ONE_MINUS_CONSTANT_ALPHA};function _e(D,ae,oe,Ae,be,je,Je,bt,Dt,it){if(D===qn){p===!0&&(Ee(s.BLEND),p=!1);return}if(p===!1&&(Ne(s.BLEND),p=!0),D!==Vd){if(D!==x||it!==z){if((y!==fi||C!==fi)&&(s.blendEquation(s.FUNC_ADD),y=fi,C=fi),it)switch(D){case Ki:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ec:s.blendFunc(s.ONE,s.ONE);break;case Rc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Cc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ec:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Rc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Cc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}w=null,L=null,E=null,V=null,b.set(0,0,0),A=0,x=D,z=it}return}be=be||ae,je=je||oe,Je=Je||Ae,(ae!==y||be!==C)&&(s.blendEquationSeparate(Te[ae],Te[be]),y=ae,C=be),(oe!==w||Ae!==L||je!==E||Je!==V)&&(s.blendFuncSeparate(Ie[oe],Ie[Ae],Ie[je],Ie[Je]),w=oe,L=Ae,E=je,V=Je),(bt.equals(b)===!1||Dt!==A)&&(s.blendColor(bt.r,bt.g,bt.b,Dt),b.copy(bt),A=Dt),x=D,z=!1}function at(D,ae){D.side===Bt?Ee(s.CULL_FACE):Ne(s.CULL_FACE);let oe=D.side===wt;ae&&(oe=!oe),Ue(oe),D.blending===Ki&&D.transparent===!1?_e(qn):_e(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),o.setMask(D.colorWrite);let Ae=D.stencilWrite;c.setTest(Ae),Ae&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),k(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Ne(s.SAMPLE_ALPHA_TO_COVERAGE):Ee(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(D){Z!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),Z=D)}function T(D){D!==Fd?(Ne(s.CULL_FACE),D!==q&&(D===Ac?s.cullFace(s.BACK):D===zd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ee(s.CULL_FACE),q=D}function S(D){D!==I&&($&&s.lineWidth(D),I=D)}function k(D,ae,oe){D?(Ne(s.POLYGON_OFFSET_FILL),(U!==ae||W!==oe)&&(s.polygonOffset(ae,oe),U=ae,W=oe)):Ee(s.POLYGON_OFFSET_FILL)}function ie(D){D?Ne(s.SCISSOR_TEST):Ee(s.SCISSOR_TEST)}function ee(D){D===void 0&&(D=s.TEXTURE0+K-1),se!==D&&(s.activeTexture(D),se=D)}function ne(D,ae,oe){oe===void 0&&(se===null?oe=s.TEXTURE0+K-1:oe=se);let Ae=fe[oe];Ae===void 0&&(Ae={type:void 0,texture:void 0},fe[oe]=Ae),(Ae.type!==D||Ae.texture!==ae)&&(se!==oe&&(s.activeTexture(oe),se=oe),s.bindTexture(D,ae||De[D]),Ae.type=D,Ae.texture=ae)}function ye(){let D=fe[se];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ue(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ke(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function R(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(D){de.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),de.copy(D))}function Ve(D){Se.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Se.copy(D))}function Ke(D,ae){let oe=u.get(ae);oe===void 0&&(oe=new WeakMap,u.set(ae,oe));let Ae=oe.get(D);Ae===void 0&&(Ae=s.getUniformBlockIndex(ae,D.name),oe.set(D,Ae))}function ze(D,ae){let Ae=u.get(ae).get(D);d.get(ae)!==Ae&&(s.uniformBlockBinding(ae,Ae,D.__bindingPointIndex),d.set(ae,Ae))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},se=null,fe={},h={},g=new WeakMap,_=[],m=null,p=!1,x=null,y=null,w=null,L=null,C=null,E=null,V=null,b=new Pe(0,0,0),A=0,z=!1,Z=null,q=null,I=null,U=null,W=null,de.set(0,0,s.canvas.width,s.canvas.height),Se.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Ne,disable:Ee,bindFramebuffer:Ye,drawBuffers:O,useProgram:St,setBlending:_e,setMaterial:at,setFlipSided:Ue,setCullFace:T,setLineWidth:S,setPolygonOffset:k,setScissorTest:ie,activeTexture:ee,bindTexture:ne,unbindTexture:ye,compressedTexImage2D:ue,compressedTexImage3D:me,texImage2D:ce,texImage3D:re,updateUBOMapping:Ke,uniformBlockBinding:ze,texStorage2D:R,texStorage3D:j,texSubImage2D:Re,texSubImage3D:ke,compressedTexSubImage2D:Q,compressedTexSubImage3D:qe,scissor:ve,viewport:Ve,reset:le}}function F_(s,e,t,n,i,r,a){let o=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new WeakMap,u,f=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return h?new OffscreenCanvas(T,S):Ns("canvas")}function _(T,S,k,ie){let ee=1;if((T.width>ie||T.height>ie)&&(ee=ie/Math.max(T.width,T.height)),ee<1||S===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let ne=S?zr:Math.floor,ye=ne(ee*T.width),ue=ne(ee*T.height);u===void 0&&(u=g(ye,ue));let me=k?g(ye,ue):u;return me.width=ye,me.height=ue,me.getContext("2d").drawImage(T,0,0,ye,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+ye+"x"+ue+")."),me}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return Lo(T.width)&&Lo(T.height)}function p(T){return o?!1:T.wrapS!==Xt||T.wrapT!==Xt||T.minFilter!==mt&&T.minFilter!==kt}function x(T,S){return T.generateMipmaps&&S&&T.minFilter!==mt&&T.minFilter!==kt}function y(T){s.generateMipmap(T)}function w(T,S,k,ie,ee=!1){if(o===!1)return S;if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ne=S;if(S===s.RED&&(k===s.FLOAT&&(ne=s.R32F),k===s.HALF_FLOAT&&(ne=s.R16F),k===s.UNSIGNED_BYTE&&(ne=s.R8)),S===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(ne=s.R8UI),k===s.UNSIGNED_SHORT&&(ne=s.R16UI),k===s.UNSIGNED_INT&&(ne=s.R32UI),k===s.BYTE&&(ne=s.R8I),k===s.SHORT&&(ne=s.R16I),k===s.INT&&(ne=s.R32I)),S===s.RG&&(k===s.FLOAT&&(ne=s.RG32F),k===s.HALF_FLOAT&&(ne=s.RG16F),k===s.UNSIGNED_BYTE&&(ne=s.RG8)),S===s.RGBA){let ye=ee?Or:et.getTransfer(ie);k===s.FLOAT&&(ne=s.RGBA32F),k===s.HALF_FLOAT&&(ne=s.RGBA16F),k===s.UNSIGNED_BYTE&&(ne=ye===ot?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function L(T,S,k){return x(T,k)===!0||T.isFramebufferTexture&&T.minFilter!==mt&&T.minFilter!==kt?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function C(T){return T===mt||T===Ur||T===Es?s.NEAREST:s.LINEAR}function E(T){let S=T.target;S.removeEventListener("dispose",E),b(S),S.isVideoTexture&&d.delete(S)}function V(T){let S=T.target;S.removeEventListener("dispose",V),z(S)}function b(T){let S=n.get(T);if(S.__webglInit===void 0)return;let k=T.source,ie=f.get(k);if(ie){let ee=ie[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&A(T),Object.keys(ie).length===0&&f.delete(k)}n.remove(T)}function A(T){let S=n.get(T);s.deleteTexture(S.__webglTexture);let k=T.source,ie=f.get(k);delete ie[S.__cacheKey],a.memory.textures--}function z(T){let S=T.texture,k=n.get(T),ie=n.get(S);if(ie.__webglTexture!==void 0&&(s.deleteTexture(ie.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(k.__webglFramebuffer[ee]))for(let ne=0;ne<k.__webglFramebuffer[ee].length;ne++)s.deleteFramebuffer(k.__webglFramebuffer[ee][ne]);else s.deleteFramebuffer(k.__webglFramebuffer[ee]);k.__webglDepthbuffer&&s.deleteRenderbuffer(k.__webglDepthbuffer[ee])}else{if(Array.isArray(k.__webglFramebuffer))for(let ee=0;ee<k.__webglFramebuffer.length;ee++)s.deleteFramebuffer(k.__webglFramebuffer[ee]);else s.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&s.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&s.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let ee=0;ee<k.__webglColorRenderbuffer.length;ee++)k.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(k.__webglColorRenderbuffer[ee]);k.__webglDepthRenderbuffer&&s.deleteRenderbuffer(k.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let ee=0,ne=S.length;ee<ne;ee++){let ye=n.get(S[ee]);ye.__webglTexture&&(s.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(S[ee])}n.remove(S),n.remove(T)}let Z=0;function q(){Z=0}function I(){let T=Z;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),Z+=1,T}function U(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function W(T,S){let k=n.get(T);if(T.isVideoTexture&&at(T),T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){let ie=T.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(k,T,S);return}}t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+S)}function K(T,S){let k=n.get(T);if(T.version>0&&k.__version!==T.version){de(k,T,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+S)}function $(T,S){let k=n.get(T);if(T.version>0&&k.__version!==T.version){de(k,T,S);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+S)}function X(T,S){let k=n.get(T);if(T.version>0&&k.__version!==T.version){Se(k,T,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+S)}let te={[Ln]:s.REPEAT,[Xt]:s.CLAMP_TO_EDGE,[Ls]:s.MIRRORED_REPEAT},se={[mt]:s.NEAREST,[Ur]:s.NEAREST_MIPMAP_NEAREST,[Es]:s.NEAREST_MIPMAP_LINEAR,[kt]:s.LINEAR,[cl]:s.LINEAR_MIPMAP_NEAREST,[jn]:s.LINEAR_MIPMAP_LINEAR},fe={[Lf]:s.NEVER,[Bf]:s.ALWAYS,[Df]:s.LESS,[Au]:s.LEQUAL,[Nf]:s.EQUAL,[kf]:s.GEQUAL,[Uf]:s.GREATER,[Of]:s.NOTEQUAL};function G(T,S,k){if(k?(s.texParameteri(T,s.TEXTURE_WRAP_S,te[S.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,te[S.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,te[S.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,se[S.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,se[S.minFilter])):(s.texParameteri(T,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(T,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(S.wrapS!==Xt||S.wrapT!==Xt)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(T,s.TEXTURE_MAG_FILTER,C(S.magFilter)),s.texParameteri(T,s.TEXTURE_MIN_FILTER,C(S.minFilter)),S.minFilter!==mt&&S.minFilter!==kt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,fe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ie=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===mt||S.minFilter!==Es&&S.minFilter!==jn||S.type===Pn&&e.has("OES_texture_float_linear")===!1||o===!1&&S.type===Ds&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(s.texParameterf(T,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function J(T,S){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",E));let ie=S.source,ee=f.get(ie);ee===void 0&&(ee={},f.set(ie,ee));let ne=U(S);if(ne!==T.__cacheKey){ee[ne]===void 0&&(ee[ne]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ee[ne].usedTimes++;let ye=ee[T.__cacheKey];ye!==void 0&&(ee[T.__cacheKey].usedTimes--,ye.usedTimes===0&&A(S)),T.__cacheKey=ne,T.__webglTexture=ee[ne].texture}return k}function de(T,S,k){let ie=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=s.TEXTURE_3D);let ee=J(T,S),ne=S.source;t.bindTexture(ie,T.__webglTexture,s.TEXTURE0+k);let ye=n.get(ne);if(ne.version!==ye.__version||ee===!0){t.activeTexture(s.TEXTURE0+k);let ue=et.getPrimaries(et.workingColorSpace),me=S.colorSpace===Jt?null:et.getPrimaries(S.colorSpace),Re=S.colorSpace===Jt||ue===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ke=p(S)&&m(S.image)===!1,Q=_(S.image,ke,!1,i.maxTextureSize);Q=Ue(S,Q);let qe=m(Q)||o,R=r.convert(S.format,S.colorSpace),j=r.convert(S.type),ce=w(S.internalFormat,R,j,S.colorSpace,S.isVideoTexture);G(ie,S,qe);let re,ve=S.mipmaps,Ve=o&&S.isVideoTexture!==!0&&ce!==bu,Ke=ye.__version===void 0||ee===!0,ze=L(S,Q,qe);if(S.isDepthTexture)ce=s.DEPTH_COMPONENT,o?S.type===Pn?ce=s.DEPTH_COMPONENT32F:S.type===$n?ce=s.DEPTH_COMPONENT24:S.type===mi?ce=s.DEPTH24_STENCIL8:ce=s.DEPTH_COMPONENT16:S.type===Pn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===gi&&ce===s.DEPTH_COMPONENT&&S.type!==hl&&S.type!==$n&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=$n,j=r.convert(S.type)),S.format===es&&ce===s.DEPTH_COMPONENT&&(ce=s.DEPTH_STENCIL,S.type!==mi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=mi,j=r.convert(S.type))),Ke&&(Ve?t.texStorage2D(s.TEXTURE_2D,1,ce,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,ce,Q.width,Q.height,0,R,j,null));else if(S.isDataTexture)if(ve.length>0&&qe){Ve&&Ke&&t.texStorage2D(s.TEXTURE_2D,ze,ce,ve[0].width,ve[0].height);for(let le=0,D=ve.length;le<D;le++)re=ve[le],Ve?t.texSubImage2D(s.TEXTURE_2D,le,0,0,re.width,re.height,R,j,re.data):t.texImage2D(s.TEXTURE_2D,le,ce,re.width,re.height,0,R,j,re.data);S.generateMipmaps=!1}else Ve?(Ke&&t.texStorage2D(s.TEXTURE_2D,ze,ce,Q.width,Q.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,Q.width,Q.height,R,j,Q.data)):t.texImage2D(s.TEXTURE_2D,0,ce,Q.width,Q.height,0,R,j,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ve&&Ke&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ze,ce,ve[0].width,ve[0].height,Q.depth);for(let le=0,D=ve.length;le<D;le++)re=ve[le],S.format!==jt?R!==null?Ve?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,re.width,re.height,Q.depth,R,re.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,ce,re.width,re.height,Q.depth,0,re.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?t.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,re.width,re.height,Q.depth,R,j,re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,le,ce,re.width,re.height,Q.depth,0,R,j,re.data)}else{Ve&&Ke&&t.texStorage2D(s.TEXTURE_2D,ze,ce,ve[0].width,ve[0].height);for(let le=0,D=ve.length;le<D;le++)re=ve[le],S.format!==jt?R!==null?Ve?t.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,re.width,re.height,R,re.data):t.compressedTexImage2D(s.TEXTURE_2D,le,ce,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?t.texSubImage2D(s.TEXTURE_2D,le,0,0,re.width,re.height,R,j,re.data):t.texImage2D(s.TEXTURE_2D,le,ce,re.width,re.height,0,R,j,re.data)}else if(S.isDataArrayTexture)Ve?(Ke&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ze,ce,Q.width,Q.height,Q.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,R,j,Q.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,ce,Q.width,Q.height,Q.depth,0,R,j,Q.data);else if(S.isData3DTexture)Ve?(Ke&&t.texStorage3D(s.TEXTURE_3D,ze,ce,Q.width,Q.height,Q.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,R,j,Q.data)):t.texImage3D(s.TEXTURE_3D,0,ce,Q.width,Q.height,Q.depth,0,R,j,Q.data);else if(S.isFramebufferTexture){if(Ke)if(Ve)t.texStorage2D(s.TEXTURE_2D,ze,ce,Q.width,Q.height);else{let le=Q.width,D=Q.height;for(let ae=0;ae<ze;ae++)t.texImage2D(s.TEXTURE_2D,ae,ce,le,D,0,R,j,null),le>>=1,D>>=1}}else if(ve.length>0&&qe){Ve&&Ke&&t.texStorage2D(s.TEXTURE_2D,ze,ce,ve[0].width,ve[0].height);for(let le=0,D=ve.length;le<D;le++)re=ve[le],Ve?t.texSubImage2D(s.TEXTURE_2D,le,0,0,R,j,re):t.texImage2D(s.TEXTURE_2D,le,ce,R,j,re);S.generateMipmaps=!1}else Ve?(Ke&&t.texStorage2D(s.TEXTURE_2D,ze,ce,Q.width,Q.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,R,j,Q)):t.texImage2D(s.TEXTURE_2D,0,ce,R,j,Q);x(S,qe)&&y(ie),ye.__version=ne.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function Se(T,S,k){if(S.image.length!==6)return;let ie=J(T,S),ee=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+k);let ne=n.get(ee);if(ee.version!==ne.__version||ie===!0){t.activeTexture(s.TEXTURE0+k);let ye=et.getPrimaries(et.workingColorSpace),ue=S.colorSpace===Jt?null:et.getPrimaries(S.colorSpace),me=S.colorSpace===Jt||ye===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Re=S.isCompressedTexture||S.image[0].isCompressedTexture,ke=S.image[0]&&S.image[0].isDataTexture,Q=[];for(let le=0;le<6;le++)!Re&&!ke?Q[le]=_(S.image[le],!1,!0,i.maxCubemapSize):Q[le]=ke?S.image[le].image:S.image[le],Q[le]=Ue(S,Q[le]);let qe=Q[0],R=m(qe)||o,j=r.convert(S.format,S.colorSpace),ce=r.convert(S.type),re=w(S.internalFormat,j,ce,S.colorSpace),ve=o&&S.isVideoTexture!==!0,Ve=ne.__version===void 0||ie===!0,Ke=L(S,qe,R);G(s.TEXTURE_CUBE_MAP,S,R);let ze;if(Re){ve&&Ve&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ke,re,qe.width,qe.height);for(let le=0;le<6;le++){ze=Q[le].mipmaps;for(let D=0;D<ze.length;D++){let ae=ze[D];S.format!==jt?j!==null?ve?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,D,0,0,ae.width,ae.height,j,ae.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,D,re,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,D,0,0,ae.width,ae.height,j,ce,ae.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,D,re,ae.width,ae.height,0,j,ce,ae.data)}}}else{ze=S.mipmaps,ve&&Ve&&(ze.length>0&&Ke++,t.texStorage2D(s.TEXTURE_CUBE_MAP,Ke,re,Q[0].width,Q[0].height));for(let le=0;le<6;le++)if(ke){ve?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Q[le].width,Q[le].height,j,ce,Q[le].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,re,Q[le].width,Q[le].height,0,j,ce,Q[le].data);for(let D=0;D<ze.length;D++){let oe=ze[D].image[le].image;ve?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,D+1,0,0,oe.width,oe.height,j,ce,oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,D+1,re,oe.width,oe.height,0,j,ce,oe.data)}}else{ve?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,j,ce,Q[le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,re,j,ce,Q[le]);for(let D=0;D<ze.length;D++){let ae=ze[D];ve?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,D+1,0,0,j,ce,ae.image[le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,D+1,re,j,ce,ae.image[le])}}}x(S,R)&&y(s.TEXTURE_CUBE_MAP),ne.__version=ee.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function xe(T,S,k,ie,ee,ne){let ye=r.convert(k.format,k.colorSpace),ue=r.convert(k.type),me=w(k.internalFormat,ye,ue,k.colorSpace);if(!n.get(S).__hasExternalTextures){let ke=Math.max(1,S.width>>ne),Q=Math.max(1,S.height>>ne);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,ne,me,ke,Q,S.depth,0,ye,ue,null):t.texImage2D(ee,ne,me,ke,Q,0,ye,ue,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),_e(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,ee,n.get(k).__webglTexture,0,Ie(S)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,ee,n.get(k).__webglTexture,ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function De(T,S,k){if(s.bindRenderbuffer(s.RENDERBUFFER,T),S.depthBuffer&&!S.stencilBuffer){let ie=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(k||_e(S)){let ee=S.depthTexture;ee&&ee.isDepthTexture&&(ee.type===Pn?ie=s.DEPTH_COMPONENT32F:ee.type===$n&&(ie=s.DEPTH_COMPONENT24));let ne=Ie(S);_e(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,ie,S.width,S.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,ie,S.width,S.height)}else s.renderbufferStorage(s.RENDERBUFFER,ie,S.width,S.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,T)}else if(S.depthBuffer&&S.stencilBuffer){let ie=Ie(S);k&&_e(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,s.DEPTH24_STENCIL8,S.width,S.height):_e(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,s.DEPTH24_STENCIL8,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,T)}else{let ie=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ee=0;ee<ie.length;ee++){let ne=ie[ee],ye=r.convert(ne.format,ne.colorSpace),ue=r.convert(ne.type),me=w(ne.internalFormat,ye,ue,ne.colorSpace),Re=Ie(S);k&&_e(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Re,me,S.width,S.height):_e(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Re,me,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,me,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ne(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);let ie=n.get(S.depthTexture).__webglTexture,ee=Ie(S);if(S.depthTexture.format===gi)_e(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0);else if(S.depthTexture.format===es)_e(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ee(T){let S=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ne(S.__webglFramebuffer,T)}else if(k){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]=s.createRenderbuffer(),De(S.__webglDepthbuffer[ie],T,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),De(S.__webglDepthbuffer,T,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ye(T,S,k){let ie=n.get(T);S!==void 0&&xe(ie.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Ee(T)}function O(T){let S=T.texture,k=n.get(T),ie=n.get(S);T.addEventListener("dispose",V),T.isWebGLMultipleRenderTargets!==!0&&(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=S.version,a.memory.textures++);let ee=T.isWebGLCubeRenderTarget===!0,ne=T.isWebGLMultipleRenderTargets===!0,ye=m(T)||o;if(ee){k.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(o&&S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[ue]=[];for(let me=0;me<S.mipmaps.length;me++)k.__webglFramebuffer[ue][me]=s.createFramebuffer()}else k.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)k.__webglFramebuffer[ue]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(ne)if(i.drawBuffers){let ue=T.texture;for(let me=0,Re=ue.length;me<Re;me++){let ke=n.get(ue[me]);ke.__webglTexture===void 0&&(ke.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&_e(T)===!1){let ue=ne?S:[S];k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let me=0;me<ue.length;me++){let Re=ue[me];k.__webglColorRenderbuffer[me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[me]);let ke=r.convert(Re.format,Re.colorSpace),Q=r.convert(Re.type),qe=w(Re.internalFormat,ke,Q,Re.colorSpace,T.isXRRenderTarget===!0),R=Ie(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,R,qe,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,k.__webglColorRenderbuffer[me])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),De(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ee){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),G(s.TEXTURE_CUBE_MAP,S,ye);for(let ue=0;ue<6;ue++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let me=0;me<S.mipmaps.length;me++)xe(k.__webglFramebuffer[ue][me],T,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,me);else xe(k.__webglFramebuffer[ue],T,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);x(S,ye)&&y(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ne){let ue=T.texture;for(let me=0,Re=ue.length;me<Re;me++){let ke=ue[me],Q=n.get(ke);t.bindTexture(s.TEXTURE_2D,Q.__webglTexture),G(s.TEXTURE_2D,ke,ye),xe(k.__webglFramebuffer,T,ke,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,0),x(ke,ye)&&y(s.TEXTURE_2D)}t.unbindTexture()}else{let ue=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?ue=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ue,ie.__webglTexture),G(ue,S,ye),o&&S.mipmaps&&S.mipmaps.length>0)for(let me=0;me<S.mipmaps.length;me++)xe(k.__webglFramebuffer[me],T,S,s.COLOR_ATTACHMENT0,ue,me);else xe(k.__webglFramebuffer,T,S,s.COLOR_ATTACHMENT0,ue,0);x(S,ye)&&y(ue),t.unbindTexture()}T.depthBuffer&&Ee(T)}function St(T){let S=m(T)||o,k=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let ie=0,ee=k.length;ie<ee;ie++){let ne=k[ie];if(x(ne,S)){let ye=T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ue=n.get(ne).__webglTexture;t.bindTexture(ye,ue),y(ye),t.unbindTexture()}}}function Te(T){if(o&&T.samples>0&&_e(T)===!1){let S=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],k=T.width,ie=T.height,ee=s.COLOR_BUFFER_BIT,ne=[],ye=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=n.get(T),me=T.isWebGLMultipleRenderTargets===!0;if(me)for(let Re=0;Re<S.length;Re++)t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Re=0;Re<S.length;Re++){ne.push(s.COLOR_ATTACHMENT0+Re),T.depthBuffer&&ne.push(ye);let ke=ue.__ignoreDepthValues!==void 0?ue.__ignoreDepthValues:!1;if(ke===!1&&(T.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),me&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ue.__webglColorRenderbuffer[Re]),ke===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[ye]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[ye])),me){let Q=n.get(S[Re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Q,0)}s.blitFramebuffer(0,0,k,ie,0,0,k,ie,ee,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ne)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),me)for(let Re=0;Re<S.length;Re++){t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,ue.__webglColorRenderbuffer[Re]);let ke=n.get(S[Re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,ke,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}}function Ie(T){return Math.min(i.maxSamples,T.samples)}function _e(T){let S=n.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function at(T){let S=a.render.frame;d.get(T)!==S&&(d.set(T,S),T.update())}function Ue(T,S){let k=T.colorSpace,ie=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Io||k!==yt&&k!==Jt&&(et.getTransfer(k)===ot?o===!1?e.has("EXT_sRGB")===!0&&ie===jt?(T.format=Io,T.minFilter=kt,T.generateMipmaps=!1):S=Hr.sRGBToLinear(S):(ie!==jt||ee!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}this.allocateTextureUnit=I,this.resetTextureUnits=q,this.setTexture2D=W,this.setTexture2DArray=K,this.setTexture3D=$,this.setTextureCube=X,this.rebindTextures=Ye,this.setupRenderTarget=O,this.updateRenderTargetMipmap=St,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=_e}function z_(s,e,t){let n=t.isWebGL2;function i(r,a=Jt){let o,l=et.getTransfer(a);if(r===Zn)return s.UNSIGNED_BYTE;if(r===_u)return s.UNSIGNED_SHORT_4_4_4_4;if(r===yu)return s.UNSIGNED_SHORT_5_5_5_1;if(r===vf)return s.BYTE;if(r===Sf)return s.SHORT;if(r===hl)return s.UNSIGNED_SHORT;if(r===gu)return s.INT;if(r===$n)return s.UNSIGNED_INT;if(r===Pn)return s.FLOAT;if(r===Ds)return n?s.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===bf)return s.ALPHA;if(r===jt)return s.RGBA;if(r===Mf)return s.LUMINANCE;if(r===Tf)return s.LUMINANCE_ALPHA;if(r===gi)return s.DEPTH_COMPONENT;if(r===es)return s.DEPTH_STENCIL;if(r===Io)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===wf)return s.RED;if(r===xu)return s.RED_INTEGER;if(r===Af)return s.RG;if(r===vu)return s.RG_INTEGER;if(r===Su)return s.RGBA_INTEGER;if(r===$a||r===Ya||r===qa||r===Ka)if(l===ot)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===$a)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ya)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===qa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ka)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===$a)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ya)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===qa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ka)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Dc||r===Nc||r===Uc||r===Oc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Dc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Nc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Uc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Oc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===bu)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===kc||r===Bc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===kc)return l===ot?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Bc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Fc||r===zc||r===Hc||r===Vc||r===Gc||r===Wc||r===Xc||r===$c||r===Yc||r===qc||r===Kc||r===Zc||r===jc||r===Jc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Fc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===zc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Hc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Vc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Gc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Wc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Xc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===$c)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Yc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===qc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Kc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Zc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===jc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Jc)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Za||r===Qc||r===eh)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Za)return l===ot?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Qc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===eh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ef||r===th||r===nh||r===ih)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Za)return o.COMPRESSED_RED_RGTC1_EXT;if(r===th)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===nh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ih)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===mi?n?s.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Xo=class extends gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},yn=class extends ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},H_={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=d.position.distanceTo(u.position),h=.02,g=.005;c.inputState.pinching&&f>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(H_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$o=class extends vn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,f=null,h=null,g=null,_=t.getContextAttributes(),m=null,p=null,x=[],y=[],w=new we,L=null,C=new gt;C.layers.enable(1),C.viewport=new nt;let E=new gt;E.layers.enable(2),E.viewport=new nt;let V=[C,E],b=new Xo;b.layers.enable(1),b.layers.enable(2);let A=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=x[G];return J===void 0&&(J=new Is,x[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=x[G];return J===void 0&&(J=new Is,x[G]=J),J.getGripSpace()},this.getHand=function(G){let J=x[G];return J===void 0&&(J=new Is,x[G]=J),J.getHandSpace()};function Z(G){let J=y.indexOf(G.inputSource);if(J===-1)return;let de=x[J];de!==void 0&&(de.update(G.inputSource,G.frame,c||a),de.dispatchEvent({type:G.type,data:G.inputSource}))}function q(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",I);for(let G=0;G<x.length;G++){let J=y[G];J!==null&&(y[G]=null,x[G].disconnect(J))}A=null,z=null,e.setRenderTarget(m),h=null,f=null,u=null,i=null,p=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",q),i.addEventListener("inputsourceschange",I),_.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(w),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let J={antialias:i.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(i,t,J),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),p=new Dn(h.framebufferWidth,h.framebufferHeight,{format:jt,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let J=null,de=null,Se=null;_.depth&&(Se=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=_.stencil?es:gi,de=_.stencil?mi:$n);let xe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(xe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),p=new Dn(f.textureWidth,f.textureHeight,{format:jt,type:Zn,depthTexture:new Kr(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let De=e.properties.get(p);De.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),fe.setContext(i),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function I(G){for(let J=0;J<G.removed.length;J++){let de=G.removed[J],Se=y.indexOf(de);Se>=0&&(y[Se]=null,x[Se].disconnect(de))}for(let J=0;J<G.added.length;J++){let de=G.added[J],Se=y.indexOf(de);if(Se===-1){for(let De=0;De<x.length;De++)if(De>=y.length){y.push(de),Se=De;break}else if(y[De]===null){y[De]=de,Se=De;break}if(Se===-1)break}let xe=x[Se];xe&&xe.connect(de)}}let U=new P,W=new P;function K(G,J,de){U.setFromMatrixPosition(J.matrixWorld),W.setFromMatrixPosition(de.matrixWorld);let Se=U.distanceTo(W),xe=J.projectionMatrix.elements,De=de.projectionMatrix.elements,Ne=xe[14]/(xe[10]-1),Ee=xe[14]/(xe[10]+1),Ye=(xe[9]+1)/xe[5],O=(xe[9]-1)/xe[5],St=(xe[8]-1)/xe[0],Te=(De[8]+1)/De[0],Ie=Ne*St,_e=Ne*Te,at=Se/(-St+Te),Ue=at*-St;J.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ue),G.translateZ(at),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let T=Ne+at,S=Ee+at,k=Ie-Ue,ie=_e+(Se-Ue),ee=Ye*Ee/S*T,ne=O*Ee/S*T;G.projectionMatrix.makePerspective(k,ie,ee,ne,T,S),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function $(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;b.near=E.near=C.near=G.near,b.far=E.far=C.far=G.far,(A!==b.near||z!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),A=b.near,z=b.far);let J=G.parent,de=b.cameras;$(b,J);for(let Se=0;Se<de.length;Se++)$(de[Se],J);de.length===2?K(b,C,E):b.projectionMatrix.copy(C.projectionMatrix),X(G,b,J)};function X(G,J,de){de===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(de.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ns*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=G)};let te=null;function se(G,J){if(d=J.getViewerPose(c||a),g=J,d!==null){let de=d.views;h!==null&&(e.setRenderTargetFramebuffer(p,h.framebuffer),e.setRenderTarget(p));let Se=!1;de.length!==b.cameras.length&&(b.cameras.length=0,Se=!0);for(let xe=0;xe<de.length;xe++){let De=de[xe],Ne=null;if(h!==null)Ne=h.getViewport(De);else{let Ye=u.getViewSubImage(f,De);Ne=Ye.viewport,xe===0&&(e.setRenderTargetTextures(p,Ye.colorTexture,f.ignoreDepthValues?void 0:Ye.depthStencilTexture),e.setRenderTarget(p))}let Ee=V[xe];Ee===void 0&&(Ee=new gt,Ee.layers.enable(xe),Ee.viewport=new nt,V[xe]=Ee),Ee.matrix.fromArray(De.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(De.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),xe===0&&(b.matrix.copy(Ee.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Se===!0&&b.cameras.push(Ee)}}for(let de=0;de<x.length;de++){let Se=y[de],xe=x[de];Se!==null&&xe!==void 0&&xe.update(Se,J,c||a)}te&&te(G,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let fe=new Pu;fe.setAnimationLoop(se),this.setAnimationLoop=function(G){te=G},this.dispose=function(){}}};function V_(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Cu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,y,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p).envMap;if(x&&(m.envMap.value=x,m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let y=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*y,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function G_(s,e,t,n){let i={},r={},a=[],o=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(x,y){let w=y.program;n.uniformBlockBinding(x,w)}function c(x,y){let w=i[x.id];w===void 0&&(g(x),w=d(x),i[x.id]=w,x.addEventListener("dispose",m));let L=y.program;n.updateUBOMapping(x,L);let C=e.render.frame;r[x.id]!==C&&(f(x),r[x.id]=C)}function d(x){let y=u();x.__bindingPointIndex=y;let w=s.createBuffer(),L=x.__size,C=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,L,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,w),w}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let y=i[x.id],w=x.uniforms,L=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let C=0,E=w.length;C<E;C++){let V=Array.isArray(w[C])?w[C]:[w[C]];for(let b=0,A=V.length;b<A;b++){let z=V[b];if(h(z,C,b,L)===!0){let Z=z.__offset,q=Array.isArray(z.value)?z.value:[z.value],I=0;for(let U=0;U<q.length;U++){let W=q[U],K=_(W);typeof W=="number"||typeof W=="boolean"?(z.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,Z+I,z.__data)):W.isMatrix3?(z.__data[0]=W.elements[0],z.__data[1]=W.elements[1],z.__data[2]=W.elements[2],z.__data[3]=0,z.__data[4]=W.elements[3],z.__data[5]=W.elements[4],z.__data[6]=W.elements[5],z.__data[7]=0,z.__data[8]=W.elements[6],z.__data[9]=W.elements[7],z.__data[10]=W.elements[8],z.__data[11]=0):(W.toArray(z.__data,I),I+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Z,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,y,w,L){let C=x.value,E=y+"_"+w;if(L[E]===void 0)return typeof C=="number"||typeof C=="boolean"?L[E]=C:L[E]=C.clone(),!0;{let V=L[E];if(typeof C=="number"||typeof C=="boolean"){if(V!==C)return L[E]=C,!0}else if(V.equals(C)===!1)return V.copy(C),!0}return!1}function g(x){let y=x.uniforms,w=0,L=16;for(let E=0,V=y.length;E<V;E++){let b=Array.isArray(y[E])?y[E]:[y[E]];for(let A=0,z=b.length;A<z;A++){let Z=b[A],q=Array.isArray(Z.value)?Z.value:[Z.value];for(let I=0,U=q.length;I<U;I++){let W=q[I],K=_(W),$=w%L;$!==0&&L-$<K.boundary&&(w+=L-$),Z.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=w,w+=K.storage}}}let C=w%L;return C>0&&(w+=L-C),x.__size=w,x.__cache={},this}function _(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){let y=x.target;y.removeEventListener("dispose",m);let w=a.indexOf(y.__bindingPointIndex);a.splice(w,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let x in i)s.deleteBuffer(i[x]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var ks=class{constructor(e={}){let{canvas:t=Qf(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let h=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,p=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rt,this._useLegacyLights=!1,this.toneMapping=Kn,this.toneMappingExposure=1;let y=this,w=!1,L=0,C=0,E=null,V=-1,b=null,A=new nt,z=new nt,Z=null,q=new Pe(0),I=0,U=t.width,W=t.height,K=1,$=null,X=null,te=new nt(0,0,U,W),se=new nt(0,0,U,W),fe=!1,G=new Os,J=!1,de=!1,Se=null,xe=new Xe,De=new we,Ne=new P,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ye(){return E===null?K:1}let O=n;function St(M,N){for(let F=0;F<M.length;F++){let H=M[F],B=t.getContext(H,N);if(B!==null)return B}return null}try{let M={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",ae,!1),O===null){let N=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&N.shift(),O=St(N,M),O===null)throw St(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&O instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),O.getShaderPrecisionFormat===void 0&&(O.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Te,Ie,_e,at,Ue,T,S,k,ie,ee,ne,ye,ue,me,Re,ke,Q,qe,R,j,ce,re,ve,Ve;function Ke(){Te=new l0(O),Ie=new n0(O,Te,e),Te.init(Ie),re=new z_(O,Te,Ie),_e=new B_(O,Te,Ie),at=new u0(O),Ue=new A_,T=new F_(O,Te,_e,Ue,Ie,re,at),S=new s0(y),k=new o0(y),ie=new xp(O,Ie),ve=new e0(O,Te,ie,Ie),ee=new c0(O,ie,at,ve),ne=new m0(O,ee,ie,at),R=new p0(O,Ie,T),ke=new i0(Ue),ye=new w_(y,S,k,Te,Ie,ve,ke),ue=new V_(y,Ue),me=new R_,Re=new N_(Te,Ie),qe=new Qg(y,S,k,_e,ne,f,l),Q=new k_(y,ne,Ie),Ve=new G_(O,at,Ie,_e),j=new t0(O,Te,at,Ie),ce=new h0(O,Te,at,Ie),at.programs=ye.programs,y.capabilities=Ie,y.extensions=Te,y.properties=Ue,y.renderLists=me,y.shadowMap=Q,y.state=_e,y.info=at}Ke();let ze=new $o(y,O);this.xr=ze,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let M=Te.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Te.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(M){M!==void 0&&(K=M,this.setSize(U,W,!1))},this.getSize=function(M){return M.set(U,W)},this.setSize=function(M,N,F=!0){if(ze.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=M,W=N,t.width=Math.floor(M*K),t.height=Math.floor(N*K),F===!0&&(t.style.width=M+"px",t.style.height=N+"px"),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(U*K,W*K).floor()},this.setDrawingBufferSize=function(M,N,F){U=M,W=N,K=F,t.width=Math.floor(M*F),t.height=Math.floor(N*F),this.setViewport(0,0,M,N)},this.getCurrentViewport=function(M){return M.copy(A)},this.getViewport=function(M){return M.copy(te)},this.setViewport=function(M,N,F,H){M.isVector4?te.set(M.x,M.y,M.z,M.w):te.set(M,N,F,H),_e.viewport(A.copy(te).multiplyScalar(K).floor())},this.getScissor=function(M){return M.copy(se)},this.setScissor=function(M,N,F,H){M.isVector4?se.set(M.x,M.y,M.z,M.w):se.set(M,N,F,H),_e.scissor(z.copy(se).multiplyScalar(K).floor())},this.getScissorTest=function(){return fe},this.setScissorTest=function(M){_e.setScissorTest(fe=M)},this.setOpaqueSort=function(M){$=M},this.setTransparentSort=function(M){X=M},this.getClearColor=function(M){return M.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor.apply(qe,arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha.apply(qe,arguments)},this.clear=function(M=!0,N=!0,F=!0){let H=0;if(M){let B=!1;if(E!==null){let pe=E.texture.format;B=pe===Su||pe===vu||pe===xu}if(B){let pe=E.texture.type,Me=pe===Zn||pe===$n||pe===hl||pe===mi||pe===_u||pe===yu,Ce=qe.getClearColor(),Le=qe.getClearAlpha(),He=Ce.r,Oe=Ce.g,Be=Ce.b;Me?(h[0]=He,h[1]=Oe,h[2]=Be,h[3]=Le,O.clearBufferuiv(O.COLOR,0,h)):(g[0]=He,g[1]=Oe,g[2]=Be,g[3]=Le,O.clearBufferiv(O.COLOR,0,g))}else H|=O.COLOR_BUFFER_BIT}N&&(H|=O.DEPTH_BUFFER_BIT),F&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),me.dispose(),Re.dispose(),Ue.dispose(),S.dispose(),k.dispose(),ne.dispose(),ve.dispose(),Ve.dispose(),ye.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",Dt),ze.removeEventListener("sessionend",it),Se&&(Se.dispose(),Se=null),Nt.stop()};function le(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let M=at.autoReset,N=Q.enabled,F=Q.autoUpdate,H=Q.needsUpdate,B=Q.type;Ke(),at.autoReset=M,Q.enabled=N,Q.autoUpdate=F,Q.needsUpdate=H,Q.type=B}function ae(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function oe(M){let N=M.target;N.removeEventListener("dispose",oe),Ae(N)}function Ae(M){be(M),Ue.remove(M)}function be(M){let N=Ue.get(M).programs;N!==void 0&&(N.forEach(function(F){ye.releaseProgram(F)}),M.isShaderMaterial&&ye.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,F,H,B,pe){N===null&&(N=Ee);let Me=B.isMesh&&B.matrixWorld.determinant()<0,Ce=fd(M,N,F,H,B);_e.setMaterial(H,Me);let Le=F.index,He=1;if(H.wireframe===!0){if(Le=ee.getWireframeAttribute(F),Le===void 0)return;He=2}let Oe=F.drawRange,Be=F.attributes.position,ut=Oe.start*He,Vt=(Oe.start+Oe.count)*He;pe!==null&&(ut=Math.max(ut,pe.start*He),Vt=Math.min(Vt,(pe.start+pe.count)*He)),Le!==null?(ut=Math.max(ut,0),Vt=Math.min(Vt,Le.count)):Be!=null&&(ut=Math.max(ut,0),Vt=Math.min(Vt,Be.count));let Mt=Vt-ut;if(Mt<0||Mt===1/0)return;ve.setup(B,H,Ce,F,Le);let bn,lt=j;if(Le!==null&&(bn=ie.get(Le),lt=ce,lt.setIndex(bn)),B.isMesh)H.wireframe===!0?(_e.setLineWidth(H.wireframeLinewidth*Ye()),lt.setMode(O.LINES)):lt.setMode(O.TRIANGLES);else if(B.isLine){let Ge=H.linewidth;Ge===void 0&&(Ge=1),_e.setLineWidth(Ge*Ye()),B.isLineSegments?lt.setMode(O.LINES):B.isLineLoop?lt.setMode(O.LINE_LOOP):lt.setMode(O.LINE_STRIP)}else B.isPoints?lt.setMode(O.POINTS):B.isSprite&&lt.setMode(O.TRIANGLES);if(B.isBatchedMesh)lt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)lt.renderInstances(ut,Mt,B.count);else if(F.isInstancedBufferGeometry){let Ge=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Da=Math.min(F.instanceCount,Ge);lt.renderInstances(ut,Mt,Da)}else lt.render(ut,Mt)};function je(M,N,F){M.transparent===!0&&M.side===Bt&&M.forceSinglePass===!1?(M.side=wt,M.needsUpdate=!0,Js(M,N,F),M.side=xn,M.needsUpdate=!0,Js(M,N,F),M.side=Bt):Js(M,N,F)}this.compile=function(M,N,F=null){F===null&&(F=M),m=Re.get(F),m.init(),x.push(m),F.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),M!==F&&M.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights(y._useLegacyLights);let H=new Set;return M.traverse(function(B){let pe=B.material;if(pe)if(Array.isArray(pe))for(let Me=0;Me<pe.length;Me++){let Ce=pe[Me];je(Ce,F,B),H.add(Ce)}else je(pe,F,B),H.add(pe)}),x.pop(),m=null,H},this.compileAsync=function(M,N,F=null){let H=this.compile(M,N,F);return new Promise(B=>{function pe(){if(H.forEach(function(Me){Ue.get(Me).currentProgram.isReady()&&H.delete(Me)}),H.size===0){B(M);return}setTimeout(pe,10)}Te.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Je=null;function bt(M){Je&&Je(M)}function Dt(){Nt.stop()}function it(){Nt.start()}let Nt=new Pu;Nt.setAnimationLoop(bt),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(M){Je=M,ze.setAnimationLoop(M),M===null?Nt.stop():Nt.start()},ze.addEventListener("sessionstart",Dt),ze.addEventListener("sessionend",it),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(N),N=ze.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,N,E),m=Re.get(M,x.length),m.init(),x.push(m),xe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),G.setFromProjectionMatrix(xe),de=this.localClippingEnabled,J=ke.init(this.clippingPlanes,de),_=me.get(M,p.length),_.init(),p.push(_),dn(M,N,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort($,X),this.info.render.frame++,J===!0&&ke.beginShadows();let F=m.state.shadowsArray;if(Q.render(F,M,N),J===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset(),qe.render(_,M),m.setupLights(y._useLegacyLights),N.isArrayCamera){let H=N.cameras;for(let B=0,pe=H.length;B<pe;B++){let Me=H[B];ec(_,M,Me,Me.viewport)}}else ec(_,M,N);E!==null&&(T.updateMultisampleRenderTarget(E),T.updateRenderTargetMipmap(E)),M.isScene===!0&&M.onAfterRender(y,M,N),ve.resetDefaultState(),V=-1,b=null,x.pop(),x.length>0?m=x[x.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function dn(M,N,F,H){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)F=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||G.intersectsSprite(M)){H&&Ne.setFromMatrixPosition(M.matrixWorld).applyMatrix4(xe);let Me=ne.update(M),Ce=M.material;Ce.visible&&_.push(M,Me,Ce,F,Ne.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||G.intersectsObject(M))){let Me=ne.update(M),Ce=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ne.copy(M.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ne.copy(Me.boundingSphere.center)),Ne.applyMatrix4(M.matrixWorld).applyMatrix4(xe)),Array.isArray(Ce)){let Le=Me.groups;for(let He=0,Oe=Le.length;He<Oe;He++){let Be=Le[He],ut=Ce[Be.materialIndex];ut&&ut.visible&&_.push(M,Me,ut,F,Ne.z,Be)}}else Ce.visible&&_.push(M,Me,Ce,F,Ne.z,null)}}let pe=M.children;for(let Me=0,Ce=pe.length;Me<Ce;Me++)dn(pe[Me],N,F,H)}function ec(M,N,F,H){let B=M.opaque,pe=M.transmissive,Me=M.transparent;m.setupLightsView(F),J===!0&&ke.setGlobalState(y.clippingPlanes,F),pe.length>0&&dd(B,pe,N,F),H&&_e.viewport(A.copy(H)),B.length>0&&js(B,N,F),pe.length>0&&js(pe,N,F),Me.length>0&&js(Me,N,F),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function dd(M,N,F,H){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;let pe=Ie.isWebGL2;Se===null&&(Se=new Dn(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")?Ds:Zn,minFilter:jn,samples:pe?4:0})),y.getDrawingBufferSize(De),pe?Se.setSize(De.x,De.y):Se.setSize(zr(De.x),zr(De.y));let Me=y.getRenderTarget();y.setRenderTarget(Se),y.getClearColor(q),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear();let Ce=y.toneMapping;y.toneMapping=Kn,js(M,F,H),T.updateMultisampleRenderTarget(Se),T.updateRenderTargetMipmap(Se);let Le=!1;for(let He=0,Oe=N.length;He<Oe;He++){let Be=N[He],ut=Be.object,Vt=Be.geometry,Mt=Be.material,bn=Be.group;if(Mt.side===Bt&&ut.layers.test(H.layers)){let lt=Mt.side;Mt.side=wt,Mt.needsUpdate=!0,tc(ut,F,H,Vt,Mt,bn),Mt.side=lt,Mt.needsUpdate=!0,Le=!0}}Le===!0&&(T.updateMultisampleRenderTarget(Se),T.updateRenderTargetMipmap(Se)),y.setRenderTarget(Me),y.setClearColor(q,I),y.toneMapping=Ce}function js(M,N,F){let H=N.isScene===!0?N.overrideMaterial:null;for(let B=0,pe=M.length;B<pe;B++){let Me=M[B],Ce=Me.object,Le=Me.geometry,He=H===null?Me.material:H,Oe=Me.group;Ce.layers.test(F.layers)&&tc(Ce,N,F,Le,He,Oe)}}function tc(M,N,F,H,B,pe){M.onBeforeRender(y,N,F,H,B,pe),M.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),B.onBeforeRender(y,N,F,H,M,pe),B.transparent===!0&&B.side===Bt&&B.forceSinglePass===!1?(B.side=wt,B.needsUpdate=!0,y.renderBufferDirect(F,N,H,B,M,pe),B.side=xn,B.needsUpdate=!0,y.renderBufferDirect(F,N,H,B,M,pe),B.side=Bt):y.renderBufferDirect(F,N,H,B,M,pe),M.onAfterRender(y,N,F,H,B,pe)}function Js(M,N,F){N.isScene!==!0&&(N=Ee);let H=Ue.get(M),B=m.state.lights,pe=m.state.shadowsArray,Me=B.state.version,Ce=ye.getParameters(M,B.state,pe,N,F),Le=ye.getProgramCacheKey(Ce),He=H.programs;H.environment=M.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(M.isMeshStandardMaterial?k:S).get(M.envMap||H.environment),He===void 0&&(M.addEventListener("dispose",oe),He=new Map,H.programs=He);let Oe=He.get(Le);if(Oe!==void 0){if(H.currentProgram===Oe&&H.lightsStateVersion===Me)return ic(M,Ce),Oe}else Ce.uniforms=ye.getUniforms(M),M.onBuild(F,Ce,y),M.onBeforeCompile(Ce,y),Oe=ye.acquireProgram(Ce,Le),He.set(Le,Oe),H.uniforms=Ce.uniforms;let Be=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Be.clippingPlanes=ke.uniform),ic(M,Ce),H.needsLights=md(M),H.lightsStateVersion=Me,H.needsLights&&(Be.ambientLightColor.value=B.state.ambient,Be.lightProbe.value=B.state.probe,Be.directionalLights.value=B.state.directional,Be.directionalLightShadows.value=B.state.directionalShadow,Be.spotLights.value=B.state.spot,Be.spotLightShadows.value=B.state.spotShadow,Be.rectAreaLights.value=B.state.rectArea,Be.ltc_1.value=B.state.rectAreaLTC1,Be.ltc_2.value=B.state.rectAreaLTC2,Be.pointLights.value=B.state.point,Be.pointLightShadows.value=B.state.pointShadow,Be.hemisphereLights.value=B.state.hemi,Be.directionalShadowMap.value=B.state.directionalShadowMap,Be.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Be.spotShadowMap.value=B.state.spotShadowMap,Be.spotLightMatrix.value=B.state.spotLightMatrix,Be.spotLightMap.value=B.state.spotLightMap,Be.pointShadowMap.value=B.state.pointShadowMap,Be.pointShadowMatrix.value=B.state.pointShadowMatrix),H.currentProgram=Oe,H.uniformsList=null,Oe}function nc(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=ji.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function ic(M,N){let F=Ue.get(M);F.outputColorSpace=N.outputColorSpace,F.batching=N.batching,F.instancing=N.instancing,F.instancingColor=N.instancingColor,F.skinning=N.skinning,F.morphTargets=N.morphTargets,F.morphNormals=N.morphNormals,F.morphColors=N.morphColors,F.morphTargetsCount=N.morphTargetsCount,F.numClippingPlanes=N.numClippingPlanes,F.numIntersection=N.numClipIntersection,F.vertexAlphas=N.vertexAlphas,F.vertexTangents=N.vertexTangents,F.toneMapping=N.toneMapping}function fd(M,N,F,H,B){N.isScene!==!0&&(N=Ee),T.resetTextureUnits();let pe=N.fog,Me=H.isMeshStandardMaterial?N.environment:null,Ce=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:yt,Le=(H.isMeshStandardMaterial?k:S).get(H.envMap||Me),He=H.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Oe=!!F.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Be=!!F.morphAttributes.position,ut=!!F.morphAttributes.normal,Vt=!!F.morphAttributes.color,Mt=Kn;H.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Mt=y.toneMapping);let bn=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,lt=bn!==void 0?bn.length:0,Ge=Ue.get(H),Da=m.state.lights;if(J===!0&&(de===!0||M!==b)){let Kt=M===b&&H.id===V;ke.setState(H,M,Kt)}let ht=!1;H.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Da.state.version||Ge.outputColorSpace!==Ce||B.isBatchedMesh&&Ge.batching===!1||!B.isBatchedMesh&&Ge.batching===!0||B.isInstancedMesh&&Ge.instancing===!1||!B.isInstancedMesh&&Ge.instancing===!0||B.isSkinnedMesh&&Ge.skinning===!1||!B.isSkinnedMesh&&Ge.skinning===!0||B.isInstancedMesh&&Ge.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ge.instancingColor===!1&&B.instanceColor!==null||Ge.envMap!==Le||H.fog===!0&&Ge.fog!==pe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ke.numPlanes||Ge.numIntersection!==ke.numIntersection)||Ge.vertexAlphas!==He||Ge.vertexTangents!==Oe||Ge.morphTargets!==Be||Ge.morphNormals!==ut||Ge.morphColors!==Vt||Ge.toneMapping!==Mt||Ie.isWebGL2===!0&&Ge.morphTargetsCount!==lt)&&(ht=!0):(ht=!0,Ge.__version=H.version);let ai=Ge.currentProgram;ht===!0&&(ai=Js(H,N,B));let sc=!1,ms=!1,Na=!1,Ct=ai.getUniforms(),oi=Ge.uniforms;if(_e.useProgram(ai.program)&&(sc=!0,ms=!0,Na=!0),H.id!==V&&(V=H.id,ms=!0),sc||b!==M){Ct.setValue(O,"projectionMatrix",M.projectionMatrix),Ct.setValue(O,"viewMatrix",M.matrixWorldInverse);let Kt=Ct.map.cameraPosition;Kt!==void 0&&Kt.setValue(O,Ne.setFromMatrixPosition(M.matrixWorld)),Ie.logarithmicDepthBuffer&&Ct.setValue(O,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ct.setValue(O,"isOrthographic",M.isOrthographicCamera===!0),b!==M&&(b=M,ms=!0,Na=!0)}if(B.isSkinnedMesh){Ct.setOptional(O,B,"bindMatrix"),Ct.setOptional(O,B,"bindMatrixInverse");let Kt=B.skeleton;Kt&&(Ie.floatVertexTextures?(Kt.boneTexture===null&&Kt.computeBoneTexture(),Ct.setValue(O,"boneTexture",Kt.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}B.isBatchedMesh&&(Ct.setOptional(O,B,"batchingTexture"),Ct.setValue(O,"batchingTexture",B._matricesTexture,T));let Ua=F.morphAttributes;if((Ua.position!==void 0||Ua.normal!==void 0||Ua.color!==void 0&&Ie.isWebGL2===!0)&&R.update(B,F,ai),(ms||Ge.receiveShadow!==B.receiveShadow)&&(Ge.receiveShadow=B.receiveShadow,Ct.setValue(O,"receiveShadow",B.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(oi.envMap.value=Le,oi.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),ms&&(Ct.setValue(O,"toneMappingExposure",y.toneMappingExposure),Ge.needsLights&&pd(oi,Na),pe&&H.fog===!0&&ue.refreshFogUniforms(oi,pe),ue.refreshMaterialUniforms(oi,H,K,W,Se),ji.upload(O,nc(Ge),oi,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ji.upload(O,nc(Ge),oi,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ct.setValue(O,"center",B.center),Ct.setValue(O,"modelViewMatrix",B.modelViewMatrix),Ct.setValue(O,"normalMatrix",B.normalMatrix),Ct.setValue(O,"modelMatrix",B.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Kt=H.uniformsGroups;for(let Oa=0,gd=Kt.length;Oa<gd;Oa++)if(Ie.isWebGL2){let rc=Kt[Oa];Ve.update(rc,ai),Ve.bind(rc,ai)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ai}function pd(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function md(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(M,N,F){Ue.get(M.texture).__webglTexture=N,Ue.get(M.depthTexture).__webglTexture=F;let H=Ue.get(M);H.__hasExternalTextures=!0,H.__hasExternalTextures&&(H.__autoAllocateDepthBuffer=F===void 0,H.__autoAllocateDepthBuffer||Te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(M,N){let F=Ue.get(M);F.__webglFramebuffer=N,F.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,F=0){E=M,L=N,C=F;let H=!0,B=null,pe=!1,Me=!1;if(M){let Le=Ue.get(M);Le.__useDefaultFramebuffer!==void 0?(_e.bindFramebuffer(O.FRAMEBUFFER,null),H=!1):Le.__webglFramebuffer===void 0?T.setupRenderTarget(M):Le.__hasExternalTextures&&T.rebindTextures(M,Ue.get(M.texture).__webglTexture,Ue.get(M.depthTexture).__webglTexture);let He=M.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Me=!0);let Oe=Ue.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Oe[N])?B=Oe[N][F]:B=Oe[N],pe=!0):Ie.isWebGL2&&M.samples>0&&T.useMultisampledRTT(M)===!1?B=Ue.get(M).__webglMultisampledFramebuffer:Array.isArray(Oe)?B=Oe[F]:B=Oe,A.copy(M.viewport),z.copy(M.scissor),Z=M.scissorTest}else A.copy(te).multiplyScalar(K).floor(),z.copy(se).multiplyScalar(K).floor(),Z=fe;if(_e.bindFramebuffer(O.FRAMEBUFFER,B)&&Ie.drawBuffers&&H&&_e.drawBuffers(M,B),_e.viewport(A),_e.scissor(z),_e.setScissorTest(Z),pe){let Le=Ue.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,Le.__webglTexture,F)}else if(Me){let Le=Ue.get(M.texture),He=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Le.__webglTexture,F||0,He)}V=-1},this.readRenderTargetPixels=function(M,N,F,H,B,pe,Me){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me]),Ce){_e.bindFramebuffer(O.FRAMEBUFFER,Ce);try{let Le=M.texture,He=Le.format,Oe=Le.type;if(He!==jt&&re.convert(He)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Be=Oe===Ds&&(Te.has("EXT_color_buffer_half_float")||Ie.isWebGL2&&Te.has("EXT_color_buffer_float"));if(Oe!==Zn&&re.convert(Oe)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Oe===Pn&&(Ie.isWebGL2||Te.has("OES_texture_float")||Te.has("WEBGL_color_buffer_float")))&&!Be){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-H&&F>=0&&F<=M.height-B&&O.readPixels(N,F,H,B,re.convert(He),re.convert(Oe),pe)}finally{let Le=E!==null?Ue.get(E).__webglFramebuffer:null;_e.bindFramebuffer(O.FRAMEBUFFER,Le)}}},this.copyFramebufferToTexture=function(M,N,F=0){let H=Math.pow(2,-F),B=Math.floor(N.image.width*H),pe=Math.floor(N.image.height*H);T.setTexture2D(N,0),O.copyTexSubImage2D(O.TEXTURE_2D,F,0,0,M.x,M.y,B,pe),_e.unbindTexture()},this.copyTextureToTexture=function(M,N,F,H=0){let B=N.image.width,pe=N.image.height,Me=re.convert(F.format),Ce=re.convert(F.type);T.setTexture2D(F,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment),N.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,H,M.x,M.y,B,pe,Me,Ce,N.image.data):N.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,H,M.x,M.y,N.mipmaps[0].width,N.mipmaps[0].height,Me,N.mipmaps[0].data):O.texSubImage2D(O.TEXTURE_2D,H,M.x,M.y,Me,Ce,N.image),H===0&&F.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),_e.unbindTexture()},this.copyTextureToTexture3D=function(M,N,F,H,B=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let pe=M.max.x-M.min.x+1,Me=M.max.y-M.min.y+1,Ce=M.max.z-M.min.z+1,Le=re.convert(H.format),He=re.convert(H.type),Oe;if(H.isData3DTexture)T.setTexture3D(H,0),Oe=O.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)T.setTexture2DArray(H,0),Oe=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,H.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,H.unpackAlignment);let Be=O.getParameter(O.UNPACK_ROW_LENGTH),ut=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Vt=O.getParameter(O.UNPACK_SKIP_PIXELS),Mt=O.getParameter(O.UNPACK_SKIP_ROWS),bn=O.getParameter(O.UNPACK_SKIP_IMAGES),lt=F.isCompressedTexture?F.mipmaps[B]:F.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,lt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,lt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,M.min.x),O.pixelStorei(O.UNPACK_SKIP_ROWS,M.min.y),O.pixelStorei(O.UNPACK_SKIP_IMAGES,M.min.z),F.isDataTexture||F.isData3DTexture?O.texSubImage3D(Oe,B,N.x,N.y,N.z,pe,Me,Ce,Le,He,lt.data):F.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),O.compressedTexSubImage3D(Oe,B,N.x,N.y,N.z,pe,Me,Ce,Le,lt.data)):O.texSubImage3D(Oe,B,N.x,N.y,N.z,pe,Me,Ce,Le,He,lt),O.pixelStorei(O.UNPACK_ROW_LENGTH,Be),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ut),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Vt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Mt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,bn),B===0&&H.generateMipmaps&&O.generateMipmap(Oe),_e.unbindTexture()},this.initTexture=function(M){M.isCubeTexture?T.setTextureCube(M,0):M.isData3DTexture?T.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?T.setTexture2DArray(M,0):T.setTexture2D(M,0),_e.unbindTexture()},this.resetState=function(){L=0,C=0,E=null,_e.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ul?"display-p3":"srgb",t.unpackColorSpace=et.workingColorSpace===ga?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===rt?_i:Tu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===_i?rt:yt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Yo=class extends ks{};Yo.prototype.isWebGL1Renderer=!0;var Zr=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},os=class extends ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Bs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Po,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ut=new P,Fs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Yh=new P,qh=new nt,Kh=new nt,W_=new P,Zh=new Xe,Rr=new P,So=new $t,jh=new Xe,bo=new Nn,jr=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lc,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rr),this.boundingBox.expandByPoint(Rr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $t),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rr),this.boundingSphere.expandByPoint(Rr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(i),e.ray.intersectsSphere(So)!==!1&&(jh.copy(i).invert(),bo.copy(e.ray).applyMatrix4(jh),!(this.boundingBox!==null&&bo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;qh.fromBufferAttribute(i.attributes.skinIndex,e),Kh.fromBufferAttribute(i.attributes.skinWeight,e),Yh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Kh.getComponent(r);if(a!==0){let o=qh.getComponent(r);Zh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(W_.copy(Yh).applyMatrix4(Zh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},zs=class extends ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},qo=class extends Rt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=mt,d=mt,u,f){super(null,a,o,l,c,d,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jh=new Xe,X_=new Xe,Jr=class s{constructor(e=[],t=[]){this.uuid=cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:X_;Jh.multiplyMatrices(o,t[r]),Jh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new qo(t,e,e,jt,Pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new zs),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},xi=class extends _t{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xi=new Xe,Qh=new Xe,Cr=[],eu=new Qt,$_=new Xe,Ts=new Ze,ws=new $t,Qr=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xi(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),eu.copy(e.boundingBox).applyMatrix4(Xi),this.boundingBox.union(eu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $t),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),ws.copy(e.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),e.ray.intersectsSphere(ws)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Xi),Qh.multiplyMatrices(n,Xi),Ts.matrixWorld=Qh,Ts.raycast(e,Cr);for(let a=0,o=Cr.length;a<o;a++){let l=Cr[a];l.instanceId=r,l.object=this,t.push(l)}Cr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new xi(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Hs=class extends Yt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tu=new P,nu=new P,iu=new Xe,Mo=new Nn,Pr=new $t,ls=class extends ct{constructor(e=new qt,t=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)tu.fromBufferAttribute(t,i-1),nu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=tu.distanceTo(nu);e.setAttribute("lineDistance",new Ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(i),Pr.radius+=r,e.ray.intersectsSphere(Pr)===!1)return;iu.copy(i).invert(),Mo.copy(e.ray).applyMatrix4(iu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new P,d=new P,u=new P,f=new P,h=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,a.start),x=Math.min(g.count,a.start+a.count);for(let y=p,w=x-1;y<w;y+=h){let L=g.getX(y),C=g.getX(y+1);if(c.fromBufferAttribute(m,L),d.fromBufferAttribute(m,C),Mo.distanceSqToSegment(c,d,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let V=e.ray.origin.distanceTo(f);V<e.near||V>e.far||t.push({distance:V,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),x=Math.min(m.count,a.start+a.count);for(let y=p,w=x-1;y<w;y+=h){if(c.fromBufferAttribute(m,y),d.fromBufferAttribute(m,y+1),Mo.distanceSqToSegment(c,d,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let C=e.ray.origin.distanceTo(f);C<e.near||C>e.far||t.push({distance:C,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},su=new P,ru=new P,ea=class extends ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)su.fromBufferAttribute(t,i),ru.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+su.distanceTo(ru);e.setAttribute("lineDistance",new Ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ta=class extends ls{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vs=class extends Yt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},au=new Xe,Ko=new Nn,Ir=new $t,Lr=new P,na=class extends ct{constructor(e=new qt,t=new Vs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(i),Ir.radius+=r,e.ray.intersectsSphere(Ir)===!1)return;au.copy(i).invert(),Ko.copy(e.ray).applyMatrix4(au);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let g=f,_=h;g<_;g++){let m=c.getX(g);Lr.fromBufferAttribute(u,m),ou(Lr,m,l,i,e,t,this)}}else{let f=Math.max(0,a.start),h=Math.min(u.count,a.start+a.count);for(let g=f,_=h;g<_;g++)Lr.fromBufferAttribute(u,g),ou(Lr,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ou(s,e,t,n,i,r,a){let o=Ko.distanceSqToPoint(s);if(o<t){let l=new P;Ko.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var ia=class extends Rt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var sa=class s extends qt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],d=[],u=e,f=(t-e)/i,h=new P,g=new we;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let p=r+m/n*a;h.x=u*Math.cos(p),h.y=u*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,d.push(g.x,g.y)}u+=f}for(let _=0;_<i;_++){let m=_*(n+1);for(let p=0;p<n;p++){let x=p+m,y=x,w=x+n+1,L=x+n+2,C=x+1;o.push(y,w,C),o.push(w,L,C)}}this.setIndex(o),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var un=class extends Yt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wu,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},en=class extends un{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Dr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Y_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function q_(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function lu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Ou(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Jn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zo=class extends Jn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case rh:r=e,o=2*t-n;break;case ah:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rh:a=e,l=2*n-t;break;case ah:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,h=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,x=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,y=(-1-h)*m+(1.5+h)*_+.5*g,w=h*m-h*_;for(let L=0;L!==o;++L)r[L]=p*a[d+L]+x*a[c+L]+y*a[l+L]+w*a[u+L];return r}},jo=class extends Jn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(i-t),u=1-d;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*d;return r}},Jo=class extends Jn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dr(t,this.TimeBufferType),this.values=Dr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Dr(e.times,Array),values:Dr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ts:t=this.InterpolantFactoryMethodDiscrete;break;case yi:t=this.InterpolantFactoryMethodLinear;break;case ja:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ts;case this.InterpolantFactoryMethodLinear:return yi;case this.InterpolantFactoryMethodSmooth:return ja}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Y_(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ja,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,f=u-n,h=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[h+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let h=0;h!==n;++h)t[f+h]=t[u+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=yi;var Qn=class extends tn{};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=ts;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends tn{};ra.prototype.ValueTypeName="color";var On=class extends tn{};On.prototype.ValueTypeName="number";var Qo=class extends Jn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let d=c+o;c!==d;c+=4)Ht.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sn=class extends tn{InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}};Sn.prototype.ValueTypeName="quaternion";Sn.prototype.DefaultInterpolation=yi;Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends tn{};ei.prototype.ValueTypeName="string";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=ts;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var kn=class extends tn{};kn.prototype.ValueTypeName="vector";var aa=class{constructor(e,t=-1,n,i=Rf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=cn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Z_(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(tn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let d=q_(l);l=lu(l,1,d),c=lu(c,1,d),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new On(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],d=c.name.match(r);if(d&&d.length>1){let u=d[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,h,g,_){if(h.length!==0){let m=[],p=[];Ou(h,m,p,g),m.length!==0&&_.push(new u(f,m,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let h={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)h[f[g].morphTargets[_]]=-1;for(let _ in h){let m=[],p=[];for(let x=0;x!==f[g].morphTargets.length;++x){let y=f[g];m.push(y.time),p.push(y.morphTarget===_?1:0)}i.push(new On(".morphTargetInfluence["+_+"]",m,p))}l=h.length*a}else{let h=".bones["+t[u].name+"]";n(kn,h+".position",f,"pos",i),n(Sn,h+".quaternion",f,"rot",i),n(kn,h+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function K_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return On;case"vector":case"vector2":case"vector3":case"vector4":return kn;case"color":return ra;case"quaternion":return Sn;case"bool":case"boolean":return Qn;case"string":return ei}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Z_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=K_(s.type);if(s.times===void 0){let t=[],n=[];Ou(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Yn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},el=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){o++,r===!1&&i.onStart!==void 0&&i.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,i.onProgress!==void 0&&i.onProgress(d,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,f=c.length;u<f;u+=2){let h=c[u],g=c[u+1];if(h.global&&(h.lastIndex=0),h.test(d))return g}return null}}},j_=new el,Bn=class{constructor(e){this.manager=e!==void 0?e:j_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Bn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rn={},tl=class extends Error{constructor(e,t){super(e),this.response=t}},Gs=class extends Bn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Yn.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Rn[e]!==void 0){Rn[e].push({onLoad:t,onProgress:n,onError:i});return}Rn[e]=[],Rn[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let d=Rn[e],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),h=f?parseInt(f):0,g=h!==0,_=0,m=new ReadableStream({start(p){x();function x(){u.read().then(({done:y,value:w})=>{if(y)p.close();else{_+=w.byteLength;let L=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:h});for(let C=0,E=d.length;C<E;C++){let V=d[C];V.onProgress&&V.onProgress(L)}p.enqueue(w),x()}})}}});return new Response(m)}else throw new tl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,h=new TextDecoder(f);return c.arrayBuffer().then(g=>h.decode(g))}}}).then(c=>{Yn.add(e,c);let d=Rn[e];delete Rn[e];for(let u=0,f=d.length;u<f;u++){let h=d[u];h.onLoad&&h.onLoad(c)}}).catch(c=>{let d=Rn[e];if(d===void 0)throw this.manager.itemError(e),c;delete Rn[e];for(let u=0,f=d.length;u<f;u++){let h=d[u];h.onError&&h.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var nl=class extends Bn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Yn.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Ns("img");function l(){d(),Yn.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){d(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var cs=class extends Bn{constructor(e){super(e)}load(e,t,n,i){let r=new Rt,a=new nl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},vi=class extends ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},oa=class extends vi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},To=new Xe,cu=new P,hu=new P,Ws=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;cu.setFromMatrixPosition(e.matrixWorld),t.position.copy(cu),hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hu),t.updateMatrixWorld(),To.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(To),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(To)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},il=class extends Ws{constructor(){super(new gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=ns*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},la=class extends vi{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new il}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},uu=new Xe,As=new P,wo=new P,sl=class extends Ws{constructor(){super(new gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new we(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),As.setFromMatrixPosition(e.matrixWorld),n.position.copy(As),wo.copy(n.position),wo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(wo),n.updateMatrixWorld(),i.makeTranslation(-As.x,-As.y,-As.z),uu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uu)}},hs=class extends vi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new sl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},rl=class extends Ws{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Si=class extends vi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.shadow=new rl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ca=class extends vi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ti=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ha=class extends Bn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Yn.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Yn.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Yn.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Yn.add(e,l),r.manager.itemStart(e)}};var ua=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=du(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=du();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function du(){return(typeof performance>"u"?Date:performance).now()}var ml="\\[\\]\\.:\\/",J_=new RegExp("["+ml+"]","g"),gl="[^"+ml+"]",Q_="[^"+ml.replace("\\.","")+"]",ey=/((?:WC+[\/:])*)/.source.replace("WC",gl),ty=/(WCOD+)?/.source.replace("WCOD",Q_),ny=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gl),iy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gl),sy=new RegExp("^"+ey+ty+ny+iy+"$"),ry=["material","materials","bones","map"],al=class{constructor(e,t,n){let i=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},st=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(J_,"")}static parseTrackName(e){let t=sy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ry.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=al;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nx=new Float32Array(1);var da=class{constructor(e,t,n=0,i=1/0){this.ray=new Nn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Us,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return ol(e,this,n,t),n.sort(fu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)ol(e[i],this,n,t);return n.sort(fu),n}};function fu(s,e){return s.distance-e.distance}function ol(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){let i=s.children;for(let r=0,a=i.length;r<a;r++)ol(i[r],e,t,!0)}}var Xs=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ku={type:"change"},_l={type:"start"},Bu={type:"end"},ya=new Nn,Fu=new ln,oy=Math.cos(70*Ti.DEG2RAD),xa=class extends vn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bi.ROTATE,MIDDLE:bi.DOLLY,RIGHT:bi.PAN},this.touches={ONE:Mi.ROTATE,TWO:Mi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(R){R.addEventListener("keydown",ne),this._domElementKeyEvents=R},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ne),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(ku),n.update(),r=i.NONE},this.update=(function(){let R=new P,j=new Ht().setFromUnitVectors(e.up,new P(0,1,0)),ce=j.clone().invert(),re=new P,ve=new Ht,Ve=new P,Ke=2*Math.PI;return function(le=null){let D=n.object.position;R.copy(D).sub(n.target),R.applyQuaternion(j),o.setFromVector3(R),n.autoRotate&&r===i.NONE&&z(b(le)),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let ae=n.minAzimuthAngle,oe=n.maxAzimuthAngle;isFinite(ae)&&isFinite(oe)&&(ae<-Math.PI?ae+=Ke:ae>Math.PI&&(ae-=Ke),oe<-Math.PI?oe+=Ke:oe>Math.PI&&(oe-=Ke),ae<=oe?o.theta=Math.max(ae,Math.min(oe,o.theta)):o.theta=o.theta>(ae+oe)/2?Math.max(ae,o.theta):Math.min(oe,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(d,n.dampingFactor):n.target.add(d),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&C||n.object.isOrthographicCamera?o.radius=X(o.radius):o.radius=X(o.radius*c),R.setFromSpherical(o),R.applyQuaternion(ce),D.copy(n.target).add(R),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,d.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),d.set(0,0,0));let Ae=!1;if(n.zoomToCursor&&C){let be=null;if(n.object.isPerspectiveCamera){let je=R.length();be=X(je*c);let Je=je-be;n.object.position.addScaledVector(w,Je),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let je=new P(L.x,L.y,0);je.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Ae=!0;let Je=new P(L.x,L.y,0);Je.unproject(n.object),n.object.position.sub(Je).add(je),n.object.updateMatrixWorld(),be=R.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;be!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(be).add(n.object.position):(ya.origin.copy(n.object.position),ya.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(ya.direction))<oy?e.lookAt(n.target):(Fu.setFromNormalAndCoplanarPoint(n.object.up,n.target),ya.intersectPlane(Fu,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Ae=!0);return c=1,C=!1,Ae||re.distanceToSquared(n.object.position)>a||8*(1-ve.dot(n.object.quaternion))>a||Ve.distanceToSquared(n.target)>0?(n.dispatchEvent(ku),re.copy(n.object.position),ve.copy(n.object.quaternion),Ve.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",me),n.domElement.removeEventListener("pointerdown",Ue),n.domElement.removeEventListener("pointercancel",S),n.domElement.removeEventListener("wheel",ee),n.domElement.removeEventListener("pointermove",T),n.domElement.removeEventListener("pointerup",S),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",ne),n._domElementKeyEvents=null)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=i.NONE,a=1e-6,o=new Xs,l=new Xs,c=1,d=new P,u=new we,f=new we,h=new we,g=new we,_=new we,m=new we,p=new we,x=new we,y=new we,w=new P,L=new we,C=!1,E=[],V={};function b(R){return R!==null?2*Math.PI/60*n.autoRotateSpeed*R:2*Math.PI/60/60*n.autoRotateSpeed}function A(R){let j=Math.abs(R)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*j)}function z(R){l.theta-=R}function Z(R){l.phi-=R}let q=(function(){let R=new P;return function(ce,re){R.setFromMatrixColumn(re,0),R.multiplyScalar(-ce),d.add(R)}})(),I=(function(){let R=new P;return function(ce,re){n.screenSpacePanning===!0?R.setFromMatrixColumn(re,1):(R.setFromMatrixColumn(re,0),R.crossVectors(n.object.up,R)),R.multiplyScalar(ce),d.add(R)}})(),U=(function(){let R=new P;return function(ce,re){let ve=n.domElement;if(n.object.isPerspectiveCamera){let Ve=n.object.position;R.copy(Ve).sub(n.target);let Ke=R.length();Ke*=Math.tan(n.object.fov/2*Math.PI/180),q(2*ce*Ke/ve.clientHeight,n.object.matrix),I(2*re*Ke/ve.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(q(ce*(n.object.right-n.object.left)/n.object.zoom/ve.clientWidth,n.object.matrix),I(re*(n.object.top-n.object.bottom)/n.object.zoom/ve.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function W(R){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=R:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function K(R){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=R:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function $(R,j){if(!n.zoomToCursor)return;C=!0;let ce=n.domElement.getBoundingClientRect(),re=R-ce.left,ve=j-ce.top,Ve=ce.width,Ke=ce.height;L.x=re/Ve*2-1,L.y=-(ve/Ke)*2+1,w.set(L.x,L.y,1).unproject(n.object).sub(n.object.position).normalize()}function X(R){return Math.max(n.minDistance,Math.min(n.maxDistance,R))}function te(R){u.set(R.clientX,R.clientY)}function se(R){$(R.clientX,R.clientX),p.set(R.clientX,R.clientY)}function fe(R){g.set(R.clientX,R.clientY)}function G(R){f.set(R.clientX,R.clientY),h.subVectors(f,u).multiplyScalar(n.rotateSpeed);let j=n.domElement;z(2*Math.PI*h.x/j.clientHeight),Z(2*Math.PI*h.y/j.clientHeight),u.copy(f),n.update()}function J(R){x.set(R.clientX,R.clientY),y.subVectors(x,p),y.y>0?W(A(y.y)):y.y<0&&K(A(y.y)),p.copy(x),n.update()}function de(R){_.set(R.clientX,R.clientY),m.subVectors(_,g).multiplyScalar(n.panSpeed),U(m.x,m.y),g.copy(_),n.update()}function Se(R){$(R.clientX,R.clientY),R.deltaY<0?K(A(R.deltaY)):R.deltaY>0&&W(A(R.deltaY)),n.update()}function xe(R){let j=!1;switch(R.code){case n.keys.UP:R.ctrlKey||R.metaKey||R.shiftKey?Z(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):U(0,n.keyPanSpeed),j=!0;break;case n.keys.BOTTOM:R.ctrlKey||R.metaKey||R.shiftKey?Z(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):U(0,-n.keyPanSpeed),j=!0;break;case n.keys.LEFT:R.ctrlKey||R.metaKey||R.shiftKey?z(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):U(n.keyPanSpeed,0),j=!0;break;case n.keys.RIGHT:R.ctrlKey||R.metaKey||R.shiftKey?z(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):U(-n.keyPanSpeed,0),j=!0;break}j&&(R.preventDefault(),n.update())}function De(R){if(E.length===1)u.set(R.pageX,R.pageY);else{let j=qe(R),ce=.5*(R.pageX+j.x),re=.5*(R.pageY+j.y);u.set(ce,re)}}function Ne(R){if(E.length===1)g.set(R.pageX,R.pageY);else{let j=qe(R),ce=.5*(R.pageX+j.x),re=.5*(R.pageY+j.y);g.set(ce,re)}}function Ee(R){let j=qe(R),ce=R.pageX-j.x,re=R.pageY-j.y,ve=Math.sqrt(ce*ce+re*re);p.set(0,ve)}function Ye(R){n.enableZoom&&Ee(R),n.enablePan&&Ne(R)}function O(R){n.enableZoom&&Ee(R),n.enableRotate&&De(R)}function St(R){if(E.length==1)f.set(R.pageX,R.pageY);else{let ce=qe(R),re=.5*(R.pageX+ce.x),ve=.5*(R.pageY+ce.y);f.set(re,ve)}h.subVectors(f,u).multiplyScalar(n.rotateSpeed);let j=n.domElement;z(2*Math.PI*h.x/j.clientHeight),Z(2*Math.PI*h.y/j.clientHeight),u.copy(f)}function Te(R){if(E.length===1)_.set(R.pageX,R.pageY);else{let j=qe(R),ce=.5*(R.pageX+j.x),re=.5*(R.pageY+j.y);_.set(ce,re)}m.subVectors(_,g).multiplyScalar(n.panSpeed),U(m.x,m.y),g.copy(_)}function Ie(R){let j=qe(R),ce=R.pageX-j.x,re=R.pageY-j.y,ve=Math.sqrt(ce*ce+re*re);x.set(0,ve),y.set(0,Math.pow(x.y/p.y,n.zoomSpeed)),W(y.y),p.copy(x);let Ve=(R.pageX+j.x)*.5,Ke=(R.pageY+j.y)*.5;$(Ve,Ke)}function _e(R){n.enableZoom&&Ie(R),n.enablePan&&Te(R)}function at(R){n.enableZoom&&Ie(R),n.enableRotate&&St(R)}function Ue(R){n.enabled!==!1&&(E.length===0&&(n.domElement.setPointerCapture(R.pointerId),n.domElement.addEventListener("pointermove",T),n.domElement.addEventListener("pointerup",S)),Re(R),R.pointerType==="touch"?ye(R):k(R))}function T(R){n.enabled!==!1&&(R.pointerType==="touch"?ue(R):ie(R))}function S(R){ke(R),E.length===0&&(n.domElement.releasePointerCapture(R.pointerId),n.domElement.removeEventListener("pointermove",T),n.domElement.removeEventListener("pointerup",S)),n.dispatchEvent(Bu),r=i.NONE}function k(R){let j;switch(R.button){case 0:j=n.mouseButtons.LEFT;break;case 1:j=n.mouseButtons.MIDDLE;break;case 2:j=n.mouseButtons.RIGHT;break;default:j=-1}switch(j){case bi.DOLLY:if(n.enableZoom===!1)return;se(R),r=i.DOLLY;break;case bi.ROTATE:if(R.ctrlKey||R.metaKey||R.shiftKey){if(n.enablePan===!1)return;fe(R),r=i.PAN}else{if(n.enableRotate===!1)return;te(R),r=i.ROTATE}break;case bi.PAN:if(R.ctrlKey||R.metaKey||R.shiftKey){if(n.enableRotate===!1)return;te(R),r=i.ROTATE}else{if(n.enablePan===!1)return;fe(R),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(_l)}function ie(R){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;G(R);break;case i.DOLLY:if(n.enableZoom===!1)return;J(R);break;case i.PAN:if(n.enablePan===!1)return;de(R);break}}function ee(R){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(R.preventDefault(),n.dispatchEvent(_l),Se(R),n.dispatchEvent(Bu))}function ne(R){n.enabled===!1||n.enablePan===!1||xe(R)}function ye(R){switch(Q(R),E.length){case 1:switch(n.touches.ONE){case Mi.ROTATE:if(n.enableRotate===!1)return;De(R),r=i.TOUCH_ROTATE;break;case Mi.PAN:if(n.enablePan===!1)return;Ne(R),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case Mi.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Ye(R),r=i.TOUCH_DOLLY_PAN;break;case Mi.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;O(R),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(_l)}function ue(R){switch(Q(R),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;St(R),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;Te(R),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;_e(R),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;at(R),n.update();break;default:r=i.NONE}}function me(R){n.enabled!==!1&&R.preventDefault()}function Re(R){E.push(R.pointerId)}function ke(R){delete V[R.pointerId];for(let j=0;j<E.length;j++)if(E[j]==R.pointerId){E.splice(j,1);return}}function Q(R){let j=V[R.pointerId];j===void 0&&(j=new we,V[R.pointerId]=j),j.set(R.pageX,R.pageY)}function qe(R){let j=R.pointerId===E[0]?E[1]:E[0];return V[j]}n.domElement.addEventListener("contextmenu",me),n.domElement.addEventListener("pointerdown",Ue),n.domElement.addEventListener("pointercancel",S),n.domElement.addEventListener("wheel",ee,{passive:!1}),this.update()}};function yl(s,e){if(e===Mu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===$s||e===ma){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===$s)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var va=class extends Bn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new wl(t)}),this.register(function(t){return new Nl(t)}),this.register(function(t){return new Ul(t)}),this.register(function(t){return new Ol(t)}),this.register(function(t){return new El(t)}),this.register(function(t){return new Rl(t)}),this.register(function(t){return new Cl(t)}),this.register(function(t){return new Pl(t)}),this.register(function(t){return new Tl(t)}),this.register(function(t){return new Il(t)}),this.register(function(t){return new Al(t)}),this.register(function(t){return new Dl(t)}),this.register(function(t){return new Ll(t)}),this.register(function(t){return new bl(t)}),this.register(function(t){return new kl(t)}),this.register(function(t){return new Bl(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ti.extractUrlBase(e);a=ti.resolveURL(c,this.path)}else a=ti.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Gs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(d){t(d),r.manager.itemEnd(e)},o)}catch(d){o(d)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Wu){try{a[$e.KHR_BINARY_GLTF]=new Fl(e)}catch(u){i&&i(u);return}r=JSON.parse(a[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new $l(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let u=this.pluginCallbacks[d](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){let u=r.extensionsUsed[d],f=r.extensionsRequired||[];switch(u){case $e.KHR_MATERIALS_UNLIT:a[u]=new Ml;break;case $e.KHR_DRACO_MESH_COMPRESSION:a[u]=new zl(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:a[u]=new Hl;break;case $e.KHR_MESH_QUANTIZATION:a[u]=new Vl;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function ly(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},bl=class{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,d=new Pe(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],yt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Si(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new hs(d),c.distance=u;break;case"spot":c=new la(d),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ii(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Ml=class{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,n){let i=[];e.color=new Pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],yt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,rt))}return Promise.all(i)}},Tl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},wl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new we(o,o)}return Promise.all(r)}},Al=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},El=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],yt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,rt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Rl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Cl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(o[0],o[1],o[2],yt),Promise.all(r)}},Pl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Il=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(o[0],o[1],o[2],yt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,rt)),Promise.all(r)}},Ll=class{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Dl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Nl=class{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Ul=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ol=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},kl=class{constructor(e){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,d=i.count,u=i.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,u,f,i.mode,i.filter).then(function(h){return h.buffer}):a.ready.then(function(){let h=new ArrayBuffer(d*u);return a.decodeGltfBuffer(new Uint8Array(h),d,u,f,i.mode,i.filter),h})})}else return null}},Bl=class{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==nn.TRIANGLES&&c.mode!==nn.TRIANGLE_STRIP&&c.mode!==nn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(d=>(l[c]=d,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let d=c.pop(),u=d.isGroup?d.children:[d],f=c[0].count,h=[];for(let g of u){let _=new Xe,m=new P,p=new Ht,x=new P(1,1,1),y=new Qr(g.geometry,g.material,f);for(let w=0;w<f;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,w),l.SCALE&&x.fromBufferAttribute(l.SCALE,w),y.setMatrixAt(w,_.compose(m,p,x));for(let w in l)if(w==="_COLOR_0"){let L=l[w];y.instanceColor=new xi(L.array,L.itemSize,L.normalized)}else w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"&&g.geometry.setAttribute(w,l[w]);ct.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),h.push(y)}return d.isGroup?(d.clear(),d.add(...h),d):h[0]}))}},Wu="glTF",Ys=12,zu={JSON:1313821514,BIN:5130562},Fl=class{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ys),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Wu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ys,r=new DataView(e,Ys),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===zu.JSON){let c=new Uint8Array(e,Ys+a,o);this.content=n.decode(c)}else if(l===zu.BIN){let c=Ys+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zl=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let d in a){let u=Wl[d]||d.toLowerCase();o[u]=a[d]}for(let d in e.attributes){let u=Wl[d]||d.toLowerCase();if(a[d]!==void 0){let f=n.accessors[e.attributes[d]],h=ds[f.componentType];c[u]=h.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(u,f){i.decodeDracoFile(d,function(h){for(let g in h.attributes){let _=h.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(h)},o,c,yt,f)})})}},Hl=class{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Vl=class{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}},Sa=class extends Jn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,d=i-t,u=(n-t)/d,f=u*u,h=f*u,g=e*c,_=g-c,m=-2*h+3*f,p=h-f,x=1-m,y=p-f+u;for(let w=0;w!==o;w++){let L=a[_+w+o],C=a[_+w+l]*d,E=a[g+w+o],V=a[g+w]*d;r[w]=x*L+y*C+m*E+p*V}return r}},cy=new Ht,Gl=class extends Sa{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return cy.fromArray(r).normalize().toArray(r),r}},nn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ds={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hu={9728:mt,9729:kt,9984:Ur,9985:cl,9986:Es,9987:jn},Vu={33071:Xt,33648:Ls,10497:Ln},xl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ni={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},hy={CUBICSPLINE:void 0,LINEAR:yi,STEP:ts},vl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function uy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new un({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xn})),s.DefaultMaterial}function wi(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ii(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function dy(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,d=e.length;c<d;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,d=e.length;c<d;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let d=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=d),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function fy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function py(s){let e,t=s.extensions&&s.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Sl(t.attributes):e=s.indices+":"+Sl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Sl(s.targets[n]);return e}function Sl(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Xl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function my(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var gy=new Xe,$l=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ly,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new cs(this.options.manager):this.textureLoader=new ha(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Gs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return wi(r,o,i),ii(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,d]of a.children.entries())r(d,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(ti.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=xl[i.type],o=ds[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new _t(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=xl[i.type],c=ds[i.componentType],d=c.BYTES_PER_ELEMENT,u=d*l,f=i.byteOffset||0,h=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(h&&h!==u){let p=Math.floor(f/h),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(x);y||(_=new c(o,p*h,i.count*h/d),y=new Bs(_,h/d),t.cache.add(x,y)),m=new Fs(y,l,f%h/d,g)}else o===null?_=new c(i.count*l):_=new c(o,f,i.count*l),m=new _t(_,l,g);if(i.sparse!==void 0){let p=xl.SCALAR,x=ds[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,w=i.sparse.values.byteOffset||0,L=new x(a[1],y,i.sparse.count*p),C=new c(a[2],w,i.sparse.count*l);o!==null&&(m=new _t(m.array.slice(),m.itemSize,m.normalized));for(let E=0,V=L.length;E<V;E++){let b=L[E];if(m.setX(b,C[E*l]),l>=2&&m.setY(b,C[E*l+1]),l>=3&&m.setZ(b,C[E*l+2]),l>=4&&m.setW(b,C[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=a.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return d.magFilter=Hu[f.magFilter]||kt,d.minFilter=Hu[f.minFilter]||jn,d.wrapS=Vu[f.wrapS]||Ln,d.wrapT=Vu[f.wrapT]||Ln,i.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let d=Promise.resolve(l).then(function(u){return new Promise(function(f,h){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){let m=new Rt(_);m.needsUpdate=!0,f(m)}),t.load(ti.resolveURL(u,r.path),g,void 0,h)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),u.userData.mimeType=a.mimeType||my(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Vs,Yt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Hs,Yt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return un}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[$e.KHR_MATERIALS_UNLIT]){let u=i[$e.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Pe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],yt),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,rt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Bt);let d=r.alphaMode||vl.OPAQUE;if(d===vl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===vl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==zt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new we(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==zt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==zt){let u=r.emissiveFactor;o.emissive=new Pe().setRGB(u[0],u[1],u[2],yt)}return r.emissiveTexture!==void 0&&a!==zt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,rt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),ii(u,r),t.associations.set(u,{materials:e}),r.extensions&&wi(i,u,r),u})}createUniqueName(e){let t=st.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Gu(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],d=py(c),u=i[d];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Gu(new qt,c,t),i[d]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let d=a[l].material===void 0?uy(this.cache):this.getDependency("material",a[l].material);o.push(d)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),d=l[l.length-1],u=[];for(let h=0,g=d.length;h<g;h++){let _=d[h],m=a[h],p,x=c[h];if(m.mode===nn.TRIANGLES||m.mode===nn.TRIANGLE_STRIP||m.mode===nn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new jr(_,x):new Ze(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===nn.TRIANGLE_STRIP?p.geometry=yl(p.geometry,ma):m.mode===nn.TRIANGLE_FAN&&(p.geometry=yl(p.geometry,$s));else if(m.mode===nn.LINES)p=new ea(_,x);else if(m.mode===nn.LINE_STRIP)p=new ls(_,x);else if(m.mode===nn.LINE_LOOP)p=new ta(_,x);else if(m.mode===nn.POINTS)p=new na(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&fy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ii(p,r),m.extensions&&wi(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let h=0,g=u.length;h<g;h++)t.associations.set(u[h],{meshes:e,primitives:h});if(u.length===1)return r.extensions&&wi(i,u[0],r),u[0];let f=new yn;r.extensions&&wi(i,f,r),t.associations.set(f,{meshes:e});for(let h=0,g=u.length;h<g;h++)f.add(u[h]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new gt(Ti.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new rs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,d=a.length;c<d;c++){let u=a[c];if(u){o.push(u);let f=new Xe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Jr(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],d=[];for(let u=0,f=i.channels.length;u<f;u++){let h=i.channels[u],g=i.samplers[h.sampler],_=h.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),d.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(u){let f=u[0],h=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let x=0,y=f.length;x<y;x++){let w=f[x],L=h[x],C=g[x],E=_[x],V=m[x];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let b=n._createAnimationTracks(w,L,C,E,V);if(b)for(let A=0;A<b.length;A++)p.push(b[A])}return new aa(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,d=o.length;c<d;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let d=c[0],u=c[1],f=c[2];f!==null&&d.traverse(function(h){h.isSkinnedMesh&&h.bind(f,gy)});for(let h=0,g=u.length;h<g;h++)d.add(u[h]);return d})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let d;if(r.isBone===!0?d=new zs:c.length>1?d=new yn:c.length===1?d=c[0]:d=new ct,d!==c[0])for(let u=0,f=c.length;u<f;u++)d.add(c[u]);if(r.name&&(d.userData.name=r.name,d.name=a),ii(d,r),r.extensions&&wi(n,d,r),r.matrix!==void 0){let u=new Xe;u.fromArray(r.matrix),d.applyMatrix4(u)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);return i.associations.has(d)||i.associations.set(d,{}),i.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new yn;n.name&&(r.name=i.createUniqueName(n.name)),ii(r,n),n.extensions&&wi(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let d=0,u=l.length;d<u;d++)r.add(l[d]);let c=d=>{let u=new Map;for(let[f,h]of i.associations)(f instanceof Yt||f instanceof Rt)&&u.set(f,h);return d.traverse(f=>{let h=i.associations.get(f);h!=null&&u.set(f,h)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];ni[r.path]===ni.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(ni[r.path]){case ni.weights:c=On;break;case ni.rotation:c=Sn;break;case ni.position:case ni.scale:c=kn;break;default:switch(n.itemSize){case 1:c=On;break;case 2:case 3:default:c=kn;break}break}let d=i.interpolation!==void 0?hy[i.interpolation]:yi,u=this._getArrayFromAccessor(n);for(let f=0,h=l.length;f<h;f++){let g=new c(l[f]+"."+ni[r.path],t.array,u,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Xl(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Sn?Gl:Sa;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _y(s,e,t){let n=e.attributes,i=new Qt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let d=Xl(ds[o.componentType]);i.min.multiplyScalar(d),i.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let c=0,d=r.length;c<d;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],h=f.min,g=f.max;if(h!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(h[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(h[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(h[2]),Math.abs(g[2]))),f.normalized){let _=Xl(ds[f.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new $t;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Gu(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=Wl[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return et.workingColorSpace!==yt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),ii(s,e),_y(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?dy(s,e.targets,t):s})}var qs=class s extends Ze{constructor(){let e=s.SkyShader,t=new hn({name:e.name,uniforms:fl.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:wt,depthWrite:!1});super(new Un(1,1,1),t),this.isSky=!0}};qs.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new P},up:{value:new P(0,1,0)}},vertexShader:`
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

		}`};var ba=class extends os{constructor(e=null){super();let t=new Un;t.deleteAttribute("uv");let n=new un({side:wt}),i=new un,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let a=new hs(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new Ze(t,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new Ze(t,i);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new Ze(t,i);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let d=new Ze(t,i);d.position.set(6.167,.857,7.803),d.rotation.set(0,.561,0),d.scale.set(3.927,6.285,3.687),this.add(d);let u=new Ze(t,i);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let f=new Ze(t,i);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let h=new Ze(t,i);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let g=new Ze(t,fs(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let _=new Ze(t,fs(50));_.position.set(-16.109,18.021,-8.207),_.scale.set(.1,2.425,2.751),this.add(_);let m=new Ze(t,fs(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let p=new Ze(t,fs(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let x=new Ze(t,fs(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);let y=new Ze(t,fs(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function fs(s){let e=new zt;return e.color.setScalar(s),e}var Yl=[["world","world.glb"],["ship","ship.glb"],["truck","truck.glb"],["train","train.glb"],["worker","worker.glb"],["shiploader","shiploader.glb"],["stacker","stacker.glb"],["gantry","gantry.glb"]],yy=new P(820,25,980);function qu(){return typeof window<"u"&&window.devicePixelRatio||1}function Kl(){return Math.min(qu(),1)}function ql(){let s=qu(),e=Kl();return s>1.15?Math.max(.72,e*.85):e}function Xu(){return Math.max(.6,Math.min(.72,Kl()*.72))}var $u={day:{label:"\u767D\u663C",elevation:30,azimuth:215,turbidity:1.8,rayleigh:1.05,mieCoefficient:.0022,mieDirectionalG:.82,sunColor:16773853,sunIntensity:3,hemiSky:12377343,hemiGround:4865586,hemiIntensity:.5,fillColor:9418751,fillIntensity:.25,exposure:.5,fogColor:11125718,fogNear:2500,fogFar:15e3,waterColor:1462378,waterRough:.12,envIntensity:.38},dusk:{label:"\u9EC4\u660F",elevation:4.6,azimuth:238,turbidity:7.8,rayleigh:2.5,mieCoefficient:.0075,mieDirectionalG:.86,sunColor:16749648,sunIntensity:3.1,hemiSky:9668792,hemiGround:3942944,hemiIntensity:.36,fillColor:7175368,fillIntensity:.24,exposure:.5,fogColor:13279365,fogNear:1500,fogFar:7800,waterColor:2833740,waterRough:.12,envIntensity:.28},night:{label:"\u591C\u95F4",elevation:-8.5,azimuth:215,turbidity:1.6,rayleigh:.25,mieCoefficient:.002,mieDirectionalG:.55,sunColor:9086719,sunIntensity:.2,hemiSky:2110040,hemiGround:461586,hemiIntensity:.26,fillColor:4350116,fillIntensity:.12,exposure:.46,fogColor:462104,fogNear:1400,fogFar:6500,waterColor:465446,waterRough:.08,envIntensity:.16}};function xy(s){return(typeof window<"u"&&window.__XZPORT_ASSET_BASE__||"/assets/models/")+s}function vy(s){return(typeof window<"u"&&window.__XZPORT_TEX_BASE__||"/assets/textures/")+s}function Yu(s,e,t,n){let i=e-s;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return s+i*(1-Math.exp(-t*n))}function si(s,e,t,n){return s+(e-s)*(1-Math.exp(-t*n))}function Sy(s){return s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2}var Ma=class{constructor({container:e,labelLayer:t,world:n,onSelect:i,onProgress:r}){this.container=e,this.labelLayer=t,this.world=n,this.onSelect=i||(()=>{}),this.onProgress=r||(()=>{}),this.loader=new va,this.templates={},this.actors=new Map,this.labels=new Map,this.labelTimer=0,this.selection=null,this.selectionInfo=null,this.timePreset="day",this.quality="high",this.autoLowScale=1,this.pointerDown=null,this.cameraTween=null,this.clock=new ua,this.realTime=0,this.autoRotate=!1,this.pickables=[],this.materials=new Set,this.maxAniso=8,this.gantryPhases={},this._ready=!1}async init(){let{container:e}=this,t=new ks({antialias:!1,powerPreference:"high-performance",logarithmicDepthBuffer:!1,stencil:!1});t.setPixelRatio(ql()),t.setSize(e.clientWidth||window.innerWidth,e.clientHeight||window.innerHeight,!1),t.outputColorSpace=rt,t.toneMapping=ll,t.toneMappingExposure=.5,t.shadowMap.enabled=!0,t.shadowMap.type=fa,t.domElement.id="port-canvas",e.appendChild(t.domElement),this.renderer=t,this.maxAniso=Math.min(8,t.capabilities.getMaxAnisotropy());let n=new os;this.scene=n;let i=(e.clientWidth||window.innerWidth)/(e.clientHeight||window.innerHeight);this.camera=new gt(40,i,2,16e3),this.camera.position.set(1390,610,-920);let r=new xa(this.camera,t.domElement);r.target.set(520,12,360),r.enableDamping=!0,r.dampingFactor=.065,r.minDistance=30,r.maxDistance=2500,r.maxPolarAngle=1.495,r.autoRotateSpeed=.32,r.screenSpacePanning=!1,r.update(),this.controls=r;let a=new as(t);n.environment=a.fromScene(new ba,.04).texture,this.pmrem=a;let o=new qs;o.scale.setScalar(45e3),n.add(o),this.sky=o,this.sunDir=new P,this.sun=new Si(16773336,2.8),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.camera.near=20,this.sun.shadow.camera.far=2600,this.sun.shadow.camera.left=-700,this.sun.shadow.camera.right=700,this.sun.shadow.camera.top=620,this.sun.shadow.camera.bottom=-620,this.sun.shadow.bias=-35e-5,this.sun.shadow.normalBias=1.1,this.sun.target.position.set(520,0,360),n.add(this.sun),n.add(this.sun.target),this.hemi=new oa(13624831,5063224,.62),n.add(this.hemi),this.fill=new Si(9418751,.55),this.fill.position.set(-600,300,600),n.add(this.fill),this.ambient=new ca(2109519,0),n.add(this.ambient),n.fog=new Zr(12373723,1300,7600);let l=new cs,c=null;try{let _=typeof window<"u"&&window.__XZPORT_EMBEDDED_TEXTURES__||null,m=_&&_["water_normal.png"]?_["water_normal.png"]:vy("water_normal.png");c=await l.loadAsync(m),c.wrapS=c.wrapT=Ln,c.repeat.set(34,3.2),c.anisotropy=this.maxAniso}catch(_){console.warn("water normal texture failed",_)}this.waterNormal=c;let d=new un({color:1987171,roughness:.14,metalness:.28,normalMap:c||null,normalScale:new we(.62,.62),envMapIntensity:.8});this.waterMat=d;let u=new Ze(new ss(9400,194,1,1),d);u.rotation.x=-Math.PI/2,u.position.set(600,this.world.coordinate_system.water_y,-86),u.name="water",n.add(u),this.water=u,this.wakeTexture=this._makeWakeTexture();let f=new zt({color:5826815,transparent:!0,opacity:.86,side:Bt,depthWrite:!1}),h=new Ze(new sa(.9,1,72),f);h.rotation.x=-Math.PI/2,h.visible=!1,h.renderOrder=5,n.add(h),this.selectionRing=h;let g=Yl.length;for(let _=0;_<Yl.length;_++){let[m,p]=Yl[_];this.onProgress({step:_,total:g,key:m,label:m==="world"?"\u52A0\u8F7D\u6E2F\u533A\u5B9E\u666F\u6A21\u578B":`\u52A0\u8F7D ${m} \u8D44\u4EA7`}),await new Promise(y=>setTimeout(y,0));let x=await this._loadGltf(p);this._collectMaterials(x.scene),m==="world"?(this._prepWorld(x.scene),this.worldScene=x.scene,n.add(x.scene)):(this._prepTemplate(x.scene),this.templates[m]=x.scene),this.onProgress({step:_+1,total:g,key:m,label:m==="world"?"\u6E2F\u533A\u6A21\u578B\u5C31\u7EEA":`${m} \u8D44\u4EA7\u5C31\u7EEA`})}for(let _ of["ship","truck","train","worker","shiploader","stacker","gantry"])this.templates[_].traverse(m=>{if(m.isMesh&&m.material){let p=Array.isArray(m.material)?m.material:[m.material];for(let x of p)x.map&&(x.map.anisotropy=this.maxAniso)}});this.applyLightPreset("day"),this._bindPointer(),window.addEventListener("resize",()=>this.resize()),typeof ResizeObserver<"u"&&(this._ro=new ResizeObserver(()=>this.resize()),this._ro.observe(e)),this._ready=!0}async _loadGltf(e){let t=typeof window<"u"&&window.__XZPORT_EMBEDDED_ASSETS__||null;if(t&&t[e]){let n=`data:application/octet-stream;base64,${t[e]}`,i=await fetch(n).then(r=>r.arrayBuffer());return await this.loader.parseAsync(i,"")}return await this.loader.loadAsync(xy(e))}_collectMaterials(e){e.traverse(t=>{if(t.isMesh&&t.material){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)this.materials.add(i)}})}_prepWorld(e){let t={frames:[],signs:[],trees:[],micro:[]},n=new Set(["W_Rubber","W_Hazard_Yellow","W_Hazard_Black","W_Solar_Panel","W_Trim_Alu","W_Steel_Black","W_Steel_Galv"]);e.traverse(i=>{if(!i.isMesh)return;i.name==="W_Frame_Dark"?t.frames.push(i):i.name==="W_Sign_White"||i.name==="W_Sign_Orange"?t.signs.push(i):/^W_Tree_/.test(i.name)?t.trees.push(i):n.has(i.name)&&t.micro.push(i);let r=(Array.isArray(i.material)?i.material[0]?.name:i.material?.name)||"",a=/Ground_|Farm|Field/.test(r)||/^W_Ground/.test(i.name);if(i.receiveShadow=!0,i.castShadow=!a&&/^(Wall_|Cladding_|Roof_|Coal_Pile|Container_|Steel_Dark|Wood$)/.test(r),i.material){let o=Array.isArray(i.material)?i.material:[i.material];for(let l of o)l.map&&(l.map.anisotropy=this.maxAniso),l.envMapIntensity=.6,l.name==="Coal_Pile"&&(l.side=Bt);i.material.needsUpdate=!0}}),this.worldDetail=t,this._detailState={frames:null,signs:null,trees:null,micro:null}}_updateWorldDetail(){let e=this.worldDetail;if(!e||!this.controls)return;let t=this._detailState||(this._detailState={frames:null,signs:null,trees:null,micro:null}),n=this.camera.position,i=n.y<260&&n.distanceTo(yy)<480,r=n.y<150,a=n.y<320,o=n.y<320;if(t.frames!==i){for(let l of e.frames)l.visible=i;t.frames=i}if(t.signs!==r){for(let l of e.signs)l.visible=r;t.signs=r}if(t.trees!==a){for(let l of e.trees)l.visible=a;t.trees=a}if(t.micro!==o){for(let l of e.micro)l.visible=o;t.micro=o}}_prepTemplate(e){e.traverse(t=>{if(t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0,t.material)){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)i.envMapIntensity=.72}})}_makeWakeTexture(){let e=document.createElement("canvas");e.width=256,e.height=128;let t=e.getContext("2d");t.clearRect(0,0,256,128);let n=t.createLinearGradient(0,0,256,0);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.35,"rgba(235,250,255,0.42)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n;for(let r=0;r<26;r++){let a=240-r*7,o=7+r*1.2;t.globalAlpha=.2+r%5*.05,t.beginPath(),t.ellipse(28+r*8,64,a*.12,o*.5,0,0,Math.PI*2),t.fill()}let i=new ia(e);return i.colorSpace=rt,i}applyLightPreset(e){let t=$u[e]||$u.day;this.timePreset=e;let n=this.sky.material.uniforms,i=Ti.degToRad(90-t.elevation),r=Ti.degToRad(t.azimuth);this.sunDir.setFromSphericalCoords(1,i,r),n.sunPosition.value.copy(this.sunDir),n.turbidity.value=t.turbidity,n.rayleigh.value=t.rayleigh,n.mieCoefficient.value=t.mieCoefficient,n.mieDirectionalG.value=t.mieDirectionalG,this.sun.color.setHex(t.sunColor),this.sun.intensity=t.sunIntensity;let a=new P(520,0,360);this.sun.target.position.copy(a),this.sun.position.copy(a).addScaledVector(this.sunDir,900),this.hemi.color.setHex(t.hemiSky),this.hemi.groundColor.setHex(t.hemiGround),this.hemi.intensity=t.hemiIntensity,this.fill.color.setHex(t.fillColor),this.fill.intensity=t.fillIntensity,this.ambient.intensity=e==="night"?.36:0,this.renderer.toneMappingExposure=t.exposure,this.scene.fog.color.setHex(t.fogColor),this.scene.fog.near=t.fogNear,this.scene.fog.far=t.fogFar,this.waterMat.color.setHex(t.waterColor),this.waterMat.roughness=t.waterRough,this.waterMat.envMapIntensity=Math.max(.45,t.envIntensity+.2);for(let o of this.materials)"envMapIntensity"in o&&(o.envMapIntensity=t.envIntensity);e==="night"?this.sun.shadow.intensity=.45:this.sun.shadow.intensity=1,this.lightPreset=t}setQuality(e,t={}){let n=!!t.auto;this.quality=e,this.autoScale=1,this.autoLowScale=1;let i;e==="low"?(i=Xu(),this.renderer.shadowMap.enabled=!1,this.sun.castShadow=!1):(i=n?ql():Kl(),this.renderer.shadowMap.enabled=!0,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.renderer.shadowMap.needsUpdate=!0,this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null)),this.renderer.setPixelRatio(i);for(let r of this.materials)r.needsUpdate=!0;this.resize(),this.renderer.shadowMap.needsUpdate=!0}setAutoRenderScale(e){!this.renderer||this.quality==="low"||(this.autoScale=Math.max(.7,Math.min(1.1,Number(e)||1)),this.renderer.setPixelRatio(ql()*this.autoScale),this.resize())}setLowRenderScale(e){!this.renderer||this.quality!=="low"||(this.autoLowScale=Math.max(.72,Math.min(1,Number(e)||1)),this.renderer.setPixelRatio(Xu()*this.autoLowScale),this.resize())}resize(){if(!this.renderer)return;let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}setAutoRotate(e){this.autoRotate=!!e,this.controls.autoRotate=this.autoRotate}setCameraPreset(e,t=1.1){let n=this.world.cameras&&this.world.cameras[e]||null;n&&this.flyTo(new P(...n.pos),new P(...n.target),t)}flyTo(e,t,n=1){this.cameraTween={fromPos:this.camera.position.clone(),toPos:e.clone(),fromTarget:this.controls.target.clone(),toTarget:t.clone(),t:0,dur:Math.max(.05,n)}}setSelection(e){this.selection=e||null}_bindPointer(){let e=this.renderer.domElement;e.addEventListener("pointerdown",t=>{this.pointerDown={x:t.clientX,y:t.clientY,t:performance.now()}}),e.addEventListener("pointerup",t=>{let n=this.pointerDown;this.pointerDown=null,n&&(Math.hypot(t.clientX-n.x,t.clientY-n.y)>5||t.button===0&&this._pick(t.clientX,t.clientY))})}_pick(e,t){if(!this.actors.size)return;let n=this.renderer.domElement.getBoundingClientRect(),i=new we((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),r=new da;r.setFromCamera(i,this.camera);let a=[];for(let c of this.actors.values())c.root.visible&&a.push(c.root);let o=r.intersectObjects(a,!0);if(!o.length){this.onSelect(null);return}let l=o[0].object;for(;l&&!l.userData.actorId;)l=l.parent;this.onSelect(l?.userData.actorId||null)}_cloneTemplate(e,t,n=1){let i=this.templates[e];if(!i)throw new Error(`missing template ${e}`);let r=i.clone(!0);return r.userData.actorId=t,r.traverse(a=>{a.userData.actorId=t,a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!0)}),r.visible=!1,this.scene.add(r),r}_createShipActor(e){let t=`ship:${e}`;if(this.actors.has(t))return this.actors.get(t);let n=this._cloneTemplate("ship",t);n.name="actor_"+t;let i={hatch:n.getObjectByName("HatchCovers"),cargo:n.getObjectByName("Cargo")},r=new zt({map:this.wakeTexture,transparent:!0,opacity:.5,depthWrite:!1,side:Bt,fog:!1,toneMapped:!1}),a=new Ze(new ss(64,18),r);a.rotation.x=-Math.PI/2,a.position.set(-44,.04,0),a.visible=!1,a.renderOrder=2,n.add(a);let o={key:t,kind:"ship",id:e,root:n,nodes:i,wake:a,lastU:null,lastV:null};return this.actors.set(t,o),o}_createTruckActor(e){let t=`truck:${e}`;if(this.actors.has(t))return this.actors.get(t);let n=this._cloneTemplate("truck",t);n.name="actor_"+t;let i=n.getObjectByName("Tipper"),r=n.getObjectByName("CoalLoad"),a=[];n.traverse(l=>{/^Wheel_[LR]\d$/.test(l.name)&&a.push(l)});let o={key:t,kind:"truck",id:e,root:n,nodes:{tipper:i,coal:r,wheels:a},lastU:null,lastV:null};return this.actors.set(t,o),o}_createTrainActor(e){let t=`train:${e}`;if(this.actors.has(t))return this.actors.get(t);let n=this._cloneTemplate("train",t);n.name="actor_"+t;let i={key:t,kind:"train",id:e,root:n,nodes:{}};return this.actors.set(t,i),i}_createWorkerActor(e){let t=`worker:${e}`;if(this.actors.has(t))return this.actors.get(t);let n=this._cloneTemplate("worker",t);n.name="actor_"+t;let i={armL:n.getObjectByName("ArmL"),armR:n.getObjectByName("ArmR"),legL:n.getObjectByName("LegL"),legR:n.getObjectByName("LegR")},r={key:t,kind:"worker",id:e,root:n,nodes:i,phase:Math.random()*6.28,lastU:null,lastV:null};return this.actors.set(t,r),r}_createEquipmentActor(e,t){let n=`${e}:${t}`;if(this.actors.has(n))return this.actors.get(n);let i={loader:"shiploader",stacker:"stacker",gantry:"gantry"},r=this._cloneTemplate(i[e],n);r.name="actor_"+n;let a={};e==="loader"?(a.slew=r.getObjectByName("Slew"),a.boom=r.getObjectByName("Boom")):e==="stacker"?(a.slew=r.getObjectByName("Slew"),a.boom=r.getObjectByName("Boom"),a.wheel=r.getObjectByName("BucketWheel")):e==="gantry"&&(a.trolley=r.getObjectByName("Trolley"),a.spreader=r.getObjectByName("Spreader"));let o={key:n,kind:e,id:t,root:r,nodes:a};return this.actors.set(n,o),o}resetActors(e){for(let t of this.actors.values())this.scene.remove(t.root);this.actors.clear();for(let t of this.labels.values())t.el.remove();this.labels.clear(),this.gantryPhases={},this.selection=null,this.selectionRing.visible=!1,this._equipmentInit=!1,this.ensureActors(e,!0)}ensureActors(e,t=!1){if(t||!this._equipmentInit){for(let n of e.loaders)this._createEquipmentActor("loader",n.id).root.position.set(n.x,n.y??.145,n.railV);for(let n of e.stackerStates)this._createEquipmentActor("stacker",n.id).root.position.set(n.x,n.y??.16,n.v);for(let n=0;n<e.gantries.length;n++){let i=e.gantries[n];this._createEquipmentActor("gantry",i.id).root.position.set(i.x,i.y??.175,i.v),this.gantryPhases[i.id]=n*1.9+.3}this._equipmentInit=!0}for(let n of e.ships)n.visible&&this._createShipActor(n.id);for(let n of e.trucks)n.visible&&this._createTruckActor(n.id);for(let n of e.trains)n.visible&&this._createTrainActor(n.id);for(let n of e.workers)this._createWorkerActor(n.id)}_selectionInfo(e,t){if(!t)return null;let[n,...i]=t.split(":"),r=i.join(":");if(n==="ship"){let a=e.shipById.get(r);return!a||!a.visible?null:{position:new P(a.u,(this.world.coordinate_system.water_y||-1.4)+.07,a.v),radius:42,ellipse:1,target:new P(a.u,4,a.v),distance:190}}if(n==="truck"){let a=e.truckById.get(r);return!a||!a.visible?null:{position:new P(a.u,.1,a.v),radius:6.5,ellipse:1,target:new P(a.u,2,a.v),distance:52}}if(n==="train"){let a=e.trainById.get(r);return!a||!a.visible?null:{position:new P(a.u,.5,a.v),radius:42,ellipse:1,target:new P(a.u,4,a.v),distance:240}}if(n==="worker"){let a=e.workers.find(o=>o.id===r);return!a||!a.visible?null:{position:new P(a.u,.1,a.v),radius:1.7,ellipse:1,target:new P(a.u,1.2,a.v),distance:22}}if(n==="loader"){let a=e.loaders.find(o=>o.id===r);return a?{position:new P(a.x,.11,a.railV),radius:12.5,ellipse:1.1,target:new P(a.x,6,a.railV),distance:95}:null}if(n==="stacker"){let a=e.stackerStates.find(o=>o.id===r);return a?{position:new P(a.x,.12,a.v),radius:12,ellipse:1,target:new P(a.x,4,a.v),distance:95}:null}if(n==="gantry"){let a=e.gantries.find(o=>o.id===r);return a?{position:new P(a.x,.12,a.v),radius:23,ellipse:1,target:new P(a.x,8,a.v),distance:150}:null}return null}focusActor(e,t){let n=this._selectionInfo(e,t);if(!n)return;let i=this.camera.position.clone().sub(n.target).normalize();Number.isFinite(i.x)||i.set(1,.6,1).normalize();let r=n.target.clone().addScaledVector(i,n.distance);r.y=Math.max(r.y,n.target.y+n.distance*.35),this.flyTo(r,n.target.clone(),.95)}update(e,t,n){if(!this._ready)return;if(this.realTime+=n,this.ensureActors(e),this.cameraTween){let l=this.cameraTween;l.t+=n;let c=Sy(Math.min(1,l.t/l.dur));this.camera.position.lerpVectors(l.fromPos,l.toPos,c),this.controls.target.lerpVectors(l.fromTarget,l.toTarget,c),l.t>=l.dur&&(this.cameraTween=null)}this.controls.update(),this._updateWorldDetail(),this.waterNormal&&(this.waterNormal.offset.x=(this.waterNormal.offset.x+n*.008)%1,this.waterNormal.offset.y=(this.waterNormal.offset.y+n*.003)%1);let i=this.world.coordinate_system.water_y??-1.4,r=this.world.coordinate_system.road_y??.035,a=this.world.rail?.rail_y??.44;for(let l of e.ships){let c=this.actors.get(`ship:${l.id}`);if(!c||(c.root.visible=l.visible,!l.visible))continue;c.root.position.set(l.u,i,l.v),c.root.rotation.y=-(l.heading||0);let d=l.status==="loading"||l.status==="berthed"&&!!l.loaderId;if(c.nodes.hatch&&(c.nodes.hatch.visible=!d),c.nodes.cargo&&(c.nodes.cargo.visible=d&&l.status!=="loaded",d)){let f=.22+.78*Math.max(.02,Math.min(1,l.loadedTons/Math.max(1,l.demand)));c.nodes.cargo.scale.y=si(c.nodes.cargo.scale.y,f,4,n)}if(c.wake){let u=!!l.path&&["inbound_berth","to_anchor","departing"].includes(l.status);c.wake.visible=u,u&&(c.wake.material.opacity=.42+.1*Math.sin(this.realTime*2+(c.phase||0)))}}for(let l of e.trucks){let c=this.actors.get(`truck:${l.id}`);if(!c)continue;c.root.position.set(l.u,r+.008,l.v);let d=l.visible&&this.camera.position.distanceTo(c.root.position)<620;if(c.root.visible=d,!!d){if(c.root.rotation.y=-(l.heading||0),c.lastU!=null){let u=Math.hypot(l.u-c.lastU,l.v-c.lastV);if(u>1e-4&&u<50&&c.nodes.wheels){let f=u/.55;for(let h of c.nodes.wheels)h&&(h.rotation.z-=f)}}c.lastU=l.u,c.lastV=l.v,c.nodes.tipper&&(c.nodes.tipper.rotation.z=si(c.nodes.tipper.rotation.z,l.tipperAngle||0,9,n)),c.nodes.coal&&(c.nodes.coal.visible=l.loaded&&!(l.status==="unloading"&&l.unloadProgress>.8))}}for(let l of e.trains){let c=this.actors.get(`train:${l.id}`);c&&(c.root.visible=l.visible,l.visible&&(c.root.position.set(l.u,a,l.v),c.root.rotation.y=-(l.heading||0)))}for(let l of e.workers){let c=this.actors.get(`worker:${l.id}`);if(!c)continue;c.root.position.set(l.u,r+.016,l.v);let d=l.visible&&this.camera.position.distanceTo(c.root.position)<290;if(c.root.visible=d,!d)continue;c.root.rotation.y=-(l.heading||0);let u=c.lastU!=null&&Math.hypot(l.u-c.lastU,l.v-c.lastV)>.002;c.lastU=l.u,c.lastV=l.v,u&&(c.phase+=n*9.2);let f=u?.58:0,h=Math.sin(c.phase)*f;c.nodes.armL&&(c.nodes.armL.rotation.z=si(c.nodes.armL.rotation.z,h,10,n)),c.nodes.armR&&(c.nodes.armR.rotation.z=si(c.nodes.armR.rotation.z,-h,10,n)),c.nodes.legL&&(c.nodes.legL.rotation.z=si(c.nodes.legL.rotation.z,-h*.9,10,n)),c.nodes.legR&&(c.nodes.legR.rotation.z=si(c.nodes.legR.rotation.z,h*.9,10,n)),c.root.position.y+=u?Math.abs(Math.sin(c.phase))*.035:0}for(let l of e.loaders){let c=this.actors.get(`loader:${l.id}`);if(!c)continue;c.root.position.set(l.x,l.y??.145,l.railV);let d=l.manualYaw||0;if(l.shipId){let f=e.shipById.get(l.shipId);if(f){let h=e.berthX[f.plannedBerth]??f.u;d+=Math.atan2(h-l.x,-26)}}let u=(l.state==="loading"?.295:l.state==="to_ship"?.19:-.025)+(l.manualBoom||0);c.nodes.slew&&(c.nodes.slew.rotation.y=Yu(c.nodes.slew.rotation.y,d,2.8,n)),c.nodes.boom&&(c.nodes.boom.rotation.x=si(c.nodes.boom.rotation.x,u,2.4,n))}for(let l of e.stackerStates){let c=this.actors.get(`stacker:${l.id}`);if(!c)continue;c.root.position.set(l.x,l.y??.16,l.v);let d=null;for(let h of e.ships)if(["berthed","loading"].includes(h.status)){for(let g of h.cargoStack)if(l.yards.includes(g.yardId)){d=g.yardId;break}if(d)break}if(!d){for(let h of e.trucks)if(["to_hopper","queued","to_bay","unloading"].includes(h.status)&&l.yards.includes(h.plannedYard)){d=h.plannedYard;break}}let u=l.manualYaw||0;l.active&&(u+=d===l.yards[0]?Math.PI:0);let f=(l.active?.17:.02)+(l.manualBoom||0);c.nodes.slew&&(c.nodes.slew.rotation.y=Yu(c.nodes.slew.rotation.y,u,1.6,n)),c.nodes.boom&&(c.nodes.boom.rotation.x=si(c.nodes.boom.rotation.x,f,1.8,n)),c.nodes.wheel&&(c.nodes.wheel.rotation.x+=n*(l.active&&!l.paused?2.2:.1))}for(let l of e.gantries){let c=this.actors.get(`gantry:${l.id}`);if(!c)continue;let d=this.gantryPhases[l.id]||0,u=this.realTime;c.nodes.trolley&&(c.nodes.trolley.position.z=Math.sin(u*.34+d)*12.4),c.nodes.spreader&&(c.nodes.spreader.position.y=-5.7+Math.sin(u*.58+d*1.7)*1.15)}let o=this._selectionInfo(e,this.selection);if(o){this.selectionRing.visible=!0,this.selectionRing.position.copy(o.position);let l=1+Math.sin(this.realTime*4.2)*.025;this.selectionRing.scale.set(o.radius*(o.ellipse||1)*l,o.radius*l,1),this.selectionRing.material.opacity=.66+.24*Math.sin(this.realTime*4.2)}else this.selectionRing.visible=!1;this.labelTimer-=n,this.labelTimer<=0&&(this.labelTimer=.1,this._updateLabels(e)),this.quality!=="low"?(this.shadowTick=(this.shadowTick||0)+1,this.renderer.shadowMap.autoUpdate=!1,(this.shadowTick===1||this.shadowTick%2===0)&&(this.renderer.shadowMap.needsUpdate=!0)):this.renderer.shadowMap.autoUpdate=!0,this.renderer.render(this.scene,this.camera)}_labelHtmlShip(e){let t=Math.round(Math.min(1,e.loadedTons/Math.max(1,e.demand))*100),n=e.status==="loading"?`${t}%`:e.status==="berthed"?"\u9760\u6CCA":e.status==="inbound_berth"?"\u8FDB\u6E2F":e.status==="waiting"||e.status==="to_anchor"?"\u5F85\u6CCA":e.status==="loaded"?"\u5B8C\u8239":e.status==="departing"?"\u79BB\u6E2F":e.status==="scheduled"?"\u8BA1\u5212":e.status;return`<span class="lbl-title">${e.alias} \xB7 ${e.name}</span><span class="lbl-sub">${n}${e.status==="loading"?` \xB7 ${Math.round(e.loadedTons)}/${Math.round(e.demand)}t`:""}</span><span class="lbl-bar"><i style="width:${t}%"></i></span>`}_updateLabels(e){if(!this.labelLayer)return;let t=[],n=this.world.coordinate_system.water_y??-1.4;for(let _ of e.ships){if(!_.visible)continue;let m=_.status==="loading"?900:_.status==="berthed"?880:_.status==="inbound_berth"?860:_.status==="waiting"||_.status==="to_anchor"?820:700;t.push({id:`sel:ship:${_.id}`,cls:"label-ship",html:this._labelHtmlShip(_),x:_.u,y:n+17.4,z:_.v,maxDist:5200,always:!0,w:170,h:60,prio:m})}for(let _ of e.trains){if(!_.visible)continue;let m=_.status==="unloading"?`\u7FFB\u5378 ${Math.round(_.unloadProgress*100)}%`:_.status==="inbound"?"\u8FDB\u6E2F":"\u51FA\u573A";t.push({id:`sel:train:${_.id}`,cls:"label-train",html:`<span class="lbl-title">${_.id}</span><span class="lbl-sub">${m}</span>`,x:_.u,y:(this.world.rail?.rail_y??.44)+9.2,z:_.v,maxDist:3200,w:86,h:38,prio:800})}for(let _ of e.loaders){let m=_.shipId?e.shipById.get(_.shipId):null,p=_.state==="loading"?`\u88C5\u8239 ${m?m.alias:""}`:_.state==="to_ship"?"\u79FB\u52A8\u5BF9\u4F4D":"\u5F85\u547D";t.push({id:`sel:loader:${_.id}`,cls:"label-equip",html:`<span class="lbl-title">${_.id} \u88C5\u8239\u673A</span><span class="lbl-sub">${p}</span>`,x:_.x,y:28.2,z:_.railV,maxDist:2300,w:122,h:38,prio:640})}for(let _ of e.stackerStates)t.push({id:`sel:stacker:${_.id}`,cls:"label-equip",html:`<span class="lbl-title">${_.id} \u6597\u8F6E\u5806\u53D6\u6599\u673A</span><span class="lbl-sub">${_.active?"\u53D6\u6599\u4E2D":"\u5F85\u547D"}</span>`,x:_.x,y:23.4,z:_.v,maxDist:2300,w:138,h:38,prio:_.active?460:400});for(let _ of e.gantries)t.push({id:`sel:gantry:${_.id}`,cls:"label-equip",html:`<span class="lbl-title">${_.id} \u8F68\u9053\u540A</span><span class="lbl-sub">\u81EA\u52A8\u4F5C\u4E1A</span>`,x:_.x,y:29.4,z:_.v,maxDist:1700,w:100,h:38,prio:340});for(let _ of e.workers){if(!_.visible)continue;let m=_.status==="walking"?"\u884C\u8FDB":_.assigned?"\u503C\u5B88":"\u5F85\u547D";t.push({id:`sel:worker:${_.id}`,cls:"label-worker",html:`<span class="lbl-title">${_.role} \xB7 ${_.name.split(" ")[0]}</span><span class="lbl-sub">${m}</span>`,x:_.u,y:2.25,z:_.v,maxDist:280,w:96,h:30,prio:300})}for(let _ of this.world.berths)t.push({id:`berth:${_.id}`,cls:"label-berth",html:`<span class="lbl-title">${_.id}</span>`,x:_.x,y:3.4,z:2.6,maxDist:720,w:38,h:22,prio:120});let i=this.container.clientWidth||window.innerWidth,r=this.container.clientHeight||window.innerHeight,a=this.camera.position,o=new P,l=new Set,c={l:336,r:i-404,t:78,b:r-68},d=document.getElementById("left-panel"),u=document.getElementById("right-panel"),f=document.getElementById("topbar"),h=document.getElementById("bottombar");if(d&&d.offsetParent!==null&&(c.l=Math.max(c.l,d.getBoundingClientRect().right+6)),u&&u.offsetParent!==null&&(c.r=Math.min(c.r,u.getBoundingClientRect().left-6)),f&&f.offsetParent!==null&&(c.t=f.getBoundingClientRect().bottom+8),h&&h.offsetParent!==null&&(c.b=h.getBoundingClientRect().top-8),c.r-c.l<260&&(c.l=8,c.r=i-8),c.b-c.t<200&&(c.t=8,c.b=r-8),this.selection)for(let _ of t)_.id==="sel:"+this.selection&&(_.prio=1e4);t.sort((_,m)=>m.prio-_.prio);let g=[];for(let _ of t){o.set(_.x,_.y,_.z);let m=a.distanceTo(o),p=_.always||m<_.maxDist,x=0,y=0;p&&(o.project(this.camera),x=(o.x*.5+.5)*i,y=(-o.y*.5+.5)*r,(o.z>1||o.z<-1||x<-100||x>i+100||y<-60||y>r+80)&&(p=!1));let w=0;if(p){let C=!1;for(let E of[0,-34,34,-68,68,-102,102,-136,136]){let V=y+E,b={x1:x-_.w/2,x2:x+_.w/2,y1:V-_.h,y2:V};if(b.x1<c.l||b.x2>c.r||b.y1<c.t||b.y2>c.b)continue;let A=!1;for(let z of g)if(b.x1<z.x2+5&&b.x2+5>z.x1&&b.y1<z.y2+4&&b.y2+4>z.y1){A=!0;break}if(!A){g.push(b),w=E,C=!0;break}}C||(p=!1)}let L=this.labels.get(_.id);if(!L){let C=document.createElement("div");C.className="world-label "+_.cls,this.labelLayer.appendChild(C),L={el:C,html:null,cls:null},this.labels.set(_.id,L)}L.cls!==_.cls&&(L.el.className="world-label "+_.cls,L.cls=_.cls),L.html!==_.html&&(L.el.innerHTML=_.html,L.html=_.html),L.el.style.display=p?"block":"none",p&&(L.el.style.transform=`translate(-50%,-100%) translate3d(${x.toFixed(1)}px,${(y+w).toFixed(1)}px,0)`,l.add(_.id))}for(let[_,m]of this.labels)l.has(_)||(m.el.style.display="none")}dispose(){for(let e of this.actors.values())this.scene.remove(e.root);this.actors.clear(),this.renderer.dispose()}};var Y=s=>document.getElementById(s),ge=s=>String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ju=s=>ge(s).replace(/\n/g,"<br>"),Lt=s=>Number(s||0).toLocaleString("zh-CN",{maximumFractionDigits:0}),Pa=(s,e,t)=>Math.max(e,Math.min(t,s)),v={engine:null,scene:null,paused:!1,speed:4,selected:null,tab:"chat",chatBusy:!1,billBusy:!1,aiSettings:Mc(),envKey:!1,aiLastError:null,aiServerChecked:!1,chatHistory:[],chatUI:[],snapshot:null,lastInspectorRender:0,inspectorInteracting:!1,lastFpsUpdate:0,frames:0,_slowFrames:0,slowPct:0,fps:0,lastTickerAt:0,lastTickerText:"",autoPatrolAt:0,timePreset:"day",cameraPreset:"overview",booted:!1,loading:{step:0,total:1},autoQuality:!1,perfSamples:[],qualityMode:"auto",autoStage:0,autoScale:1,autoTuneAfter:0,autoCooldownUntil:0,autoWindow:3,autoSlowStrikes:0,autoLowTuning:!1,autoLowStage:0},Ku=[1,.86,.8],Zu=[1,.88,.78];function Aa(s,e){s=Pa(Math.round(s),0,100);let t=Y("loading-bar");t&&(t.style.width=s+"%");let n=Y("loading-pct");n&&(n.textContent=s+"%");let i=Y("loading-text");i&&e&&(i.textContent=e)}function by(){Aa(100,"\u6240\u6709\u7CFB\u7EDF\u5C31\u7EEA");let s=Y("loading-overlay");s&&s.classList.add("loaded"),v.booted=!0}function My(s){let e=Y("loading-error");e&&(e.textContent="\u52A0\u8F7D\u5931\u8D25\uFF1A"+(s?.message||s)+`
\u8BF7\u786E\u8BA4\u901A\u8FC7\u672C\u5730\u670D\u52A1\u5730\u5740\u6253\u5F00\uFF08\u5982 http://127.0.0.1:8765\uFF09\uFF0C\u4E14 assets/models \u76EE\u5F55\u5B8C\u6574\u3002`),console.error(s)}function pt(s,e=""){let t=Y("toast-container");if(!t)return;let n=document.createElement("div");n.className="toast "+e,n.textContent=s,t.appendChild(n),setTimeout(()=>{n.style.opacity="0",n.style.transition="opacity .3s",setTimeout(()=>n.remove(),320)},3300)}async function Ty(){Ny();try{let s=new Ma({container:Y("canvas-container"),labelLayer:Y("label-layer"),world:ka,onSelect:t=>Ai(t),onProgress:t=>{let n=t.step/t.total*88+4;Aa(n,t.label||"\u52A0\u8F7D\u4E2D\u2026")}});v.scene=s,await s.init(),Aa(92,"\u542F\u52A8\u6E2F\u53E3\u8C03\u5EA6\u5F15\u64CE\u4E0E\u6808\u5F0F\u4EFB\u52A1\u7CFB\u7EDF");let e=new sr(ka,{demo:!0});v.engine=e,s.resetActors(e),s.setCameraPreset("overview",.01),v.snapshot=e.getSnapshot(),Zs(),nd(),Fn(),Aa(98,"\u6821\u51C6\u754C\u9762\u4E0E\u667A\u80FD\u8C03\u5EA6\u901A\u9053"),await Wa().then(t=>{v.aiServerChecked=!0,v.envKey=!!t.envKeyConfigured,Fn()}),by(),v.autoTuneAfter=performance.now()+4200,v.autoWindow=3,v.lastTickerAt=performance.now(),requestAnimationFrame(Qu),window.__app={sim:e,scene:s,state:v,functions:{selectActor:Ai,submitBillFromText:Ca,submitBillWithAI:rd,handleBillSubmit:od,sendChat:jl,resetScenario:ld,applyLightPreset:hd,setCameraPreset:ud}}}catch(s){My(s)}}function Qu(s){let e=v._lastFrame||s,t=Math.min(.12,Math.max(0,(s-e)/1e3));if(v._lastFrame=s,v.frames++,t>.0235&&v._slowFrames++,s-v.lastFpsUpdate>600){v.fps=Math.round(v.frames*1e3/(s-v.lastFpsUpdate));let n=v.frames>0?v._slowFrames/v.frames:0;v.slowPct=n,v._slowFrames=0,v.frames=0,v.lastFpsUpdate=s;let i=Y("fps");i&&(i.textContent=v.fps+" FPS");let r=Y("stat-info");if(r&&v.scene?.renderer){let a=v.scene.renderer.info.render;r.textContent=`CALL ${a.calls} \xB7 TRI ${(a.triangles/1e3).toFixed(1)}k`}wy(v.fps,n)}if(v.engine&&v.scene){let n=v.paused?0:t*v.speed,i=0;for(;n>1e-6&&i<8;){let r=Math.min(.5,n);v.engine.tick(r),n-=r,i++}v.scene.update(v.engine,t*v.speed,t)}v.booted&&v.aiSettings.autoPatrol&&v.engine&&!v.paused&&!v.chatBusy&&!v.billBusy&&s-v.autoPatrolAt>6e4&&document.visibilityState!=="hidden"&&(v.autoPatrolAt=s,Py()),requestAnimationFrame(Qu)}function wy(s,e=0){if(!v.booted||v.paused||!v.scene)return;let t=v.autoLowTuning&&v.qualityMode==="low";if(!t&&(v.autoQuality||v.qualityMode!=="auto")||!(s>0)||document.visibilityState==="hidden")return;let n=performance.now();if(n<v.autoTuneAfter||n<v.autoCooldownUntil||(v.perfSamples.push({fps:s,slow:e}),v.perfSamples.length<(v.autoWindow||3)))return;let i=v.perfSamples.reduce((l,c)=>l+c.fps,0)/v.perfSamples.length,r=v.perfSamples.reduce((l,c)=>l+c.slow,0)/v.perfSamples.length;v.perfSamples=[];let a=i>=57&&r<=.05||i>=53&&r<=.02,o=Y("btn-quality");if(t){if(a){v.autoSlowStrikes=0;return}if(v.autoLowStage<Zu.length-1){v.autoLowStage++;let l=Zu[v.autoLowStage];v.scene.setLowRenderScale(l),v.autoCooldownUntil=n+900,v.autoTuneAfter=n+900,o&&(o.title=`\u753B\u8D28\u6A21\u5F0F \xB7 \u6027\u80FD\uFF08\u81EA\u52A8\u964D\u7EA7 \xB7 \u5F53\u524D ${Math.round(l*100)}% \u6E32\u67D3\u6BD4\u4F8B\uFF09`)}return}if(a){v.autoSlowStrikes=0;return}if(v.autoStage===0&&i>=40&&v.autoSlowStrikes<1){v.autoSlowStrikes=1,v.autoCooldownUntil=n+450,v.autoTuneAfter=n+450;return}if(v.autoSlowStrikes=0,i<24||v.autoStage>=Ku.length-1){Ay();return}v.autoStage++,v.autoScale=Ku[v.autoStage],v.scene.setAutoRenderScale(v.autoScale),v.autoCooldownUntil=n+900,v.autoTuneAfter=n+900,o&&(o.title=`\u753B\u8D28\u6A21\u5F0F \xB7 \u81EA\u52A8\uFF08\u5F53\u524D\u6E32\u67D3\u6BD4\u4F8B ${Math.round(v.autoScale*100)}%\uFF09`)}function Ay(){v.qualityMode="low",v.autoQuality=!0,v.autoLowTuning=!0,v.autoLowStage=0,v.perfSamples=[],v.autoSlowStrikes=0,v.autoWindow=2,v.scene.setQuality("low"),v.autoCooldownUntil=0,v.autoTuneAfter=performance.now()+1300;let s=Y("btn-quality");s&&(s.textContent="\u753B\u8D28 \xB7 \u6027\u80FD\uFF08\u81EA\u52A8\uFF09",s.title="\u753B\u8D28\u6A21\u5F0F \xB7 \u6027\u80FD\uFF08\u81EA\u52A8\u964D\u7EA7\uFF1A\u5173\u95ED\u9634\u5F71\uFF1B\u5FC5\u8981\u65F6\u7EE7\u7EED\u964D\u4F4E\u6E32\u67D3\u6BD4\u4F8B\uFF09"),pt("\u68C0\u6D4B\u5230\u5F53\u524D\u8BBE\u5907\u5E27\u7387\u504F\u4F4E\uFF0C\u5DF2\u81EA\u52A8\u5207\u6362\u5230\u6027\u80FD\u753B\u8D28\uFF1B\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u753B\u8D28\u300D\u53EF\u5207\u56DE\u81EA\u52A8/\u9AD8\u753B\u8D28\u3002","warn")}function Ia(s=!0){if(!v.scene)return;let e=performance.now();if(v.autoLowTuning){v.autoLowTuning=!1,v.autoLowStage=0,v.autoQuality=!1,v.qualityMode="auto",v.autoStage=0,v.autoScale=1,v.perfSamples=[],v.autoCooldownUntil=0,v.autoSlowStrikes=0,v.autoWindow=s?2:3,v.autoTuneAfter=e+(s?1300:2400),v.scene.setQuality("high",{auto:!0});let n=Y("btn-quality");n&&(n.textContent="\u753B\u8D28 \xB7 \u81EA\u52A8",n.title="\u753B\u8D28\u6A21\u5F0F \xB7 \u81EA\u52A8\uFF08\u6309\u5E27\u7387\u81EA\u9002\u5E94\u6E32\u67D3\u6BD4\u4F8B\uFF0C\u5FC5\u8981\u65F6\u5173\u95ED\u9634\u5F71\uFF09");return}if(v.qualityMode!=="auto"||v.autoQuality)return;v.autoStage=0,v.autoScale=1,v.perfSamples=[],v.autoCooldownUntil=0,v.autoSlowStrikes=0,v.autoWindow=s?2:3,v.autoTuneAfter=e+(s?1300:2400),v.scene.setAutoRenderScale(1);let t=Y("btn-quality");t&&(t.title="\u753B\u8D28\u6A21\u5F0F \xB7 \u81EA\u52A8\uFF08\u6309\u5E27\u7387\u81EA\u9002\u5E94\u6E32\u67D3\u6BD4\u4F8B\uFF0C\u5FC5\u8981\u65F6\u5173\u95ED\u9634\u5F71\uFF09")}function Zs(){let s=v.engine;if(!s)return;let e=s.getSnapshot();v.snapshot=e,Ea(e),Ey(e),ed(e.ships),v.tab==="yard"&&(Ry(e.yards),td(e)),Cy(e),La(e)}setInterval(()=>{!v.engine||document.visibilityState==="hidden"||Zs()},260);function Ea(s){let e=Y("sim-clock");e&&(e.textContent=s.clock);let t=Math.floor(s.time%86400/3600),n=Y("sim-shift");n&&(n.textContent=t>=6&&t<14?"\u65E9\u73ED":t>=14&&t<22?"\u4E2D\u73ED":"\u591C\u73ED");let i=Y("sim-speed-label");i&&(i.textContent=v.paused?"\u5DF2\u6682\u505C":`\xD7${v.speed}`);let r=Y("vp-status");r&&(r.textContent=v.paused?"\u4EFF\u771F\u5DF2\u6682\u505C":`\u4EFF\u771F\u8FD0\u884C \xD7${v.speed}`),document.querySelectorAll("#speed-group button").forEach(o=>o.classList.toggle("active",Number(o.dataset.speed)===v.speed));let a=Y("btn-pause");if(a){a.classList.toggle("paused",v.paused),a.querySelector(".pause-glyph").textContent=v.paused?"\u25B6":"\u275A\u275A";let o=Y("pause-label");o&&(o.textContent=v.paused?"\u7EE7\u7EED":"\u6682\u505C")}}function Ey(s){let e=s.kpis,t=(n,i)=>{let r=Y(n);r&&(r.textContent=i)};t("kpi-ships",e.shipsInPort),t("kpi-ships-sub",`\u88C5\u8239 ${e.shipsLoading} \xB7 \u5728\u9014/\u951A\u6CCA ${e.shipsInbound}`),t("kpi-progress",Math.round(e.loadingProgress*100)),t("kpi-progress-sub",`\u88C5\u8239\u673A\u4F5C\u4E1A ${e.loadersActive} \u53F0`),t("kpi-loaded",Lt(e.todayLoaded)),t("kpi-stock",Lt(e.stockTotal)),t("kpi-trucks",e.trucksActive),t("kpi-trucks-sub",`\u5DF2\u51FA\u573A ${e.trucksDone} / \u8BA1\u5212 ${e.trucksTotal}`),t("kpi-stack",e.stackDepth)}var Ks=new Map;function ed(s){let e=Y("ship-list");if(!e)return;let t=s.filter(r=>!["departed","cancelled"].includes(r.status)),n=new Set(t.map(r=>r.id));for(let[r,a]of Ks)n.has(r)||(a.el.remove(),Ks.delete(r));for(let r of t){let a=Ks.get(r.id);if(!a){let l=document.createElement("button");l.type="button",l.className="ship-item",l.addEventListener("click",()=>Ai(`ship:${r.id}`)),a={el:l,sig:null,bar:null},Ks.set(r.id,a)}let o=[r.name,r.alias,r.status,r.coalType,r.demand,r.plannedBerth,r.plannedLoader,r.arriveClock,r.plannedStartClock,r.waitingMaterial,r.paused,r.tag,r.cargoStack.map(l=>l.yardId).join(",")].join("|");if(a.sig!==o){let l=r.waitingMaterial?" \xB7 \u5F85\u6599":r.paused?" \xB7 \u6682\u505C":"";a.el.innerHTML=`
        <div class="ship-head"><span class="ship-name"><b>${ge(r.alias)}</b>${ge(r.name)}</span><span class="status-pill ${ge(r.status)}">${ge(r.statusLabel)}${l}</span></div>
        <div class="ship-meta"><span>${ge(r.plannedBerth||"-")} \u6CCA\u4F4D \xB7 ${ge(r.plannedLoader||"-")} \u88C5\u8239\u673A \xB7 ${ge(r.coalType)}</span><span>${ge(r.arriveClock)} \u5230</span></div>
        <div class="ship-progress"><i></i></div>`,a.bar=a.el.querySelector(".ship-progress i"),a.sig=o}a.el.className="ship-item status-"+r.status+(v.selected===`ship:${r.id}`?" selected":""),a.bar&&(a.bar.style.width=Math.round(Pa(r.progress,0,1)*100)+"%")}let i=t.map(r=>r.id).join(",");if(e.dataset.order!==i){for(let r of t){let a=Ks.get(r.id);a&&e.appendChild(a.el)}e.dataset.order=i}}function Ry(s){let e=Y("yard-list");e&&(e.innerHTML=s.map(t=>{let n=Pa(Math.round(t.percent*100),2,100);return`<div class="yard-card ${t.available<600?"low":""}">
        <div class="yard-card-head"><span class="yard-id">${ge(t.id)}</span><span class="yard-coal">${ge(t.coalType)}</span></div>
        <div class="yard-stock">${Lt(t.stock)}<small>t \xB7 \u53EF\u7528 ${Lt(t.available)}</small></div>
        <div class="yard-meta">\u5DF2\u5360 ${Lt(t.reserved)}t \xB7 \u7D2F\u8BA1\u5165\u5E93 ${Lt(t.received)}t</div>
        <div class="yard-bar"><i style="width:${n}%"></i></div>
      </div>`}).join(""))}var Ta=new Map;function td(s){let e=Y("equipment-list");if(!e)return;let t=[];for(let i of s.loaders){let r=i.shipId?s.ships.find(a=>a.id===i.shipId):null;t.push({id:`loader:${i.id}`,name:i.id,desc:`\u88C5\u8239\u673A \xB7 ${r?`${r.alias} ${r.name}`:"\u5F85\u547D"}`,state:i.state==="loading"?"\u88C5\u8239\u4E2D":i.state==="to_ship"?"\u5BF9\u4F4D\u4E2D":"\u5F85\u547D",cls:i.paused?"paused":i.state!=="idle"?"active":""})}for(let i of s.stackers)t.push({id:`stacker:${i.id}`,name:i.id,desc:`\u6597\u8F6E\u5806\u53D6\u6599\u673A \xB7 ${i.yards.join("/")}`,state:i.paused?"\u6682\u505C":i.active?"\u53D6\u6599\u4E2D":"\u5F85\u547D",cls:i.paused?"paused":i.active?"active":""});for(let i of s.gantries)t.push({id:`gantry:${i.id}`,name:i.id,desc:"\u8F68\u9053\u540A \xB7 \u96C6\u88C5\u7BB1\u5806\u573A",state:"\u81EA\u52A8",cls:""});let n=new Set(t.map(i=>i.id));for(let[i,r]of Ta)n.has(i)||(r.el.remove(),Ta.delete(i));for(let i of t){let r=Ta.get(i.id);if(!r){let a=document.createElement("button");a.type="button",a.className="equip-row",a.addEventListener("click",()=>Ai(i.id));let o=document.createElement("span");o.className="equip-name";let l=document.createElement("span");l.className="equip-desc";let c=document.createElement("span");c.className="equip-state",a.append(o,l,c),r={el:a,name:o,desc:l,st:c},Ta.set(i.id,r),e.appendChild(a)}r.name.textContent=i.name,r.desc.textContent=i.desc,r.st.textContent=i.state,r.st.className="equip-state "+i.cls,r.el.classList.toggle("selected",v.selected===i.id)}}function Cy(s){let e=s.logs[s.logs.length-1];if(e){let n=Y("left-latest");n&&(n.textContent=`${e.clock} ${e.message}`)}let t=performance.now();if(e&&e.message!==v.lastTickerText&&t-v.lastTickerAt>1700){let n=Y("log-ticker");n&&(n.textContent=`${e.clock} \xB7 ${e.message}`,n.style.animation="none",n.offsetWidth,n.style.animation=""),v.lastTickerText=e.message,v.lastTickerAt=t}}function Ql(s,e){if(!e)return null;let[t,...n]=e.split(":"),i=n.join(":");return t==="ship"?s.ships.find(r=>r.id===i):t==="truck"?s.trucks.find(r=>r.id===i):t==="train"?s.trains.find(r=>r.id===i):t==="worker"?s.workers.find(r=>r.id===i):t==="loader"?s.loaders.find(r=>r.id===i):t==="stacker"?s.stackers.find(r=>r.id===i):t==="gantry"?s.gantries.find(r=>r.id===i):null}function Ai(s,e={}){if(!s){v.selected=null,v.scene&&v.scene.setSelection(null);let r=Y("inspector");r&&r.classList.add("hidden"),document.querySelectorAll(".ship-item.selected").forEach(a=>a.classList.remove("selected")),document.querySelectorAll(".equip-row.selected").forEach(a=>a.classList.remove("selected"));return}if(!v.engine)return;let t=v.engine.getSnapshot();if(!Ql(t,s))return;v.selected=s,v.inspectorInteracting=!1,v.scene&&v.scene.setSelection(s),e.fly&&v.scene&&Jl(s),La(t,!0);let i=Y("inspector");i&&i.classList.remove("hidden"),ed(t.ships),td(t)}function La(s,e=!1){let t=Y("inspector"),n=Y("inspector-body");if(!t||!n)return;if(!v.selected){t.classList.add("hidden");return}if(v.inspectorInteracting&&!e)return;let i=performance.now();if(!e&&i-v.lastInspectorRender<200)return;v.lastInspectorRender=i;let r=Ql(s,v.selected);if(!r){Ai(null);return}let[a,...o]=v.selected.split(":"),l=o.join(":"),c=Y("inspector-title"),d=Y("inspector-kicker"),u=(p,x)=>`<div class="insp-row"><span>${ge(p)}</span><span>${ge(x)}</span></div>`,f="",h="",g="";if(a==="ship"){let p=r;f="SHIP / \u8239\u8236\u4F5C\u4E1A\u5BF9\u8C61",h=`${p.alias} \xB7 ${p.name}`;let x=Math.round(Pa(p.progress,0,1)*100);g+=u("\u5F53\u524D\u72B6\u6001",p.statusLabel+(p.waitingMaterial?" \xB7 \u5F85\u6599":"")+(p.paused?" \xB7 \u5DF2\u6682\u505C":"")),g+=u("\u7164\u79CD / \u8BA1\u5212",`${p.coalType} \xB7 ${Lt(p.demand)} t`),g+=u("\u5DF2\u88C5\u8239",`${Lt(p.loadedTons)} t (${x}%)`),g+=u("\u8BA1\u5212\u5230\u573A",p.arriveClock),g+=u("\u9760\u6CCA\u7A97\u53E3",`${p.plannedStartClock} \u2014 ${p.plannedEndClock}`),g+=u("\u6CCA\u4F4D / \u88C5\u8239\u673A",`${p.plannedBerth||"-"} / ${p.plannedLoader||"-"}`),g+=u("\u73B0\u573A\u4F4D\u7F6E",p.visible?`u ${p.u.toFixed(0)} \xB7 v ${p.v.toFixed(0)}`:"\u672A\u8FDB\u5165\u573A\u666F"),g+=`<div class="insp-progress"><i style="width:${x}%"></i></div>`,p.cargoStack.length&&(g+=`<div style="color:#7899a9;font-size:10px">\u8D27\u5806\u6808\uFF08\u81EA\u6808\u9876\u5411\u4E0B\u88C5\u8239\uFF09\uFF1A</div><div class="insp-lots">${p.cargoStack.slice().reverse().map(w=>`<span class="insp-lot">${ge(w.yardId)} \xB7 ${Lt(w.tons)}t</span>`).join("")}</div>`);let y=p.paused?"\u6062\u590D\u88C5\u8239":"\u6682\u505C\u88C5\u8239";g+=`<div class="insp-actions"><button class="insp-btn warn" data-action="toggle-pause" data-id="${ge(v.selected)}">${y}</button><button class="insp-btn" data-action="focus" data-id="${ge(v.selected)}">\u5B9A\u4F4D\u89C6\u89D2</button></div>`,(p.status==="loaded"||p.status==="departing")&&(g=g.replace(y,"\u4F5C\u4E1A\u5DF2\u5B8C\u6210")),g+='<div class="insp-note">\u88C5\u8239\u6279\u6B21\u6309 LIFO \u987A\u5E8F\u4ECE\u8D27\u5806\u6808\u5F39\u51FA\uFF1B\u8F66\u8F86/\u5217\u8F66\u5165\u573A\u53EF\u5B9E\u65F6\u8865\u5145\u5BF9\u5E94\u5806\u573A\u5E93\u5B58\u3002</div>'}else if(a==="loader"){let p=r,x=p.shipId?s.ships.find(y=>y.id===p.shipId):null;f="EQUIPMENT / \u88C5\u8239\u673A",h=`${p.id} \u88C5\u8239\u673A`,g+=u("\u72B6\u6001",p.paused?"\u5DF2\u6682\u505C":p.state==="loading"?"\u88C5\u8239\u4F5C\u4E1A":p.state==="to_ship"?"\u79FB\u52A8\u5BF9\u4F4D":"\u5F85\u547D"),g+=u("\u5F53\u524D\u8239\u8236",x?`${x.alias} ${x.name}`:"\u65E0"),g+=u("\u8D70\u884C\u4F4D\u7F6E",p.x.toFixed(1)+" m"),g+=u("\u4F5C\u4E1A\u8303\u56F4",p.zones.join(" / ")),g+=u("\u63A7\u5236\u6743","\u81EA\u52A8\u8C03\u5EA6 + \u4EBA\u5DE5\u504F\u79FB"),g+=`<div class="slider-row"><span>\u56DE\u8F6C\u504F\u79FB</span><input type="range" min="-1" max="1" step="0.01" value="${Number(p.manualYaw).toFixed(2)}" data-action="loader-yaw" data-id="${ge(p.id)}" /><output>${Number(p.manualYaw).toFixed(2)}</output></div>`,g+=`<div class="slider-row"><span>\u4FEF\u4EF0\u504F\u79FB</span><input type="range" min="-0.35" max="0.45" step="0.01" value="${Number(p.manualBoom).toFixed(2)}" data-action="loader-boom" data-id="${ge(p.id)}" /><output>${Number(p.manualBoom).toFixed(2)}</output></div>`,g+=`<div class="insp-actions"><button class="insp-btn warn" data-action="toggle-pause" data-id="${ge(v.selected)}">${p.paused?"\u6062\u590D\u8BBE\u5907":"\u6682\u505C\u8BBE\u5907"}</button><button class="insp-btn" data-action="reset-offset" data-id="${ge(v.selected)}">\u504F\u79FB\u5F52\u96F6</button><button class="insp-btn" data-action="focus" data-id="${ge(v.selected)}">\u5B9A\u4F4D\u89C6\u89D2</button></div>`,g+='<div class="insp-note">\u81EA\u52A8\u72B6\u6001\u4E0B\u6309\u8239\u8236\u6CCA\u4F4D\u5BF9\u4F4D\u5E76\u63A7\u5236\u4FEF\u4EF0\uFF1B\u6ED1\u5757\u7528\u4E8E\u4EBA\u5DE5\u5FAE\u8C03\u6A21\u578B\u59FF\u6001\u3002\u6682\u505C\u4F1A\u540C\u65F6\u51BB\u7ED3\u88C5\u8239\u8FDB\u5EA6\u3002</div>'}else if(a==="stacker"){let p=r;f="EQUIPMENT / \u5806\u53D6\u6599\u673A",h=`${p.id} \u6597\u8F6E\u5806\u53D6\u6599\u673A`,g+=u("\u72B6\u6001",p.paused?"\u5DF2\u6682\u505C":p.active?"\u53D6\u6599 / \u5806\u6599\u4F5C\u4E1A":"\u5F85\u547D"),g+=u("\u670D\u52A1\u5806\u573A",p.yards.join(" / ")),g+=u("\u8D70\u884C\u4F4D\u7F6E",p.x.toFixed(1)+" m"),g+=u("\u8F68\u9053\u4F4D\u7F6E","v = "+p.v.toFixed(2)+" m"),g+=`<div class="slider-row"><span>\u56DE\u8F6C\u504F\u79FB</span><input type="range" min="-1.4" max="1.4" step="0.01" value="${Number(p.manualYaw).toFixed(2)}" data-action="stacker-yaw" data-id="${ge(p.id)}" /><output>${Number(p.manualYaw).toFixed(2)}</output></div>`,g+=`<div class="slider-row"><span>\u4FEF\u4EF0\u504F\u79FB</span><input type="range" min="-0.3" max="0.4" step="0.01" value="${Number(p.manualBoom).toFixed(2)}" data-action="stacker-boom" data-id="${ge(p.id)}" /><output>${Number(p.manualBoom).toFixed(2)}</output></div>`,g+=`<div class="insp-actions"><button class="insp-btn warn" data-action="toggle-pause" data-id="${ge(v.selected)}">${p.paused?"\u6062\u590D\u8BBE\u5907":"\u6682\u505C\u8BBE\u5907"}</button><button class="insp-btn" data-action="reset-offset" data-id="${ge(v.selected)}">\u504F\u79FB\u5F52\u96F6</button><button class="insp-btn" data-action="focus" data-id="${ge(v.selected)}">\u5B9A\u4F4D\u89C6\u89D2</button></div>`,g+='<div class="insp-note">\u5806\u53D6\u6599\u673A\u81EA\u52A8\u8DDF\u968F\u6709\u4F5C\u4E1A\u9700\u6C42\u7684\u5806\u573A\u52A8\u753B\uFF0C\u4EBA\u5DE5\u53EF\u8C03\u6574\u56DE\u8F6C\u3001\u4FEF\u4EF0\u4E0E\u6682\u505C\u3002</div>'}else if(a==="gantry"){let p=r;f="EQUIPMENT / \u8F68\u9053\u540A",h=`${p.id} \u96C6\u88C5\u7BB1\u8F68\u9053\u540A`,g+=u("\u72B6\u6001","\u81EA\u52A8\u4F5C\u4E1A\u4E2D"),g+=u("\u4F5C\u4E1A\u533A\u57DF","\u96C6\u88C5\u7BB1\u5806\u573A \xB7 40 m \u8DE8\u8DDD"),g+=u("\u8D70\u884C\u4F4D\u7F6E",p.x.toFixed(1)+" m"),g+=`<div class="insp-actions"><button class="insp-btn" data-action="focus" data-id="${ge(v.selected)}">\u5B9A\u4F4D\u89C6\u89D2</button></div>`,g+='<div class="insp-note">\u8F68\u9053\u540A\u6309\u6F14\u793A\u8282\u594F\u81EA\u52A8\u5B8C\u6210\u5C0F\u8F66\u884C\u8D70\u4E0E\u540A\u5177\u5347\u964D\uFF0C\u4E3A\u540E\u65B9\u96C6\u88C5\u7BB1\u5806\u573A\u63D0\u4F9B\u52A8\u6001\u80CC\u666F\u4F5C\u4E1A\u3002</div>'}else if(a==="truck"){let p=r;f="VEHICLE / \u8FD0\u7164\u5361\u8F66",h=p.plate,g+=u("\u5F53\u524D\u72B6\u6001",p.statusLabel+(p.paused?" \xB7 \u5DF2\u6682\u505C":"")),g+=u("\u7164\u79CD / \u8F7D\u91CD",`${p.coalType} \xB7 ${Lt(p.tons)} t`),g+=u("\u8BA1\u5212\u5230\u573A",p.arriveClock),g+=u("\u76EE\u6807\u5806\u573A / \u5751\u4F4D",`${p.plannedYard||"-"} / ${p.hopperId||"-"}`),g+=u("\u73B0\u573A\u4F4D\u7F6E",p.visible?`u ${p.u.toFixed(0)} \xB7 v ${p.v.toFixed(0)}`:"\u672A\u8FDB\u5165\u573A\u666F"),p.status==="unloading"&&(g+=u("\u5378\u7164\u8FDB\u5EA6",Math.round(p.unloadProgress*100)+"%")),g+=`<div class="insp-actions"><button class="insp-btn warn" data-action="toggle-pause" data-id="${ge(v.selected)}">${p.paused?"\u6062\u590D\u8F66\u8F86":"\u6682\u505C\u8F66\u8F86"}</button><button class="insp-btn" data-action="focus" data-id="${ge(v.selected)}">\u5B9A\u4F4D\u89C6\u89D2</button></div>`,g+='<div class="insp-note">\u8F66\u8F86\u8FDB\u573A\u540E\u6309\u9053\u8DEF\u7F51\u81EA\u52A8\u884C\u9A76\uFF1B\u53D7\u7164\u5751\u6392\u961F\u91C7\u7528 LIFO \u6808\u5F0F\u8C03\u5EA6\uFF0C\u5378\u5B8C\u7164\u540E\u81EA\u52A8\u51FA\u573A\u3002</div>'}else if(a==="train"){let p=r;f="VEHICLE / \u94C1\u8DEF\u5217\u8F66",h=p.id,g+=u("\u5F53\u524D\u72B6\u6001",p.statusLabel+(p.paused?" \xB7 \u5DF2\u6682\u505C":"")),g+=u("\u7164\u79CD / \u5378\u7164\u91CF",`${p.coalType} \xB7 ${Lt(p.tons)} t`),g+=u("\u8BA1\u5212\u5230\u573A",p.arriveClock),g+=u("\u76EE\u6807\u5806\u573A",p.plannedYard||"-"),p.status==="unloading"&&(g+=u("\u7FFB\u5378\u8FDB\u5EA6",`${Lt(p.unloadedTons)} / ${Lt(p.tons)} t`)),g+=`<div class="insp-actions"><button class="insp-btn warn" data-action="toggle-pause" data-id="${ge(v.selected)}">${p.paused?"\u6062\u590D\u5217\u8F66":"\u6682\u505C\u5217\u8F66"}</button><button class="insp-btn" data-action="focus" data-id="${ge(v.selected)}">\u5B9A\u4F4D\u89C6\u89D2</button></div>`,g+='<div class="insp-note">\u5217\u8F66\u7ECF\u7FFB\u8F66\u673A\u623F\u5378\u7164\uFF0C\u76F4\u63A5\u8865\u5145\u5BF9\u5E94\u5806\u573A\u5E93\u5B58\uFF1B\u5378\u5B8C\u540E\u6CBF\u94C1\u8DEF\u51FA\u573A\u3002</div>'}else if(a==="worker"){let p=r;f="CREW / \u73B0\u573A\u89D2\u8272",h=p.name,g+=u("\u5C97\u4F4D",p.role),g+=u("\u5F53\u524D\u72B6\u6001",p.status==="walking"?"\u6B65\u884C\u524D\u5F80\u4EFB\u52A1\u70B9":p.assigned?"\u73B0\u573A\u503C\u5B88":"\u5F85\u547D"),g+=u("\u4EFB\u52A1\u7ED1\u5B9A",p.assigned||"\u65E0"),g+=u("\u73B0\u573A\u4F4D\u7F6E",`u ${p.u.toFixed(0)} \xB7 v ${p.v.toFixed(0)}`),g+=`<div class="insp-actions"><button class="insp-btn" data-action="focus" data-id="${ge(v.selected)}">\u5B9A\u4F4D\u89C6\u89D2</button></div>`,g+='<div class="insp-note">\u7CFB\u7EDF\u6839\u636E\u8239\u8236\u3001\u53D7\u7164\u5751\u3001\u5217\u8F66\u4E0E\u5730\u78C5\u4E8B\u4EF6\u81EA\u52A8\u6D3E\u5DE5\uFF0C\u89D2\u8272\u6CBF\u9053\u8DEF/\u7801\u5934\u6B65\u884C\u8DEF\u7EBF\u81EA\u52A8\u524D\u5F80\u5E76\u503C\u5B88\u3002</div>'}let _=Y("inspector-title"),m=Y("inspector-kicker");_&&(_.textContent=h),m&&(m.textContent=f),n.innerHTML=g}function ri(s){let e=Y("chat-messages");if(!e)return;let t=document.createElement("div");t.className="msg "+(s.role==="user"?"user":"assistant")+(s.source==="local"?" local":"");let n=s.role==="user"?"\u4F60":s.source==="local"?"\u672C\u5730\u89C4\u5219\u5F15\u64CE":s.source==="ai"?"DeepSeek Flash":s.source==="system"?"\u7CFB\u7EDF":"\u8C03\u5EA6\u526F\u9A7E\u9A76",i=s.meta||(s.role==="user"?"OPERATOR":"COPILOT"),r=s.toolLines&&s.toolLines.length?`<div class="tool-lines">${s.toolLines.map(a=>`<div class="${a.ok?"ok":"fail"}">${ge(a.text)}</div>`).join("")}</div>`:"";return t.innerHTML=`<div class="msg-meta"><b>${ge(n)}</b><span>${ge(i)}</span></div><div class="msg-body">${Ju(s.content||"")}</div>${r}`,e.appendChild(t),e.scrollTop=e.scrollHeight,t}function nd(){let s=Y("chat-messages");s&&(s.innerHTML=""),v.chatHistory=[],v.chatUI=[],ri({role:"assistant",source:"local",content:`\u4F60\u597D\uFF0C\u6211\u662F\u987A\u5824\u6CB3\u4F5C\u4E1A\u533A\u667A\u80FD\u8C03\u5EA6\u526F\u9A7E\u9A76\u3002
\u4F60\u53EF\u4EE5\u76F4\u63A5\u7528\u4E00\u53E5\u8BDD\u544A\u8BC9\u6211\u73B0\u573A\u53D1\u751F\u4E86\u4EC0\u4E48\uFF1A\u6539\u914D\u7164\u6E90\u3001\u8239\u671F\u53D8\u5316\u3001\u4E34\u65F6\u52A0\u8F66\u3001\u6682\u505C/\u6062\u590D\u88C5\u8239\u3002
\u7CFB\u7EDF\u4F1A\u5148\u7528\u201C\u89C4\u5219\u5F15\u64CE + \u6808\u5F0F\u8C03\u5EA6\u7B97\u6CD5\u201D\u5224\u65AD\uFF1B\u914D\u7F6E API Key \u540E\u7531 DeepSeek Flash \u53C2\u4E0E\u7406\u89E3\u4E0E\u51B3\u7B56\uFF0C\u4EBA\u5DE5\u4ECD\u53EF\u968F\u65F6\u5728\u5DE6\u4FA7\u5217\u8868\u6216\u4E09\u7EF4\u573A\u666F\u4E2D\u5E72\u9884\u3002`,meta:"SYSTEM READY \xB7 08:00"});let e=Y("chat-hints");e&&(e.innerHTML="",mc.forEach(t=>{let n=document.createElement("button");n.type="button",n.className="chat-hint",n.textContent=t,n.addEventListener("click",()=>{let i=Y("chat-input");i&&(i.value=t,i.focus())}),e.appendChild(n)}))}function ps(){return!!(v.aiSettings.enabled&&(v.aiSettings.apiKey||v.envKey))}function Fn(){let s=Y("ai-mode-badge"),e=Y("ai-badge-text"),t=Y("ai-strip-title"),n=Y("ai-strip-sub"),i=v.aiSettings;if(!s||!e)return;s.classList.remove("local","offline");let r=i.model||"deepseek-flash";i.enabled?ps()?v.aiLastError?(s.classList.add("offline"),e.textContent="AI \u6682\u4E0D\u53EF\u7528 \xB7 \u672C\u5730\u89C4\u5219\u515C\u5E95",t&&(t.textContent="DeepSeek Flash \u6682\u4E0D\u53EF\u7528"),n&&(n.textContent="\u6700\u8FD1\u4E00\u6B21\u8C03\u7528\u5931\u8D25\uFF0C\u89C4\u5219\u5F15\u64CE\u4ECD\u5728\u8FD0\u884C\uFF1B\u53EF\u5728 API \u8BBE\u7F6E\u4E2D\u6D4B\u8BD5\u8FDE\u63A5")):(e.textContent=`\u89C4\u5219\u5F15\u64CE + ${r}`,t&&(t.textContent=`DeepSeek Flash \u534F\u540C\u8C03\u5EA6 \xB7 ${r}`),n&&(n.textContent=v.envKey&&!i.apiKey?"\u4F7F\u7528\u670D\u52A1\u5668\u73AF\u5883\u53D8\u91CF\u5BC6\u94A5 \xB7 \u7ED3\u6784\u5316\u52A8\u4F5C\u76F4\u63A5\u9A71\u52A8\u573A\u666F":"\u89C4\u5219\u5F15\u64CE\u5148\u884C \xB7 \u5927\u6A21\u578B\u7406\u89E3\u4E8B\u4EF6 \xB7 \u4EBA\u5DE5\u53EF\u968F\u65F6\u5E72\u9884")):(s.classList.add("local"),e.textContent="\u672C\u5730\u89C4\u5219\u5F15\u64CE \xB7 \u672A\u914D\u7F6E API Key",t&&(t.textContent="\u672C\u5730\u89C4\u5219\u5F15\u64CE\u5728\u7EBF \xB7 \u672A\u63A5\u5165\u5927\u6A21\u578B"),n&&(n.textContent="\u70B9\u51FB\u914D\u7F6E\uFF0C\u586B\u5165 DeepSeek API Key \u540E\u542F\u7528 Flash \u667A\u80FD\u5224\u65AD")):(s.classList.add("local"),e.textContent="AI \u534F\u540C\u5DF2\u5173\u95ED \xB7 \u672C\u5730\u89C4\u5219\u5F15\u64CE",t&&(t.textContent="\u672C\u5730\u89C4\u5219\u5F15\u64CE + \u6808\u5F0F\u8C03\u5EA6"),n&&(n.textContent="\u53EF\u5728 API \u8BBE\u7F6E\u4E2D\u91CD\u65B0\u542F\u7528 DeepSeek Flash \u534F\u540C"));let a=!!(i.enabled&&ps()),o=document.querySelector(".ai-strip");o&&(o.style.opacity=a?"1":"0.9"),ad()}function Ra(s,e="AI"){let t=[];return s.forEach(n=>{let i=n.action?.type||"action";t.push({ok:!!n.ok,text:`${n.ok?"\u2713":"\u2717"} ${i} \xB7 ${n.message}`})}),t}async function jl(){let s=Y("chat-input");if(!s)return;let e=s.value.trim();if(!e||v.chatBusy||!v.engine)return;s.value="",id(),v.chatBusy=!0;let t=Y("chat-send");t&&(t.disabled=!0),ri({role:"user",content:e});let n=v.chatHistory.slice();v.chatHistory.push({role:"user",content:e});let i=ri({role:"assistant",source:"local",content:"\u6B63\u5728\u5206\u6790\u73B0\u573A\u4E8B\u4EF6\u5E76\u751F\u6210\u8C03\u5EA6\u52A8\u4F5C\u2026",meta:"THINKING"});i&&i.classList.add("thinking");let r="",a="local",o=[],l="LOCAL RULE ENGINE",c="";try{if(v.aiSettings.enabled&&ps())try{let d=Xa(v.engine,e,n),u=await xs(d,v.aiSettings),f=rr(u.content),h=v.engine.applyActions(f.actions||[],"AI");r=f.reply||"\u5DF2\u6839\u636E\u73B0\u573A\u4E8B\u4EF6\u5B8C\u6210\u8C03\u5EA6\u3002",o=Ra(h),a="ai",l=`${(u.model||v.aiSettings.model||"deepseek-flash").toUpperCase()} \xB7 AI DECISION`,v.aiLastError=null,c=r,f.parsed||o.push({ok:!0,text:"AI \u8FD4\u56DE\u4E3A\u81EA\u7136\u8BED\u8A00\uFF0C\u672A\u5305\u542B\u7ED3\u6784\u5316\u52A8\u4F5C"})}catch(d){v.aiLastError=String(d?.message||d);let u=Ga(v.engine,e);r=u.reply,o=Ra(u.results),o.unshift({ok:!1,text:`AI \u8C03\u7528\u5931\u8D25\uFF1A${v.aiLastError}`}),o.push({ok:!0,text:"\u5DF2\u81EA\u52A8\u5207\u6362\u672C\u5730\u89C4\u5219\u5F15\u64CE\u5B8C\u6210\u5904\u7406"}),a="local",l="LOCAL FALLBACK",c=u.reply}else{let d=Ga(v.engine,e);r=d.reply,o=Ra(d.results),a="local",l="LOCAL RULE ENGINE",c=d.reply}}finally{i&&i.remove(),v.chatHistory.push({role:"assistant",content:c||r}),v.chatHistory.length>16&&v.chatHistory.splice(0,v.chatHistory.length-16);let d=ri({role:"assistant",source:a,content:r,toolLines:o,meta:l});if(v.chatBusy=!1,t&&(t.disabled=!1),Fn(),v.engine.logs[v.engine.logs.length-1]&&o.some(f=>f.ok)&&o.filter(h=>h.ok&&!/自然语言/.test(h.text)).length>0){let h=o.find(g=>g.ok&&!/自然语言|切换本地/.test(g.text));h&&pt(h.text,"ok")}}}async function Py(){if(!(!v.engine||v.chatBusy||!ps()||!v.aiSettings.autoPatrol)){v.chatBusy=!0;try{let e=Xa(v.engine,"\u81EA\u52A8\u5DE1\u68C0\uFF1A\u8BF7\u5FEB\u901F\u68C0\u67E5\u5F53\u524D\u6E2F\u53E3\u4F5C\u4E1A\u72B6\u6001\uFF0C\u5224\u65AD\u662F\u5426\u5B58\u5728\u8239\u8236\u5F85\u6599\u3001\u88C5\u8239\u673A/\u6CCA\u4F4D\u51B2\u7A81\u3001\u8F66\u8F86/\u5217\u8F66\u4E25\u91CD\u79EF\u538B\u6216\u660E\u663E\u53EF\u4F18\u5316\u9879\u3002\u6CA1\u6709\u5FC5\u8981\u65F6 actions \u4E3A\u7A7A\uFF1B\u5982\u6709\u5FC5\u8981\uFF0C\u7ED9\u51FA\u6700\u5C11\u4E14\u5B89\u5168\u7684 actions\u3002",[]),t=await xs(e,v.aiSettings),n=rr(t.content),i=v.engine.applyActions(n.actions||[],"AI"),r=Ra(i);v.aiLastError=null,ri({role:"assistant",source:"ai",content:n.reply||"\u81EA\u52A8\u5DE1\u68C0\u5B8C\u6210\u3002",toolLines:r,meta:"AUTO PATROL \xB7 DEEPSEEK FLASH"}),i.some(a=>a.ok)&&pt("AI \u81EA\u52A8\u5DE1\u68C0\u5DF2\u8C03\u6574\u8C03\u5EA6\uFF1A"+i.filter(a=>a.ok).map(a=>a.action?.type).join(" / "),"ok")}catch(s){v.aiLastError=String(s?.message||s),Fn(),ri({role:"assistant",source:"local",content:"\u81EA\u52A8\u5DE1\u68C0\u8C03\u7528\u5931\u8D25\uFF0C\u4ECD\u6309\u672C\u5730\u89C4\u5219\u8FD0\u884C\u3002",meta:"AUTO PATROL \xB7 FAILED",toolLines:[{ok:!1,text:v.aiLastError}]})}finally{v.chatBusy=!1}}}function id(){let s=Y("chat-input");s&&(s.style.height="auto",s.style.height=Math.min(98,Math.max(40,s.scrollHeight))+"px")}function sd(s){let e=s.plan;if(!e)return"";let t=(a,o)=>`<div class="plan-group"><b>${a}</b>${o||'<span class="plan-line">\u65E0</span>'}</div>`,n=e.ships.map(a=>`<span class="plan-line">\u25C8 <b>${ge(a.alias)} ${ge(a.name)}</b> ${ge(a.coalType)} ${Lt(a.tons)}t \xB7 ${ge(a.arriveClock)} \u5230\u573A \u2192 ${ge(a.berth)}/${ge(a.loader)}\uFF0C\u9884\u8BA1 ${ge(a.startClock)} \u9760\u6CCA \xB7 \u7164\u6E90 ${ge((a.lots||[]).map(o=>`${o.yardId}:${Math.round(o.tons)}t`).join(" + ")||"\u5F85\u8865")}</span>`).join(""),i=e.trucks.map(a=>`<span class="plan-line">\u25B8 ${ge(a.plate)} ${ge(a.arriveClock)} \u5230\u573A \xB7 ${ge(a.coalType)} ${Lt(a.tons)}t \u2192 ${ge(a.yard||"\u5F85\u5B9A")} / ${ge(a.hopper||"-")}</span>`).join(""),r=e.trains.map(a=>`<span class="plan-line">\u25A4 ${ge(a.id)} ${ge(a.arriveClock)} \u5230\u573A \xB7 ${ge(a.coalType)} ${Lt(a.tons)}t \u2192 ${ge(a.yard||"\u5F85\u5B9A")}</span>`).join("");return t("\u8239\u8236\u6392\u7A0B",n)+t("\u8F66\u8F86\u6392\u7A0B",i)+t("\u5217\u8F66\u6392\u7A0B",r)}function Ca(s){if(!v.engine)return{ok:!1,errors:["\u5F15\u64CE\u672A\u5C31\u7EEA"]};let e=za(s,v.engine.now),t=Y("bill-result");if(!e.ok)return t&&(t.classList.remove("empty"),t.innerHTML=`<div class="plan-title">\u8D26\u5355\u6821\u9A8C\u672A\u901A\u8FC7</div>${e.errors.map(r=>`<span class="plan-line err">\u2717 ${ge(r)}</span>`).join("")}`),pt("\u8D26\u5355\u683C\u5F0F\u6709\u8BEF\uFF0C\u8BF7\u68C0\u67E5\u9EC4\u8272\u63D0\u793A","err"),e;let n={...e.bill,__normalized:!0},i=v.engine.submitBill(n,{});if(t)if(t.classList.remove("empty"),!i.ok)t.innerHTML=`<div class="plan-title">\u6392\u7A0B\u5931\u8D25</div>${i.errors.map(r=>`<span class="plan-line err">\u2717 ${ge(r)}</span>`).join("")}`,pt("\u6392\u7A0B\u5931\u8D25\uFF1A"+i.errors[0],"err");else{let r=(e.warnings||[]).concat(i.warnings||[]);t.innerHTML=`<div class="plan-title">\u2713 \u5DF2\u63A5\u6536\u8D26\u5355\u300C${ge(e.bill.title)}\u300D\u5E76\u5B8C\u6210\u81EA\u52A8\u6392\u7A0B</div>`+r.map(a=>`<span class="plan-line warn">\u25B3 ${ge(a)}</span>`).join("")+sd(i)+'<span class="plan-line ok">\u8BA1\u5212\u5DF2\u5199\u5165\u8C03\u5EA6\u6808\uFF0C\u5230\u70B9\u81EA\u52A8\u6267\u884C\uFF1B\u53EF\u5728\u201C\u8C03\u5EA6\u5BF9\u8BDD\u201D\u4E2D\u7EE7\u7EED\u7528\u4E8B\u4EF6\u8C03\u6574\u3002</span>',pt(`\u8D26\u5355\u5DF2\u6392\u7A0B\uFF1A\u8239 ${i.plan.ships.length} / \u8F66 ${i.plan.trucks.length} / \u5217\u8F66 ${i.plan.trains.length}`,"ok")}return i}function Zl(s){return Array.isArray(s)?s.filter(e=>e&&typeof e=="object"):s&&typeof s=="object"?Object.entries(s).map(([e,t])=>t&&typeof t=="object"?{id:e,...t}:{id:e,value:t}):[]}function wa(s,e){for(let t of e)if(s[t]!=null&&s[t]!=="")return String(s[t]).trim().toUpperCase();return""}function Iy(s,e){let t=v.engine,n=[],i=[],r=0,a=0,o=Zl(e.ships),l=Zl(e.trucks),c=Zl(e.trains),d=new Set,u=new Set,f=new Set,h=new Map((s.ships||[]).map(m=>[m.id,m]));for(let m of o){let p=String(m.id||"").trim(),x=h.get(p);if(!x){i.push(`\u672A\u77E5\u8239\u8236 ${p||"?"}`);continue}let y=wa(m,["berth","berthId","value"]);if(!/^B[1-9]$/.test(y)||!t.berthX[y]){i.push(`${x.alias||x.name} \u7684\u6CCA\u4F4D ${y||"\uFF08\u7A7A\uFF09"} \u65E0\u6548`);continue}x.berth=y,d.add(p);let w=t.berthLoader[y];n.push(`\u8239 \xB7 ${x.alias||x.name} \u2192 ${y} \u6CCA\u4F4D\uFF08${w} \u88C5\u8239\u673A\uFF09`),r++}for(let m of s.ships||[])d.has(m.id)||(a++,n.push(`\u8239 \xB7 ${m.alias||m.name} \u2192 \u81EA\u52A8\u5206\u914D\u6CCA\u4F4D/\u88C5\u8239\u673A`));let g=new Map((s.trucks||[]).map(m=>[m.id,m]));for(let m of l){let p=String(m.id||"").trim(),x=g.get(p);if(!x){i.push(`\u672A\u77E5\u8F66\u8F86 ${p||"?"}`);continue}let y=wa(m,["yard","target","yardId","value"]),w=/^Y\d{1,2}$/.test(y)?t.yardById.get(y):null;if(!w){let C=wa(m,["hopper","hopperId"]);if(/^H[1-4]$/.test(C)){let E=t.yards.filter(V=>V.coalType===x.coalType&&t.lineHopper[V.line]===C);E.sort((V,b)=>b.stock-b.reserved-(V.stock-V.reserved)),E.length&&(w=E[0])}}if(!w||w.coalType!==x.coalType){i.push(`${x.plate||p} \u7684\u76EE\u6807\u5806\u573A ${y||"\uFF08\u7A7A\uFF09"} \u65E0\u6548\u6216\u4E0E${x.coalType}\u4E0D\u7B26`);continue}x.target=w.id,u.add(p);let L=t.lineHopper[w.line];n.push(`\u8F66 \xB7 ${x.plate||p}\uFF08${x.coalType}\uFF09\u2192 ${w.id} \u5806\u573A / ${L} \u53D7\u7164\u5751`),r++}for(let m of s.trucks||[])u.has(m.id)||(a++,n.push(`\u8F66 \xB7 ${m.plate||m.id} \u2192 \u81EA\u52A8\u5206\u914D\u5806\u573A/\u53D7\u7164\u5751`));let _=new Map((s.trains||[]).map(m=>[m.id,m]));for(let m of c){let p=String(m.id||"").trim(),x=_.get(p);if(!x){i.push(`\u672A\u77E5\u5217\u8F66 ${p||"?"}`);continue}let y=wa(m,["target","yard","yardId","value"]),w=/^Y\d{1,2}$/.test(y)?t.yardById.get(y):null;if(!w||w.coalType!==x.coalType){i.push(`\u5217\u8F66 ${p} \u7684\u76EE\u6807\u5806\u573A ${y||"\uFF08\u7A7A\uFF09"} \u65E0\u6548\u6216\u4E0E${x.coalType}\u4E0D\u7B26`);continue}x.target=w.id,f.add(p),n.push(`\u5217 \xB7 ${x.id}\uFF08${x.coalType}\uFF09\u2192 ${w.id} \u5806\u573A\u7FFB\u5378`),r++}for(let m of s.trains||[])f.has(m.id)||(a++,n.push(`\u5217 \xB7 ${m.id} \u2192 \u81EA\u52A8\u5206\u914D\u5378\u7164\u5806\u573A`));return{lines:n,rejected:i,aiApplied:r,autoCount:a}}async function rd(s){if(!v.engine||v.billBusy)return{ok:!1,errors:["\u5F15\u64CE\u5FD9\u788C\u6216\u672A\u5C31\u7EEA"],plan:null};let e=za(s,v.engine.now),t=Y("bill-result"),n=Y("bill-submit");if(!e.ok)return t&&(t.classList.remove("empty"),t.innerHTML=`<div class="plan-title">\u8D26\u5355\u6821\u9A8C\u672A\u901A\u8FC7</div>${e.errors.map(i=>`<span class="plan-line err">\u2717 ${ge(i)}</span>`).join("")}`),pt("\u8D26\u5355\u683C\u5F0F\u6709\u8BEF\uFF0C\u8BF7\u68C0\u67E5\u63D0\u793A","err"),e;v.billBusy=!0,n&&(n.disabled=!0),t&&(t.classList.remove("empty"),t.innerHTML=`<div class="plan-title">DeepSeek Flash \u6B63\u5728\u901A\u8FC7 API \u5168\u6743\u8C03\u5EA6\u2026</div><span class="plan-line">\u5DF2\u8BFB\u53D6\u8D26\u5355\uFF1A\u8239 ${e.bill.ships.length} / \u8F66 ${e.bill.trucks.length} / \u5217\u8F66 ${e.bill.trains.length}\uFF1B\u6A21\u578B\u6B63\u5728\u5206\u914D\u6CCA\u4F4D\u3001\u76EE\u6807\u5806\u573A\u4E0E\u53D7\u7164\u5751\u2026</span>`);try{let i=wc(v.engine,e.bill),r=await xs(i,v.aiSettings),a=rr(r.content),o=(a.actions||[]).find(h=>h&&h.type==="dispatch_bill");if(!o)throw new Error("\u6A21\u578B\u672A\u8FD4\u56DE dispatch_bill \u8C03\u5EA6\u51B3\u7B56");let l=Iy(e.bill,o),c=v.engine.submitBill({...e.bill,__normalized:!0},{});if(!c.ok)return t&&(t.innerHTML=`<div class="plan-title">\u6392\u7A0B\u5931\u8D25\uFF08AI \u51B3\u7B56\u5DF2\u8FD4\u56DE\uFF0C\u4F46\u5F15\u64CE\u6821\u9A8C\u672A\u901A\u8FC7\uFF09</div>${c.errors.map(h=>`<span class="plan-line err">\u2717 ${ge(h)}</span>`).join("")}`),pt("\u6392\u7A0B\u5931\u8D25\uFF1A"+c.errors[0],"err"),c;v.aiLastError=null,Fn();let d=r.model||v.aiSettings.model||"deepseek-flash",u=(e.warnings||[]).concat(c.warnings||[]).concat(l.rejected.map(h=>`AI \u51B3\u7B56\u672A\u91C7\u7528\uFF1A${h}\uFF08\u5DF2\u81EA\u52A8\u8865\u4F4D\uFF09`)),f=l.lines.map(h=>`<span class="plan-line ${/自动分配/.test(h)?"warn":"ok"}">${/自动分配/.test(h)?"\u25B3":"\u2713"} ${ge(h)}</span>`).join("");return t&&(t.innerHTML=`<div class="plan-title">\u2713 ${ge(d)} \u5DF2\u901A\u8FC7 API \u5168\u6743\u8C03\u5EA6\u8D26\u5355\u300C${ge(e.bill.title)}\u300D</div><div class="bill-ai-reply">${Ju(a.reply||"\u5DF2\u5B8C\u6210\u8239/\u8F66/\u5217\u8D44\u6E90\u5206\u914D\u3002")}</div><div class="plan-group"><b>AI \u5206\u914D\u51B3\u7B56\uFF08${l.aiApplied} \u9879\u7531\u6A21\u578B\u6307\u5B9A${l.autoCount?`\uFF0C${l.autoCount} \u9879\u81EA\u52A8\u8865\u4F4D`:""}\uFF09</b>${f}</div>`+u.map(h=>`<span class="plan-line warn">\u25B3 ${ge(h)}</span>`).join("")+sd(c)+'<span class="plan-line ok">\u6A21\u578B\u53EA\u8D1F\u8D23\u201C\u9009\u8D44\u6E90\u201D\uFF0C\u5F15\u64CE\u8D1F\u8D23\u201C\u7B97\u65F6\u523B\u3001\u7559\u7A97\u53E3\u3001\u6392 LIFO \u961F\u5217\u201D\uFF1B\u7ED3\u679C\u5DF2\u5199\u5165\u4F5C\u4E1A\u6808\u5E76\u5F00\u59CB\u8C03\u5EA6\u3002</span>'),v.engine.log("plan",`AI \u5168\u6743\u8C03\u5EA6\uFF08${d}\uFF09\uFF1A\u8239 ${c.plan.ships.length} / \u8F66 ${c.plan.trucks.length} / \u5217\u8F66 ${c.plan.trains.length}\uFF0C\u6A21\u578B\u51B3\u7B56 ${l.aiApplied} \u9879`),ri({role:"assistant",source:"ai",content:a.reply||"\u5DF2\u5B8C\u6210\u8D26\u5355\u5168\u6743\u8C03\u5EA6\u3002",toolLines:l.lines.map(h=>({ok:!0,text:h})),meta:`AI DISPATCH \xB7 BILL \xB7 ${d.toUpperCase()}`}),v.chatHistory.push({role:"user",content:`\u3010AI \u5168\u6743\u8C03\u5EA6\u8D26\u5355\u3011${e.bill.title}`},{role:"assistant",content:a.reply||"\u5DF2\u5B8C\u6210\u5168\u6743\u8C03\u5EA6"}),v.chatHistory.length>16&&v.chatHistory.splice(0,v.chatHistory.length-16),pt(`AI \u5168\u6743\u8C03\u5EA6\u5B8C\u6210\uFF1A\u8239 ${c.plan.ships.length} / \u8F66 ${c.plan.trucks.length} / \u5217\u8F66 ${c.plan.trains.length}`,"ok"),Zs(),c}catch(i){v.aiLastError=String(i?.message||i),Fn();let r=Ca(s);return t&&r?.ok&&t.insertAdjacentHTML("afterbegin",`<div class="bill-ai-reply" style="border-left-color:#ff6b70;background:rgba(255,107,112,.08);color:#ffc9ca">AI \u5168\u6743\u8C03\u5EA6\u5931\u8D25\uFF1A${ge(v.aiLastError)}<br/>\u5DF2\u81EA\u52A8\u56DE\u9000\u672C\u5730\u89C4\u5219\u6392\u7A0B\uFF08\u6CCA\u4F4D/\u5806\u573A\u4ECD\u7531\u5F15\u64CE\u81EA\u52A8\u5206\u914D\uFF09\u3002</div>`),ri({role:"assistant",source:"local",content:"AI \u5168\u6743\u8C03\u5EA6\u5931\u8D25\uFF0C\u5DF2\u56DE\u9000\u672C\u5730\u89C4\u5219\u5B8C\u6210\u6392\u7A0B\u3002",meta:"AI DISPATCH \xB7 FALLBACK",toolLines:[{ok:!1,text:v.aiLastError}]}),pt("AI \u8C03\u5EA6\u5931\u8D25\uFF0C\u5DF2\u56DE\u9000\u672C\u5730\u89C4\u5219","warn"),r}finally{v.billBusy=!1,n&&(n.disabled=!1)}}function ad(){let s=Y("bill-submit");if(!s)return;let t=!!Y("bill-use-ai")?.checked&&ps();s.innerHTML=t?"AI \u5168\u6743\u8C03\u5EA6\u5E76\u6392\u7A0B <span>\u2192</span>":"\u89E3\u6790\u5E76\u81EA\u52A8\u6392\u7A0B <span>\u2192</span>",s.title=t?"\u5C06\u8D26\u5355\u53D1\u9001\u7ED9 DeepSeek Flash \u5206\u914D\u6CCA\u4F4D/\u5806\u573A\uFF0C\u518D\u7531\u5F15\u64CE\u6821\u9A8C\u6392\u7A0B":"\u4F7F\u7528\u672C\u5730\u89C4\u5219\u81EA\u52A8\u6392\u7A0B\uFF1B\u914D\u7F6E API Key \u5E76\u52FE\u9009 AI \u5168\u6743\u8C03\u5EA6\u540E\u7531\u6A21\u578B\u51B3\u7B56"}async function od(){let s=Y("bill-textarea");if(!s||!v.engine||v.billBusy)return;let e=s.value;if(!!!Y("bill-use-ai")?.checked){Ca(e);return}if(!v.aiSettings.enabled||!ps()){let n=v.aiSettings.enabled?"\u672A\u914D\u7F6E DeepSeek API Key":"AI \u534F\u540C\u5DF2\u5173\u95ED";if(Ca(e)?.ok){let r=Y("bill-result");r&&r.insertAdjacentHTML("beforeend",`<span class="plan-line warn">\u25B3 ${ge(n)}\uFF1A\u672C\u6B21\u5DF2\u6309\u672C\u5730\u89C4\u5219\u81EA\u52A8\u6392\u7A0B\uFF08\u6CCA\u4F4D/\u5806\u573A\u7531\u5F15\u64CE\u81EA\u52A8\u5206\u914D\uFF09\uFF1B\u5728\u300CAPI \u8BBE\u7F6E\u300D\u914D\u7F6E Key \u540E\uFF0C\u53EF\u7531 DeepSeek Flash \u5168\u6743\u51B3\u7B56\u3002</span>`),pt(`${n}\uFF0C\u5DF2\u56DE\u9000\u672C\u5730\u89C4\u5219\u6392\u7A0B`,"warn")}return}await rd(e)}function ld(){if(!v.engine||!v.scene)return;v.engine.reset({demo:!0}),v.scene.resetActors(v.engine),v.selected=null,v.scene.setSelection(null),v.inspectorInteracting=!1,v.chatBusy=!1,v.billBusy=!1,v.aiLastError=null,v.paused=!1,v.autoPatrolAt=performance.now(),v.perfSamples=[],v.autoTuneAfter=performance.now()+2400,Ia(!1);let s=Y("inspector");s&&s.classList.add("hidden"),nd();let e=Y("bill-result");e&&(e.classList.add("empty"),e.textContent="\u7B49\u5F85\u63D0\u4EA4\u8D26\u5355\u3002\u9ED8\u8BA4\u300CAI \u5168\u6743\u8C03\u5EA6\u300D\uFF1ADeepSeek Flash \u4E3A\u8239\u9009\u6CCA\u4F4D\u3001\u4E3A\u8F66/\u5217\u8F66\u9009\u5806\u573A\uFF0C\u968F\u540E\u7531\u89C4\u5219\u5F15\u64CE\u6821\u9A8C\u5E76\u6392\u7A0B\uFF1B\u672A\u914D\u7F6E API Key \u65F6\u81EA\u52A8\u56DE\u9000\u672C\u5730\u89C4\u5219\u3002"),v.snapshot=v.engine.getSnapshot(),Zs(),Fn(),pt("\u573A\u666F\u5DF2\u91CD\u7F6E\u81F3 08:00 \u9884\u7F6E\u4F5C\u4E1A\u72B6\u6001","ok")}async function ju(){let s=v.aiSettings;Y("ai-enabled").checked=!!s.enabled,Y("ai-key").value=s.apiKey||"",Y("ai-model").value=s.model||"deepseek-flash",Y("ai-baseurl").value=s.baseUrl||"https://api.deepseek.com",Y("ai-autopilot").checked=!!s.autoPatrol,Y("ai-test-result").textContent="",Y("ai-test-result").className="test-result",Y("settings-modal").classList.remove("hidden");let e=Y("settings-env-status");e.textContent="\u6B63\u5728\u68C0\u67E5\u672C\u5730\u4EE3\u7406\u4E0E\u670D\u52A1\u5668\u5BC6\u94A5\u2026";let t=await Wa();v.envKey=!!t.envKeyConfigured,v.aiServerChecked=!0,t.ok?e.innerHTML=t.envKeyConfigured?"\u672C\u5730\u4EE3\u7406\u5728\u7EBF \xB7 <b>\u670D\u52A1\u5668\u5DF2\u914D\u7F6E DEEPSEEK_API_KEY</b>\uFF08\u6D4F\u89C8\u5668\u4E0D\u586B Key \u4E5F\u53EF\u76F4\u63A5\u4F7F\u7528\uFF09":"\u672C\u5730\u4EE3\u7406\u5728\u7EBF \xB7 \u670D\u52A1\u5668\u672A\u914D\u7F6E DEEPSEEK_API_KEY\uFF0C\u8BF7\u5728\u4E0B\u65B9\u586B\u5199\u6D4F\u89C8\u5668\u672C\u5730 Key\uFF0C\u6216\u8BBE\u7F6E\u73AF\u5883\u53D8\u91CF\u540E\u91CD\u542F\u670D\u52A1":e.innerHTML="\u672A\u68C0\u6D4B\u5230\u672C\u5730\u4EE3\u7406\uFF08\u53EF\u80FD\u4EE5 file:// \u76F4\u63A5\u6253\u5F00\uFF09\xB7 \u5C06\u5C1D\u8BD5\u6D4F\u89C8\u5668\u76F4\u8FDE DeepSeek API\uFF0C\u53EF\u80FD\u53D7\u8DE8\u57DF\u9650\u5236\uFF1B\u5EFA\u8BAE\u901A\u8FC7\u542F\u52A8\u811A\u672C\u8BBF\u95EE\u3002"}function cd(){return{enabled:Y("ai-enabled").checked,apiKey:Y("ai-key").value.trim(),model:Y("ai-model").value.trim()||"deepseek-flash",baseUrl:(Y("ai-baseurl").value.trim()||"https://api.deepseek.com").replace(/\/+$/,""),autoPatrol:Y("ai-autopilot").checked}}async function Ly(){let s=cd();v.aiSettings={...zn,...s},Tc(v.aiSettings),v.aiLastError=null,v.autoPatrolAt=performance.now(),Y("settings-modal").classList.add("hidden"),Fn(),pt("AI \u63A5\u5165\u8BBE\u7F6E\u5DF2\u4FDD\u5B58\u5230\u672C\u673A\u6D4F\u89C8\u5668","ok")}async function Dy(){let s=cd(),e=Y("ai-test-result"),t=Y("btn-ai-test");e.className="test-result",e.textContent="\u6B63\u5728\u8BF7\u6C42\u6A21\u578B\u2026",t.disabled=!0;let n=performance.now();try{let i=await xs([{role:"system",content:"\u4F60\u662F\u6E2F\u53E3\u8C03\u5EA6\u7CFB\u7EDF\u7684\u8FDE\u63A5\u6D4B\u8BD5\u7AEF\u3002\u53EA\u56DE\u590D\u56DB\u4E2A\u5B57\uFF1A\u8FDE\u63A5\u6210\u529F\u3002"},{role:"user",content:"\u8BF7\u56DE\u590D\uFF1A\u8FDE\u63A5\u6210\u529F"}],s),r=Math.round(performance.now()-n);e.className="test-result ok",e.textContent=`\u8FDE\u63A5\u6210\u529F \xB7 ${i.model||s.model} \xB7 ${r} ms \xB7 \u56DE\u590D\uFF1A${(i.content||"").trim().slice(0,40)}`,v.aiLastError=null,v.aiSettings={...zn,...s,enabled:!0},Fn()}catch(i){e.className="test-result err",e.textContent="\u8FDE\u63A5\u5931\u8D25\uFF1A"+String(i?.message||i)}finally{t.disabled=!1}}function Ny(){document.querySelectorAll("#speed-group button").forEach(e=>{e.addEventListener("click",()=>{v.speed=Number(e.dataset.speed)||4,v.paused&&(v.paused=!1),v.engine&&Ea(v.engine.getSnapshot())})}),Y("btn-pause").addEventListener("click",()=>{v.paused=!v.paused,v.engine&&Ea(v.engine.getSnapshot())}),document.querySelectorAll("#time-group button").forEach(e=>{e.addEventListener("click",()=>{hd(e.dataset.time)})}),Y("btn-quality").addEventListener("click",()=>{let e=["auto","high","low"],t=e[(e.indexOf(v.qualityMode)+1)%e.length];Oy(t)}),Y("btn-fullscreen").addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(e){pt("\u5168\u5C4F\u8BF7\u6C42\u88AB\u6D4F\u89C8\u5668\u62D2\u7EDD\uFF1A"+e.message,"warn")}}),document.querySelectorAll("#right-tabs .tab-btn").forEach(e=>{e.addEventListener("click",()=>{document.querySelectorAll("#right-tabs .tab-btn").forEach(t=>t.classList.toggle("active",t===e)),document.querySelectorAll("#right-panel .tab-pane").forEach(t=>t.classList.toggle("active",t.id==="tab-"+e.dataset.tab)),v.tab=e.dataset.tab,Zs()})}),document.querySelectorAll("#cam-group button").forEach(e=>{e.addEventListener("click",()=>{ud(e.dataset.camera)})}),Y("btn-autorotate").addEventListener("click",()=>{let e=v.scene;e&&(e.setAutoRotate(!e.autoRotate),Y("btn-autorotate").classList.toggle("active",e.autoRotate))}),Y("btn-reset").addEventListener("click",()=>ld()),Y("chat-send").addEventListener("click",()=>jl()),Y("chat-input").addEventListener("keydown",e=>{e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),jl())}),Y("chat-input").addEventListener("input",id),Y("bill-load-sample").addEventListener("click",()=>{let e=Y("bill-textarea");e&&(e.value=fc,e.focus())}),Y("bill-load-ai-sample").addEventListener("click",()=>{let e=Y("bill-textarea");e&&(e.value=pc,e.focus()),pt("\u5DF2\u8F7D\u5165 AI \u5168\u6743\u8C03\u5EA6\u793A\u4F8B\u8D26\u5355\uFF083 \u8239 / 6 \u8F66 / 2 \u5217\uFF09\uFF1B\u914D\u7F6E API Key \u540E\u70B9\u51FB\u300CAI \u5168\u6743\u8C03\u5EA6\u5E76\u6392\u7A0B\u300D","ok")}),Y("bill-use-ai").addEventListener("change",()=>ad()),Y("bill-clear").addEventListener("click",()=>{let e=Y("bill-textarea");e&&(e.value="",e.focus())}),Y("bill-submit").addEventListener("click",()=>{od()}),Y("bill-file").addEventListener("change",async e=>{let t=e.target.files&&e.target.files[0];if(t){try{let n=await t.text();Y("bill-textarea").value=n,pt(`\u5DF2\u5BFC\u5165 ${t.name}`,"ok")}catch(n){pt("\u6587\u4EF6\u8BFB\u53D6\u5931\u8D25\uFF1A"+n.message,"err")}e.target.value=""}}),Y("inspector-close").addEventListener("click",()=>Ai(null)),Y("inspector-focus").addEventListener("click",()=>{v.selected&&v.scene&&Jl(v.selected)});let s=Y("inspector-body");s.addEventListener("click",e=>{let t=e.target.closest("[data-action]");if(!t)return;let n=t.dataset.action,i=t.dataset.id;if(n==="focus"){v.scene&&Jl(i);return}if(n==="toggle-pause"){Uy(i);return}if(n==="reset-offset"){if(i.startsWith("loader:"))v.engine.setLoaderOverride(i.slice(7),{slew:0,boom:0});else{let r=v.engine.stackerStates.find(a=>a.id===i.slice(8));r&&(r.manualYaw=0,r.manualBoom=0)}La(v.engine.getSnapshot(),!0);return}}),s.addEventListener("input",e=>{let t=e.target;if(!t.matches||!t.matches('input[type="range"]'))return;let n=t.dataset.id,i=Number(t.value),r=t.parentElement?.querySelector("output");if(r&&(r.textContent=i.toFixed(2)),t.dataset.action==="loader-yaw")v.engine.setLoaderOverride(n,{slew:i});else if(t.dataset.action==="loader-boom")v.engine.setLoaderOverride(n,{boom:i});else if(t.dataset.action==="stacker-yaw"){let a=v.engine.stackerStates.find(o=>o.id===n);a&&(a.manualYaw=i)}else if(t.dataset.action==="stacker-boom"){let a=v.engine.stackerStates.find(o=>o.id===n);a&&(a.manualBoom=i)}}),s.addEventListener("pointerdown",e=>{e.target.matches&&e.target.matches('input[type="range"]')&&(v.inspectorInteracting=!0)}),window.addEventListener("pointerup",()=>{v.inspectorInteracting=!1}),Y("btn-settings").addEventListener("click",ju),Y("btn-open-settings-2").addEventListener("click",ju),Y("settings-close").addEventListener("click",()=>Y("settings-modal").classList.add("hidden")),Y("btn-settings-cancel").addEventListener("click",()=>Y("settings-modal").classList.add("hidden")),Y("btn-settings-save").addEventListener("click",Ly),Y("btn-ai-test").addEventListener("click",Dy),Y("settings-modal").addEventListener("mousedown",e=>{e.target===Y("settings-modal")&&Y("settings-modal").classList.add("hidden")}),window.addEventListener("keydown",e=>{let t=e.target,n=t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable);e.code==="Space"&&!n&&Y("settings-modal").classList.contains("hidden")&&(e.preventDefault(),v.paused=!v.paused,v.engine&&Ea(v.engine.getSnapshot())),e.key==="Escape"&&(Y("settings-modal").classList.contains("hidden")?Ai(null):Y("settings-modal").classList.add("hidden"))})}function Uy(s){if(!v.engine||!s)return;let e=v.engine.getSnapshot(),t=Ql(e,s);if(!t)return;let n=s.split(":")[0];if(n==="ship"){let i=v.engine.shipById.get(s.slice(5));if(!i)return;let r=!i.paused;v.engine.applyAction({type:r?"pause_ship":"resume_ship",ship:i.id})}else if(n==="loader"){let i=v.engine.loaders.find(r=>r.id===s.slice(7));i&&v.engine.setPaused(i.id,!i.paused)}else if(n==="stacker"){let i=v.engine.stackerStates.find(r=>r.id===s.slice(8));i&&v.engine.setPaused(i.id,!i.paused)}else(n==="truck"||n==="train"||n==="worker")&&v.engine.setPaused(s.split(":").slice(1).join(":"),!t.paused);La(v.engine.getSnapshot(),!0)}function Oy(s,e={}){if(!v.scene)return;v.qualityMode=s,v.perfSamples=[],v.autoScale=1,v.autoCooldownUntil=0,v.autoLowTuning=!1,v.autoLowStage=0,v.autoSlowStrikes=0,v.autoWindow=3;let t=Y("btn-quality");s==="auto"?(v.autoQuality=!1,v.autoStage=0,v.scene.setQuality("high",{auto:!0}),Ia(!1),v.autoTuneAfter=performance.now()+3e3,t&&(t.textContent="\u753B\u8D28 \xB7 \u81EA\u52A8",t.title="\u753B\u8D28\u6A21\u5F0F \xB7 \u81EA\u52A8\uFF08\u6309\u5E27\u7387\u81EA\u9002\u5E94\u6E32\u67D3\u6BD4\u4F8B\uFF0C\u5FC5\u8981\u65F6\u5173\u95ED\u9634\u5F71\uFF09"),e.silent||pt("\u753B\u8D28\uFF1A\u81EA\u52A8\uFF08\u4F18\u5148\u4FDD\u6301 45\u201360 FPS\uFF0C\u5FC5\u8981\u65F6\u81EA\u52A8\u5FAE\u8C03\u6E32\u67D3\u6BD4\u4F8B\uFF09","ok")):s==="high"?(v.autoQuality=!0,v.scene.setQuality("high"),t&&(t.textContent="\u753B\u8D28 \xB7 \u9AD8",t.title="\u753B\u8D28\u6A21\u5F0F \xB7 \u9AD8\uFF08\u5B8C\u6574\u9634\u5F71 + \u539F\u751F\u5206\u8FA8\u7387\uFF09"),e.silent||pt("\u753B\u8D28\uFF1A\u9AD8\uFF08\u5B8C\u6574\u9634\u5F71\u4E0E\u539F\u751F\u5206\u8FA8\u7387\uFF1B\u5E27\u7387\u504F\u4F4E\u65F6\u53EF\u5207\u56DE\u81EA\u52A8/\u6027\u80FD\uFF09","ok")):(v.autoQuality=!0,v.scene.setQuality("low"),t&&(t.textContent="\u753B\u8D28 \xB7 \u6027\u80FD",t.title="\u753B\u8D28\u6A21\u5F0F \xB7 \u6027\u80FD\uFF08\u5173\u95ED\u9634\u5F71\uFF0C\u4F18\u5148\u6D41\u7545\uFF09"),e.silent||pt("\u753B\u8D28\uFF1A\u6027\u80FD\uFF08\u5173\u95ED\u9634\u5F71\u4E0E\u9AD8\u5206\u8FA8\u7387\uFF0C\u4F18\u5148\u6D41\u7545\uFF09","ok"))}function hd(s){v.scene&&(v.timePreset=s,v.scene.applyLightPreset(s),document.querySelectorAll("#time-group button").forEach(e=>e.classList.toggle("active",e.dataset.time===s)))}function ud(s){v.scene&&(v.cameraPreset=s,v.scene.setCameraPreset(s),Ia(),document.querySelectorAll("#cam-group button").forEach(e=>e.classList.toggle("active",e.dataset.camera===s)))}function Jl(s){!v.scene||!v.engine||!s||(v.scene.focusActor(v.engine,s),Ia())}Ty();window.__xzport=v;})();
