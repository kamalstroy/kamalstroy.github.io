// Яндекс Метрика, счётчик 115518735. Отключается посетителем: кнопка в уведомлении или на странице /privacy/.
(function(){
var ID=115518735,K='stat',get=function(){try{return localStorage.getItem(K)}catch(e){return null}},set=function(v){try{localStorage.setItem(K,v)}catch(e){}};
var on=location.hostname==='kamalstroy.github.io'&&get()!=='off';
if(on){(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r)return}k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id='+ID,'ym');
ym(ID,'init',{ssr:true,clickmap:true,referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true})}
var goal=function(n,p){window.STAT_LOG&&STAT_LOG.push([n,p]);if(on&&window.ym)ym(ID,'reachGoal',n,p)};
var list=function(id){goal('cheklist',{cheklist:id})};
addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#shelf button[data-id]');if(b)return list(b.dataset.id);
var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';if(a.id==='vsave')goal('pdf');else if(h.indexOf('https://t.me/')===0)goal('telegram',a.id==='vgo'?{posle_cheklista:location.hash.slice(1)}:undefined);else if(h.indexOf('tel:')===0)goal('phone')},true);
addEventListener('DOMContentLoaded',function(){
var id=location.hash.slice(1);if(id&&(window.CHEKLISTY||[]).some(function(c){return c.id===id}))list(id);
var s=document.getElementById('statbtn');if(s){var t=function(){s.textContent=get()==='off'?'Включить статистику':'Отключить статистику'};t();s.onclick=function(){set(get()==='off'?'ok':'off');t()}}
if(get()||s)return;var root=(document.querySelector('script[src$="metrika.js"]').getAttribute('src')||'').replace('metrika.js','');
var d=document.createElement('div');d.setAttribute('role','region');d.setAttribute('aria-label','Уведомление о статистике');
d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:60;max-width:560px;background:#12181b;color:#fff;padding:8px 8px 8px 14px;font:400 13px/1.4 Geologica,"Segoe UI",Arial,sans-serif;display:flex;gap:10px;align-items:center';
d.innerHTML='<span style="flex:1">Сайт использует cookie и Яндекс Метрику. Продолжая, вы соглашаетесь. <a style="color:#fff" href="'+root+'privacy/">Подробнее</a></span><button type="button" style="min-height:44px;order:3;padding:0 14px;border:0;background:#fff;color:#12181b;font:600 14px Geologica,Arial,sans-serif;cursor:pointer">Хорошо</button><button type="button" style="min-height:44px;padding:0 2px;border:0;background:none;color:#fff;font:400 13px Geologica,Arial,sans-serif;text-decoration:underline;cursor:pointer">Отключить</button>';
document.body.appendChild(d);var R=document.documentElement.style;R.setProperty('--ck',(d.offsetHeight+12)+'px');var b=d.querySelectorAll('button');b[0].onclick=function(){set('ok');d.remove();R.removeProperty('--ck')};b[1].onclick=function(){set('off');location.reload()}});
})();
