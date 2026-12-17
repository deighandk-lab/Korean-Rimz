const number='27645208959';
const whatsapp=message=>'https://wa.me/'+number+'?text='+encodeURIComponent(message);
document.querySelectorAll('[data-wa]').forEach(a=>a.href=whatsapp(a.dataset.wa));
const photos=[
 {file:'1000809907',name:'Black multi-spoke',tags:['black'],pos:'center 76%'},
 {file:'1000809911',name:'Polished mesh',tags:['silver','black'],pos:'19% center'},
 {file:'1000809905',name:'Bronze multi-spoke',tags:['bronze'],pos:'center 55%'},
 {file:'1000809906',name:'Silver five-spoke',tags:['silver'],pos:'center 23%'},
 {file:'1000809904',name:'Silver mesh designs',tags:['silver'],pos:'center 76%'},
 {file:'1000809908',name:'Polished deep-dish',tags:['silver','black'],pos:'46% center'},
 {file:'1000809909',name:'Silver deep-dish styles',tags:['silver'],pos:'center 27%'},
 {file:'1000809910',name:'Black & silver designs',tags:['black','silver'],pos:'center 40%'}
];
const gallery=document.querySelector('#gallery'),count=document.querySelector('#gallery-count'),dialog=document.querySelector('#photo-dialog');
function enquiry(photo){return whatsapp("Hi Sholto, I'm interested in the "+photo.name+" design shown on your website (photo "+photo.file+"). Can you confirm available sizes, fitment and price?");}
function showPhoto(photo){document.querySelector('#preview-name').textContent=photo.name;let img=document.querySelector('#preview-image');img.src='assets/'+photo.file+'.webp';img.alt=photo.name+' real rim photo';document.querySelector('#preview-link').href=enquiry(photo);dialog.showModal();}
function render(filter='all'){
 const list=photos.filter(p=>filter==='all'||p.tags.includes(filter));gallery.replaceChildren();count.textContent=list.length+' photo'+(list.length===1?'':'s');
 list.forEach(p=>{
 const article=document.createElement('article');article.className='rim-card';
 const button=document.createElement('button');button.type='button';button.className='photo';button.style.setProperty('--pos',p.pos);button.setAttribute('aria-label','View '+p.name+' photo');button.addEventListener('click',()=>showPhoto(p));
 const image=document.createElement('img');image.src='assets/'+p.file+'.webp';image.alt=p.name+' rim stock photo';image.loading='lazy';button.appendChild(image);
 const info=document.createElement('div');info.className='rim-info';
 const h=document.createElement('h3');h.textContent=p.name;
 const a=document.createElement('a');a.href=enquiry(p);a.textContent='Enquire on WhatsApp';
 info.append(h,a);article.append(button,info);gallery.append(article);
 });
}
render();
document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(t=>{t.classList.toggle('active',t===tab);t.setAttribute('aria-pressed',String(t===tab));});render(tab.dataset.filter);}));
document.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
const menu=document.querySelector('.menu'),nav=document.querySelector('#navlinks');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
document.querySelector('#enquiry').addEventListener('submit',e=>{e.preventDefault();const get=id=>document.querySelector('#'+id).value.trim();const parts=['Hi Sholto, I found Korean Rimz online.','I am interested in: '+get('interest')];if(get('vehicle'))parts.push('Vehicle: '+get('vehicle'));if(get('size'))parts.push('Size: '+get('size'));if(get('details'))parts.push('Details: '+get('details'));parts.push('Please let me know the available options and pricing.');location.href=whatsapp(parts.join('\n'));});
