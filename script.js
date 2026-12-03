const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

// Fitur 1: mode gelap / terang
const tb=$('#themeBtn'),root=document.documentElement;
tb.onclick=()=>{const d=root.dataset.theme==='dark';root.dataset.theme=d?'light':'dark';tb.textContent=d?'🌙':'☀️'};

// Fitur 2: efek mengetik
const words=['Web Developer','UI/UX Designer','Database Designer'];let w=0,c=0,del=false;
(function type(){const t=words[w];$('#typed').textContent=t.slice(0,c);
 if(!del&&c++===t.length){del=true;return setTimeout(type,1200)}
 if(del&&--c<0){del=false;c=0;w=(w+1)%words.length}
 setTimeout(type,del?50:100)})();

// Fitur 3: menu mobile, menu aktif, progress bar, tombol ke atas
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
$$('#menu a').forEach(a=>a.onclick=()=>$('#menu').classList.remove('open'));
addEventListener('scroll',()=>{
 const h=document.documentElement;
 $('#progress').style.width=h.scrollTop/(h.scrollHeight-h.clientHeight)*100+'%';
 $('#topBtn').style.display=h.scrollTop>500?'block':'none';
 let cur='home';$$('main section').forEach(s=>{if(s.getBoundingClientRect().top<160)cur=s.id});
 $$('#menu a').forEach(a=>a.classList.toggle('on',a.hash==='#'+cur));
});
$('#topBtn').onclick=()=>scrollTo({top:0});

// Fitur 4: bar skill dan angka statistik beranimasi
const io=new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);
 if(el.classList.contains('skill'))$('i',el).style.width=el.dataset.level+'%';
 else{const to=+el.dataset.to;let n=0;const t=setInterval(()=>{el.textContent=++n;if(n>=to)clearInterval(t)},90)}
}),{threshold:.3});
$$('.skill,.count').forEach(e=>io.observe(e));

// Fitur 5: filter skill per kategori
$$('#skillFilter .f').forEach(b=>b.onclick=()=>{
 $$('#skillFilter .f').forEach(x=>x.classList.toggle('active',x===b));
 $$('.skill').forEach(s=>{s.hidden=b.dataset.f!=='all'&&s.dataset.cat!==b.dataset.f;if(!s.hidden)$('i',s).style.width=s.dataset.level+'%'});
});

// Fitur 6: filter portfolio
$$('#portFilter .f').forEach(b=>b.onclick=()=>{
 $$('#portFilter .f').forEach(x=>x.classList.toggle('active',x===b));
 $$('.card').forEach(c=>c.hidden=b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f);
});

// Fitur 7: modal detail proyek
const open=c=>{$('#mt').textContent=c.dataset.title;$('#md').textContent=c.dataset.desc;$('#modal').hidden=false};
$$('.card').forEach(c=>{c.onclick=()=>open(c);c.onkeydown=e=>{if(e.key==='Enter')open(c)}});
$('#close').onclick=()=>$('#modal').hidden=true;
$('#modal').onclick=e=>{if(e.target.id==='modal')e.target.hidden=true};
addEventListener('keydown',e=>{if(e.key==='Escape')$('#modal').hidden=true});

// Fitur 8: salin email
$('#copyMail').onclick=async e=>{try{await navigator.clipboard.writeText($('#mail').textContent);e.target.textContent='Email tersalin'}catch{e.target.textContent='Gagal menyalin'}setTimeout(()=>e.target.textContent='Salin email',1800)};

// Fitur 9: validasi formulir kontak
$('#form').onsubmit=e=>{e.preventDefault();
 const n=$('#fn').value.trim(),m=$('#fe').value.trim(),t=$('#fm').value.trim(),o=$('#msg');
 const bad=!n?'Nama wajib diisi.':!/^\S+@\S+\.\S+$/.test(m)?'Masukkan email yang valid.':t.length<10?'Pesan minimal 10 karakter.':'';
 o.className=bad?'err':'ok';o.textContent=bad||'Pesan terkirim. Terima kasih, '+n+'!';
 if(!bad)e.target.reset();
};
