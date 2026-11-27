export const ADSLOT = String.raw`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><style>html,body{margin:0;height:100%;background:#0B0B0B;overflow:hidden}#s{display:flex;justify-content:center;align-items:center;height:100%}</style></head><body><div id="s"></div><script>
(function(){
var q=location.search,full=q.indexOf('k=full')>-1||q.indexOf('k=open')>-1,s=document.getElementById('s');
var AK=full?'YOUR_AD_KEY_1':'YOUR_AD_KEY_2';
var AW=full?300:320,AH=full?250:50;
var ins=document.createElement('div');s.appendChild(ins);var KK=full?'full':'bar',bd=0;function bc(ev){try{navigator.sendBeacon('/api/adc',new Blob([JSON.stringify({k:KK,ev:ev})],{type:'text/plain'}))}catch(e){}}bc('load');var fl=setInterval(function(){if(ins.querySelector('iframe,img,a,video')){clearInterval(fl);bc('fill')}},500);setTimeout(function(){clearInterval(fl)},20000);
function exo(){ins.innerHTML='';var e=document.createElement('ins');e.className='eas6a97888e10';e.setAttribute('data-zoneid',full?'6111622':'6110384');ins.appendChild(e);
var sc=document.createElement('script');sc.async=true;sc.src='https://a.magsrv.com/ad-provider.js';document.head.appendChild(sc);(window.AdProvider=window.AdProvider||[]).push({serve:{}})}
function ads(onNoFill){window.atOptions={key:AK,format:'iframe',height:AH,width:AW,params:{}};var sc=document.createElement('script');sc.async=true;sc.src='https://bellnewyork.org/22/'+AK;ins.appendChild(sc);
var t=0,iv=setInterval(function(){t++;if(ins.querySelector('iframe,img,a,video')){clearInterval(iv);return}if(t>=15){clearInterval(iv);onNoFill()}},200)}
fetch('/api/config').then(function(r){return r.json()}).catch(function(){return {}}).then(function(c){
var a=c.app_net_adsterra!=='0',e=c.app_net_exo!=='0';
if(q.indexOf('n=exo')>-1){exo();var t2=0,iv2=setInterval(function(){t2++;if(ins.querySelector('iframe,img,a,video')){clearInterval(iv2);return}if(t2>=40){clearInterval(iv2);if(a){ins.innerHTML='';ads(function(){})}}},200)}else if(a){ads(function(){if(e)exo()})}else if(e){exo()}
})})();
</script></body></html>`;
