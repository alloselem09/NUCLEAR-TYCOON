
(()=>{
 const shell=document.getElementById('gameShell'),intro=document.getElementById('intro'),play=document.getElementById('playScreen');
 const selected=new Set(['camera']);let frame='pano';
 const update=()=>{document.getElementById('pickedCount').textContent=selected.size+' / 3';document.getElementById('toolText').textContent=String(selected.size).padStart(2,'0')+' / 06';const names={camera:['▣','Caméra'],chrono:['◷','Chrono'],weather:['☼','Météo'],seismo:['〰','Sismo'],notebook:['▤','Carnet'],radio:['⌁','Radio']};document.getElementById('loadoutSlots').innerHTML=Array.from({length:3},(_,i)=>{const id=[...selected][i];return id?'<div class="bench-slot"><b>0'+(i+1)+'</b><span>'+names[id][0]+'</span><small>'+names[id][1]+'</small></div>':'<div class="bench-slot empty"><b>0'+(i+1)+'</b><span>＋</span><small>Libre</small></div>'}).join('');document.querySelectorAll('.tool-card').forEach(b=>{const on=selected.has(b.dataset.tool);b.classList.toggle('selected',on);b.querySelector('.tool-state').textContent=on?'SÉLECTIONNÉ':'AJOUTER'});};
 document.querySelectorAll('.tool-card').forEach(b=>b.addEventListener('click',()=>{const id=b.dataset.tool;if(selected.has(id)){if(selected.size>1)selected.delete(id)}else if(selected.size<3)selected.add(id);update()}));
 document.querySelectorAll('.frame-btn').forEach(b=>b.addEventListener('click',()=>{frame=b.dataset.frame;document.querySelectorAll('.frame-btn').forEach(x=>x.classList.toggle('active',x===b));document.getElementById('frameText').textContent=frame==='serre'?'DÉTAIL':frame==='large'?'LARGE':'PANORAMIQUE'}));
 function launch(){shell.classList.add('playing');intro.hidden=true;play.hidden=false;resize();document.getElementById('statusText').textContent='EN COURS';document.getElementById('navGarage').classList.remove('active');document.getElementById('navMission').classList.add('active');const bp=document.getElementById('bp');if(bp&&bp.textContent!=='Pause')bp.click();}
 // Le bouton de garage est piloté par le parcours d'accueil ajouté en bas de page.
 function garage(){shell.classList.remove('playing');intro.hidden=false;play.hidden=true;document.getElementById('navGarage').classList.add('active');document.getElementById('navMission').classList.remove('active');}
 document.getElementById('backToGarage').addEventListener('click',garage);document.getElementById('navGarage').addEventListener('click',garage);document.getElementById('navMission').addEventListener('click',()=>{if(!shell.classList.contains('playing'))launch()});
 document.getElementById('navArchive').addEventListener('click',()=>{alert('Archives historiques : les documents de référence seront ajoutés dans une prochaine version.')});
 update();
})();
