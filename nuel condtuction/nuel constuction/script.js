const P=[
  {id:'cement',name:'Cement',desc:'High-quality cement for construction.',img:'https://images.pexels.com/photos/29519165/pexels-photo-29519165.jpeg',unit:'per bag (50kg)',price:8500},
  {id:'blocks',name:'Building Blocks',desc:'Durable blocks for buildings.',img:'https://images.pexels.com/photos/8180037/pexels-photo-8180037.jpeg',unit:'per unit',price:450},
  {id:'roof',name:'Roofing Sheets',desc:'Weather-resistant roofing materials.',img:'https://images.pexels.com/photos/35539402/pexels-photo-35539402.jpeg',unit:'per sheet',price:6200},
  {id:'tiles',name:'Floor Tiles',desc:'Modern floor finishing options.',img:'https://images.pexels.com/photos/9423038/pexels-photo-9423038.jpeg',unit:'per m²',price:3800},
  {id:'paint',name:'Paint',desc:'Premium interior & exterior paints.',img:'https://images.pexels.com/photos/6474309/pexels-photo-6474309.jpeg',unit:'per 4L tin',price:14000},
  {id:'steel',name:'Steel Rods',desc:'Reinforcement rods for structures.',img:'https://images.pexels.com/photos/36463351/pexels-photo-36463351.jpeg',unit:'per length (12m)',price:12500}
];
const cart={};
const f=n=>'₦'+n.toLocaleString('en-NG');
function build(){
  document.getElementById('grid').innerHTML=P.map(p=>`
    <div class="card" id="c-${p.id}" onclick="toggle('${p.id}')">
      <div class="badge">✓</div>
      <img src="${p.img}" alt="${p.name}" loading="lazy"/>
      <div class="body">
        <h3>${p.name}</h3><p>${p.desc}</p>
        <div class="price" id="pr-${p.id}"><small>${p.unit}</small><span>${f(p.price)}</span></div>
      </div>
    </div>`).join('');
}
function toggle(id){
  const c=document.getElementById('c-'+id),pr=document.getElementById('pr-'+id);
  if(cart[id]){delete cart[id];c.classList.remove('on');pr.classList.remove('show');}
  else{cart[id]=1;c.classList.add('on');pr.classList.add('show');}
  updateBar();
}
function total(){return Object.keys(cart).reduce((s,id)=>{const p=P.find(x=>x.id===id);return s+p.price*cart[id];},0);}
function updateBar(){
  const ids=Object.keys(cart),bar=document.getElementById('bar');
  document.getElementById('bc').textContent=ids.length+' item'+(ids.length!==1?'s':'');
  document.getElementById('bt').textContent=f(total());
  bar.classList.toggle('show',ids.length>0);
}
function openModal(){renderModal();document.getElementById('overlay').classList.add('open');document.body.style.overflow='hidden';}
function closeModal(){document.getElementById('overlay').classList.remove('open');document.body.style.overflow='';}
function bgClick(e){if(e.target===document.getElementById('overlay'))closeModal();}
function renderModal(){
  const ids=Object.keys(cart);
  document.getElementById('rows').innerHTML=ids.map(id=>{
    const p=P.find(x=>x.id===id);
    return`<div class="row" id="row-${id}">
      <img src="${p.img}"/>
      <div class="ri"><strong>${p.name}</strong><small>${p.unit} · ${f(p.price)}</small></div>
      <div class="qc">
        <button onclick="chg('${id}',-1)">−</button>
        <span id="q-${id}">${cart[id]}</span>
        <button onclick="chg('${id}',1)">+</button>
      </div>
      <span class="lp" id="lp-${id}">${f(p.price*cart[id])}</span>
      <button class="rx" onclick="rem('${id}')">✕</button>
    </div>`;
  }).join('');
  document.getElementById('mt').textContent=f(total());
}
function chg(id,d){
  cart[id]=Math.max(1,(cart[id]||1)+d);
  const p=P.find(x=>x.id===id);
  document.getElementById('q-'+id).textContent=cart[id];
  document.getElementById('lp-'+id).textContent=f(p.price*cart[id]);
  document.getElementById('mt').textContent=f(total());
  updateBar();
}
function rem(id){
  delete cart[id];
  document.getElementById('c-'+id).classList.remove('on');
  document.getElementById('pr-'+id).classList.remove('show');
  renderModal();updateBar();
  if(!Object.keys(cart).length)closeModal();
}
function placeOrder(){
  closeModal();
  Object.keys(cart).forEach(id=>{
    delete cart[id];
    document.getElementById('c-'+id).classList.remove('on');
    document.getElementById('pr-'+id).classList.remove('show');
  });
  updateBar();
  const t=document.getElementById('toast');
  t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3200);
}
build();