var root=document.getElementById("hubs"),home=document.getElementById("home"),gd=document.getElementById("guide");
function icon(i){return '<div class="ic"><svg><use href="#'+i+'"/></svg></div>'}
function li(a){return a.map(function(s){return "<li>"+s+"</li>"}).join("")}
function render(f){
 f=(f||"").toLowerCase().trim();var html="",n=0;
 HUBS.forEach(function(h,hi){
  var c="";G.forEach(function(g){
   if(g[4]!=hi||(f&&(g[2]+" "+g[3]).toLowerCase().indexOf(f)<0))return;n++;
   c+='<a class="card" href="#'+g[0]+'">'+icon(g[1])+'<div><h3>'+g[2]+'</h3><small>'+g[3]+'</small></div></a>';
  });
  if(c)html+='<section class="hub" id="'+h[0]+'"><h2>'+h[1]+'</h2><p>'+h[2]+'</p><div class="grid">'+c+'</div></section>';
 });
 root.innerHTML=html;document.getElementById("empty").style.display=n?"none":"block";
}
function route(){
 var h=location.hash.slice(1),g=null;G.forEach(function(x){if(x[0]===h)g=x});
 if(g){
  var hub=HUBS[g[4]],u=encodeURIComponent(g[2]+" | CorperNext "+location.href);
  home.style.display="none";gd.style.display="block";
  gd.innerHTML='<a class="back" href="#'+hub[0]+'">← Back to '+hub[1]+'</a><div class="gh">'+icon(g[1])+'<h1>'+g[2]+'</h1></div><p class="lead">'+g[5]+'</p><div class="meta">Last updated: '+UPDATED+'</div><div class="acts"><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text='+u+'">Share on WhatsApp</a><button class="btn alt" onclick="window.print()">Print</button></div><div class="box"><h2>Step by step</h2><ol>'+li(g[6])+'</ol></div><div class="box"><h2>Good to know</h2><ul>'+li(g[7])+'</ul></div><p class="meta">Always confirm current rules with official NYSC channels.</p><a class="back" href="#'+hub[0]+'">← All '+hub[1]+' guides</a>';
  document.title=g[2]+" | CorperNext";scrollTo(0,0);
 }else{
  gd.style.display="none";home.style.display="block";document.title="CorperNext: Your NYSC Year and What Comes After";
  var el=h&&document.getElementById(h);if(el)el.scrollIntoView();else scrollTo(0,0);
 }
}
if(CFG.whatsapp){["wa","wa-top"].forEach(function(i){var e=document.getElementById(i);e.href=CFG.whatsapp;e.style.display="inline-block"})}
var fb=document.getElementById("fb");
if(CFG.email){fb.href="mailto:"+CFG.email+"?subject=CorperNext%20feedback";fb.style.display="inline-block"}
else if(CFG.whatsapp){fb.href=CFG.whatsapp;fb.style.display="inline-block"}
document.getElementById("upd").innerHTML=UPDATES.map(function(u){return '<div class="upd"><b>'+u[0]+'</b><span>'+u[1]+'</span></div>'}).join("");
document.getElementById("q").addEventListener("input",function(e){render(e.target.value)});
addEventListener("hashchange",route);
addEventListener("scroll",function(){document.getElementById("top-btn").style.display=scrollY>500?"block":"none"});
render();route();
