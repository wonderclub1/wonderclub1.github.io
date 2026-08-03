/* Estructura de categorías y subcategorías. Si algún día cambian las
   edades o los tipos de recurso, este es el lugar para ajustarlos. */
const CATS = {
  ninos: {
    label: "Recursos para niños",
    icon: "hola3.webp",
    subs: ["2 años","3 años","4 años","5 años","6 años"]
  },
  docentes: {
    label: "Recursos para docentes",
    icon: "hola4.webp",
    subs: ["Planificadores","Agendas digitales","Diplomas","Certificados","Decoración del aula","Stickers","Fichas de trabajo","Material imprimible"]
  },
  ia: {
    label: "Recursos con IA",
    icon: "hola5.webp",
    subs: ["Prompts ChatGPT","Prompts Gemini","Prompts Claude","Prompts Canva IA","Prompts Leonardo IA","Packs completos","Guías"]
  }
};

/* Un color pastel distinto por edad, para reconocerlas de un vistazo en la tienda */
const AGE_COLORS = {
  "2 años": { bg:"#FFE1EC", text:"#B6386B" },
  "3 años": { bg:"#FFE7CF", text:"#B4650E" },
  "4 años": { bg:"#FFF3B8", text:"#8C7A0A" },
  "5 años": { bg:"#DBF2D3", text:"#3E7A2E" },
  "6 años": { bg:"#D9EEFB", text:"#1E6FA8" }
};

function ageColor(label){
  return AGE_COLORS[label] || { bg:"#F1EAF6", text:"#5C3F9E" };
}

/* Devuelve los productos reales de PRODUCTS (products.js) para una
   categoría/subcategoría. Si todavía no hay ninguno cargado, muestra
   3 tarjetas de ejemplo con el botón de compra deshabilitado. */
function getProductsFor(catKey, subLabel){
  const real = PRODUCTS.filter(p => p.category === catKey && p.subcategory === subLabel);
  if(real.length) return real;
  return Array.from({length:3}, (_, i) => ({
    category: catKey,
    subcategory: subLabel,
    name: `Producto de ejemplo ${i+1}`,
    image: "",
    description: "Descripción disponible próximamente.",
    includes: "Por definir",
    format: "PDF imprimible",
    pages: "Por definir",
    age: catKey === 'ninos' ? subLabel : 'No aplica',
    hotmartUrl: "",
    previewUrl: ""
  }));
}

const state = { view: 'home', cat: null, sub: null, prod: null };

function go(view){
  state.view = view; state.cat = null; state.sub = null; state.prod = null;
  render();
  window.scrollTo({top:0, behavior:'instant'});
}

function openCategory(catKey){
  state.view = 'tienda'; state.cat = catKey; state.sub = null; state.prod = null;
  render();
  window.scrollTo({top:0, behavior:'instant'});
}

function openSub(subIndex){
  state.sub = subIndex; state.prod = null;
  render();
}

function openProduct(prodIndex){
  state.view = 'producto'; state.prod = prodIndex;
  render();
  window.scrollTo({top:0, behavior:'instant'});
}

function resetTienda(){
  state.view = 'tienda'; state.cat = null; state.sub = null; state.prod = null;
  render();
}

function crumbBtn(label, onclick){
  return `<button onclick="${onclick}">${label}</button>`;
}

function renderTiendaCrumb(){
  const el = document.getElementById('tienda-crumb');
  let parts = [crumbBtn('Tienda', "resetTienda()")];
  if(state.cat){
    parts.push('<span class="sep">/</span>');
    if(state.sub === null){
      parts.push(`<span class="current">${CATS[state.cat].label}</span>`);
    } else {
      parts.push(crumbBtn(CATS[state.cat].label, `openCategory('${state.cat}')`));
      parts.push('<span class="sep">/</span>');
      parts.push(`<span class="current">${CATS[state.cat].subs[state.sub]}</span>`);
    }
  }
  el.innerHTML = parts.join(' ');
}

function renderTiendaBody(){
  const el = document.getElementById('tienda-body');

  if(!state.cat){
    el.innerHTML = `
      <div class="sec-head"><div><h2>Todas las categorías</h2><p>Elige una categoría para ver sus subcategorías.</p></div></div>
      <div class="cat-grid">
        ${Object.entries(CATS).map(([key,c]) => `
          <button class="cat-card ${key}" onclick="openCategory('${key}')">
            <div class="icon"><img src="${c.icon}" alt="${c.label}"></div>
            <h3>${c.label}</h3>
            <p>${c.subs.length} subcategorías disponibles</p>
            <span class="go">Ver recursos →</span>
          </button>
        `).join('')}
      </div>`;
    return;
  }

  const cat = CATS[state.cat];
  const isNinos = state.cat === 'ninos';

  if(state.sub === null){
    el.innerHTML = `
      <div class="sec-head"><div><h2><img class="sec-icon" src="${cat.icon}" alt="">${cat.label}</h2><p>Elige una subcategoría para ver los recursos.</p></div></div>
      <div class="chip-row">
        ${cat.subs.map((s,i) => {
          if(!isNinos) return `<button class="chip" onclick="openSub(${i})">${s}</button>`;
          const c = ageColor(s);
          return `<button class="chip" style="background:${c.bg};border-color:${c.bg};color:${c.text};" onclick="openSub(${i})">${s}</button>`;
        }).join('')}
      </div>
    `;
    return;
  }

  const subLabel = cat.subs[state.sub];
  const products = getProductsFor(state.cat, subLabel);
  const ac = isNinos ? ageColor(subLabel) : null;

  el.innerHTML = `
    <div class="sec-head"><div><h2>${subLabel}</h2><p>${cat.label} · ${products.length} recurso${products.length===1?'':'s'}</p></div></div>
    <div class="chip-row">
      ${cat.subs.map((s,i) => {
        const active = i===state.sub;
        if(!isNinos) return `<button class="chip ${active?'active':''}" onclick="openSub(${i})">${s}</button>`;
        const c = ageColor(s);
        const style = active
          ? `background:${c.text};border-color:${c.text};color:#fff;`
          : `background:${c.bg};border-color:${c.bg};color:${c.text};`;
        return `<button class="chip" style="${style}" onclick="openSub(${i})">${s}</button>`;
      }).join('')}
    </div>
    <div class="prod-grid">
      ${products.map((p,i) => `
        <div class="prod-card">
          <div class="holes"><i></i><i></i><i></i></div>
          <div class="thumb" ${ac ? `style="background:${ac.bg};color:${ac.text};"` : ''}>
            <img src="${p.image || 'hola13.webp'}" alt="${p.name}">
          </div>
          <div class="body">
            <span class="tag" ${ac ? `style="background:${ac.bg};color:${ac.text};"` : ''}>${subLabel}</span>
            <h4>${p.name}</h4>
            <div class="price">${p.hotmartUrl ? 'Disponible en Hotmart' : 'Próximamente'}</div>
            <button class="view-btn" onclick="openProduct(${i})">Ver detalles</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderProducto(){
  const crumbEl = document.getElementById('prod-crumb');
  const cat = CATS[state.cat];
  const subLabel = cat.subs[state.sub];
  crumbEl.innerHTML = `
    ${crumbBtn('Tienda', "resetTienda()")}
    <span class="sep">/</span>
    ${crumbBtn(cat.label, `openCategory('${state.cat}')`)}
    <span class="sep">/</span>
    ${crumbBtn(subLabel, `openSub(${state.sub})`)}
    <span class="sep">/</span>
    <span class="current">Producto</span>
  `;

  const isNinos = state.cat === 'ninos';
  const ac = isNinos ? ageColor(subLabel) : null;
  const badgeStyle = ac ? `style="background:${ac.bg};color:${ac.text};"` : '';
  const imgStyle = ac ? `style="border-color:${ac.text}55;background:${ac.bg};color:${ac.text};"` : '';

  const products = getProductsFor(state.cat, subLabel);
  const p = products[state.prod];

  const buyButton = p.hotmartUrl
    ? `<a class="btn btn-primary" href="${p.hotmartUrl}" target="_blank" rel="noopener">Comprar en Hotmart ↗</a>`
    : `<button class="btn btn-primary" disabled>Próximamente en Hotmart</button>`;

  const previewButton = p.previewUrl
    ? `<a class="btn btn-outline" href="${p.previewUrl}" target="_blank" rel="noopener">Vista previa</a>`
    : `<button class="btn btn-outline" disabled>Vista previa no disponible</button>`;

  const body = document.getElementById('prod-body');
  body.innerHTML = `
    <div class="pd-image" ${imgStyle}>
      <img src="${p.image || 'hola13.webp'}" alt="${p.name}">
    </div>
    <div>
      <div class="pd-badge" ${badgeStyle}>${subLabel}</div>
      <h1 class="pd-name">${p.name}</h1>
      <p class="pd-desc-text">${p.description}</p>
      <div class="meta-grid">
        <div class="meta-item"><label>Qué incluye</label><div class="val">${p.includes}</div></div>
        <div class="meta-item"><label>Formato</label><div class="val">${p.format}</div></div>
        <div class="meta-item"><label>Cantidad de páginas</label><div class="val">${p.pages}</div></div>
        <div class="meta-item"><label>Edad recomendada</label><div class="val">${p.age}</div></div>
      </div>
      <div class="pd-actions">
        ${previewButton}
        ${buyButton}
      </div>
    </div>
  `;
}

function render(){
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(b => b.classList.remove('active'));

  const navMap = {home:'home', tienda:'tienda', sobre:'sobre', faq:'faq', contacto:'contacto', producto:'tienda'};
  const navKey = navMap[state.view];
  const navBtn = document.querySelector(`.nav-link[data-view="${navKey}"]`);
  if(navBtn) navBtn.classList.add('active');

  if(state.view === 'tienda'){
    document.getElementById('view-tienda').classList.add('active');
    renderTiendaCrumb();
    renderTiendaBody();
  } else if(state.view === 'producto'){
    document.getElementById('view-producto').classList.add('active');
    renderProducto();
  } else {
    document.getElementById('view-' + state.view).classList.add('active');
  }
}

render();
