(() => {
  const SITE = 'https://issuuta.github.io/', GH = 'https://github.com/issuuta/';
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const file = (a, k) => `${GH}${a.repo}/releases/download/${a.tag}/${a[k]}`;
  const mac = /Mac/.test(navigator.platform) && navigator.maxTouchPoints < 2;
  const phone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
  document.documentElement.classList.add(phone ? 'is-phone' : 'is-desk');

  const btn = (cls, href, label, extra = '') => `<a class="btn ${cls}" href="${esc(href)}" ${extra}><span>${label}</span></a>`;
  const short = id => 'https://www.youtube.com/shorts/' + id;
  const videos = l => !l.length ? '' : `<div class="vids"><h3>소식과 쇼츠</h3><ul>${l.map(([id, kind, t, more]) =>
    `<li><a href="${esc(short(id))}"><b><i>${esc(kind)}</i></b><span>${esc(t)}</span></a>${more ? `<p>${esc(more)}</p>` : ''}</li>`).join('')}</ul></div>`;
  const ask = k => `<section class="ask" id="${k.id}">
      <h3>${esc(k.title)}</h3><p>${esc(k.text)}</p>
      <details><summary>테스트 순서</summary><ol>${k.steps.map(n => `<li>${esc(n)}</li>`).join('')}</ol></details>
    </section>`;
  function card(a, i, list) {
    const win = btn(mac && a.mac ? '' : 'main', file(a, 'win'), '윈도우용 받기', `data-app="${a.id}" data-os="win"`);
    const mc = a.mac ? btn(mac ? 'main' : '', file(a, 'mac'), '맥용 베타 받기', `data-app="${a.id}" data-os="mac"`) : '';
    return `<article class="app${a.side === 'right' ? ' flip' : ''}" id="${a.id}" style="--tone:${a.tone}">
      <div class="pic"><img src="${a.img}" alt="" width="1280" height="${a.h}"${i ? ' loading="lazy"' : ''}></div>
      <div class="txt">
        ${i === 0 && list.length > 1 ? '<p class="new"><span>새로 나왔습니다</span></p>' : ''}
        <div class="head"><img class="logo" src="${a.logo}" alt="${esc(a.name)} 로고" width="192" height="192"><h2>${esc(a.name)}</h2></div>
        ${a.was ? `<p class="was">${esc(a.was)}</p>` : ''}
        <p class="what">${esc(a.what)}</p>
        <p class="ver">지금 받는 버전 <b data-ver="${a.id}">${esc(a.tag.slice(1))}</b></p>
        <p class="need">필요한 것: ${esc(a.need).replace('M-VAVE SMC-Mixer', '<span class="nb">M-VAVE</span> <span class="nb">SMC-Mixer</span>')}</p>
        <p class="warn">${esc(a.warn)}</p>
        <div class="go">
          <div class="phone"><button class="btn main" type="button" data-send="${a.id}"><span>PC로 주소 보내기</span></button></div>
          <div class="desk">${mac ? mc + win : win + mc}</div>
        </div>
        ${videos(a.videos)}
        <details>
          <summary>앱 화면과 알아 둘 점</summary>
          <img src="${a.screen}" alt="${esc(a.screenAlt)}" width="1200" height="${a.sh}" loading="lazy">
          <ul>${a.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>
          <p>처음 열 때 경고가 뜹니다. 여는 방법은 <a href="${GH + a.repo}">깃허브 설명서</a>에 그림으로 있습니다.</p>
        </details>
        ${a.ask ? ask(a.ask) : ''}
      </div>
    </article>`;
  }

  let timer;
  function render(now = Date.now()) {
    const t = a => Date.parse(a.open);
    const open = window.APPS.filter(a => t(a) <= now), next = window.APPS.filter(a => t(a) > now).sort((a, b) => t(a) - t(b))[0];
    $('apps').innerHTML = open.map(card).join('');
    $('jump').innerHTML = open.map(a => `<a href="#${a.id}" style="--tone:${a.tone}"><img src="${a.logo}" alt="" width="192" height="192"><span>${esc(a.name)}</span></a>`).join('');
    $('jump').hidden = open.length < 2;
    $('next').hidden = !next;
    if (next) {
      $('nextName').textContent = open.length ? '다음 앱' : '첫 번째 앱';
      const when = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', month: 'long', day: 'numeric', weekday: 'long', hour: 'numeric', minute: '2-digit' }).format(t(next)).replace(/:00$/, '시');
      $('nextWhen').textContent = `${when}에 여기에 연결됩니다.`;
      clearTimeout(timer);
      if (t(next) - now < 864e5) timer = setTimeout(() => render(), t(next) - now + 500);
    }
    if (!phone) [...new Set(open.map(a => a.repo))].forEach(latest);
    const target = open.some(a => '#' + a.id === location.hash || (a.ask && '#' + a.ask.id === location.hash)) && document.querySelector(location.hash);
    if (target) target.scrollIntoView();
  }

  // 깃허브에 더 새 버전이 있으면 받기 버튼을 그 파일로 바꿉니다. 실패하면 apps.js에 적힌 버전 그대로입니다.
  const seen = {};
  async function latest(repo) {
    try {
      const r = await (seen[repo] ||= fetch(`https://api.github.com/repos/issuuta/${repo}/releases/latest`).then(x => x.ok ? x.json() : Promise.reject()));
      for (const a of window.APPS.filter(x => x.repo === repo)) for (const os of ['win', 'mac']) if (a[os]) {
        const re = new RegExp('^' + a[os].replace(/\.(?!\d)/g, '\\.').replace(/v\d[\d.]*\d/, 'v[\\d.]*\\d') + '$');
        const hit = r.assets.find(x => re.test(x.name)), el = document.querySelector(`[data-app="${a.id}"][data-os="${os}"]`);
        if (hit && el && hit.browser_download_url.startsWith(GH)) {
          el.href = hit.browser_download_url;
          if (os === 'win') document.querySelector(`[data-ver="${a.id}"]`).textContent = hit.name.match(/v(\d[\d.]*\d)/)[1];
        }
      }
    } catch { /* 적힌 버전 유지 */ }
  }

  let off;
  function toast(s) { const e = $('toast'); e.textContent = s; e.classList.add('on'); clearTimeout(off); off = setTimeout(() => e.classList.remove('on'), 4500); }
  document.addEventListener('click', async ev => {
    const b = ev.target.closest('[data-send]'); if (!b) return;
    const a = window.APPS.find(x => x.id === b.dataset.send), url = SITE + '#' + a.id;
    if (navigator.share) try { await navigator.share({ title: a.name, text: `${a.name} 받는 곳`, url }); return; } catch (e) { if (e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(url); toast('주소를 복사했습니다. 나에게 보내는 메시지에 붙여 넣고 PC에서 열어 주시기 바랍니다.'); }
    catch { toast(`PC 주소창에 ${url.replace('https://', '')} 를 입력해 주시기 바랍니다.`); }
  });

  window.renderApps = render;
  render();
})();
