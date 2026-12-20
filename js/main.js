Delete<<<all this above in html,css,and js <<
(function(){
var b=document.querySelector('.burger'),n=document.querySelector('.nav');
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
n.addEventListener('click',function(e){if(e.target.tagName==='A')n.classList.remove('open')});
document.querySelectorAll('.bg').forEach(function(bg){var s=bg.querySelectorAll('.slide'),i=0;
setInterval(function(){s[i].classList.remove('on');i=(i+1)%s.length;s[i].classList.add('on')},6000)});
})();
