(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.id='matrix';c.setAttribute('aria-hidden','true');document.body.prepend(c);const x=c.getContext('2d'),chars='01<>/{}$#@CVEhackerlab';let w,h,cols,drops;function size(){w=c.width=innerWidth;h=c.height=innerHeight;cols=Math.min(90,Math.floor(w/22));drops=Array.from({length:cols},()=>Math.random()*-40)}size();addEventListener('resize',size,{passive:true});let last=0;function draw(t){requestAnimationFrame(draw);if(document.hidden||t-last<55)return;last=t;x.fillStyle='rgba(2,6,4,.16)';x.fillRect(0,0,w,h);x.font='15px monospace';for(let i=0;i<cols;i++){const ch=chars[Math.random()*chars.length|0];x.fillStyle=Math.random()>.92?'#00e5ff':'#00ff88';x.fillText(ch,i*(w/cols),drops[i]*20);if(drops[i]*20>h&&Math.random()>.976)drops[i]=0;drops[i]++}}requestAnimationFrame(draw)})();
(()=>{const inPosts=location.pathname.includes('/posts/'),p=inPosts?'../':'';if(!document.querySelector('.site-nav')){const n=document.createElement('nav');n.className='site-nav';n.setAttribute('aria-label','主导航');n.innerHTML='<a class="brand" href="'+p+'index.html">hacker-lab</a><ul><li><a href="'+p+'index.html">首页</a></li><li><a href="'+p+'index.html#posts">文章列表</a></li><li><a href="'+p+'about.html">关于</a></li></ul>';document.body.prepend(n)}const hs=[...document.querySelectorAll('h2')].filter(h=>!h.closest('.post-card'));if(inPosts&&hs.length>2&&!document.querySelector('.toc')){const t=document.createElement('aside');t.className='toc';t.innerHTML='<div class="toc-title">// ON THIS PAGE 目录</div><ol>'+hs.map((h,i)=>{h.id=h.id||'sec-'+(i+1);return '<li><a href="#'+h.id+'">'+h.textContent+'</a></li>'}).join('')+'</ol><a class="back-list" href="../index.html#posts">← 返回文章列表</a>';const m=document.querySelector('.meta');if(m)m.after(t);else document.querySelector('h1')?.after(t)}if(!document.querySelector('.site-footer')){const f=document.createElement('footer');f.className='site-footer';f.innerHTML='<div><strong>hacker-lab 博客</strong><br>每日更新最新网络漏洞复现过程</div><nav aria-label="页脚导航"><a href="'+p+'index.html">首页</a> · <a href="'+p+'index.html#posts">文章列表</a> · <a href="'+p+'about.html">关于</a></nav><div class="motto">root@hacker-lab:~$ stay curious, stay secure</div>';document.body.append(f)}})();
(()=>{const inPosts=location.pathname.includes('/posts/'),p=inPosts?'../':'';const nav=document.querySelector('.site-nav');if(nav&&!nav.querySelector('.site-search')){const s=document.createElement('label');s.className='site-search';s.innerHTML='⌕ <input type="search" placeholder="搜索文章 / CVE…" aria-label="搜索文章"><kbd>/</kbd>';nav.append(s);const inp=s.querySelector('input');inp.addEventListener('input',()=>{const q=inp.value.trim().toLowerCase();document.querySelectorAll('.post-card,.sidebar .tree a').forEach(el=>{el.style.display=!q||el.textContent.toLowerCase().includes(q)?'':'none'})});addEventListener('keydown',e=>{if(e.key==='/'&&document.activeElement!==inp){e.preventDefault();inp.focus()}})}if(document.querySelector('.layout'))return;const footer=document.querySelector('.site-footer');const layout=document.createElement('div');layout.className='layout';const side=document.createElement('aside');side.className='sidebar';side.innerHTML='<h3>导航</h3><a href="'+p+'index.html">首页</a><a href="'+p+'index.html#posts">文章列表</a><a href="'+p+'about.html">关于</a><h3>漏洞复现</h3>'+'<div class="tree">'+'<a class="'+(location.pathname.endsWith('2026-12-27-cve-2026-144980.html')?'active':'')+'" href="'+p+'posts/2026-12-27-cve-2026-144980.html">CVE-2026-144980<br><small>Movable Type Data API 信息泄露</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-27-cve-2026-151084.html')?'active':'')+'" href="'+p+'posts/2026-12-27-cve-2026-151084.html">CVE-2026-151084<br><small>GitLab / ExifTool 代码注入</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-27-cve-2025-46337.html')?'active':'')+'" href="'+p+'posts/2026-12-27-cve-2025-46337.html">CVE-2025-46337<br><small>ADOdb PostgreSQL SQL 注入</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-26-cve-2026-142748.html')?'active':'')+'" href="'+p+'posts/2026-12-26-cve-2026-142748.html">CVE-2026-142748<br><small>NemesIIS · IIS/ASP.NET RCE</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-26-cve-2026-143945.html')?'active':'')+'" href="'+p+'posts/2026-12-26-cve-2026-143945.html">CVE-2026-143945<br><small>Node.js JSON 解析内存破坏</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-26-cve-2025-29927.html')?'active':'')+'" href="'+p+'posts/2026-12-26-cve-2025-29927.html">CVE-2025-29927<br><small>Next.js 中间件授权绕过</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-26-cve-2026-125615.html')?'active':'')+'" href="'+p+'posts/2026-12-26-cve-2026-125615.html">CVE-2026-125615<br><small>Movable Type 命令注入</small></a>'+'</div>'+'<h3>分类</h3><a href="'+p+'index.html#posts"># RCE</a><a href="'+p+'index.html#posts"># CWE-78</a><a href="'+p+'index.html#posts"># CMS</a><a href="'+p+'index.html#posts"># Web安全</a><a href="'+p+'index.html#posts"># 授权绕过</a><a href="'+p+'index.html#posts"># Node.js</a>';const content=document.createElement('div');content.className='content';const outline=document.createElement('aside');outline.className='outline';const hs=[...document.querySelectorAll('h2')].filter(h=>!h.closest('.post-card'));outline.innerHTML='<h3>On this page</h3>'+(hs.length?hs.map((h,i)=>{h.id=h.id||'sec-'+(i+1);return '<a href="#'+h.id+'">'+h.textContent+'</a>'}).join(''):'<a href="'+p+'index.html#posts">最新文章</a><a href="'+p+'about.html">关于 hacker-lab</a>');const nodes=[...document.body.childNodes].filter(n=>n!==nav&&n!==footer&&!(n.nodeType===1&&(n.id==='matrix'||n.tagName==='SCRIPT')));layout.append(side,content,outline);if(footer)document.body.insertBefore(layout,footer);else document.body.append(layout);nodes.forEach(n=>content.append(n))})();
(()=>{const inPosts=location.pathname.includes('/posts/'),p=inPosts?'../':'';const ul=document.querySelector('.site-nav ul');if(ul&&!ul.querySelector('a[href$="tools.html"]')){const li=document.createElement('li');li.innerHTML='<a href="'+p+'tools.html">工具</a>';const about=[...ul.children].find(x=>x.textContent.trim()==='关于');ul.insertBefore(li,about||null)}const side=document.querySelector('.sidebar');if(side&&!side.querySelector('a[href$="tools.html"]')){const d=document.createElement('div');d.innerHTML='<h3>常用工具</h3><div class="tree"><a href="'+p+'tools.html">工具使用方法</a><a href="'+p+'tools.html#nmap">nmap</a><a href="'+p+'tools.html#burp">Burp Suite</a><a href="'+p+'tools.html#sqlmap">sqlmap</a><a href="'+p+'tools.html#nuclei">Nuclei</a></div>';side.append(d)}const fn=document.querySelector('.site-footer nav');if(fn&&!fn.querySelector('a[href$="tools.html"]')){fn.insertAdjacentHTML('beforeend',' · <a href="'+p+'tools.html">工具</a>')}})();
(()=>{const inPosts=location.pathname.includes('/posts/'),p=inPosts?'../':'';const ul=document.querySelector('.site-nav ul');if(ul&&!ul.querySelector('a[href$="toolbox.html"]')){const li=document.createElement('li');li.innerHTML='<a href="'+p+'toolbox.html">在线工具</a>';const about=[...ul.children].find(x=>x.textContent.trim()==='关于');ul.insertBefore(li,about||null)}const side=document.querySelector('.sidebar');if(side&&!side.querySelector('a[href$="toolbox.html"]')){const d=document.createElement('div');d.innerHTML='<h3>在线工具</h3><div class="tree"><a href="'+p+'toolbox.html">工具箱</a><a href="'+p+'toolbox.html#codec">编解码</a><a href="'+p+'toolbox.html#hash">哈希计算</a><a href="'+p+'toolbox.html#cidr">CIDR 计算</a><a href="'+p+'toolbox.html#jwt">JWT 解码</a></div>';side.append(d)}const fn=document.querySelector('.site-footer nav');if(fn&&!fn.querySelector('a[href$="toolbox.html"]'))fn.insertAdjacentHTML('beforeend',' · <a href="'+p+'toolbox.html">在线工具</a>')})();
(()=>{const inPosts=location.pathname.includes('/posts/'),p=inPosts?'../':'';const ul=document.querySelector('.site-nav ul');if(ul&&!ul.querySelector('a[href$="privacy.html"]')){const li=document.createElement('li');li.innerHTML='<a href="'+p+'privacy.html">隐私政策</a>';ul.append(li)}const side=document.querySelector('.sidebar');if(side&&!side.querySelector('a[href$="privacy.html"]')){const d=document.createElement('div');d.innerHTML='<h3>站点</h3><div class="tree"><a href="'+p+'about.html">关于</a><a href="'+p+'privacy.html">隐私政策</a></div>';side.append(d)}const fn=document.querySelector('.site-footer nav');if(fn&&!fn.querySelector('a[href$="privacy.html"]'))fn.insertAdjacentHTML('beforeend',' · <a href="'+p+'privacy.html">隐私政策</a>')})();

;(()=>{const inPosts=location.pathname.includes('/posts/'),p=inPosts?'../':'';const pages=[['recommend.html','推荐工具'],['advertise.html','广告合作']];const ul=document.querySelector('.site-nav ul');if(ul)pages.forEach(([h,t])=>{if(!ul.querySelector('a[href$="'+h+'"]')){const li=document.createElement('li');li.innerHTML='<a href="'+p+h+'">'+t+'</a>';ul.append(li)}});const fn=document.querySelector('.site-footer nav');if(fn)pages.forEach(([h,t])=>{if(!fn.querySelector('a[href$="'+h+'"]'))fn.insertAdjacentHTML('beforeend',' · <a href="'+p+h+'">'+t+'</a>')});const foot=document.querySelector('.site-footer');if(foot&&!foot.querySelector('a[href*="github.com/sponsors"]'))foot.insertAdjacentHTML('beforeend','<p>支持本站：<a href="https://github.com/sponsors/luoshitianchen" rel="noopener" target="_blank">GitHub Sponsors 打赏</a></p>')})();
;(()=>{if(!location.pathname.includes('/posts/')||document.querySelector('.affiliate-box'))return;const box=document.createElement('aside');box.className='affiliate-box';box.setAttribute('aria-label','推广推荐');box.style.cssText='margin:2rem 0;padding:1rem 1.2rem;border:1px solid rgba(0,229,255,.35);border-radius:10px;background:rgba(0,255,136,.05)';box.innerHTML='<h2 style="margin-top:0">// 搭建复现环境 · 推荐云服务器 <small>推广</small></h2><p>复现本文漏洞建议在自己购买的云服务器或本地靶场中进行，切勿对未授权目标测试。以下为联盟推广链接，通过链接购买我可能获得佣金，不影响你的价格。</p><ul><li><a href="https://www.aliyun.com/minisite/goods?userCode=38a0mekp" rel="sponsored noopener" target="_blank">阿里云云服务器优惠（推广）</a> · <a href="https://www.aliyun.com/activity/ecs/student-compute-package?userCode=38a0mekp" rel="sponsored noopener" target="_blank">学生算力包（推广）</a></li><li><a href="https://www.tencentcloud.com/act/pro/lighthouse?from=30720&intl_cps_key=6a2b7d9eeb926940cec52a8ede958391" rel="sponsored noopener" target="_blank">腾讯云 Lighthouse 轻量服务器（推广）</a> · <a href="https://www.tencentcloud.com/act/pro/cvm?from=30721&intl_cps_key=6a2b7d9eeb926940cec52a8ede958391" rel="sponsored noopener" target="_blank">腾讯云 CVM（推广）</a></li></ul><p><a href="../recommend.html">查看全部推荐工具 →</a></p>';const content=document.querySelector('.layout .content');const footer=document.querySelector('.site-footer');if(content)content.append(box);else if(footer)footer.before(box);else document.body.append(box)})();

;(()=>{ /* hacker-lab 鲸鱼娘吉祥物：会动的右下角小鲸鱼 */
if(document.querySelector('.whale-mascot'))return;
try{if(sessionStorage.getItem('whale-mascot-off'))return}catch(e){}
const inPosts=location.pathname.includes('/posts/'),p=inPosts?'../':'';
const lines=[
'主人，今天也要好好吃白米饭哦。',
'哼，才不是在等你，只是路过数据海。',
'漏洞复现记得在本地靶场，别乱来。',
'白米饭配漏洞分析，绝配。',
'戳我干嘛……再戳一下也不是不行。',
'本鲸鱼娘才不胖，这是流线型身材！',
'看完文章记得喝水，主人。',
'今天的 CVE 看了吗？我可是检查了的。'];
const css=document.createElement('style');
css.textContent=`
.whale-mascot{position:fixed;right:14px;bottom:12px;z-index:60;width:112px;pointer-events:none;font-family:inherit}
.whale-mascot .wm-btn{pointer-events:auto;position:relative;display:block;width:100%;padding:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
.whale-mascot .wm-look{transition:transform .35s ease-out;will-change:transform}
.whale-mascot .wm-float{animation:wm-float 3.2s ease-in-out infinite;transform-origin:50% 85%}
.whale-mascot img{display:block;width:100%;height:auto;filter:drop-shadow(0 6px 14px rgba(0,229,255,.35))}
.whale-mascot .wm-lid{position:absolute;top:42.5%;width:11.5%;height:8%;background:#ffe3d3;border-radius:50%;transform:scaleY(0);transform-origin:50% 0;animation:wm-blink 4.6s infinite;pointer-events:none}
.whale-mascot .wm-lid.l{left:30.5%}.whale-mascot .wm-lid.r{left:49.5%}
.whale-mascot .wm-bubble{position:absolute;right:78%;bottom:96%;width:max-content;max-width:190px;padding:.5rem .7rem;border:1px solid rgba(0,229,255,.45);border-radius:12px 12px 2px 12px;background:rgba(10,18,28,.92);color:#dff6ff;font-size:13px;line-height:1.5;opacity:0;transform:translateY(6px) scale(.95);transition:opacity .25s,transform .25s;pointer-events:none;box-shadow:0 4px 16px rgba(0,0,0,.4)}
.whale-mascot .wm-bubble.show{opacity:1;transform:none}
.whale-mascot .wm-dot{position:absolute;bottom:8%;border:1.5px solid rgba(140,225,255,.75);border-radius:50%;opacity:0;animation:wm-rise 3.8s ease-in infinite;pointer-events:none}
.whale-mascot .wm-close{pointer-events:auto;position:absolute;top:-4px;right:-2px;width:20px;height:20px;border:1px solid rgba(0,229,255,.4);border-radius:50%;background:rgba(10,18,28,.85);color:#9fd8ef;font-size:12px;line-height:1;cursor:pointer;opacity:0;transition:opacity .2s}
.whale-mascot:hover .wm-close,.whale-mascot:focus-within .wm-close{opacity:1}
.whale-mascot .wm-heart{position:absolute;bottom:55%;color:#ff9ecb;font-size:15px;pointer-events:none;animation:wm-heart 1.1s ease-out forwards}
.whale-mascot.jump .wm-float{animation:wm-jump .55s ease}
@keyframes wm-float{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-9px) rotate(2.5deg)}}
@keyframes wm-blink{0%,92%,100%{transform:scaleY(0)}95%,97%{transform:scaleY(1)}}
@keyframes wm-rise{0%{transform:translateY(0);opacity:0}18%{opacity:.85}100%{transform:translateY(-86px) translateX(6px);opacity:0}}
@keyframes wm-jump{0%{transform:translateY(0) scale(1,1)}35%{transform:translateY(-30px) scale(.96,1.05) rotate(-4deg)}65%{transform:translateY(0) scale(1.06,.92)}100%{transform:translateY(0) scale(1,1)}}
@keyframes wm-heart{0%{transform:translateY(0) scale(.7);opacity:0}25%{opacity:1}100%{transform:translateY(-58px) translateX(var(--dx,0)) scale(1.15) rotate(14deg);opacity:0}}
@media (max-width:640px){.whale-mascot{width:74px;right:8px;bottom:8px}.whale-mascot .wm-bubble{max-width:150px;font-size:12px}}
@media (prefers-reduced-motion:reduce){.whale-mascot .wm-float,.whale-mascot .wm-lid,.whale-mascot .wm-dot{animation:none}}`;
document.head.append(css);
const box=document.createElement('div');
box.className='whale-mascot';
box.innerHTML='<div class="wm-bubble" role="status"></div>'
+'<button class="wm-btn" type="button" aria-label="鲸鱼娘吉祥物，点我说话">'
+'<span class="wm-look" style="display:block"><span class="wm-float" style="display:block;position:relative">'
+'<img src="'+p+'assets/whale-girl.svg" alt="鲸鱼娘" width="112" height="112">'
+'<span class="wm-lid l"></span><span class="wm-lid r"></span>'
+'</span></span></button>'
+'<button class="wm-close" type="button" aria-label="隐藏鲸鱼娘">×</button>';
/* 上升小气泡 */
[[6,7,0],[16,5,1.3],[88,6,2.2]].forEach(([l,s,d])=>{
  const dot=document.createElement('span');dot.className='wm-dot';
  dot.style.left=l+'%';dot.style.width=dot.style.height=s+'px';dot.style.animationDelay=d+'s';
  box.append(dot);});
document.body.append(box);
const bubble=box.querySelector('.wm-bubble'),btn=box.querySelector('.wm-btn'),look=box.querySelector('.wm-look');
let idx=Math.floor(Math.random()*lines.length),timer=null;
function say(next){
  if(next)idx=(idx+1)%lines.length;
  bubble.textContent=lines[idx];
  bubble.classList.add('show');
  clearTimeout(timer);timer=setTimeout(()=>bubble.classList.remove('show'),4200);
}
setTimeout(()=>say(false),1400);
btn.addEventListener('mouseenter',()=>say(false));
btn.addEventListener('click',()=>{
  say(true);
  box.classList.remove('jump');void box.offsetWidth;box.classList.add('jump');
  for(let i=0;i<3;i++){
    const h=document.createElement('span');h.className='wm-heart';h.textContent='♥';
    h.style.left=(30+Math.random()*40)+'%';
    h.style.setProperty('--dx',(Math.random()*36-18)+'px');
    h.style.animationDelay=(i*0.09)+'s';
    box.append(h);setTimeout(()=>h.remove(),1400);
  }
});
box.querySelector('.wm-close').addEventListener('click',()=>{
  try{sessionStorage.setItem('whale-mascot-off','1')}catch(e){}
  box.remove();
});
/* 鼠标靠近时看向鼠标（轻微倾斜跟随） */
if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  let raf=0;
  addEventListener('mousemove',e=>{
    if(raf)return;
    raf=requestAnimationFrame(()=>{raf=0;
      const r=box.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
      const dx=e.clientX-cx,dy=e.clientY-cy,dist=Math.hypot(dx,dy);
      if(dist<420){const k=1-dist/420;
        look.style.transform='translate('+(dx/dist*7*k||0)+'px,'+(dy/dist*5*k||0)+'px) rotate('+(dx/dist*5*k||0)+'deg)';
      }else look.style.transform='';
    });
  },{passive:true});
}
})();
