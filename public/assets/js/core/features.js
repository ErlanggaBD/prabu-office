(function(){

const co=()=>Object.assign({name:"CV. Prabu Teknologi Indonesia",signer:""},(()=>{try{return JSON.parse(localStorage.getItem("prabu.settings"))||{}}catch(e){return{}}})());
function hist(){try{return JSON.parse(localStorage.getItem("prabu.history"))||[]}catch(e){return[]}}
function emptyPay(){return{paid:false,pd:'',acct:'',ref:'',cut:'',proofUrl:'',proofName:'',proofFileId:''}}
function normPay(d){
  if(d.pay&&d.pay.INVDP&&d.pay.INVLU){
    ['INVDP','INVLU'].forEach(k=>{d.pay[k]=Object.assign(emptyPay(),d.pay[k]);d.pay[k].paid=!!d.pay[k].paid});
    return d.pay;
  }
  const base={paid:!!d.paid,pd:d.pd||'',acct:d.acct||'',ref:d.ref||'',cut:d.cut||'',proofUrl:d.proofUrl||'',proofName:d.proofName||'',proofFileId:d.proofFileId||''};
  const e=emptyPay(),mode=d.billMode||'full';
  if(base.paid){
    if(mode==='dp') d.pay={INVDP:{...base},INVLU:{...e}};
    else if(mode==='lunas') d.pay={INVDP:{...e},INVLU:{...base}};
    else d.pay={INVDP:{...base},INVLU:{...base}};
  } else d.pay={INVDP:{...e},INVLU:{...e}};
  return d.pay;
}
function payOf(d,k){normPay(d);return d.pay[k]||emptyPay()}
function invAmount(d,k){const a=exAmount(d);return k==='INVDP'?a.dp:a.rest}
function invLabel(k){return k==='INVDP'?'Invoice Down Payment':'Invoice Pelunasan'}
function invNo(d,k){return (d.nums&&d.nums[k])||d.no||''}
function syncPaid(d){normPay(d);const a=exAmount(d);const dpOk=a.dp<=0||d.pay.INVDP.paid;const luOk=a.rest<=0||d.pay.INVLU.paid;d.paid=dpOk&&luOk;const dates=[d.pay.INVDP.paid&&d.pay.INVDP.pd,d.pay.INVLU.paid&&d.pay.INVLU.pd].filter(Boolean).sort();d.pd=d.paid?(dates[dates.length-1]||d.pd||''):'';}
function pull(){const old={};D.forEach(d=>{normPay(d);old[d.id]=d});
 const m=hist().map(t=>{const o=old[t.id]||{},n=t.nums||{};normPay(o);const r={...t,src:1,no:n.INV||"",nums:n,date:t.docDate||t.date||today(),poDate:t.poDate||"",dueDate:t.dueDate||"",client:t.clientName||'-',clientCode:t.clientCode||"",clientPhone:t.clientPhone||"",picName:t.picName||"",picTitle:t.picTitle||"",addr:t.clientAddr,pono:t.poNo,ppn:+t.ppn||0,dpPct:+t.dpPct||0,billMode:t.billMode||"full",subject:t.subject||"",notes:t.notes||"",payTerm:t.payTerm||"",kwFor:t.kwFor||"",items:(t.items||[]).map(i=>({n:i.desc,q:+i.qty||0,u:i.unit,p:(+i.price||0)*(1-(+i.disc||0)/100),price:+i.price||0,disc:+i.disc||0,sn:i.sn||""})),pay:o.pay||t.pay,paid:!!o.paid,pd:o.pd||"",acct:o.acct||"",ref:o.ref||"",cut:o.cut||"",proofUrl:o.proofUrl||"",proofName:o.proofName||"",proofFileId:o.proofFileId||""};normPay(r);syncPaid(r);return r});
 D=D.filter(d=>!d.src).concat(m);D.forEach(d=>{normPay(d);syncPaid(d)});store("po_d",D)}

const $=id=>document.getElementById(id);
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("s");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("s"),3000)}
function cu(){document.querySelectorAll("[data-cu]").forEach(el=>{const v=+el.dataset.cu,t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/700);el.textContent=rp(v*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)})}
const rp=n=>"Rp"+Math.round(n||0).toLocaleString("id-ID");
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const SF=[["name","Nama perusahaan"],["addr","Alamat"],["phone","Telepon"],["npwp","NPWP"],["bank","Bank dan No rekening"],["signer","Nama penandatangan"],["title","Jabatan"],["city","Kota"]];
const TF=[["pphPay","Setor PPh masa (DJP: tgl 15)",15],["pphRep","SPT Masa PPh (DJP: tgl 20)",20],["ppnPay","Setor PPN (akhir bulan berikutnya)",31],["ppnRep","SPT Masa PPN (akhir bulan berikutnya)",31],["holidays","Libur tambahan (YYYY-MM-DD, koma)",""]];
let PS={name:"Prabu Office",addr:"",phone:"",npwp:"",bank:"",signer:"",title:"Direktur",city:"Bandung",pphPay:15,pphRep:20,ppnPay:31,ppnRep:31,holidays:"",waNumber:"6282246838645"};
let D=[],cur,doneTax={};
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){};if(window.PrabuCloud)PrabuCloud.queue(k==="po_d"?"po_d":k==="po_s"?"po_s":k==="po_t"?"po_t":k,v)};
PS={...PS,...load("po_s",{})};D=load("po_d",[]);doneTax=load("po_t",{});
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const blank=()=>({id:Date.now(),no:"",client:"",addr:"",pono:"",date:today(),ppn:11,items:[{n:"",q:1,u:"pcs",p:0}],paid:false,pd:""});
cur=blank();

// tabs
$("nav").onclick=e=>{const nb=e.target.closest("[data-t]");if(!nb)return;const t=nb.dataset.t;
 for(const b of $("nav").children){b.classList.toggle("on",b.dataset.t===t);b.toggleAttribute("aria-current",b.dataset.t===t)}
 window.scrollTo({top:0});
 for(const s of ["dash","docs","rekap","pajak","set"])$(s).classList.toggle("hide",s!==t);
 if(t==="dash")dash();if(t==="docs"&&window.render)setTimeout(render,30);if(t==="rekap")rekap();if(t==="pajak")pajak();if(t==="set")sessions();};

const sub=c=>c.items.reduce((x,i)=>x+i.q*i.p,0);
// rekap bukti pembayaran dan SPT masa per bulan
function buktiBulanan(){
 const m={};
 const put=k=>{m[k]=m[k]||{inv:0,proofLinks:[],ppn:null,pph:null};return m[k]};
 D.forEach(d=>{
  normPay(d);
  INV_KINDS.forEach(kind=>{const p=payOf(d,kind);if(p.paid){const k=(p.pd||d.date||"").slice(0,7);if(!k)return;const r=put(k);r.inv++;if(p.proofUrl)r.proofLinks.push(`<a href="${esc(p.proofUrl)}" target="_blank" rel="noopener">${esc(invNo(d,kind)||'Bukti')}</a>`)}});
 });
 Object.keys(doneTax).forEach(k=>{
  const v=doneTax[k];if(!v||typeof v!=="object"||!v.fileUrl||v.kind==="spt_tahunan"||k.indexOf("Tahun")>=0)return;
  let mk=v.monthKey||"";
  if(!mk){const mi=MN_FULL.findIndex(x=>k.indexOf(x)>=0),ym=k.match(/(20\d{2})/);if(mi>=0&&ym)mk=ym[1]+"-"+String(mi+1).padStart(2,"0")}
  if(!mk)return;
  const r=put(mk);
  if(k.indexOf("PPN")>=0)r.ppn=v.fileUrl;else if(k.indexOf("PPh")>=0)r.pph=v.fileUrl;
 });
 const rows=Object.entries(m).sort().reverse().map(([k,v])=>`<tr><td>${esc(k)}</td><td class="n">${v.inv}</td><td>${v.proofLinks.length?v.proofLinks.join(" "):"-"}</td><td>${v.ppn?`<a href="${esc(v.ppn)}" target="_blank" rel="noopener">Lihat SPT</a>`:"-"}</td><td>${v.pph?`<a href="${esc(v.pph)}" target="_blank" rel="noopener">Lihat SPT</a>`:"-"}</td></tr>`);
 $("bb").innerHTML=rows.join("")||"<tr><td colspan=5>Belum ada bukti atau SPT.</td></tr>";
}
// buka cepat dokumen down payment / pelunasan dari daftar invoice
function docM(d){
 const list=[["INVDP","Invoice Down Payment"],["INVLU","Invoice Pelunasan"],["KWTDP","Kwitansi Down Payment"],["KWTLU","Kwitansi Pelunasan"],["INV","Invoice"],["KWT","Kwitansi"]];
 openM(`<h2>Dokumen · ${esc(d.no||d.client)}</h2><p style="color:var(--mut);margin:0 0 10px">Membuka transaksi di tab Dokumen dengan jenis dokumen terpilih. Pastikan <b>Down Payment</b> (%) sudah sesuai.</p><div class="menu">${list.map(([k,l])=>`<button class="btn" onclick="document.getElementById('md').classList.add('hide');window.openTxDoc(${d.id},'${k}')">${l}</button>`).join("")}<button data-close="1">Tutup</button></div>`);
}
// rekap
const tot=d=>{const s=sub(d),p=s*d.ppn/100;return{s:s+p,p,f:s}};
const INV_KINDS=['INVDP','INVLU'];
function invRows(d){normPay(d);return INV_KINDS.map(k=>({d,k,pay:payOf(d,k),amt:invAmount(d,k),no:invNo(d,k),label:invLabel(k)}))}
function rekap(){pull();fillEx();
 const rows=D.flatMap(d=>invRows(d));
 const paidRows=rows.filter(r=>r.pay.paid), allAmt=rows.reduce((a,r)=>a+r.amt,0), pdAmt=paidRows.reduce((a,r)=>a+r.amt,0);
 $("tot").innerHTML=`<div>Total semua invoice<b>${rp(allAmt)}</b></div><div>Total sudah cair<b class="ok">${rp(pdAmt)}</b></div><div>Invoice cair<b>${paidRows.length} / ${rows.length}</b></div><div>Belum cair<b class="warn">${rp(allAmt-pdAmt)}</b></div>`;
 const grp=(f)=>{const m={};paidRows.forEach(r=>{const k=f(r.pay.pd||r.d.date);m[k]=m[k]||[0,0];m[k][0]+=r.amt;m[k][1]+=1});return Object.entries(m).sort().reverse()};
 const t=(r,h)=>`<thead><tr><th>${h}</th><th class="n">Nilai cair</th><th class="n">Jml invoice</th></tr></thead><tbody>${r.map(([k,v])=>`<tr><td>${k}</td><td class="n">${rp(v[0])}</td><td class="n">${v[1]}</td></tr>`).join("")||"<tr><td colspan=3>Belum ada yang dicentang cair.</td></tr>"}</tbody>`;
 $("tm").innerHTML=t(grp(d=>d.slice(0,7)),"Bulan");$("ty").innerHTML=t(grp(d=>d.slice(0,4)),"Tahun");buktiBulanan();
 $("inv").innerHTML=D.slice().reverse().flatMap(d=>invRows(d).map(r=>`<tr><td><input type="checkbox" data-p="${d.id}" data-k="${r.k}" ${r.pay.paid?"checked":""}></td><td>${esc(r.no||'-')}</td><td><span class="tag ${r.k==='INVDP'?'warn':'ok'}">${esc(r.label)}</span></td><td>${esc(d.date||'')}</td><td>${esc(d.client||'-')}</td><td class="n">${rp(r.amt)}</td><td>${r.pay.paid?`<input type="date" data-pd="${d.id}" data-k="${r.k}" value="${esc(r.pay.pd||today())}" style="width:140px">`:"-"}</td><td>${r.pay.proofUrl?`<a href="${esc(r.pay.proofUrl)}" target="_blank" rel="noopener">Lihat</a>`:"-"}</td><td><button data-pay="${d.id}" data-k="${r.k}">Bayar</button> <button data-snd="${d.id}" data-k="${r.k}">Kirim</button> <button data-doc="${d.id}">Dokumen</button> <button data-o="${d.id}">Buka</button> <button data-x="${d.id}">Hapus</button></td></tr>`)).join("")||"<tr><td colspan=9>Belum ada transaksi. Simpan dari tab Dokumen.</td></tr>"}
$("inv").onclick=e=>{const t=e.target, id=t.dataset.o||t.dataset.x||t.dataset.p||t.dataset.pay||t.dataset.snd||t.dataset.doc; const d=D.find(x=>String(x.id)===String(id)); if(!d) return; const k=t.dataset.k;
 if(t.dataset.pay)payM(d,k);if(t.dataset.snd)sendM(d,k);if(t.dataset.doc)docM(d);
 if(t.dataset.p){normPay(d); if(k&&d.pay[k]){d.pay[k].paid=t.checked; d.pay[k].pd=t.checked?(d.pay[k].pd||today()):'';} syncPaid(d); store("po_d",D);rekap()}
 if(t.dataset.x){if(d.src&&window.delTx&&t.textContent==="Yakin?")delTx(d.id);if(t.textContent!=="Yakin?"){t.textContent="Yakin?";setTimeout(()=>{if(t.isConnected&&t.textContent==="Yakin?")t.textContent="Hapus"},3000);return}D=D.filter(x=>x!==d);store("po_d",D);rekap();toast("Transaksi dihapus")}
 if(t.dataset.o){if(d.src&&window.openTx)openTx(d.id);document.querySelector('[data-t=docs]').click()}};
$("inv").onchange=e=>{const d=D.find(x=>String(x.id)===String(e.target.dataset.pd));const k=e.target.dataset.k; if(d&&k){normPay(d); d.pay[k].pd=e.target.value; syncPaid(d); store("po_d",D);rekap()}};

// ---------- export data transaksi bulanan (dinamis) ----------
const exPeriods=()=>{const s={};D.forEach(d=>{const k=String(d.date||"").slice(0,7);if(/^\d{4}-\d{2}$/.test(k))s[k]=1});const a=Object.keys(s).sort().reverse();return a.length?a:[today().slice(0,7)]};
const exAmount=d=>{const s=(d.items||[]).reduce((x,i)=>x+(+i.q||0)*(+i.p||0),0),ppn=Math.round(s*(+d.ppn||0)/100),grand=s+ppn,dpPct=+d.dpPct||0,dp=Math.round(grand*dpPct/100);return{s,ppn,grand,dpPct,dp,rest:grand-dp}};
function exSelected(){const y=$("exYear").value||exPeriods()[0].slice(0,4),m=+$("exMonth").value||0;return{key:y+(m?'-'+String(m).padStart(2,'0'):''),rows:D.filter(d=>String(d.date||'').startsWith(y+'-')&&(!m||+String(d.date).slice(5,7)===m)).sort((a,b)=>String(a.date).localeCompare(String(b.date)))}}
function fillEx(){
 const years=[...new Set(exPeriods().map(k=>k.slice(0,4)))].sort().reverse(),oldY=$("exYear").value;
 $("exYear").innerHTML=years.map(y=>`<option ${y===(oldY||years[0])?'selected':''}>${y}</option>`).join("");
 const y=$("exYear").value,oldM=$("exMonth").value,avail=exPeriods().filter(k=>k.startsWith(y+'-')).map(k=>+k.slice(5));
 $("exMonth").innerHTML=`<option value="0" ${!oldM?'selected':''}>Semua bulan</option>`+MN_FULL.map((mo,i)=>`<option value="${i+1}" ${String(oldM)===String(i+1)?'selected':''}>${mo}${avail.indexOf(i+1)>=0?'':' (kosong)'}</option>`).join("");
 const x=exSelected();$("exInfo").textContent=`${x.rows.length} transaksi pada periode ${x.key}`;
}
const csvCell=v=>`"${String(v==null?'':v).replace(/"/g,'""')}"`;
const csvText=rows=>'\uFEFF'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n');
function dlFile(name,text,type){const blob=(text instanceof Blob)?text:new Blob([text],{type});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}

// ---------- workbook Excel (.xlsx) tanpa library ----------
const xesc=v=>String(v==null?'':v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/\r?\n/g,'&#10;');
const xcol=n=>{let s='';for(let i=n;i>0;i=Math.floor((i-1)/26))s=String.fromCharCode(65+((i-1)%26))+s;return s};
const xdateSerial=iso=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso||''));if(!m)return null;return Math.floor((Date.UTC(+m[1],+m[2]-1,+m[3])-Date.UTC(1899,11,30))/86400000)};
const XD=(v,s=6)=>({v,t:'date',s}), XM=v=>({v,s:4}), XP=v=>({v,s:5}), XW=v=>({v,s:7}), XN=v=>({v,s:3}), XC=v=>({v,s:13});
const xstat=v=>({v,s:/Lewat/.test(String(v))?12:/Belum|Tanpa/.test(String(v))?11:10});
function xcell(ref,cell,header){
  let v=cell,s=header?1:0,t='';
  if(cell && typeof cell==='object' && !Array.isArray(cell)){ v=cell.v; s=cell.s!=null?cell.s:s; t=cell.t||''; }
  if(v===null || v===undefined || v==='') return `<c r="${ref}" s="${s}"/>`;
  if(t==='date'){ const n=xdateSerial(v); if(n===null) return `<c r="${ref}" s="${s}"/>`; return `<c r="${ref}" s="${s||6}"><v>${n}</v></c>`; }
  if(typeof v==='number' && isFinite(v)) return `<c r="${ref}" s="${s||3}"><v>${v}</v></c>`;
  if(typeof v==='boolean') v=v?'Ya':'Tidak';
  return `<c r="${ref}" s="${s||2}" t="inlineStr"><is><t xml:space="preserve">${xesc(v)}</t></is></c>`;
}
function xsheet(name,rows,opt){
  opt=opt||{}; const max=Math.max(1,...rows.map(r=>r.length));
  const cols=(opt.widths||[]).map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('');
  const body=rows.map((r,ri)=>`<row r="${ri+1}"${opt.header&&ri===0?' ht="30" customHeight="1"':''}>${r.map((c,ci)=>xcell(xcol(ci+1)+(ri+1),c,!!opt.header&&ri===0)).join('')}</row>`).join('');
  const views=opt.freeze?`<sheetViews><sheetView workbookViewId="0"><pane ySplit="${opt.header?1:0}" topLeftCell="A${opt.header?2:1}" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>`:'';
  return {name,xml:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">${views}${cols?`<cols>${cols}</cols>`:''}<sheetData>${body}</sheetData>${opt.filter?`<autoFilter ref="A1:${xcol(max)}${Math.max(rows.length,1)}"/>`:''}</worksheet>`};
}
function crc32(buf){
  const tbl=[]; for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=(c&1)?(0xEDB88320^(c>>>1)):(c>>>1);tbl[n]=c>>>0;}
  let c=0xFFFFFFFF; for(let i=0;i<buf.length;i++)c=(c>>>8)^tbl[(c^buf[i])&0xFF]; return (c^0xFFFFFFFF)>>>0;
}
function zipStore(files){
  const enc=new TextEncoder(), locals=[], centrals=[]; let offset=0;
  files.forEach(f=>{
    const name=enc.encode(f.name), data=(f.data instanceof Uint8Array)?f.data:enc.encode(f.data), crc=crc32(data);
    const lh=new Uint8Array(30+name.length+data.length), lv=new DataView(lh.buffer);
    lv.setUint32(0,0x04034b50,true); lv.setUint16(4,20,true); lv.setUint16(6,0x0800,true); lv.setUint16(8,0,true);
    lv.setUint16(10,0,true); lv.setUint16(12,0,true); lv.setUint32(14,crc,true); lv.setUint32(18,data.length,true);
    lv.setUint32(22,data.length,true); lv.setUint16(26,name.length,true); lv.setUint16(28,0,true);
    lh.set(name,30); lh.set(data,30+name.length); locals.push(lh);
    const ch=new Uint8Array(46+name.length), cv=new DataView(ch.buffer);
    cv.setUint32(0,0x02014b50,true); cv.setUint16(4,20,true); cv.setUint16(6,20,true); cv.setUint16(8,0x0800,true);
    cv.setUint16(10,0,true); cv.setUint16(12,0,true); cv.setUint16(14,0,true); cv.setUint32(16,crc,true);
    cv.setUint32(20,data.length,true); cv.setUint32(24,data.length,true); cv.setUint16(28,name.length,true);
    cv.setUint16(30,0,true); cv.setUint16(32,0,true); cv.setUint16(34,0,true); cv.setUint16(36,0,true);
    cv.setUint32(38,0,true); cv.setUint32(42,offset,true); ch.set(name,46); centrals.push(ch);
    offset+=lh.length;
  });
  const size=centrals.reduce((a,b)=>a+b.length,0), eo=new Uint8Array(22), ev=new DataView(eo.buffer);
  ev.setUint32(0,0x06054b50,true); ev.setUint16(4,0,true); ev.setUint16(6,0,true); ev.setUint16(8,files.length,true);
  ev.setUint16(10,files.length,true); ev.setUint32(12,size,true); ev.setUint32(16,offset,true); ev.setUint16(20,0,true);
  return new Blob(locals.concat(centrals,[eo]),{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
function xTopInfo(d){
  const raw=d.topDays;
  if(raw!=='' && raw!=null && isFinite(+raw)) return {days:Math.max(0,Math.min(365,Math.round(+raw))),src:'Input TOP'};
  const s=String(d.payTerm||'');
  const m=s.match(/(?:TOP|Net\s*|N\s*)?\s*(\d{1,3})\s*(?:hari|days?|d\b)/i) || s.match(/(?:TOP|Net|N)\s*[:.]?\s*(\d{1,3})/i);
  if(m) return {days:Math.max(0,Math.min(365,+m[1])),src:'Catatan pembayaran'};
  return {days:30,src:'Default 30 hari'};
}
function xBastInfo(d){
  const t=xTopInfo(d), base=d.bastDate||d.shipDate||d.docDate||d.date||'';
  const source=d.bastDate?'Tanggal BAST (input)':d.shipDate?'Tanggal surat jalan':base?'Tanggal dokumen (fallback)':'';
  return {base,source,days:t.days,topSource:t.src,due:base?bastDue(base,t.days):''};
}
function xDeadline(d){
  const b=xBastInfo(d), due=b.due||d.dueDate||'', t0=new Date(today()+'T00:00:00');
  let sisa=''; if(due){const dd=new Date(due+'T00:00:00'); if(!isNaN(dd))sisa=Math.round((dd-t0)/86400000);}
  const status=d.paid?'Cair':!due?'Tanpa deadline':sisa<0?'Lewat '+(-sisa)+' hari':sisa===0?'Jatuh tempo hari ini':'H-'+sisa;
  const telat=(d.pd&&due)?Math.round((new Date(d.pd+'T00:00:00')-new Date(due+'T00:00:00'))/86400000):'';
  return {...b,due,sisa,status,telat};
}
function buildWorkbook(rows,key){
  const stamp=new Date().toISOString().slice(0,19).replace('T',' '), coInfo=co();
  const docDefs=(typeof DOCS!=='undefined')?DOCS:[{k:'SPH',label:'SPH'},{k:'INV',label:'Invoice'},{k:'INVDP',label:'Invoice Down Payment'},{k:'INVLU',label:'Invoice Pelunasan'},{k:'KWT',label:'Kwitansi'},{k:'KWTDP',label:'Kwitansi Down Payment'},{k:'KWTLU',label:'Kwitansi Pelunasan'},{k:'SJ',label:'Surat Jalan'},{k:'BAST',label:'BAST'},{k:'GAR',label:'Surat Garansi'},{k:'TAG',label:'Surat Penagihan'}];
  const enriched=rows.map(d=>{normPay(d);const a=exAmount(d),dl=xDeadline(d);return{d,a,dl,nums:d.nums||{},dp:payOf(d,'INVDP'),lu:payOf(d,'INVLU')}});
  const sum=enriched.reduce((o,r)=>{const d=r.d,a=r.a;o.n++;o.sub+=a.s;o.ppn+=a.ppn;o.grand+=a.grand;o.dp+=a.dp;o.rest+=a.rest;o.tagih+=d.billMode==='dp'?a.dp:d.billMode==='lunas'?a.rest:a.grand;
    if(r.dp.paid){o.dpCair++;o.dpCairNilai+=a.dp} if(r.lu.paid){o.luCair++;o.luCairNilai+=a.rest}
    const cairNilai=(r.dp.paid?a.dp:0)+(r.lu.paid?a.rest:0); o.cairNilai+=cairNilai;
    if(r.dp.paid&&r.lu.paid)o.lunas++; else if(r.dp.paid||r.lu.paid)o.partial++;
    if((!r.dp.paid&&a.dp>0||!r.lu.paid&&a.rest>0)&&r.dl.sisa<0)o.late++;
    return o},{n:0,lunas:0,partial:0,late:0,sub:0,ppn:0,grand:0,dp:0,rest:0,tagih:0,dpCair:0,dpCairNilai:0,luCair:0,luCairNilai:0,cairNilai:0});
  const sheetRows=[];
  sheetRows.push(xsheet('Ringkasan',[
    [{v:'Rekap Transaksi · '+coInfo.name,s:8}],
    [{v:'Periode',s:9},{v:key}],
    [{v:'Dibuat',s:9},{v:stamp}],
    [{v:'Perusahaan',s:9},{v:coInfo.name||''}],
    [{v:'Alamat',s:9},{v:coInfo.addr||''}],
    [{v:'NPWP',s:9},{v:coInfo.npwp||''}],
    [],
    [{v:'Metrik',s:1},{v:'Nilai',s:1},{v:'Keterangan',s:1}],
    ['Jumlah transaksi',XN(sum.n),'Sesuai periode yang dipilih'],
    ['Invoice Down Payment cair',XN(sum.dpCair),XM(sum.dpCairNilai)],
    ['Invoice Pelunasan cair',XN(sum.luCair),XM(sum.luCairNilai)],
    ['Transaksi lunas penuh',XN(sum.lunas),'Down Payment dan Pelunasan cair'],
    ['Transaksi cair sebagian',XN(sum.partial),'Salah satu invoice cair'],
    ['Lewat deadline',XN(sum.late),'Ada invoice belum cair dan deadline terlewat'],
    ['Subtotal sebelum PPN',XM(sum.sub),''],
    ['PPN',XM(sum.ppn),''],
    ['Grand total',XM(sum.grand),'Subtotal + PPN'],
    ['Nilai Down Payment',XM(sum.dp),''],
    ['Nilai pelunasan',XM(sum.rest),''],
    ['Total sudah cair',XM(sum.cairNilai),'Akumulasi DP + Pelunasan yang cair'],
    ['Total belum cair',XM(sum.grand-sum.cairNilai),''],
    [],
    [{v:'Sheet',s:1},{v:'Isi',s:1}],
    ['Transaksi','Seluruh variabel transaksi + status Down Payment & Pelunasan'],
    ['Item','Rincian barang, SN, harga, diskon, subtotal'],
    ['Rekap Klien','Aggregasi per klien'],
    ['Jatuh Tempo','Listing 2 invoice (Down Payment & Pelunasan) + deadline pasca BAST'],
    ['Nomor Dokumen','Semua nomor dokumen'],
    ['Bukti Bayar','Pencairan per invoice (Down Payment & Pelunasan)']
  ],{widths:[30,24,52]}));
  const txCols=[
    ['ID',d=>d.id],['No Invoice',d=>d.no||d.nums.INV||''],['Tanggal dokumen',d=>XD(d.docDate||d.date||'')],['Bulan',d=>String(d.date||'').slice(0,7)],['Tahun',d=>String(d.date||'').slice(0,4)],
    ['Tanggal PO',d=>XD(d.poDate||'')],['No PO',d=>d.poNo||''],['Klien',d=>d.clientName||d.client||''],['Kode klien',d=>d.clientCode||''],['Telepon klien',d=>d.clientPhone||''],
    ['PIC',d=>d.picName||''],['Jabatan PIC',d=>d.picTitle||''],['Sapaan',d=>d.salut||''],['Alamat klien',d=>XW(d.clientAddr||d.addr||'')],
    ['Subject',d=>d.subject||''],['Nama pekerjaan',d=>d.work||''],['Lokasi',d=>d.location||''],['Delivery',d=>d.delivery||''],
    ['Catatan pembayaran',d=>XW(d.payTerm||'')],['TOP yang terbaca (hari)',d=>XN(xTopInfo(d).days)],['Sumber TOP',d=>xTopInfo(d).src],
    ['Jatuh tempo invoice',d=>XD(d.dueDate||'')],['Tanggal kirim',d=>XD(d.shipDate||'')],['Tanggal BAST',d=>XD(d.bastDate||'')],
    ['Sumber tanggal BAST',d=>xBastInfo(d).source],['TOP setelah BAST (hari)',d=>XN(xBastInfo(d).days)],['Deadline bayar pasca BAST',d=>XD(xDeadline(d).due)],
    ['Sisa hari ke deadline',d=>(xDeadline(d).sisa===''?'':XN(xDeadline(d).sisa))],['Status deadline',d=>xstat(xDeadline(d).status)],
    ['Mode tagihan',d=>d.billMode||'full'],['Down Payment (%)',d=>XP(+d.dpPct||0)],['PPN (%)',d=>XP(+d.ppn||0)],['Materai',d=>d.materai!==false],
    ['Jumlah item',d=>XN((d.items||[]).length)],['Subtotal',(d,a)=>XM(a.s)],['PPN (Rp)',(d,a)=>XM(a.ppn)],['Grand total',(d,a)=>XM(a.grand)],
    ['Nilai Down Payment',(d,a)=>XM(a.dp)],['Nilai pelunasan',(d,a)=>XM(a.rest)],['Ditagih',(d,a)=>XM(d.billMode==='dp'?a.dp:d.billMode==='lunas'?a.rest:a.grand)],
    ['Status Down Payment',(d,a,dl,r)=>xstat(r.dp.paid?'Cair':'Belum cair')],['Tgl Cair Down Payment',(d,a,dl,r)=>XD(r.dp.pd||'')],['Kas/Rek Down Payment',(d,a,dl,r)=>r.dp.acct||''],['Ref Down Payment',(d,a,dl,r)=>r.dp.ref||''],['Potongan Down Payment',(d,a,dl,r)=>r.dp.cut||''],['Bukti Down Payment',(d,a,dl,r)=>r.dp.proofUrl||r.dp.proofName||''],
    ['Status Pelunasan',(d,a,dl,r)=>xstat(r.lu.paid?'Cair':'Belum cair')],['Tgl Cair Pelunasan',(d,a,dl,r)=>XD(r.lu.pd||'')],['Kas/Rek Pelunasan',(d,a,dl,r)=>r.lu.acct||''],['Ref Pelunasan',(d,a,dl,r)=>r.lu.ref||''],['Potongan Pelunasan',(d,a,dl,r)=>r.lu.cut||''],['Bukti Pelunasan',(d,a,dl,r)=>r.lu.proofUrl||r.lu.proofName||''],
    ['Selisih cair vs deadline',(d,a,dl)=>(dl.telat===''?'':XN(dl.telat))],
    ...docDefs.map(dc=>['No '+dc.label,d=>d.nums[dc.k]||'']),
    ['Nomor otomatis',d=>d.numsAuto!==false],['Kendaraan',d=>d.vehicle||''],['Driver',d=>d.driver||''],['Masa garansi (hari)',d=>XN(+d.garDays||0)],
    ['Lampiran penagihan',d=>XW(d.tagLamp||'')],['Tanggal surat penagihan',d=>XD(d.tagDate||'')],['Tujuan penagihan',d=>d.tagTo||''],['Perihal penagihan',d=>d.tagPerihal||''],['Lampiran lengkap',d=>XW(d.tagAtt||'')],
    ['Untuk pembayaran',d=>d.kwFor||''],['Catatan',d=>XW(d.notes||'')],['Teks chat asli',d=>XW(d.chatText||'')]
  ];
  const txRows=[txCols.map(c=>c[0])];
  enriched.forEach((r)=>txRows.push(txCols.map(c=>c[1](r.d,r.a,r.dl,r))));
  sheetRows.push(xsheet('Transaksi',txRows,{widths:txCols.map((c,i)=>i<8?20:18),header:1,filter:1,freeze:1}));
  const itemRows=[['No Invoice','No PO','Klien','No','Deskripsi','SN','Qty','Satuan','Harga satuan','Disc (%)','Harga setelah disc','Subtotal','Deadline bayar','Status']];
  enriched.forEach(({d,a,dl})=>{
    const items=(d.items||[]).length?d.items:[{n:'',q:0,u:'',p:0,price:0,disc:0,sn:''}];
    items.forEach((it,i)=>itemRows.push([d.no||d.nums.INV||'',d.poNo||'',d.clientName||d.client||'',XN(i+1),it.n||it.desc||'',it.sn||'',XN(+it.q||0),it.u||'',XM(+it.price||+it.p||0),XP(+it.disc||0),XM(+it.p||0),XM((+it.q||0)*(+it.p||0)),XD(dl.due),xstat(dl.status)]));
  });
  sheetRows.push(xsheet('Item',itemRows,{widths:[18,18,24,6,38,18,8,10,16,10,16,16,16,18],header:1,filter:1,freeze:1}));
  const byClient={}; enriched.forEach(e=>{const k=e.d.clientName||e.d.client||'-',m=byClient[k]=byClient[k]||{n:0,invCair:0,cairNilai:0,sub:0,ppn:0,grand:0,dp:0,rest:0,late:0,due:''};m.n++;m.sub+=e.a.s;m.ppn+=e.a.ppn;m.grand+=e.a.grand;m.dp+=e.a.dp;m.rest+=e.a.rest;
    if(e.dp.paid){m.invCair++;m.cairNilai+=e.a.dp} if(e.lu.paid){m.invCair++;m.cairNilai+=e.a.rest}
    if((!e.dp.paid||!e.lu.paid)&&e.dl.sisa<0)m.late++; if(e.dl.due&&(!m.due||e.dl.due<m.due))m.due=e.dl.due});
  const clientRows=[['Klien','Kode','Transaksi','Invoice cair','Invoice belum cair','Subtotal','PPN','Grand total','Down Payment','Pelunasan','Belum dibayar','Deadline terdekat','Lewat deadline']];
  Object.keys(byClient).sort().forEach(k=>{const m=byClient[k],code=enriched.find(e=>(e.d.clientName||e.d.client||'-')===k).d.clientCode||'';const invTotal=m.n*2;clientRows.push([k,code,XN(m.n),XN(m.invCair),XN(invTotal-m.invCair),XM(m.sub),XM(m.ppn),XM(m.grand),XM(m.dp),XM(m.rest),XM(m.grand-m.cairNilai),XD(m.due),XN(m.late)])});
  sheetRows.push(xsheet('Rekap Klien',clientRows,{widths:[26,14,12,10,12,16,14,16,14,14,16,16,14],header:1,filter:1,freeze:1}));
  const dueRows=[['No Invoice','Jenis Invoice','Klien','No PO','Tanggal BAST','Sumber tanggal','TOP (hari)','Sumber TOP','Deadline bayar','Sisa hari','Status','Tgl Cair','Selisih cair','Nilai Invoice','Link bukti','Keterangan']];
  enriched.slice().sort((a,b)=>String(a.dl.due||'9999').localeCompare(String(b.dl.due||'9999'))).forEach(({d,a,dl,dp,lu})=>{
    INV_KINDS.forEach(k=>{const p=k==='INVDP'?dp:lu, amt=k==='INVDP'?a.dp:a.rest; const telat=(p.pd&&dl.due)?Math.round((new Date(p.pd+'T00:00:00')-new Date(dl.due+'T00:00:00'))/86400000):'';
      const status=p.paid?'Cair':!dl.due?'Tanpa deadline':dl.sisa<0?'Lewat '+(-dl.sisa)+' hari':dl.sisa===0?'Jatuh tempo hari ini':'H-'+dl.sisa;
      dueRows.push([invNo(d,k)||'',invLabel(k),d.clientName||d.client||'',d.poNo||'',XD(dl.base),dl.source,XN(dl.days),dl.topSource,XD(dl.due),(dl.sisa===''?'':XN(dl.sisa)),xstat(status),XD(p.pd||''),(telat===''?'':XN(telat)),XM(amt),p.proofUrl||p.proofName||'',p.paid?'Sudah cair':dl.base?'Menunggu pembayaran':'Tanggal BAST belum diisi']);
    });
  });
  sheetRows.push(xsheet('Jatuh Tempo',dueRows,{widths:[20,22,24,18,16,22,10,18,16,10,20,16,12,16,32,28],header:1,filter:1,freeze:1}));
  const numRows=[['No Invoice','Klien','No PO','Tanggal',...docDefs.map(d=>'No '+d.label)]];
  enriched.forEach(({d})=>numRows.push([d.no||d.nums.INV||'',d.clientName||d.client||'',d.poNo||'',XD(d.docDate||d.date||''),...docDefs.map(dc=>d.nums[dc.k]||'')]));
  sheetRows.push(xsheet('Nomor Dokumen',numRows,{widths:[18,24,18,16,...docDefs.map(()=>24)],header:1,filter:1,freeze:1}));
  const proofRows=[['No Invoice','Jenis Invoice','Klien','No Kwitansi','Nilai Invoice','Status','Tanggal cair','Deadline','Selisih','Kas / rekening','Referensi','Nama bukti','Link bukti','File ID','No BAST','Catatan']];
  enriched.forEach(({d,a,dl,dp,lu})=>{
    INV_KINDS.forEach(k=>{const p=k==='INVDP'?dp:lu, amt=k==='INVDP'?a.dp:a.rest; const kw=k==='INVDP'?(d.nums.KWTDP||''):(d.nums.KWTLU||''); const telat=(p.pd&&dl.due)?Math.round((new Date(p.pd+'T00:00:00')-new Date(dl.due+'T00:00:00'))/86400000):'';
      proofRows.push([invNo(d,k)||'',invLabel(k),d.clientName||d.client||'',kw,XM(amt),xstat(p.paid?'Cair':'Belum cair'),XD(p.pd||''),XD(dl.due),(telat===''?'':XN(telat)),p.acct||'',p.ref||'',p.proofName||'',p.proofUrl||'',p.proofFileId||'',d.nums.BAST||'',XW(d.notes||'')]);
    });
  });
  sheetRows.push(xsheet('Bukti Bayar',proofRows,{widths:[20,22,24,20,16,14,16,16,10,20,18,26,34,18,18,30],header:1,filter:1,freeze:1}));
  const styles=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="3"><numFmt numFmtId="164" formatCode="&quot;Rp&quot;#,##0;[Red]-&quot;Rp&quot;#,##0"/><numFmt numFmtId="165" formatCode="yyyy-mm-dd"/><numFmt numFmtId="166" formatCode="0.00&quot;%&quot;"/></numFmts><fonts count="5"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FF1F2937"/><sz val="14"/><name val="Calibri"/></font><font><b/><color rgb="FF1F2937"/><sz val="11"/><name val="Calibri"/></font><font><i/><color rgb="FF6B7280"/><sz val="10"/><name val="Calibri"/></font></fonts><fills count="7"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1F4E78"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE8F1FA"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFDCFCE7"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFEF3C7"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFEE2E2"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFD1D5DB"/></left><right style="thin"><color rgb="FFD1D5DB"/></right><top style="thin"><color rgb="FFD1D5DB"/></top><bottom style="thin"><color rgb="FFD1D5DB"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="14"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="3" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf><xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf><xf numFmtId="166" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf><xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf><xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="3" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="3" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="0" fontId="3" fillId="5" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="0" fontId="3" fillId="6" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  const wb=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheetRows.map((s,i)=>`<sheet name="${xesc(s.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`;
  const rels=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheetRows.map((s,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${sheetRows.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;
  const ct=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${sheetRows.map((s,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`;
  const root=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`;
  const files=[{name:'[Content_Types].xml',data:ct},{name:'_rels/.rels',data:root},{name:'xl/workbook.xml',data:wb},{name:'xl/_rels/workbook.xml.rels',data:rels},{name:'xl/styles.xml',data:styles}];
  sheetRows.forEach((s,i)=>files.push({name:'xl/worksheets/sheet'+(i+1)+'.xml',data:s.xml}));
  const blob=zipStore(files);
  dlFile(`rekap-transaksi-${key}.xlsx`,blob,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  toast(`Workbook Excel ${key} diunduh (${sheetRows.length} sheet, ${rows.length} transaksi)`);
}
function doExport(){
 const x=exSelected(),kind=$("exKind").value,n=x.key.replace('-','-');
 if(!x.rows.length){toast('Tidak ada transaksi pada periode ini.');return}
 if(kind==='xlsx'){ buildWorkbook(x.rows,x.key); return; }
  if(kind==='json'){
  const payload={periode:x.key,generatedAt:new Date().toISOString(),company:co(),summary:x.rows.reduce((a,d)=>{normPay(d);const m=exAmount(d),dp=payOf(d,'INVDP'),lu=payOf(d,'INVLU');a.transaksi++;a.subtotal+=m.s;a.ppn+=m.ppn;a.grand+=m.grand;a.dp+=m.dp;a.pelunasan+=m.rest;a.invoiceCair+=(dp.paid?1:0)+(lu.paid?1:0);a.dpCair+=dp.paid?m.dp:0;a.pelunasanCair+=lu.paid?m.rest:0;if(dp.paid&&lu.paid)a.lunas++;return a},{transaksi:0,lunas:0,invoiceCair:0,dpCair:0,pelunasanCair:0,subtotal:0,ppn:0,grand:0,dp:0,pelunasan:0}),transactions:x.rows.map(d=>{normPay(d);return{...d,amounts:exAmount(d),deadline:xDeadline(d),payments:{INVDP:payOf(d,'INVDP'),INVLU:payOf(d,'INVLU')}}})};
  dlFile(`transaksi-${n}.json`,JSON.stringify(payload,null,2),'application/json');toast('JSON periode '+x.key+' diunduh');return;
 }
 if(kind==='client'){
  const m={};x.rows.forEach(d=>{normPay(d);const k=d.client||'-',r=m[k]=m[k]||{n:0,invCair:0,s:0,p:0,g:0,dp:0,rest:0,dpCair:0,restCair:0},a=exAmount(d),dp=payOf(d,'INVDP'),lu=payOf(d,'INVLU');r.n++;r.s+=a.s;r.p+=a.ppn;r.g+=a.grand;r.dp+=a.dp;r.rest+=a.rest;if(dp.paid){r.invCair++;r.dpCair+=a.dp}if(lu.paid){r.invCair++;r.restCair+=a.rest}});
  const rows=[['Klien','Jumlah Transaksi','Invoice Cair','Subtotal','PPN','Grand Total','Down Payment','Down Payment Cair','Pelunasan','Pelunasan Cair','Belum Dibayar']];
  Object.keys(m).sort().forEach(k=>{const r=m[k];rows.push([k,r.n,r.invCair,Math.round(r.s),Math.round(r.p),Math.round(r.g),Math.round(r.dp),Math.round(r.dpCair),Math.round(r.rest),Math.round(r.restCair),Math.round(r.g-r.dpCair-r.restCair)])});
  dlFile(`rekap-klien-.csv`,csvText(rows),'text/csv;charset=utf-8');toast('Rekap klien diunduh');return;
 }
 const rows=[['No Invoice','Tanggal','Bulan','No PO','Klien','Kode Klien','PIC','Alamat','No','Deskripsi','SN','Qty','Satuan','Harga Satuan','Disc %','Subtotal Item','Subtotal','PPN %','PPN','Grand Total','Down Payment %','Nilai Down Payment','Nilai Pelunasan','Tanggal BAST','TOP setelah BAST (hari)','Deadline pasca BAST','Sisa hari','Status deadline','Status Down Payment','Tgl Cair Down Payment','Kas/Rek Down Payment','Ref Down Payment','Bukti Down Payment','Status Pelunasan','Tgl Cair Pelunasan','Kas/Rek Pelunasan','Ref Pelunasan','Bukti Pelunasan','No Invoice Down Payment','No Invoice Pelunasan','No Kwitansi Down Payment','No Kwitansi Pelunasan','Catatan']];
 x.rows.forEach(d=>{
  normPay(d); const a=exAmount(d),dl=xDeadline(d),nu=d.nums||{},dp=payOf(d,'INVDP'),lu=payOf(d,'INVLU'),items=(d.items||[]).length?d.items:[{n:'',q:0,u:'',p:0,price:0,disc:0,sn:''}];
  items.forEach((it,i)=>rows.push([d.no,d.date,String(d.date||'').slice(0,7),d.pono,d.client,d.clientCode,[d.picTitle,d.picName].filter(Boolean).join(' '),String(d.addr||'').replace(/\n/g,' / '),i+1,it.n,it.sn,it.q,it.u,it.price||0,it.disc||0,Math.round(it.q*it.p),Math.round(a.s),+d.ppn||0,Math.round(a.ppn),Math.round(a.grand),a.dpPct,Math.round(a.dp),Math.round(a.rest),dl.base||'',dl.days,dl.due,dl.sisa,dl.status,dp.paid?'Cair':'Belum cair',dp.pd||'',dp.acct||'',dp.ref||'',dp.proofUrl||dp.proofName||'',lu.paid?'Cair':'Belum cair',lu.pd||'',lu.acct||'',lu.ref||'',lu.proofUrl||lu.proofName||'',nu.INVDP||'',nu.INVLU||'',nu.KWTDP||'',nu.KWTLU||'',d.subject||d.notes||'']));
 });
 dlFile(`detail-transaksi-${n}.csv`,csvText(rows),'text/csv;charset=utf-8');toast('Detail transaksi diunduh');
}
$("exYear").onchange=fillEx;$("exMonth").onchange=()=>{$("exInfo").textContent=`${exSelected().rows.length} transaksi pada periode ${exSelected().key}`};$("exGo").onclick=doExport;

// pajak · jatuh tempo DJP + reminder H-7
const MN_FULL=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
const LASTD=(yy,mm)=>new Date(yy,mm+1,0).getDate();
const fmtD=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
function workDay(d){
 const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());
 const hol=(PS.holidays||"").split(/[,\s]+/).filter(Boolean);
 while(x.getDay()===0||x.getDay()===6||hol.indexOf(fmtD(x))>=0)x.setDate(x.getDate()+1);
 return x;
}
function taxRows(){
 const n=new Date(),y=n.getFullYear(),rows=[];
 for(let i=-1;i<6;i++){
  const pm=new Date(y,n.getMonth()+i,1),py=pm.getFullYear(),m=pm.getMonth();
  const nx=new Date(py,m+1,1),ny=nx.getFullYear(),nm=nx.getMonth();
  const per=MN_FULL[m]+" "+py,monthKey=py+"-"+String(m+1).padStart(2,"0");
  const add=(label,dd,kind)=>{const due=workDay(new Date(ny,nm,Math.min(dd,LASTD(ny,nm))));rows.push({key:label+per,label,period:per,due,kind,monthKey})};
  add("Bayar PPh (setoran masa)",PS.pphPay||15,"pay");
  add("SPT Masa PPh",PS.pphRep||20,"spt_masa");
  add("Bayar PPN",PS.ppnPay||31,"pay");
  add("SPT Masa PPN",PS.ppnRep||31,"spt_masa");
 }
 [y-1,y].forEach(ty=>{
  rows.push({key:"SPT Tahunan PribadiTahun "+ty,label:"SPT Tahunan Pribadi",period:"Tahun "+ty,due:workDay(new Date(ty+1,2,31)),kind:"spt_tahunan",monthKey:String(ty)});
  rows.push({key:"SPT Tahunan BadanTahun "+ty,label:"SPT Tahunan Badan",period:"Tahun "+ty,due:workDay(new Date(ty+1,3,30)),kind:"spt_tahunan",monthKey:String(ty)});
 });
 return rows;
}
const taxInfo=k=>{const v=doneTax[k];return v&&typeof v==="object"?v:null};
const taxDone=k=>{const v=doneTax[k];return !!(v&&typeof v==="object"?(v.done||v.fileId):v)};
const waNo=v=>{let n=String(v||PS.waNumber||"6282246838645").replace(/\D+/g,"");if(!n)n="6282246838645";return n.startsWith("0")?"62"+n.slice(1):n};
function waDraft(r,dd){
 const tgl=r.due.toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"});
 const txt=`Pengingat pajak Prabu Office (H-${dd}): ${r.label} untuk periode ${r.period}. Jatuh tempo ${tgl}. Pastikan SPT dan bukti setor sudah diunggah di aplikasi.`;
 return `https://wa.me/${waNo()}?text=${encodeURIComponent(txt)}`;
}
function pajak(){
 const n=new Date(),t0=new Date(n.getFullYear(),n.getMonth(),n.getDate());
 window.TR=taxRows().sort((a,b)=>a.due-b.due);
 $("tax").innerHTML=window.TR.map(r=>{
  const dd=Math.round((r.due-t0)/864e5),dn=taxDone(r.key),info=taxInfo(r.key);
  const cl=dn?"ok":dd<0?"bad":dd<=7?"warn":"";
  const st=dn?"Selesai":dd<0?`Lewat ${-dd} hari`:dd===0?"Hari ini":dd===7?"H-7":`${dd} hari lagi`;
  const needPdf=r.kind==="spt_masa"||r.kind==="spt_tahunan";
  const bukti=!needPdf?"-":(dn&&info&&info.fileUrl?`<a href="${esc(info.fileUrl)}" target="_blank" rel="noopener">Lihat PDF</a>`:`<label class="sm" style="display:inline;color:inherit">Unggah PDF<input type="file" data-spt="${esc(r.key)}" data-kind="${r.kind}" accept="application/pdf" style="display:block;margin-top:4px;font-size:11px"></label>`);
  const wa=!dn&&dd>=0&&dd<=3?`<a href="${esc(waDraft(r,dd))}" target="_blank" rel="noopener">Buka WA · H-${dd}</a>`:"-";
  return`<tr><td>${r.label}</td><td>${r.period}</td><td>${r.due.toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"})}</td><td class="${cl}">${st}</td><td>${bukti}</td><td>${wa}</td></tr>`;
 }).join("");
}
$("tax").onchange=async e=>{
 const inp=e.target;if(!inp.dataset.spt)return;
 const f=inp.files&&inp.files[0];if(!f)return;
 if(!window.PrabuCloud){toast("Perlu login untuk mengunggah SPT.");return;}
 const r=window.TR.find(x=>x.key===inp.dataset.spt);if(!r)return;
 toast("Mengunggah SPT…");
 try{
  const up=await PrabuCloud.upload(f,inp.dataset.kind,{refKey:r.key,label:r.label,period:r.period,monthKey:r.monthKey||""});
  doneTax[r.key]={done:true,fileId:up.id,fileUrl:up.url,fileName:up.originalName,kind:r.kind,monthKey:r.monthKey||"",label:r.label};
  store("po_t",doneTax);pajak();rekap();toast("SPT tersimpan. Reminder nonaktif.");
 }catch(err){toast("Gagal unggah SPT: "+((err&&err.message)||err))}
};

// settings
$("tf").innerHTML=[["pphPay","Setor PPh masa (tgl)"],["pphRep","SPT Masa PPh (tgl)"],["ppnPay","Setor PPN (tgl)"],["ppnRep","SPT Masa PPN (tgl)"]].map(([k,l])=>`<label>${l}<input type="number" min="1" max="31" data-ps="${k}" value="${PS[k]}"></label>`).join("")+`<label style="grid-column:1/-1">Libur tambahan (YYYY-MM-DD, pisah koma)<input id="hol" value="${esc(PS.holidays||"")}" placeholder="2026-12-25, 2026-12-26"></label><label style="grid-column:1/-1">Nomor WA untuk draf reminder<input id="waNo" inputmode="tel" value="${esc(PS.waNumber||waNo())}" placeholder="082246838645"></label>`;
$("ss").onclick=()=>{PS.tpl=$("tpl").value;document.querySelectorAll("[data-ps]").forEach(i=>{const v=Math.min(31,Math.max(1,Math.round(+i.value)||PS[i.dataset.ps]||1));i.value=v;PS[i.dataset.ps]=v});PS.holidays=($("hol")&&$("hol").value||"").trim();PS.waNumber=waNo(($("waNo")&&$("waNo").value)||PS.waNumber);store("po_s",PS);$("sm").textContent="Tersimpan.";setTimeout(()=>{$("sm").textContent=""},2500);toast("Pengaturan tersimpan")};
// sesi login
async function sessions(){
 if(!window.PrabuCloud)return;
 try{
  const r=await PrabuCloud.api("session.list",{},{method:"GET"});
  const rows=(r.sessions||[]).map(s=>{
   const label=(s.device_label||"Perangkat").replace(/\s+/g," ").slice(0,70);
   const when=String(s.last_seen_at||s.created_at||"");
   const current=+s.id===+r.current;
   return`<div class="li"><span>${esc(label)}<br><small>${esc(s.ip||"")}${when?" · "+esc(when):""}</small></span>${current?'<span class="tag ok">Perangkat ini</span>':`<button data-revoke="${+s.id}">Cabut</button>`}</div>`;
  });
  $("sess").innerHTML=rows.join("")||"<span style='color:var(--mut)'>Tidak ada sesi aktif.</span>";
 }catch(e){ $("sess").innerHTML="<span style='color:var(--bad)'>Gagal memuat sesi.</span>"; }
}
$("sess").onclick=e=>{const b=e.target.closest("[data-revoke]");if(!b)return;PrabuCloud.api("session.revoke",{id:+b.dataset.revoke}).then(()=>{toast("Sesi dicabut");sessions()}).catch(err=>toast("Gagal mencabut sesi"))};

// dashboard
let DY=new Date().getFullYear(),DM=-1;
const go=t=>document.querySelector(`[data-t=${t}]`).click();
const MN=["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
const sh=n=>n>=1e9?(n/1e9).toFixed(1)+"M":n>=1e6?(n/1e6).toFixed(1)+"jt":n>=1e3?Math.round(n/1e3)+"rb":n;
function dash(){pull();
 const yrs=[...new Set(D.map(d=>+d.date.slice(0,4)).concat(DY))].sort();
 $("dy").innerHTML=yrs.map(y=>`<option ${y===DY?"selected":""}>${y}</option>`).join("");
 $("dm").innerHTML=`<option value="-1">Semua bulan</option>`+MN.map((m,i)=>`<option value="${i}" ${i===DM?"selected":""}>${m}</option>`).join("");
 const Y=D.filter(d=>+d.date.slice(0,4)===DY),L=Y.filter(d=>DM<0||+d.date.slice(5,7)-1===DM);
 const sm=a=>a.reduce((s,d)=>s+tot(d).s,0),paidAmt=d=>{normPay(d);return INV_KINDS.reduce((s,k)=>s+(payOf(d,k).paid?invAmount(d,k):0),0)};
 const all=sm(L),pd=L.reduce((s,d)=>s+paidAmt(d),0),pp=L.reduce((s,d)=>s+tot(d).p,0);
 const invAll=L.flatMap(d=>invRows(d)),invPaid=invAll.filter(r=>r.pay.paid),invUnpaid=invAll.filter(r=>!r.pay.paid);
 $("hi").textContent="Halo, "+(co().signer||co().name);$("hb").innerHTML=`<span>Total penjualan</span><b data-cu="${all}">${rp(all)}</b><em>${Math.round(all?pd/all*100:0)}% sudah cair</em>`;$("sub").textContent=`${co().name} · ${DM<0?"Tahun "+DY:MN[DM]+" "+DY} · ${invAll.length} invoice (Down Payment + Pelunasan)`;
 const K=[["Total penjualan",rp(all),"#2b8cff",L.length+" transaksi",all],["Sudah cair",rp(pd),"#1fa463",invPaid.length+" invoice cair",pd],["Belum cair (piutang)",rp(all-pd),"#f08a1c",invUnpaid.length+" invoice belum cair",all-pd],["PPN keluar",rp(pp),"#8a5cff","pada periode ini",pp]];
 $("kp").innerHTML=K.map((k,i)=>`<div class="k" style="--c:${k[2]}"><i>${["💼","✅","⏳","🧾"][i]}</i><span>${k[0]}</span><b data-cu="${k[4]}">${k[1]}</b><small>${k[3]}</small></div>`).join("");
 const M=MN.map((_,i)=>{const a=Y.filter(d=>+d.date.slice(5,7)-1===i);return[sm(a),a.reduce((s,d)=>s+paidAmt(d),0)]}),mx=Math.max(1,...M.map(m=>m[0])),hh=v=>Math.round(v/mx*165);
 $("bar").innerHTML=`<svg viewBox="0 0 600 220" style="width:100%">${M.map((m,i)=>{const x=i*50+6,o=DM<0||DM===i?1:.35;return`<g opacity="${o}" data-m="${i}" style="cursor:pointer"><title>${MN[i]}: ${rp(m[0])} (cair ${rp(m[1])})</title><rect x="${x-4}" y="10" width="46" height="200" fill="transparent"/><rect x="${x}" y="${190-hh(m[0])}" width="18" height="${hh(m[0])}" rx="3" fill="var(--acc)"/><rect x="${x+20}" y="${190-hh(m[1])}" width="18" height="${hh(m[1])}" rx="3" fill="var(--ok)"/><text x="${x+19}" y="208" font-size="11" text-anchor="middle" fill="var(--mut)">${MN[i]}</text></g>`}).join("")}<line x1="0" x2="600" y1="190" y2="190" stroke="var(--line)"/><text x="0" y="12" font-size="11" fill="var(--mut)">${sh(mx)}</text></svg><div style="font-size:12px;color:var(--mut)"><span style="color:var(--acc)">■</span> Penjualan &nbsp;<span style="color:var(--ok)">■</span> Sudah cair · klik batang untuk filter bulan</div>`;
 const pc=all?pd/all:0,C=251.3;
 $("don").innerHTML=`<svg viewBox="0 0 100 100" style="width:170px;display:block;margin:auto"><circle cx="50" cy="50" r="40" fill="none" stroke="var(--line)" stroke-width="14"/><circle cx="50" cy="50" r="40" fill="none" stroke="var(--ok)" stroke-width="14" stroke-dasharray="${pc*C} ${C}" transform="rotate(-90 50 50)"/><text x="50" y="55" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">${Math.round(pc*100)}%</text></svg><p style="text-align:center;color:var(--mut)">dari penjualan sudah cair</p>`;
 const age=d=>Math.floor((Date.now()-new Date(d.date))/864e5);
 $("rc").innerHTML=L.slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,6).map(d=>{normPay(d);const dp=payOf(d,'INVDP'),lu=payOf(d,'INVLU');const st=(p,k)=>`<span class="tag ${p.paid?'ok':age(d)>30?'bad':'warn'}" style="margin-right:4px">${k}: ${p.paid?'Cair':'Belum'}</span>`;return`<tr><td>${st(dp,'<b>Down Payment</b>')}${st(lu,'Lunas')}</td><td>${esc(d.no)}<br><small>${esc(d.client)}</small></td><td class="n">${rp(tot(d).s)}</td><td><button data-go="rekap">Lihat rekap</button></td></tr>`}).join("")||`<tr><td colspan=4>Belum ada invoice pada periode ini.</td></tr>`;
 pajak();const t0=new Date();t0.setHours(0,0,0,0);
 $("dt").innerHTML=TR.filter(r=>{const dd=Math.round((r.due-t0)/864e5);return !taxDone(r.key)&&dd<=7}).slice(0,4).map(r=>{const dd=Math.round((r.due-t0)/864e5);const wa=dd>=0&&dd<=3?` <a href="${esc(waDraft(r,dd))}" target="_blank" rel="noopener">Buka WA</a>`:"";return`<div class="li"><span>${r.label}<br><small>${r.period}${wa}</small></span><span class="${dd<0?"bad":"warn"}">${dd<0?"Lewat "+-dd+" hr":dd===7?"H-7":dd===0?"Hari ini":dd+" hari lagi"}</span></div>`}).join("")+`<button style="margin-top:8px" data-go="pajak">Lihat semua</button>`;
 const cl={};L.forEach(d=>cl[d.client]=(cl[d.client]||0)+tot(d).s);const te=Object.entries(cl).sort((a,b)=>b[1]-a[1]).slice(0,5),tm=te[0]?te[0][1]:1;
 $("tc").innerHTML=te.map(([n,v])=>`<div style="margin-bottom:8px"><div class="li"><span>${esc(n)}</span><b>${rp(v)}</b></div><div style="background:var(--bg);border-radius:4px;height:6px"><div style="width:${v/tm*100}%;height:6px;border-radius:4px;background:var(--acc)"></div></div></div>`).join("")||"<span style='color:var(--mut)'>Belum ada data.</span>";cu();
}
$("dash").onclick=e=>{const m=e.target.closest("[data-m]"),g=e.target.dataset.go;
 if(g)go(g);
 if(m){DM=DM===+m.dataset.m?-1:+m.dataset.m;dash()}
};
$("dash").onchange=e=>{const t=e.target;
 if(t.id==="dy"){DY=+t.value;dash()}
 if(t.id==="dm"){DM=+t.value;dash()}
};
const closeM=()=>$("md").classList.add("hide"),openM=h=>{$("mc").innerHTML=h;$("md").classList.remove("hide")};
$("md").onclick=e=>{if(e.target.id==="md"||e.target.dataset.close)closeM()};
const TPL="Yth. [NamaCustomer],\n\nBerikut adalah tagihan #[NomorTransaksi] sebesar [SisaTagihan].\n\nTerima kasih atas kerja sama Anda.\n\n[NamaPerusahaan]";
$("tpl").value=PS.tpl||TPL;
const msg=(d,k)=>{normPay(d);const no=k?invNo(d,k):d.no;const amt=k?invAmount(d,k):tot(d).s;const paid=k?payOf(d,k).paid:d.paid;return (PS.tpl||TPL).replace(/\[NamaCustomer\]/g,d.client||'').replace(/\[NomorTransaksi\]/g,no||'').replace(/\[SisaTagihan\]/g,rp(paid?0:amt)).replace(/\[NamaPerusahaan\]/g,co().name)};
function payM(d,k){k=k||'INVDP';normPay(d);const p=payOf(d,k),T=invAmount(d,k),label=invLabel(k),no=invNo(d,k);
 openM(`<h2>Terima pembayaran · ${esc(no)} <small style="color:var(--mut)">${esc(label)}</small></h2><div class="g"><label><b class="bad">*</b> Total dibayar<input type="number" value="${Math.round(T)}" readonly></label><label><b class="bad">*</b> Tgl transaksi<input id="pt" type="date" value="${p.pd||today()}"></label><label><b class="bad">*</b> Dibayar ke<select id="pc"><option>Kas dan Bank</option><option>Bank BCA</option><option>Bank Mandiri</option><option>Tunai</option></select></label><label>Referensi<input id="pr" value="${esc(p.ref||"")}"></label><label>Pemotongan PPh (%)<input id="pk" type="number" value="${p.cut||0}"></label><label style="grid-column:1/-1">Bukti pembayaran (PDF / gambar)<input id="pf" type="file" accept="application/pdf,image/*"></label>${p.proofUrl?`<p><a href="${esc(p.proofUrl)}" target="_blank" rel="noopener">Bukti tersimpan: ${esc(p.proofName||"Lihat")}</a></p>`:""}</div><p style="text-align:right">Pemotongan <b id="pq"></b> · Sisa tagihan <b id="ps"></b></p><div class="row" style="justify-content:flex-end"><button data-close="1">Batal</button><button class="pri" id="pgo">＋ Tambah pembayaran</button></div>`);
 const up=()=>{const c=T*(+$("pk").value||0)/100;$("pq").textContent=rp(c);$("ps").textContent=rp(T-c)};$("pk").oninput=up;up();
 if(p.acct)$("pc").value=p.acct;
 $("pgo").onclick=async()=>{
  const btn=$("pgo"),file=$("pf").files&&$("pf").files[0];
  if(file&&window.PrabuCloud){
   btn.disabled=true;btn.textContent="Mengunggah bukti…";
   try{var upFn=(file.size>4*1024*1024)?PrabuCloud.uploadDirect:PrabuCloud.upload;const u=await upFn(file,"bukti",{refKey:String(d.id)+'-'+k,invoiceNo:no,clientName:d.client});d.pay[k].proofFileId=u.id;d.pay[k].proofUrl=u.url;d.pay[k].proofName=u.originalName}
   catch(err){toast("Bukti gagal diunggah: "+((err&&err.message)||err))}
   btn.disabled=false;btn.textContent="＋ Tambah pembayaran";
  }else if(file){toast("Bukti tidak diunggah. Perlu login.")}
  d.pay[k].paid=true;d.pay[k].pd=$("pt").value;d.pay[k].acct=$("pc").value;d.pay[k].ref=$("pr").value;d.pay[k].cut=+$("pk").value||0;syncPaid(d);store("po_d",D);closeM();rekap();toast("Pembayaran dicatat: "+label)
 }}
function sendM(d,k){k=k||'INVDP';normPay(d);const no=invNo(d,k),label=invLabel(k);openM(`<h2>Kirim tagihan · ${esc(no)} <small style="color:var(--mut)">${esc(label)}</small></h2><label>Pesan<textarea id="sm2" rows="7">${esc(msg(d,k))}</textarea></label><div class="menu"><a class="btn" target="_blank" rel="noopener" id="wa">💬 Kirim WhatsApp</a><a class="btn" id="em">✉️ Kirim Email</a><button id="cp">📋 Salin pesan</button><button data-close="1">Tutup</button></div>`);
 const up=()=>{const v=encodeURIComponent($("sm2").value);$("wa").href="https://wa.me/?text="+v;$("em").href="mailto:?subject="+encodeURIComponent("Tagihan "+no)+"&body="+v};up();$("sm2").oninput=up;
 $("cp").onclick=async()=>{try{await navigator.clipboard.writeText($("sm2").value);toast("Pesan disalin")}catch(e){$("sm2").select();toast("Tekan Ctrl+C untuk menyalin")}}}
fillEx();dash();

})();