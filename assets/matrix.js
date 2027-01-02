(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.id='matrix';c.setAttribute('aria-hidden','true');document.body.prepend(c);const x=c.getContext('2d'),chars='01<>/{}$#@CVEhackerlab';let w,h,cols,drops;function size(){w=c.width=innerWidth;h=c.height=innerHeight;cols=Math.min(90,Math.floor(w/22));drops=Array.from({length:cols},()=>Math.random()*-40)}size();addEventListener('resize',size,{passive:true});let last=0;function draw(t){requestAnimationFrame(draw);if(document.hidden||t-last<55)return;last=t;x.fillStyle='rgba(2,6,4,.16)';x.fillRect(0,0,w,h);x.font='15px monospace';for(let i=0;i<cols;i++){const ch=chars[Math.random()*chars.length|0];x.fillStyle=Math.random()>.92?'#00e5ff':'#00ff88';x.fillText(ch,i*(w/cols),drops[i]*20);if(drops[i]*20>h&&Math.random()>.976)drops[i]=0;drops[i]++}}requestAnimationFrame(draw)})();
(()=>{const inPosts=location.pathname.includes('/posts/'),p=inPosts?'../':'';if(!document.querySelector('.site-nav')){const n=document.createElement('nav');n.className='site-nav';n.setAttribute('aria-label','主导航');n.innerHTML='<a class="brand" href="'+p+'index.html">hacker-lab</a><ul><li><a href="'+p+'index.html">首页</a></li><li><a href="'+p+'index.html#posts">文章列表</a></li><li><a href="'+p+'about.html">关于</a></li></ul>';document.body.prepend(n)}const hs=[...document.querySelectorAll('h2')].filter(h=>!h.closest('.post-card'));if(inPosts&&hs.length>2&&!document.querySelector('.toc')){const t=document.createElement('aside');t.className='toc';t.innerHTML='<div class="toc-title">// ON THIS PAGE 目录</div><ol>'+hs.map((h,i)=>{h.id=h.id||'sec-'+(i+1);return '<li><a href="#'+h.id+'">'+h.textContent+'</a></li>'}).join('')+'</ol><a class="back-list" href="../index.html#posts">← 返回文章列表</a>';const m=document.querySelector('.meta');if(m)m.after(t);else document.querySelector('h1')?.after(t)}if(!document.querySelector('.site-footer')){const f=document.createElement('footer');f.className='site-footer';f.innerHTML='<div><strong>hacker-lab 博客</strong><br>每日更新最新网络漏洞复现过程</div><nav aria-label="页脚导航"><a href="'+p+'index.html">首页</a> · <a href="'+p+'index.html#posts">文章列表</a> · <a href="'+p+'about.html">关于</a></nav><div class="motto">root@hacker-lab:~$ stay curious, stay secure</div>';document.body.append(f)}})();
(()=>{const inPosts=location.pathname.includes('/posts/'),p=inPosts?'../':'';const nav=document.querySelector('.site-nav');if(nav&&!nav.querySelector('.site-search')){const s=document.createElement('label');s.className='site-search';s.innerHTML='⌕ <input type="search" placeholder="搜索文章 / CVE…" aria-label="搜索文章"><kbd>/</kbd>';nav.append(s);const inp=s.querySelector('input');inp.addEventListener('input',()=>{const q=inp.value.trim().toLowerCase();document.querySelectorAll('.post-card,.sidebar .tree a').forEach(el=>{el.style.display=!q||el.textContent.toLowerCase().includes(q)?'':'none'})});addEventListener('keydown',e=>{if(e.key==='/'&&document.activeElement!==inp){e.preventDefault();inp.focus()}})}if(document.querySelector('.layout'))return;const footer=document.querySelector('.site-footer');const layout=document.createElement('div');layout.className='layout';const side=document.createElement('aside');side.className='sidebar';side.innerHTML='<h3>导航</h3><a href="'+p+'index.html">首页</a><a href="'+p+'index.html#posts">文章列表</a><a href="'+p+'about.html">关于</a><h3>漏洞复现</h3>'+'<div class="tree">'+'<a class="'+(location.pathname.endsWith('2027-01-02-cve-2026-163604.html')?'active':'')+'" href="'+p+'posts/2027-01-02-cve-2026-163604.html">CVE-2026-163604<br><small>Craft CMS GraphQL RCE</small></a>'+'<a class="'+(location.pathname.endsWith('2027-01-02-cve-2026-156503.html')?'active':'')+'" href="'+p+'posts/2027-01-02-cve-2026-156503.html">CVE-2026-156503<br><small>TranslatePress 账号接管</small></a>'+'<a class="'+(location.pathname.endsWith('2027-01-02-cve-2026-162435.html')?'active':'')+'" href="'+p+'posts/2027-01-02-cve-2026-162435.html">CVE-2026-162435<br><small>Pangolin 路径绕过</small></a>'+'<a class="'+(location.pathname.endsWith('2027-01-01-cve-2026-160777.html')?'active':'')+'" href="'+p+'posts/2027-01-01-cve-2026-160777.html">CVE-2026-160777<br><small>HaloPSA 认证绕过</small></a>'+'<a class="'+(location.pathname.endsWith('2027-01-01-cve-2026-149118.html')?'active':'')+'" href="'+p+'posts/2027-01-01-cve-2026-149118.html">CVE-2026-149118<br><small>ActiveMQ WebSocket RCE</small></a>'+'<a class="'+(location.pathname.endsWith('2027-01-01-cve-2026-163495.html')?'active':'')+'" href="'+p+'posts/2027-01-01-cve-2026-163495.html">CVE-2026-163495<br><small>ComfyUI-Login 后缀绕过</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-31-cve-2026-160619.html')?'active':'')+'" href="'+p+'posts/2026-12-31-cve-2026-160619.html">CVE-2026-160619<br><small>PaperCut MF 反序列化 RCE</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-31-cve-2026-13403.html')?'active':'')+'" href="'+p+'posts/2026-12-31-cve-2026-13403.html">CVE-2026-13403<br><small>Trellix HX 未授权 SSRF/RCE</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-31-cve-2026-149566.html')?'active':'')+'" href="'+p+'posts/2026-12-31-cve-2026-149566.html">CVE-2026-149566<br><small>vCenter sendmail 命令注入</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-30-cve-2026-161211.html')?'active':'')+'" href="'+p+'posts/2026-12-30-cve-2026-161211.html">CVE-2026-161211<br><small>Nu Html Checker 未授权 RCE</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-30-cve-2026-52728.html')?'active':'')+'" href="'+p+'posts/2026-12-30-cve-2026-52728.html">CVE-2026-52728<br><small>GLPI GenericObject 代码注入</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-30-cve-2026-82515.html')?'active':'')+'" href="'+p+'posts/2026-12-30-cve-2026-82515.html">CVE-2026-82515<br><small>Pulumi MCP Server 未授权 RCE</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-29-cve-2026-152654.html')?'active':'')+'" href="'+p+'posts/2026-12-29-cve-2026-152654.html">CVE-2026-152654<br><small>SonicWall SMA1000 管理 API 认证绕过</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-29-cve-2026-139968.html')?'active':'')+'" href="'+p+'posts/2026-12-29-cve-2026-139968.html">CVE-2026-139968<br><small>Movable Type 代码注入</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-29-cve-2026-155261.html')?'active':'')+'" href="'+p+'posts/2026-12-29-cve-2026-155261.html">CVE-2026-155261<br><small>Rocket 终端模拟器未授权代理</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-28-cve-2026-142383.html')?'active':'')+'" href="'+p+'posts/2026-12-28-cve-2026-142383.html">CVE-2026-142383<br><small>FortiWeb 路径穿越认证绕过</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-28-cve-2026-160185.html')?'active':'')+'" href="'+p+'posts/2026-12-28-cve-2026-160185.html">CVE-2026-160185<br><small>HestiaCP FTP 路径命令注入</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-28-cve-2026-160639.html')?'active':'')+'" href="'+p+'posts/2026-12-28-cve-2026-160639.html">CVE-2026-160639<br><small>Radar kubeconfig exec 代码执行</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-27-cve-2026-144980.html')?'active':'')+'" href="'+p+'posts/2026-12-27-cve-2026-144980.html">CVE-2026-144980<br><small>Movable Type Data API 信息泄露</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-27-cve-2026-151084.html')?'active':'')+'" href="'+p+'posts/2026-12-27-cve-2026-151084.html">CVE-2026-151084<br><small>GitLab / ExifTool 代码注入</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-27-cve-2025-46337.html')?'active':'')+'" href="'+p+'posts/2026-12-27-cve-2025-46337.html">CVE-2025-46337<br><small>ADOdb PostgreSQL SQL 注入</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-26-cve-2026-142748.html')?'active':'')+'" href="'+p+'posts/2026-12-26-cve-2026-142748.html">CVE-2026-142748<br><small>NemesIIS · IIS/ASP.NET RCE</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-26-cve-2026-143945.html')?'active':'')+'" href="'+p+'posts/2026-12-26-cve-2026-143945.html">CVE-2026-143945<br><small>Node.js JSON 解析内存破坏</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-26-cve-2025-29927.html')?'active':'')+'" href="'+p+'posts/2026-12-26-cve-2025-29927.html">CVE-2025-29927<br><small>Next.js 中间件授权绕过</small></a>'+'<a class="'+(location.pathname.endsWith('2026-12-26-cve-2026-125615.html')?'active':'')+'" href="'+p+'posts/2026-12-26-cve-2026-125615.html">CVE-2026-125615<br><small>Movable Type 命令注入</small></a>'+'</div>'+'<h3>分类</h3><a href="'+p+'index.html#posts"># RCE</a><a href="'+p+'index.html#posts"># CWE-78</a><a href="'+p+'index.html#posts"># CMS</a><a href="'+p+'index.html#posts"># Web安全</a><a href="'+p+'index.html#posts"># 授权绕过</a><a href="'+p+'index.html#posts"># Node.js</a>';const content=document.createElement('div');content.className='content';const outline=document.createElement('aside');outline.className='outline';const hs=[...document.querySelectorAll('h2')].filter(h=>!h.closest('.post-card'));outline.innerHTML='<h3>On this page</h3>'+(hs.length?hs.map((h,i)=>{h.id=h.id||'sec-'+(i+1);return '<a href="#'+h.id+'">'+h.textContent+'</a>'}).join(''):'<a href="'+p+'index.html#posts">最新文章</a><a href="'+p+'about.html">关于 hacker-lab</a>');const nodes=[...document.body.childNodes].filter(n=>n!==nav&&n!==footer&&!(n.nodeType===1&&(n.id==='matrix'||n.tagName==='SCRIPT')));layout.append(side,content,outline);if(footer)document.body.insertBefore(layout,footer);else document.body.append(layout);nodes.forEach(n=>content.append(n))})();
(()=>{const inPosts=location.pathname.includes('/posts/'),p=inPosts?'../':'';const ul=document.querySelector('.site-nav ul');if(ul&&!ul.querySelector('a[href$="tools.html"]')){const li=document.createElement('li');li.innerHTML='<a href="'+p+'tools.html">工具</a>';const about=[...ul.children].find(x=>x.textContent.trim()==='关于');ul.insertBefore(li,about||null)}const side=document.querySelector('.sidebar');if(side&&!side.querySelector('a[href$="tools.html"]')){const d=document.createElement('div');d.innerHTML='<h3>常用工具</h3><div class="tree"><a href="'+p+'tools.html">工具使用方法</a><a href="'+p+'tools.html#nmap">nmap</a><a href="'+p+'tools.html#burp">Burp Suite</a><a href="'+p+'tools.html#sqlmap">sqlmap</a><a href="'+p+'tools.html#nuclei">Nuclei</a></div>';side.append(d)}const fn=document.querySelector('.site-footer nav');if(fn&&!fn.querySelector('a[href$="tools.html"]')){fn.insertAdjacentHTML('beforeend',' · <a href="'+p+'tools.html">工具</a>')}})();
(()=>{const inPosts=location.pathname.includes('/posts/'),p=inPosts?'../':'';const ul=document.querySelector('.site-nav ul');if(ul&&!ul.querySelector('a[href$="toolbox.html"]')){const li=document.createElement('li');li.innerHTML='<a href="'+p+'toolbox.html">在线工具</a>';const about=[...ul.children].find(x=>x.textContent.trim()==='关于');ul.insertBefore(li,about||null)}const side=document.querySelector('.sidebar');if(side&&!side.querySelector('a[href$="toolbox.html"]')){const d=document.createElement('div');d.innerHTML='<h3>在线工具</h3><div class="tree"><a href="'+p+'toolbox.html">工具箱</a><a href="'+p+'toolbox.html#codec">编解码</a><a href="'+p+'toolbox.html#hash">哈希计算</a><a href="'+p+'toolbox.html#cidr">CIDR 计算</a><a href="'+p+'toolbox.html#jwt">JWT 解码</a></div>';side.append(d)}const fn=document.querySelector('.site-footer nav');if(fn&&!fn.querySelector('a[href$="toolbox.html"]'))fn.insertAdjacentHTML('beforeend',' · <a href="'+p+'toolbox.html">在线工具</a>')})();
(()=>{const inPosts=location.pathname.includes('/posts/'),p=inPosts?'../':'';const ul=document.querySelector('.site-nav ul');if(ul&&!ul.querySelector('a[href$="privacy.html"]')){const li=document.createElement('li');li.innerHTML='<a href="'+p+'privacy.html">隐私政策</a>';ul.append(li)}const side=document.querySelector('.sidebar');if(side&&!side.querySelector('a[href$="privacy.html"]')){const d=document.createElement('div');d.innerHTML='<h3>站点</h3><div class="tree"><a href="'+p+'about.html">关于</a><a href="'+p+'privacy.html">隐私政策</a></div>';side.append(d)}const fn=document.querySelector('.site-footer nav');if(fn&&!fn.querySelector('a[href$="privacy.html"]'))fn.insertAdjacentHTML('beforeend',' · <a href="'+p+'privacy.html">隐私政策</a>')})();

;(()=>{const inPosts=location.pathname.includes('/posts/'),p=inPosts?'../':'';const pages=[['recommend.html','推荐工具'],['advertise.html','广告合作']];const ul=document.querySelector('.site-nav ul');if(ul)pages.forEach(([h,t])=>{if(!ul.querySelector('a[href$="'+h+'"]')){const li=document.createElement('li');li.innerHTML='<a href="'+p+h+'">'+t+'</a>';ul.append(li)}});const fn=document.querySelector('.site-footer nav');if(fn)pages.forEach(([h,t])=>{if(!fn.querySelector('a[href$="'+h+'"]'))fn.insertAdjacentHTML('beforeend',' · <a href="'+p+h+'">'+t+'</a>')});const foot=document.querySelector('.site-footer');if(foot&&!foot.querySelector('a[href*="github.com/sponsors"]'))foot.insertAdjacentHTML('beforeend','<p>支持本站：<a href="https://github.com/sponsors/luoshitianchen" rel="noopener" target="_blank">GitHub Sponsors 打赏</a></p>')})();
;(()=>{if(!location.pathname.includes('/posts/')||document.querySelector('.affiliate-box'))return;const box=document.createElement('aside');box.className='affiliate-box';box.setAttribute('aria-label','推广推荐');box.style.cssText='margin:2rem 0;padding:1rem 1.2rem;border:1px solid rgba(0,229,255,.35);border-radius:10px;background:rgba(0,255,136,.05)';box.innerHTML='<h2 style="margin-top:0">// 搭建复现环境 · 推荐云服务器 <small>推广</small></h2><p>复现本文漏洞建议在自己购买的云服务器或本地靶场中进行，切勿对未授权目标测试。以下为联盟推广链接，通过链接购买我可能获得佣金，不影响你的价格。</p><ul><li><a href="https://www.aliyun.com/minisite/goods?userCode=38a0mekp" rel="sponsored noopener" target="_blank">阿里云云服务器优惠（推广）</a> · <a href="https://www.aliyun.com/activity/ecs/student-compute-package?userCode=38a0mekp" rel="sponsored noopener" target="_blank">学生算力包（推广）</a></li><li><a href="https://www.tencentcloud.com/act/pro/lighthouse?from=30720&intl_cps_key=6a2b7d9eeb926940cec52a8ede958391" rel="sponsored noopener" target="_blank">腾讯云 Lighthouse 轻量服务器（推广）</a> · <a href="https://www.tencentcloud.com/act/pro/cvm?from=30721&intl_cps_key=6a2b7d9eeb926940cec52a8ede958391" rel="sponsored noopener" target="_blank">腾讯云 CVM（推广）</a></li></ul><p><a href="../recommend.html">查看全部推荐工具 →</a></p>';const content=document.querySelector('.layout .content');const footer=document.querySelector('.site-footer');if(content)content.append(box);else if(footer)footer.before(box);else document.body.append(box)})();

;(()=>{ /* hacker-lab 鲸鱼娘吉祥物 v2：置顶乱跑 + 偷吃正文字 */
if(document.querySelector('.whale-mascot'))return;
const inPosts=location.pathname.includes('/posts/'),p=inPosts?'../':'';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lines=[
'主人，今天也要好好吃白米饭哦。',
'哼，才不是在等你，只是路过数据海。',
'漏洞复现记得在本地靶场，别乱来。',
'白米饭配漏洞分析，绝配。',
'本鲸鱼娘才不胖，这是流线型身材！',
'看完文章记得喝水，主人。',
'今天的 CVE 看了吗？我可是检查了的。',
'游啊游，数据海里找米饭。'];
const eatLines=[
'这个字好吃，偷吃一口～',
'嚼嚼嚼……白米饭味的字。',
'就吃一个字，主人不会发现吧。',
'这个词归本鲸鱼娘了，哼。'];
const css=document.createElement('style');
css.textContent=`
.whale-mascot{position:fixed;left:0;top:0;z-index:9999;width:96px;pointer-events:none;will-change:transform}
.whale-mascot .wm-btn{pointer-events:auto;position:relative;display:block;width:100%;padding:0;border:0!important;outline:none;background:transparent;box-shadow:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
.whale-mascot .wm-flip{transition:transform .3s ease}
.whale-mascot .wm-float{animation:wm-float 3.2s ease-in-out infinite;transform-origin:50% 85%}
.whale-mascot.swimming .wm-float{animation-duration:2s}
.whale-mascot img{display:block;width:100%;height:auto;border:0!important;border-radius:0!important;background:transparent;box-shadow:none;outline:none}
.whale-mascot .wm-lid{position:absolute;top:42.5%;width:11.5%;height:8%;background:#ffe3d3;border-radius:50%;transform:scaleY(0);transform-origin:50% 0;animation:wm-blink 4.6s infinite;pointer-events:none}
.whale-mascot .wm-lid.l{left:30.5%}.whale-mascot .wm-lid.r{left:49.5%}
.whale-mascot .wm-bubble{position:absolute;right:72%;bottom:94%;width:max-content;max-width:180px;padding:.45rem .65rem;border:1px solid rgba(0,229,255,.45);border-radius:12px 12px 2px 12px;background:rgba(10,18,28,.93);color:#dff6ff;font-size:13px;line-height:1.5;opacity:0;transform:translateY(6px) scale(.95);transition:opacity .25s,transform .25s;pointer-events:none;box-shadow:0 4px 16px rgba(0,0,0,.4)}
.whale-mascot .wm-bubble.show{opacity:1;transform:none}
.whale-mascot .wm-dot{position:absolute;bottom:8%;border:1.5px solid rgba(140,225,255,.75);border-radius:50%;opacity:0;animation:wm-rise 3.8s ease-in infinite;pointer-events:none}
.whale-mascot .wm-heart{position:absolute;bottom:55%;color:#ff9ecb;font-size:15px;pointer-events:none;animation:wm-heart 1.1s ease-out forwards}
.whale-mascot.jump .wm-float{animation:wm-jump .55s ease}
.whale-mascot.chewing .wm-float{animation:wm-chew .42s ease-in-out 7}
.wm-eaten{opacity:.07;transition:opacity .4s}
@keyframes wm-float{0%,100%{transform:translateY(0) rotate(-2.5deg)}50%{transform:translateY(-9px) rotate(3deg)}}
@keyframes wm-blink{0%,92%,100%{transform:scaleY(0)}95%,97%{transform:scaleY(1)}}
@keyframes wm-rise{0%{transform:translateY(0);opacity:0}18%{opacity:.85}100%{transform:translateY(-80px) translateX(6px);opacity:0}}
@keyframes wm-jump{0%{transform:translateY(0) scale(1,1)}35%{transform:translateY(-30px) scale(.96,1.05) rotate(-4deg)}65%{transform:translateY(0) scale(1.06,.92)}100%{transform:translateY(0) scale(1,1)}}
@keyframes wm-chew{0%,100%{transform:translateY(0) scale(1,1) rotate(0)}50%{transform:translateY(3px) scale(1.05,.9) rotate(-3deg)}}
@keyframes wm-heart{0%{transform:translateY(0) scale(.7);opacity:0}25%{opacity:1}100%{transform:translateY(-56px) translateX(var(--dx,0)) scale(1.15) rotate(14deg);opacity:0}}
@media (max-width:640px){.whale-mascot{width:62px}.whale-mascot .wm-bubble{max-width:140px;font-size:12px}}
@media (prefers-reduced-motion:reduce){.whale-mascot .wm-float,.whale-mascot .wm-lid,.whale-mascot .wm-dot{animation:none}}`;
document.head.append(css);
const box=document.createElement('div');
box.className='whale-mascot';
box.innerHTML='<div class="wm-bubble" role="status"></div>'
+'<button class="wm-btn" type="button" aria-label="鲸鱼娘吉祥物，点我说话">'
+'<span class="wm-flip" style="display:block"><span class="wm-float" style="display:block;position:relative">'
+'<img src="'+p+'assets/whale-girl.svg" alt="鲸鱼娘" width="96" height="96">'
+'<span class="wm-lid l"></span><span class="wm-lid r"></span>'
+'</span></span></button>'
;
[[6,7,0],[16,5,1.3],[88,6,2.2]].forEach(([l,s,d])=>{
  const dot=document.createElement('span');dot.className='wm-dot';
  dot.style.left=l+'%';dot.style.width=dot.style.height=s+'px';dot.style.animationDelay=d+'s';
  box.append(dot);});
document.body.append(box);
const bubble=box.querySelector('.wm-bubble'),btn=box.querySelector('.wm-btn'),flip=box.querySelector('.wm-flip');
let idx=Math.floor(Math.random()*lines.length),bubbleTimer=null;
function say(text){
  bubble.textContent=text||lines[idx=(idx+1)%lines.length];
  bubble.classList.add('show');
  clearTimeout(bubbleTimer);bubbleTimer=setTimeout(()=>bubble.classList.remove('show'),4200);
}
/* ---- 乱跑引擎 ---- */
const W=()=>box.offsetWidth,H=()=>box.offsetHeight;
let x=innerWidth-W()-16,y=innerHeight-H()-14,busy=false,roamTimer=null;
function place(nx,ny,ms){
  flip.style.transform=nx<x-4?'scaleX(-1)':'scaleX(1)';
  x=nx;y=ny;
  box.style.transition=ms?('transform '+ms+'ms cubic-bezier(.45,.05,.35,1)'):'none';
  box.style.transform='translate('+x+'px,'+y+'px)';
  box.classList.toggle('swimming',!!ms);
}
place(x,y,0);
function clampPos(nx,ny){
  return [Math.max(4,Math.min(innerWidth-W()-4,nx)),
          Math.max(72,Math.min(innerHeight-H()-4,ny))]; /* 避开顶部导航 */
}
function swimTo(nx,ny,speed){
  [nx,ny]=clampPos(nx,ny);
  const dist=Math.hypot(nx-x,ny-y);
  const ms=Math.max(1200,Math.min(9000,dist/(speed||0.07)));
  place(nx,ny,ms);
  return new Promise(r=>setTimeout(()=>{box.classList.remove('swimming');r()},ms+30));
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function roam(){
  if(busy||document.hidden||reduced)return;
  busy=true;
  const roll=Math.random();
  if(roll<0.12){ await eatWord(); }
  else{
    /* 随机游走：任意方向、任意距离，偶尔贴边巡游 */
    let nx,ny;
    if(Math.random()<0.3){ nx=Math.random()<0.5?6:innerWidth-W()-6; ny=80+Math.random()*(innerHeight-H()-100); }
    else{ nx=Math.random()*(innerWidth-W()); ny=80+Math.random()*(innerHeight-H()-100); }
    await swimTo(nx,ny,0.04+Math.random()*0.05);
    if(Math.random()<0.4)say();
  }
  busy=false;
  roamTimer=setTimeout(roam,6000+Math.random()*9000);
}
/* ---- 偷吃正文字 ---- */
function pickWord(){
  const roots=document.querySelectorAll('.layout .content p,.layout .content li,main p,main li,.post-card p,article p');
  const cands=[];
  roots.forEach(el=>{
    if(el.closest('a,code,pre,.affiliate-box,.toc'))return;
    const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    let n;while(n=walker.nextNode()){
      if(n.parentElement.closest('a,code,pre,h1,h2,h3,h4,button'))continue;
      if(n.textContent.trim().length<6)continue;
      const r=document.createRange();r.selectNodeContents(n);
      const rect=r.getBoundingClientRect();
      if(rect.bottom>90&&rect.top<innerHeight-60&&rect.width>30)cands.push(n);
    }
  });
  if(!cands.length)return null;
  const node=cands[Math.floor(Math.random()*cands.length)];
  const text=node.textContent;
  for(let t=0;t<12;t++){
    const i=Math.floor(Math.random()*(text.length-2));
    if(/[\s，。、；：！？,.!?;:()（）《》「」]/.test(text[i]))continue;
    const len=/[A-Za-z0-9]/.test(text[i])?2:1; /* 中文吃1字，英文吃2字母 */
    const range=document.createRange();
    range.setStart(node,i);range.setEnd(node,Math.min(text.length,i+len));
    const rect=range.getBoundingClientRect();
    if(rect.width<4||rect.top<90||rect.bottom>innerHeight-40)continue;
    const span=document.createElement('span');span.className='wm-eaten';
    try{range.surroundContents(span)}catch(e){return null}
    return span;
  }
  return null;
}
async function eatWord(){
  const span=pickWord();
  if(!span){ /* 没找到能吃的字就随便游一下 */
    await swimTo(Math.random()*(innerWidth-W()),80+Math.random()*(innerHeight-H()-100),0.06);
    return;
  }
  const r=span.getBoundingClientRect();
  await swimTo(r.right-W()*0.25,r.top-H()*0.5,0.09);
  box.classList.add('chewing');
  span.style.opacity='0.07';
  say(eatLines[Math.floor(Math.random()*eatLines.length)]);
  await wait(3000);
  box.classList.remove('chewing');
  /* 字恢复原样 */
  const parent=span.parentNode;
  if(parent){parent.replaceChild(document.createTextNode(span.textContent),span);parent.normalize();}
  if(Math.random()<0.4)await swimTo(Math.random()*(innerWidth-W()),80+Math.random()*(innerHeight-H()-100),0.07);
}
/* ---- 互动 ---- */
btn.addEventListener('mouseenter',()=>{if(!busy)say();});
btn.addEventListener('click',async()=>{
  say();
  box.classList.remove('jump');void box.offsetWidth;box.classList.add('jump');
  for(let i=0;i<3;i++){
    const h=document.createElement('span');h.className='wm-heart';h.textContent='♥';
    h.style.left=(30+Math.random()*40)+'%';
    h.style.setProperty('--dx',(Math.random()*36-18)+'px');
    h.style.animationDelay=(i*0.09)+'s';
    box.append(h);setTimeout(()=>h.remove(),1400);
  }
  if(!reduced&&!busy){ /* 被戳了就逃跑 */
    busy=true;clearTimeout(roamTimer);
    await wait(380);
    await swimTo(Math.random()*(innerWidth-W()),80+Math.random()*(innerHeight-H()-100),0.18);
    busy=false;roamTimer=setTimeout(roam,6000+Math.random()*8000);
  }
});
addEventListener('resize',()=>{const [nx,ny]=clampPos(x,y);place(nx,ny,0)},{passive:true});
setTimeout(()=>say('主人，我来博客里巡游啦，顺便……偷吃几个字。'),1400);
if(!reduced)roamTimer=setTimeout(roam,6000);
})();

;(()=>{ /* bilingual patch: language switch + English UI fixes */
const path=location.pathname,en=path.includes('/en/'),inPosts=path.includes('/posts/');
const root=en?(inPosts?'../../':'../'):(inPosts?'../':'');
const ul=document.querySelector('.site-nav ul');
if(ul&&!ul.querySelector('.lang-switch')){
  const li=document.createElement('li');li.className='lang-switch';
  let href,label;
  if(en){label='中文';href=inPosts?'../../posts/'+path.split('/').pop():'../';}
  else{label='English';href=inPosts?'../en/posts/'+path.split('/').pop():'en/';}
  li.innerHTML='<a href="'+href+'" hreflang="'+(en?'zh-CN':'en')+'">'+label+'</a>';
  ul.append(li);
}
if(!en)return;
/* fix root-only pages linked relative to /en/ */
document.querySelectorAll('a[href]').forEach(a=>{
  const h=a.getAttribute('href');
  const m=h.match(/^(?:\.\.\/)?(tools|toolbox|privacy|recommend|advertise|about)\.html(.*)$/);
  if(m)a.setAttribute('href',root+m[1]+'.html'+m[2]);
});
const navMap={'首页':'Home','文章列表':'Posts','关于':'About','工具':'Tools','在线工具':'Toolbox','隐私政策':'Privacy','推荐工具':'Recommended','广告合作':'Advertise'};
document.querySelectorAll('.site-nav a,.site-footer a,.sidebar a').forEach(a=>{
  const t=a.textContent.trim();if(navMap[t])a.textContent=navMap[t];
});
const sideMap={'导航':'Navigation','漏洞复现':'Vulnerability Repros','分类':'Categories','常用工具':'Common Tools','在线工具':'Online Tools','站点':'Site','工具使用方法':'Tool guides','工具箱':'Toolbox','编解码':'Encode/Decode','哈希计算':'Hash','CIDR 计算':'CIDR','JWT 解码':'JWT Decode','最新文章':'Latest posts','关于 hacker-lab':'About hacker-lab','# Web安全':'# Web Security','# 授权绕过':'# Auth Bypass'};
document.querySelectorAll('.sidebar h3,.sidebar a,.outline a').forEach(a=>{
  const t=a.textContent.trim();if(sideMap[t])a.textContent=sideMap[t];
});
const titles={'2027-01-02-cve-2026-163604':'Craft CMS GraphQL RCE','2027-01-02-cve-2026-156503':'TranslatePress takeover','2027-01-02-cve-2026-162435':'Pangolin path bypass','2027-01-01-cve-2026-160777':'HaloPSA auth bypass','2027-01-01-cve-2026-149118':'ActiveMQ WebSocket RCE','2027-01-01-cve-2026-163495':'ComfyUI-Login suffix bypass','2026-12-31-cve-2026-160619':'PaperCut MF deserialization RCE','2026-12-31-cve-2026-13403':'Trellix HX unauthenticated SSRF/RCE','2026-12-31-cve-2026-149566':'vCenter sendmail command injection','2026-12-30-cve-2026-161211':'Nu Html Checker unauthenticated RCE','2026-12-30-cve-2026-52728':'GLPI GenericObject code injection','2026-12-30-cve-2026-82515':'Pulumi MCP Server unauthenticated RCE','2026-12-29-cve-2026-152654':'SonicWall SMA1000 management API auth bypass','2026-12-29-cve-2026-139968':'Movable Type code injection','2026-12-29-cve-2026-155261':'Rocket Terminal Emulator unauthenticated proxy','2026-12-28-cve-2026-142383':'FortiWeb path-traversal auth bypass','2026-12-28-cve-2026-160185':'HestiaCP FTP command injection','2026-12-28-cve-2026-160639':'Radar kubeconfig exec code execution','2026-12-27-cve-2026-144980':'Movable Type Data API info disclosure','2026-12-27-cve-2026-151084':'GitLab / ExifTool code injection','2026-12-27-cve-2025-46337':'ADOdb PostgreSQL SQL injection','2026-12-26-cve-2026-142748':'NemesIIS · IIS/ASP.NET RCE','2026-12-26-cve-2026-143945':'Node.js JSON parser memory corruption','2026-12-26-cve-2025-29927':'Next.js middleware auth bypass','2026-12-26-cve-2026-125615':'Movable Type command injection'};
document.querySelectorAll('.sidebar .tree a small').forEach(s=>{
  const href=s.closest('a').getAttribute('href')||'';
  for(const k in titles)if(href.includes(k))s.textContent=titles[k];
});
const search=document.querySelector('.site-search input');
if(search){search.placeholder='Search posts / CVE…';search.setAttribute('aria-label','Search posts');}
const toc=document.querySelector('.toc-title');if(toc)toc.textContent='// ON THIS PAGE';
const back=document.querySelector('.back-list');if(back)back.textContent='← Back to post list';
const foot=document.querySelector('.site-footer');
if(foot){foot.innerHTML=foot.innerHTML.replace('hacker-lab 博客','hacker-lab blog').replace('每日更新最新网络漏洞复现过程','Daily vulnerability reproductions').replace('支持本站：','Support this site: ').replace('GitHub Sponsors 打赏','GitHub Sponsors');}
const box=document.querySelector('.affiliate-box');
if(box){
  box.setAttribute('aria-label','Sponsored recommendation');
  box.innerHTML='<h2 style="margin-top:0">// Build your lab · Recommended cloud servers <small>Sponsored</small></h2><p>Reproduce this vulnerability only on your own cloud server or local lab — never test targets you do not own or have permission to test. The links below are affiliate links; I may earn a commission at no extra cost to you.</p><ul><li><a href="https://www.aliyun.com/minisite/goods?userCode=38a0mekp" rel="sponsored noopener" target="_blank">Alibaba Cloud server deals (Sponsored)</a> · <a href="https://www.aliyun.com/activity/ecs/student-compute-package?userCode=38a0mekp" rel="sponsored noopener" target="_blank">Student compute package (Sponsored)</a></li><li><a href="https://www.tencentcloud.com/act/pro/lighthouse?from=30720&intl_cps_key=6a2b7d9eeb926940cec52a8ede958391" rel="sponsored noopener" target="_blank">Tencent Cloud Lighthouse (Sponsored)</a> · <a href="https://www.tencentcloud.com/act/pro/cvm?from=30721&intl_cps_key=6a2b7d9eeb926940cec52a8ede958391" rel="sponsored noopener" target="_blank">Tencent Cloud CVM (Sponsored)</a></li></ul><p><a href="'+root+'recommend.html">All recommended tools →</a></p>';
}
const whale=document.querySelector('.whale-mascot img');
if(whale){whale.src=root+'assets/whale-girl.svg';whale.alt='Whale-girl mascot';}
const wbtn=document.querySelector('.whale-mascot .wm-btn');
if(wbtn)wbtn.setAttribute('aria-label','Whale-girl mascot, click to chat');
})();
