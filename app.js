const embeddedCatalog = [{"id":"fund14","name":"Funda 1/4","price":1500,"unit":"unidad","category":"Fundas"},{"id":"fund38","name":"Funda 3/8","price":1800,"unit":"unidad","category":"Fundas"},{"id":"fund12","name":"Funda 1/2","price":2200,"unit":"unidad","category":"Fundas"},{"id":"fund58","name":"Funda 5/8","price":2500,"unit":"unidad","category":"Fundas"},{"id":"fund34","name":"Funda 3/4","price":3000,"unit":"unidad","category":"Fundas"},{"id":"cinta2aadh","name":"Cinta 2A con adhesivo","price":5000,"unit":"unidad","category":"Cintas"},{"id":"cintatacadh","name":"Cinta TACSA con adhesivo","price":6500,"unit":"unidad","category":"Cintas"},{"id":"cintacomun","name":"Cinta común sin adhesivo","price":3000,"unit":"unidad","category":"Cintas"},{"id":"cinta2asin","name":"Cinta 2A sin adhesivo","price":null,"unit":"unidad","category":"Cintas"},{"id":"cintatacsin","name":"Cinta TACSA sin adhesivo","price":5000,"unit":"unidad","category":"Cintas"},{"id":"mang12","name":"Manguera cristal 1/2","price":1800,"unit":"metro","category":"Mangueras"},{"id":"mang58","name":"Manguera cristal 5/8","price":2200,"unit":"metro","category":"Mangueras"},{"id":"mens42","name":"Ménsula 42 cm común","price":16000,"unit":"unidad","category":"Ménsulas"},{"id":"mens42r","name":"Ménsula 42 cm reforzada","price":null,"unit":"unidad","category":"Ménsulas"},{"id":"mens52","name":"Ménsula 52 cm","price":18000,"unit":"unidad","category":"Ménsulas"},{"id":"mens52r","name":"Ménsula 52 cm reforzada","price":null,"unit":"unidad","category":"Ménsulas"},{"id":"mens62","name":"Ménsula 62 cm","price":29000,"unit":"unidad","category":"Ménsulas"},{"id":"mens72","name":"Ménsula 72 cm","price":35000,"unit":"unidad","category":"Ménsulas"},{"id":"mens80","name":"Ménsula 80 cm","price":48000,"unit":"unidad","category":"Ménsulas"},{"id":"cableu25","name":"Cable unipolar 2,5 mm","price":1100,"unit":"metro","category":"Cables"},{"id":"cableu4","name":"Cable unipolar 4 mm","price":1700,"unit":"metro","category":"Cables"},{"id":"cable215","name":"Cable tipo taller 2 x 1,5","price":1900,"unit":"metro","category":"Cables"},{"id":"cable225","name":"Cable tipo taller 2 x 2,5","price":2900,"unit":"metro","category":"Cables"},{"id":"cable315","name":"Cable tipo taller 3 x 1,5","price":2500,"unit":"metro","category":"Cables"},{"id":"cable325","name":"Cable tipo taller 3 x 2,5","price":4000,"unit":"metro","category":"Cables"},{"id":"cable415","name":"Cable tipo taller 4 x 1,5","price":3100,"unit":"metro","category":"Cables"},{"id":"cable425","name":"Cable tipo taller 4 x 2,5","price":5200,"unit":"metro","category":"Cables"},{"id":"cable515","name":"Cable tipo taller 5 x 1,5","price":4000,"unit":"metro","category":"Cables"},{"id":"cablecomb","name":"Cable T/T combinado 2x1,5+3x0,75","price":3600,"unit":"metro","category":"Cables"},{"id":"cable525","name":"Cable tipo taller 5 x 2,5","price":6700,"unit":"metro","category":"Cables"},{"id":"kitorn","name":"Kit tornillos para instalación","price":2500,"unit":"kit","category":"Accesorios"},{"id":"tacosgoma","name":"4 tacos de goma sueltos","price":1000,"unit":"juego","category":"Accesorios"},{"id":"tacospiso","name":"Tacos para piso","price":2500,"unit":"juego","category":"Accesorios"},{"id":"tacosmens","name":"Tacos para ménsula con tornillos","price":2500,"unit":"juego","category":"Accesorios"},{"id":"luna","name":"1/2 luna","price":1000,"unit":"unidad","category":"Accesorios"}];
const KEY='kitpro_admin_demo_v4';
const LEGACY_KEY='kitpro_admin_demo_v3';
const initial={
 copper:{price:66000,grams:{"1/4":128,"3/8":210,"1/2":280,"5/8":380}},
 gases:[{name:"R410",price:50000},{name:"R22",price:48000},{name:"R134",price:42000},{name:"R404",price:30000},{name:"Reemp. 22",price:44000}],
 multiplier:1.1112,
 products:[],
 kits:[
 {id:"k2250",frigorias:2250,bracket:"mens42",cable:"cable515",hose:"mang12",pipes:["1/4","3/8"],items:[["fund14",2],["fund38",2],["cintatacsin",1],["kitorn",1]],pipeMeters:3,cableMeters:4,hoseMeters:3,referenceCash:122000,referenceList:135600},
 {id:"k3000",frigorias:3000,bracket:"mens42",cable:"cable515",hose:"mang58",pipes:["1/4","1/2"],items:[["fund14",2],["fund12",2],["cintatacsin",1],["kitorn",1]],pipeMeters:3,cableMeters:4,hoseMeters:3,referenceCash:138000,referenceList:153500},
 {id:"k4500",frigorias:4500,bracket:"mens52",cable:"cable525",hose:"mang58",pipes:["1/4","1/2"],items:[["fund14",2],["fund12",2],["cintatacsin",1],["kitorn",1]],pipeMeters:3,cableMeters:4,hoseMeters:3,referenceCash:151000,referenceList:168000},
 {id:"k5000",frigorias:5000,bracket:"mens62",cable:"cable525",hose:"mang58",pipes:["1/4","5/8"],items:[["fund14",2],["fund58",2],["cintatacsin",1],["kitorn",1]],pipeMeters:3,cableMeters:4,hoseMeters:3,referenceCash:183000,referenceList:203500},
 {id:"k6000",frigorias:6000,bracket:"mens62",cable:"cable525",hose:"mang58",pipes:["3/8","5/8"],items:[["fund38",2],["fund58",2],["cintatacsin",1],["kitorn",1]],pipeMeters:3,cableMeters:4,hoseMeters:3,referenceCash:199000,referenceList:221500}
 ]
};
let data;
const $=id=>document.getElementById(id);
const money=n=>new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',maximumFractionDigits:0}).format(n||0);
const clone=x=>JSON.parse(JSON.stringify(x));
async function start(){let p=clone(embeddedCatalog);try{if(location.protocol!=='file:'){const response=await fetch('products.json');if(response.ok){const remote=await response.json();if(Array.isArray(remote)&&remote.length)p=remote}}}catch(err){console.warn('Se usa el catálogo integrado:',err)}initial.products=p;let saved=null,legacyMigration=false;try{saved=JSON.parse(localStorage.getItem(KEY)||'null');if(!saved){saved=JSON.parse(localStorage.getItem(LEGACY_KEY)||'null');legacyMigration=!!saved}}catch(err){console.warn('Datos locales anteriores inválidos; se restauran valores iniciales.',err)}data={...clone(initial),...(saved&&typeof saved==='object'?saved:{})};data.copper={...clone(initial.copper),...(data.copper||{}),grams:{...clone(initial.copper.grams),...(data.copper?.grams||{})}};data.gases=Array.isArray(data.gases)?data.gases:clone(initial.gases);data.products=Array.isArray(data.products)&&data.products.length?data.products:p;data.kits=legacyMigration?clone(initial.kits):(Array.isArray(data.kits)&&data.kits.length?data.kits:clone(initial.kits));data.kits.forEach(k=>{const ref=initial.kits.find(x=>x.id===k.id);if(ref){k.referenceCash??=ref.referenceCash;k.referenceList??=ref.referenceList}});if(!Number.isFinite(Number(data.multiplier)))data.multiplier=initial.multiplier;renderAll();if(legacyMigration){try{localStorage.setItem(KEY,JSON.stringify(data));$('status').textContent='Recetas de kits actualizadas. Se conservaron los precios que ya habías cambiado.'}catch(err){console.warn('No se pudo guardar la migración:',err)}}}
function save(msg='Cambios guardados. Los kits ya reflejan los nuevos valores.'){try{localStorage.setItem(KEY,JSON.stringify(data));$('updatedLabel').textContent='Actualizada: '+new Date().toLocaleString('es-AR');renderAll();$('status').textContent=msg;return true}catch(err){$('status').textContent='No se pudo guardar en este navegador: '+err.message;return false}}
function priceProduct(id){if(String(id).startsWith('gas:'))return Number(data.gases[Number(String(id).split(':')[1])]?.price)||0;return Number(data.products.find(p=>p.id===id)?.price)||0}
function itemName(id){if(String(id).startsWith('gas:'))return data.gases[Number(String(id).split(':')[1])]?.name||'Gas';return data.products.find(p=>p.id===id)?.name||'Material'}
function copperPerMeter(size){return data.copper.price*(Number(data.copper.grams[size])||0)/1000}
function calcKit(k){let total=0,parts=[];for(const size of k.pipes){let v=copperPerMeter(size)*k.pipeMeters;total+=v;parts.push(`${k.pipeMeters} m caño ${size} (${money(v)})`)}
for(const [id,qty] of k.items){let p=data.products.find(x=>x.id===id);let isGas=String(id).startsWith('gas:');if(p||isGas){let v=priceProduct(id)*qty;total+=v;parts.push(`${qty} ${isGas?'kg':'×'} ${itemName(id)} (${money(v)})`)}}
for(const [id,qty,label] of [[k.cable,k.cableMeters,'Cable'],[k.hose,k.hoseMeters,'Manguera'],[k.bracket,1,'Ménsula']]){let p=data.products.find(x=>x.id===id);if(p){let v=priceProduct(id)*qty;total+=v;parts.push(`${qty} ${p.unit==='metro'?'m':'×'} ${p.name} (${money(v)})`)}}
return {cash:total,list:total*data.multiplier,parts}}
function renderKits(){$('kitCards').innerHTML=data.kits.map(k=>{let c=calcKit(k);return `<article class="kit"><h2>${k.frigorias.toLocaleString('es-AR')} frigorías</h2><div class="sub">Kit predefinido</div><div class="pricebig">${money(k.referenceCash)}</div><div class="prices"><span>Contado / MP</span><b>${money(k.referenceCash)}</b></div><div class="prices"><span>Precio de lista</span><b>${money(k.referenceList)}</b></div><details><summary>Ver materiales incluidos</summary><ul>${c.parts.map(x=>`<li>${x}</li>`).join('')}</ul><p>Costo de materiales: ${money(c.cash)}</p></details></article>`}).join('')}
function renderKitPrices(){$('kitPriceEditors').innerHTML=data.kits.map((k,i)=>`<div class="panel"><h3>${k.frigorias} frigorías</h3><div class="component"><label>Contado / MP<input type="number" min="0" step="1" data-cash="${i}" value="${k.referenceCash}"></label><label>Precio de lista<input type="number" min="0" step="1" data-list="${i}" value="${k.referenceList}"></label><span></span></div><p>Costo de materiales: ${money(calcKit(k).cash)} · Diferencia: ${money(k.referenceCash-calcKit(k).cash)}</p></div>`).join('')}
function renderMaterials(){let q=($('filter').value||'').toLowerCase();let groups={};data.products.filter(p=>p.name.toLowerCase().includes(q)).forEach(p=>(groups[p.category]??=[]).push(p));$('materialGroups').innerHTML=Object.entries(groups).map(([cat,arr])=>`<article class="panel"><h2>${cat}</h2><div class="tablewrap"><table><thead><tr><th>Producto</th><th>Unidad</th><th>Precio</th></tr></thead><tbody>${arr.map(p=>`<tr><td>${p.name}</td><td>${p.unit}</td><td>${p.price==null?'Consultar':money(p.price)}</td></tr>`).join('')}</tbody></table></div></article>`).join('')||'<p>No hay resultados.</p>'}
function renderCopper(){$('copperPrice').value=data.copper.price;$('copperRows').innerHTML=Object.entries(data.copper.grams).map(([size,g])=>`<tr><td>${size}"</td><td><input type="number" min="0" step="1" data-size="${size}" value="${g}"></td></tr>`).join('')}
function renderGases(){$('gasRows').innerHTML=data.gases.map((g,i)=>`<div class="gasrow"><label>Gas<input data-gas-name="${i}" value="${g.name}"></label><label>Precio por kg ($)<input data-gas-price="${i}" type="number" min="0" value="${g.price}"></label><button class="mini" onclick="removeGas(${i})">×</button></div>`).join('')}
function renderProducts(){$('productRows').innerHTML=data.products.map(p=>`<tr><td>${p.name}</td><td>${p.unit}</td><td><input type="number" min="0" step="1" data-product="${p.id}" value="${p.price??''}" placeholder="Sin precio"></td></tr>`).join('')}
function options(selected){return `<optgroup label="Materiales">${data.products.map(p=>`<option value="${p.id}" ${p.id===selected?'selected':''}>${p.name}</option>`).join('')}</optgroup><optgroup label="Gases por kg">${data.gases.map((g,i)=>`<option value="gas:${i}" ${`gas:${i}`===selected?'selected':''}>${g.name} (kg)</option>`).join('')}</optgroup>`}
function renderRecipes(){$('recipeEditors').innerHTML=data.kits.map((k,ki)=>`<div class="recipe"><div class="recipehead"><h3>${k.frigorias} frigorías</h3><span class="tag">Kit ${ki+1}</span></div><div class="component"><label>Caño 1<select data-kit="${ki}" data-field="pipe0">${['1/4','3/8','1/2','5/8'].map(s=>`<option ${k.pipes[0]===s?'selected':''}>${s}</option>`).join('')}</select></label><label>Metros<input data-kit="${ki}" data-field="pipeMeters" type="number" min="0" step=".5" value="${k.pipeMeters}"></label><span></span></div><div class="component"><label>Caño 2<select data-kit="${ki}" data-field="pipe1">${['1/4','3/8','1/2','5/8'].map(s=>`<option ${k.pipes[1]===s?'selected':''}>${s}</option>`).join('')}</select></label><label>Metros<input data-kit="${ki}" data-field="pipeMeters2" type="number" min="0" step=".5" value="${k.pipeMeters}"></label><span></span></div>
<div class="component"><label>Ménsula<select data-kit="${ki}" data-field="bracket">${options(k.bracket)}</select></label><label>Cable<select data-kit="${ki}" data-field="cable">${options(k.cable)}</select></label><label>Manguera<select data-kit="${ki}" data-field="hose">${options(k.hose)}</select></label></div>
<div class="component"><label>Metros de cable<input data-kit="${ki}" data-field="cableMeters" type="number" min="0" step=".5" value="${k.cableMeters}"></label><label>Metros de manguera<input data-kit="${ki}" data-field="hoseMeters" type="number" min="0" step=".5" value="${k.hoseMeters}"></label><span></span></div>
${k.items.map((it,ii)=>`<div class="component"><select data-kit="${ki}" data-item="${ii}" data-part="id">${options(it[0])}</select><input aria-label="Cantidad" type="number" min="0" step=".5" data-kit="${ki}" data-item="${ii}" data-part="qty" value="${it[1]}"><button class="mini" onclick="removeItem(${ki},${ii})">×</button></div>`).join('')}
<button class="secondary" onclick="addItem(${ki})">＋ Agregar componente</button><p class="hint">Receta cargada según la hoja del comercio: 3 m de cada caño, 2 fundas por caño, 1 cinta sin adhesivo, 1 kit de tornillos y tacos, 4 m de cable, 3 m de manguera cristal y 1 ménsula.</p></div>`).join('')}
function renderAll(){renderKits();renderMaterials();renderCopper();renderGases();renderProducts();renderRecipes();renderKitPrices()}
function removeGas(i){data.gases.splice(i,1);renderGases()}
function addItem(i){data.kits[i].items.push([data.products[0].id,1]);renderRecipes()}
function removeItem(i,j){data.kits[i].items.splice(j,1);renderRecipes()}
function readRecipes(){document.querySelectorAll('[data-kit][data-field]').forEach(el=>{let k=data.kits[+el.dataset.kit],f=el.dataset.field,v=el.value;if(f==='pipe0')k.pipes[0]=v;else if(f==='pipe1')k.pipes[1]=v;else if(f==='pipeMeters'||f==='pipeMeters2')k.pipeMeters=Number(v)||0;else if(['bracket','cable','hose'].includes(f))k[f]=v;else k[f]=Number(v)||0});document.querySelectorAll('[data-kit][data-item][data-part]').forEach(el=>{let it=data.kits[+el.dataset.kit].items[+el.dataset.item];it[el.dataset.part==='id'?0:1]=el.dataset.part==='id'?el.value:(Number(el.value)||0)})}
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tab,.view').forEach(x=>x.classList.remove('active'));b.classList.add('active');$(b.dataset.tab).classList.add('active')});
$('saveCopper').onclick=()=>{data.copper.price=Number($('copperPrice').value)||0;document.querySelectorAll('[data-size]').forEach(x=>data.copper.grams[x.dataset.size]=Number(x.value)||0);save('Cobre actualizado. Costos recalculados; precios de venta sin cambios.')};
// Keep the in-memory data synchronized as the user edits each field.
document.addEventListener('input', (event) => {
 const el = event.target;
 if (el.matches('[data-gas-name]')) {
  const i = Number(el.dataset.gasName);
  if (data.gases[i]) data.gases[i].name = el.value;
 }
 if (el.matches('[data-gas-price]')) {
  const i = Number(el.dataset.gasPrice);
  if (data.gases[i] && el.value.trim() !== '') data.gases[i].price = Number(el.value);
 }
 if (el.matches('[data-product]')) {
  const p = data.products.find(item => item.id === el.dataset.product);
  if (p) p.price = el.value.trim() === '' ? null : Number(el.value);
 }
});

$('saveGas').onclick = () => {
 try {
  if (!data || !Array.isArray(data.gases)) throw new Error('No se inicializaron los datos. Recargá la página.');
  document.querySelectorAll('[data-gas-name]').forEach(el => { const i=Number(el.dataset.gasName); if(data.gases[i]) data.gases[i].name=el.value.trim(); });
  document.querySelectorAll('[data-gas-price]').forEach(el => { const i=Number(el.dataset.gasPrice); if(data.gases[i] && el.value.trim()!=='') data.gases[i].price=Number(el.value); });
  const invalid=data.gases.find(g=>!String(g.name).trim() || !Number.isFinite(Number(g.price)) || Number(g.price)<0);
  if(invalid) throw new Error('Revisá el nombre y el precio de cada gas.');
  if(!save('✓ Gases guardados correctamente.')) throw new Error('El navegador no permitió guardar los cambios.');
 } catch(err) { $('status').textContent='Error al guardar gases: '+err.message; }
};

$('addGas').onclick = () => {
 data.gases.push({name:'Nuevo gas', price:0});
 renderGases();
};

$('saveMaterials').onclick = () => {
 try {
  if (!data || !Array.isArray(data.products)) throw new Error('No se inicializaron los materiales. Recargá la página.');
  document.querySelectorAll('[data-product]').forEach(el => { const item=data.products.find(p=>p.id===el.dataset.product); if(item) item.price=el.value.trim()===''?null:Number(el.value); });
  const invalid=data.products.find(p=>p.price!==null && (!Number.isFinite(Number(p.price)) || Number(p.price)<0));
  if(invalid) throw new Error('Revisá el precio de '+invalid.name+'.');
  if(!save('✓ Otros materiales guardados correctamente.')) throw new Error('El navegador no permitió guardar los cambios.');
 } catch(err) { $('status').textContent='Error al guardar materiales: '+err.message; }
};
$('saveRecipes').onclick=()=>{readRecipes();save('Composición guardada. Costos recalculados.')};
$('saveKitPrices').onclick=()=>{const fields=[...document.querySelectorAll('[data-cash],[data-list]')];if(fields.some(e=>e.value.trim()===''||!Number.isFinite(Number(e.value))||Number(e.value)<0)){$('status').textContent='Revisá los precios de venta.';return}fields.forEach(e=>{if(e.hasAttribute('data-cash'))data.kits[+e.dataset.cash].referenceCash=Number(e.value);else data.kits[+e.dataset.list].referenceList=Number(e.value)});save('Precios de venta guardados.')};
$('filter').oninput=renderMaterials;
$('reset').onclick=async()=>{if(confirm('¿Restaurar los datos iniciales de demostración? Se perderán los cambios locales.')){localStorage.removeItem(KEY);data=clone(initial);save('Datos de demostración restaurados.')}};
start();
