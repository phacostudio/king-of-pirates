/* Adaptation non destructive du prototype illustré V12.3 au tableau de bord. */
(function(){
 function init(){
  const nav=document.querySelector('nav.nav');
  if(!nav||nav.dataset.kopScrollReady)return;
  nav.dataset.kopScrollReady='true';
  const original=[...nav.children];
  for(const el of original){
   if(!(el.matches('button[data-tab],details.nav-group')))continue;
   const group=el.matches('details.nav-group');
   const shell=document.createElement('div');
   shell.className='kop-scroll';
   const top=document.createElement('img');
   top.className='kop-roller kop-roller-top';
   top.src='assets/kop-v12/rouleau_haut.png';
   top.alt='';top.setAttribute('aria-hidden','true');
   const bottom=document.createElement('img');
   bottom.className='kop-roller kop-roller-bottom';
   bottom.src='assets/kop-v12/rouleau_bas.png';
   bottom.alt='';bottom.setAttribute('aria-hidden','true');
   const paper=document.createElement('div');paper.className='kop-paper';
   nav.insertBefore(shell,el);
   if(group){
    // On garde <details> et <summary> natifs pour la navigation et les sauvegardes.
    el.classList.add('kop-scroll');
    el.classList.remove('nav-group'); // rétablie plus bas dans le contenu via sélecteur dédié
    const summary=el.querySelector(':scope > summary');
    const subs=el.querySelector(':scope > .nav-group-items');
    if(!summary||!subs){shell.remove();continue}
    el.classList.add('nav-group');
    shell.replaceWith(el);
    summary.classList.add('kop-title');
    subs.classList.add('kop-submenus');
    paper.append(summary,subs);
    el.append(top,paper,bottom);
    const sync=()=>{
     const open=el.open;
     el.classList.toggle('kop-open',open);
     const needed=104+subs.scrollHeight+14;
     el.style.setProperty('--kop-open-height',Math.max(205,needed)+'px');
    };
    el.addEventListener('toggle',sync);
    sync();
   }else{
    el.classList.add('kop-title');
    paper.appendChild(el);
    shell.append(top,paper,bottom);
   }
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
