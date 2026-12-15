const TOTAL = 41;
const AW = 1280, AH = 800, SK = 1350 / 1280, ROWH = 58, ROW0 = 284;

const SRC = { daangn: ['lg-daangn', '당근'], naver: ['lg-naver', '네이버'], meta: ['lg-meta', '메타'], google: ['lg-google', '구글'], web: ['lg-web', '홈페이지'] };
const BASE = [
  { id: 'i0', t: '오늘 09:58', s: 'google', br: '브랜드 B', nm: '최○○', ph: '5119', rg: '대전 유성구', st: '신규', mg: '', l1: '최초 문의', l2: '상담 전', al: 1 },
  { id: 'i1', t: '오늘 09:31', s: 'meta', br: '브랜드 C', nm: '이○○', ph: '2373', rg: '경기 수원시', st: '상담중', mg: '담당자 A', l1: '창업 비용 문의 · 자료 송부', l2: '오늘 09:52 · 담당자 A' },
  { id: 'i2', t: '어제 18:02', s: 'naver', br: '브랜드 A', nm: '정○○', ph: '6492', rg: '인천 남동구', st: '미팅 예정', mg: '담당자 B', l1: '매장 위치 상담 · 금요일 미팅', l2: '어제 18:40 · 담당자 B' },
  { id: 'i3', t: '11/26 14:10', s: 'daangn', br: '브랜드 A', nm: '박○○', ph: '3746', rg: '부산 해운대구', st: '보류', mg: '담당자 C', l1: '가족과 상의 후 연락 주기로', l2: '11/26 15:02 · 담당자 C' },
  { id: 'i4', t: '11/25 11:40', s: 'web', br: '브랜드 D', nm: '강○○', ph: '7865', rg: '대구 수성구', st: '계약', mg: '담당자 A', l1: '계약서 발송 완료', l2: '11/28 10:15 · 담당자 A' },
  { id: 'i5', t: '11/25 09:12', s: 'google', br: '브랜드 B', nm: '조○○', ph: '9238', rg: '광주 서구', st: '상담중', mg: '담당자 B', l1: '2차 통화 · 견적 요청', l2: '11/27 16:30 · 담당자 B' },
  { id: 'i6', t: '11/24 17:30', s: 'naver', br: '브랜드 C', nm: '오○○', ph: '1275', rg: '서울 송파구', st: '상담중', mg: '담당자 C', l1: '오픈 일정 문의', l2: '11/25 11:20 · 담당자 C' },
  { id: 'i7', t: '11/24 13:05', s: 'meta', br: '브랜드 A', nm: '서○○', ph: '9031', rg: '경기 화성시', st: '보류', mg: '담당자 A', l1: '다음 달 재연락', l2: '11/24 14:00 · 담당자 A' },
  { id: 'i8', t: '11/23 16:44', s: 'daangn', br: '브랜드 B', nm: '문○○', ph: '6210', rg: '울산 남구', st: '상담중', mg: '담당자 B', l1: '상권 분석 자료 요청', l2: '11/24 10:05 · 담당자 B' },
];
const NEW = [
  { id: 'n0', t: '오늘 10:05', s: 'naver', br: '브랜드 A', nm: '서○○', ph: '4821', rg: '서울 마포구', st: '신규', mg: '', l1: '최초 문의', l2: '상담 전', al: 1 },
  { id: 'n1', t: '오늘 10:12', s: 'meta', br: '브랜드 C', nm: '한○○', ph: '8802', rg: '경기 성남시', st: '신규', mg: '', l1: '최초 문의', l2: '상담 전', al: 1 },
  { id: 'n2', t: '오늘 10:20', s: 'google', br: '브랜드 B', nm: '윤○○', ph: '1590', rg: '충북 청주시', st: '신규', mg: '', l1: '최초 문의', l2: '상담 전', al: 1 },
  { id: 'n3', t: '오늘 10:31', s: 'daangn', br: '브랜드 A', nm: '박○○', ph: '3746', rg: '부산 해운대구', st: '신규', mg: '', l1: '최초 문의', l2: '상담 전', dup: 1 },
];
const MENU = [
  ['업체 관리', '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"/>'],
  ['고객 DB', '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.5 3.6 5.2"/>'],
  ['DB 사랑방', '<path d="M12 20s-8-4.6-8-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8C20 15.4 12 20 12 20z"/>'],
  ['미팅 캘린더', '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'],
  ['브랜드 자료실', '<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>'],
  ['성과 현황', '<path d="M4 20v-6M9 20V9M14 20v-7M19 20V5"/>'],
  ['공지사항', '<path d="M4 10v4l11 5V5zM15 9a3 3 0 0 1 0 6M7 15l1 5"/>', 8],
  ['휴지통', '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'],
];
const NOTI = [
  ['lg-daangn', '[당근] 새 문의가 도착했습니다', '당근 알림 · 방금', 110, 96, -3, 1],
  ['lg-naver', '[네이버 폼] 상담 신청이 도착했습니다', '네이버 메일 · 1분 전', 1330, 84, 2, 1],
  ['lg-google', 'Google Ads · 리드 양식 응답 5건', 'CSV 다운로드 필요', 96, 900, 3, 1],
  ['lg-meta', '메타 리드 광고 · 잠재고객 3건', 'Meta 광고 관리자 · 방금', 1390, 906, -2, 1],
  ['lg-web', '홈페이지 · 새 상담 신청', '홈페이지 문의 · 2분 전', 725, 52, 1.5, .82],
  ['lg-daangn', '[당근] 새 문의가 도착했습니다 (2)', '당근 알림 · 방금', 745, 940, -1.5, 1],
  ['lg-naver', '[네이버 폼] 새 문의가 접수되었습니다', '네이버 메일 · 방금', 20, 470, 4, .82],
  ['lg-meta', '메타 · 잠재고객 1건 추가', 'Meta 광고 관리자 · 방금', 1500, 560, -3, .82],
  ['lg-google', 'Google Ads · 새 리드 2건', 'CSV 다운로드 필요', 400, 236, -2, .82],
  ['lg-daangn', '[당근] 새 문의가 도착했습니다 (3)', '당근 알림 · 방금', 1070, 224, 2.5, .82],
  ['lg-web', '홈페이지 · 창업 상담 신청', '홈페이지 문의 · 방금', 330, 768, 2, .82],
  ['lg-naver', '[네이버 폼] 상담 신청이 도착했습니다 (4)', '네이버 메일 · 방금', 1090, 770, -2.5, .82],
];
const BIG = { 1: ['들어온 문의는', '자동으로 한 목록에'], 2: ['중복번호·재문의는', '알아서 체크'], 3: ['담당자·진행상태는', '클릭 한 번'], 6: ['성과와 놓친 고객도', '숫자로 한눈에'] };
const DEVX = 285, DEVY = 196;
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const rowEl = {};
function rowHTML(d) {
  const [lg, sn] = SRC[d.s];
  const tags = d.dup ? '<i class="tag tag--dup" id="tDup">중복번호</i><i class="tag tag--re" id="tRe">재문의</i>' : d.al ? '<em class="al">새 알림</em>' : '';
  return `<div class="fresh"></div>
    <div class="c1"><time>${d.t}</time><span class="srcb"><svg class="lg"><use href="#${lg}"/></svg>${sn}</span></div>
    <div class="c2">${d.br}</div>
    <div class="c3"><b class="nm">${d.nm}</b>${tags}</div>
    <div class="c4"><span class="ph2">010-****-${d.ph}</span></div>
    <div class="c5">${d.rg}</div>
    <div class="c6"><span class="sel st" data-v="${d.st}">${d.st}</span></div>
    <div class="c7"><span class="sel mg${d.mg ? ' on' : ''}">${d.mg || '미배정'}</span></div>
    <div class="c8"><b>${d.l1}</b><small>${d.l2}</small></div>`;
}

function buildDOM() {
  q('#noti').innerHTML = NOTI.map(([lg, b, s, x, y, r, d], i) =>
    `<div class="noti${d < 1 ? ' bk' : ''}" id="nt${i}" style="left:${x}px;top:${y}px;transform:rotate(${r}deg) scale(${d});opacity:${d < 1 ? .78 : 1}"><svg class="lg"><use href="#${lg}"/></svg><div><b>${b}</b><small>${s}</small></div></div>`).join('');
  q('#parts').innerHTML = '<i class="pt"></i>'.repeat(18);

  q('#menu').innerHTML = MENU.map(([n, p, bd], i) =>
    `<div class="mi" id="mi${i}"><svg class="ico" viewBox="0 0 24 24">${p}</svg>${n}${bd ? `<span class="bd">${bd}</span>` : ''}</div>`).join('');

  const rows = q('#rows');
  [...NEW, ...BASE].forEach(d => {
    const el = document.createElement('div');
    el.className = 'rw';
    el.id = 'r_' + d.id;
    el.innerHTML = rowHTML(d);
    rows.appendChild(el);
    rowEl[d.id] = el;
  });

  const az = q('#azoom');
  const dd = (id, x, y, items) => az.insertAdjacentHTML('beforeend',
    `<div class="dd" id="${id}" style="left:${x}px;top:${y}px"><div class="hv"></div>${items.map((s, i) => `<span${i ? '' : ' class="cur"'}>${s}</span>`).join('')}</div>`);
  dd('dd1', 806, 338, ['신규', '상담중', '미팅 예정', '계약', '보류']);
  dd('dd2', 934, 338, ['미배정', '담당자 A', '담당자 B', '담당자 C']);

  const EV = { 1: [['10:00', '김○○']], 2: [['11:00', '이○○']], 4: [['13:30', '정○○', 1]], 7: [['15:30', '한○○']], 9: [['12:00', '조○○']], 10: [['16:00', '오○○', 1]],
    11: [['14:30', '강○○']], 14: [['10:30', '최○○'], ['13:00', '윤○○']], 15: [['11:00', '서○○'], ['15:00', '정○○', 1]], 16: [['10:00', '이○○']], 18: [['11:00', '조○○']], 21: [['14:00', '한○○']], 22: [['10:00', '강○○', 1]] };
  let h = '일월화수목금토'.split('').map(d => `<div class="wd">${d}</div>`).join('');
  for (let i = 0; i < 35; i++) {
    const day = i - 1;
    const ok = day >= 1 && day <= 31;
    h += `<div class="dy${day === 15 ? ' td' : ''}" ${ok ? `id="dy${day}"` : ''}>${ok ? `<u>${day}</u>` : ''}${(EV[day] || []).map(([t, n, m]) => `<div class="ev${m ? ' mt' : ''}">${t} ${n}</div>`).join('')}${day === 17 ? '<i class="ring" id="ring17"></i>' : ''}</div>`;
  }
  q('#cal').innerHTML = h;

  const BARS = [['신규', 34, '#5b5fe0'], ['상담중', 32, '#3b82f6'], ['미팅 예정', 22, '#8b5cf6'], ['재통', 6, '#a78bfa'], ['계약', 14, '#16a34a'], ['보류', 12, '#94a3b8'], ['종료', 8, '#64748b']];
  q('#bars').innerHTML = BARS.map(([n, v, c], i) => `<div class="br" style="--c:${c}"><span>${n}</span><u><s id="bs${i}" style="width:${v / 34 * 100}%"></s></u><b id="bv${i}">0</b></div>`).join('');

  q('#toasts').innerHTML = NEW.map((d, i) => `<span class="sticker" id="ts${i}"><svg class="lg"><use href="#${SRC[d.s][0]}"/></svg>${SRC[d.s][1]}에서 새 문의 <small>방금</small></span>`).join('');
  q('#bigts').innerHTML = Object.entries(BIG).map(([n, [a, b]]) =>
    `<div class="bigt" id="bt${n}"><span class="bn">0${n}</span><span class="mask" data-split>${a}</span><br><span class="mask"><em data-split>${b}</em></span></div>`).join('')
    + '<div class="sweep" id="sweep"><i class="edge l"></i><div class="bigt"><span class="bn">04</span>상담 기록은<br><em>세 번 클릭이면 끝</em></div><i class="edge r"></i></div>';
  q('#bt3').classList.add('inv');
  q('#pops').insertAdjacentHTML('beforeend', '<div class="zfill" id="zfill"></div><div class="missl" id="missL"><b>놓친 고객 <em>9명</em></b><small>재연락 약속 시간이 지났는데<br>아직 연락 안 한 고객</small></div>');
  q('#azoom').insertAdjacentHTML('beforeend', '<i class="scanl" id="scanl"></i>');
}

// ── A 훅 ───────────────────────────────────────────────────
function A() {
  scene('#a', 0, 4.6);
  const CNT = [1, 3, 5, 8, 12, 17, 24, 33, 45, 60, 78, '99+'];
  NOTI.forEach((n, i) => {
    const t = .1 + 1.6 * Math.pow(i / (NOTI.length - 1), .6);
    tl.from('#nt' + i, { opacity: 0, y: -50, scale: n[6] * .8, duration: .4, ease: 'back.out(2)' }, t);
    tl.set('#cntN', { textContent: String(CNT[i]) }, t + .05);
    tl.fromTo('#cntN', { scale: 1.4 }, { scale: 1, duration: .3, ease: 'back.out(3)', immediateRender: false }, t + .05);
  });
  tl.fromTo('#cnt', { opacity: 0, scale: .4 }, { opacity: 1, scale: 1, duration: .35, ease: 'back.out(2.5)', immediateRender: false }, .2);
  inChars('#a .qa1', .3, .022, .55);
  const wins = qa('#wins .win');
  tl.from(wins, { opacity: 0, scale: 1.3, duration: .4, ease: 'back.out(1.6)', stagger: .08 }, 1.5);
  frames('#memotxt', typeFrames('', '3746 콜백??\n누가 하기로 했지'), 1.65, .021);
  [3, -5, 7, -9, 12, -14, 16, -18].forEach((a, i) => tl.to('#hk', { x: a, y: (i % 2 ? 1 : -1) * a * .45, duration: .05, ease: 'none' }, 1.92 + i * .05));
  tl.set('#hk', { x: 0, y: 0 }, 2.35);

  tl.set('#cut', { opacity: 1 }, 2.35);
  tl.fromTo('#flashA', { opacity: .6 }, { opacity: 0, duration: .3, ease: 'power2.out', immediateRender: false }, 2.35);
  gsap.set('#a .qa2', { opacity: 0 });
  tl.fromTo('#a .qa2', { opacity: 0, scale: 2.4, filter: 'blur(14px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: .42, ease: 'expo.out', immediateRender: false }, 2.35);
  tl.to('#a .qa2', { x: 10, duration: .04, repeat: 3, yoyo: true, ease: 'none' }, 2.48);

  tl.set(['#a .qa1', '#cnt'], { opacity: 0 }, 3.3);
  tl.to('#cut', { opacity: 0, duration: .25 }, 3.3);
  [...wins, ...qa('#noti .noti')].forEach((el, i) => {
    const p = pos(el, '#a');
    tl.to(el, { x: 960 - p.x, y: 540 - p.y, scale: .06, rotation: (i % 2 ? 1 : -1) * 30, opacity: 0, duration: .45, ease: 'power3.in' }, 3.3 + (i % 6) * .02);
  });
  tl.to(chars('#a .qa2'), { opacity: 0, scale: .3, y: 30, duration: .3, ease: 'power2.in', stagger: .008 }, 3.3);
  tl.fromTo('#vmark', { opacity: 0, scale: 0, rotation: -30 }, { opacity: 1, scale: 1, rotation: 0, duration: .45, ease: 'back.out(2.4)', immediateRender: false }, 3.62);
  tl.fromTo('#ringA', { opacity: .9, scale: .2 }, { opacity: 0, scale: 1.6, duration: .7, ease: 'power2.out', immediateRender: false }, 3.68);
}

// ── B 브랜드 ───────────────────────────────────────────────
function B() {
  scene('#b', 3.95, 7.95);
  gsap.set('#b', { clipPath: 'circle(0% at 50% 50%)' });
  tl.to('#b', { clipPath: 'circle(75% at 50% 50%)', duration: .65, ease: 'power3.inOut' }, 3.95);
  tl.fromTo('#b .b1', { x: 0, y: 0 }, { x: 220, y: 120, duration: 4, ease: 'sine.inOut', immediateRender: false }, 3.95);
  tl.fromTo('#b .b2', { x: 0, y: 0 }, { x: -260, y: -90, duration: 4, ease: 'sine.inOut', immediateRender: false }, 3.95);
  const v = pos('#bV', '#stage');
  gsap.set('#bV', { x: 960 - v.x, y: 540 - v.y, scale: 260 / v.w });
  tl.to('#bV', { x: 0, y: 0, scale: 1, duration: .7, ease: 'expo.inOut' }, 4.3);
  tl.from(['#bS', '#bW'], { opacity: 0, x: 140, duration: .7, ease: 'expo.out', stagger: .08 }, 4.8);
  ['#br1', '#br2'].forEach((r, i) => {
    gsap.set(r, { left: v.x, top: v.y });
    tl.fromTo(r, { opacity: .8, scale: .15 }, { opacity: 0, scale: 1.5, duration: .9, ease: 'power2.out', immediateRender: false }, 4.95 + i * .14);
  });
  qa('#parts .pt').forEach((p, i) => {
    const a = i / 18 * Math.PI * 2 + rnd() * .3, d = 220 + rnd() * 280;
    gsap.set(p, { left: v.x, top: v.y });
    tl.fromTo(p, { x: 0, y: 0, scale: 1, opacity: 1 }, { x: Math.cos(a) * d, y: Math.sin(a) * d * .7, scale: 0, opacity: 0, duration: .95, ease: 'expo.out', immediateRender: false }, 4.95);
  });
  tl.from('#bstk', { opacity: 0, y: 18, duration: .45, ease: 'back.out(2)' }, 5.2);
  inChars('#b .bh', 5.35, .03, .65);
  gsap.set('#bShine', { x: -400 });
  tl.to('#bShine', { x: 1900, duration: 1.0, ease: 'power2.inOut' }, 5.5);
  gsap.set('#reach', { xPercent: -50 });
  tl.from('#reach', { opacity: 0, y: 30, duration: .5, ease: 'expo.out' }, 6.15);
  tl.from('#reach .rc', { opacity: 0, x: -20, duration: .4, stagger: .08, ease: 'back.out(2)' }, 6.25);
  tl.from('#bmasc', { y: 520, rotation: 12, duration: .8, ease: 'back.out(1.5)' }, 5.7);
  tl.to('#bmasc', { rotation: -4, y: -10, duration: .45, ease: 'sine.inOut', yoyo: true, repeat: 1, transformOrigin: '50% 100%' }, 6.5);
  tl.to('#bin', { scale: 1.6, opacity: 0, filter: 'blur(12px)', duration: .5, ease: 'power2.in' }, 7.45);
}

// ── C 앱 데모 ──────────────────────────────────────────────
let capPrev = null;
function caption(t, n, tt, sb, fadeAt = t - .3) {
  const d = document.createElement('div');
  d.className = 'c';
  d.innerHTML = `<div class="n">0${n}</div><div><div class="tt">${tt}</div><div class="sb">${sb}</div></div>`;
  q('#cap').appendChild(d);
  gsap.set(d, { opacity: 0 });
  if (capPrev) tl.to(capPrev, { opacity: 0, y: -24, duration: .28, ease: 'power2.in' }, fadeAt);
  tl.fromTo(d, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .55, ease: 'expo.out', immediateRender: false }, t);
  tl.fromTo(q('.n', d), { scale: .4, rotation: -20 }, { scale: 1, rotation: 0, duration: .6, ease: 'back.out(2.2)', immediateRender: false }, t);
  qa('#steps i').forEach((s, i) => tl.to(s, i === n - 1
    ? { backgroundColor: '#3235cd', borderColor: '#3235cd', color: '#fff', duration: .3 }
    : { backgroundColor: '#fff', borderColor: i < n - 1 ? '#3235cd' : '#dcdef0', color: i < n - 1 ? '#3235cd' : '#a3a7bd', duration: .3 }, t));
  capPrev = d;
}

function title(t, n) {
  const bt = '#bt' + n;
  gsap.set(bt, { opacity: 0 });
  tl.fromTo(bt, { opacity: 0, scale: 1.55, filter: 'blur(12px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: .34, ease: 'expo.out', immediateRender: false }, t);
  tl.to(bt, { x: -560, y: -400, scale: .36, opacity: 0, duration: .32, ease: 'power3.in' }, t + .74);
}

function C() {
  scene('#c', 7.6, 32.3);
  tl.fromTo('#c', { opacity: 0 }, { opacity: 1, duration: .35, immediateRender: false }, 7.6);
  tl.fromTo('#c .b3', { x: -240, y: 0 }, { x: 260, y: 90, duration: 24.7, ease: 'sine.inOut', immediateRender: false }, 7.6);
  gsap.set('#scr', { scale: SK, transformOrigin: '0 0' });
  const Z = '#azoom';
  gsap.set(Z, { x: 0, y: 0, scale: 1, transformOrigin: '0 0' });
  let CS = { x: 0, y: 0, z: 1 };
  const cam = (t, fx, fy, z, d = .8, ease = 'power3.inOut') => {
    const x = Math.min(0, Math.max(AW - AW * z, AW / 2 - fx * z));
    const y = Math.min(0, Math.max(AH - AH * z, AH / 2 - fy * z));
    tl.to(Z, { x, y, scale: z, duration: d, ease }, t);
    CS = { x, y, z };
  };
  const scr = (lx, ly) => ({ x: DEVX + (lx * CS.z + CS.x) * SK, y: DEVY + (ly * CS.z + CS.y) * SK });
  const pops = q('#pops');
  const clone = (el, w, h, cx, cy, s, cls) => {
    const wr = document.createElement('div');
    wr.className = 'popw ' + cls;
    wr.style.width = w + 'px'; wr.style.height = h + 'px';
    wr.style.left = (cx - w / 2) + 'px'; wr.style.top = (cy - h / 2) + 'px';
    const c = el.cloneNode(true);
    c.removeAttribute('id');
    c.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
    wr.appendChild(c);
    pops.appendChild(wr);
    gsap.set(wr, { scale: s });
    return [wr, c];
  };
  const lift = (el, t, hold, { lx, ly, setup, k = 1.5, dx = 0, dy = -34, rot = -3, cls = 'lift' }) => {
    el = q(el);
    const w = el.offsetWidth, h = el.offsetHeight, p = scr(lx, ly), s = CS.z * SK;
    const [wr, c] = clone(el, w, h, p.x + w * s / 2, p.y + h * s / 2, s, cls);
    c.style.position = 'absolute'; c.style.left = '0'; c.style.top = '0';
    if (setup) setup(c);
    tl.set(wr, { opacity: 1 }, t);
    tl.set(el, { visibility: 'hidden' }, t);
    tl.to(wr, { scale: s * k, x: dx, y: dy, rotation: rot, duration: .38, ease: 'back.out(2)' }, t);
    tl.to(wr, { scale: s, x: 0, y: 0, rotation: 0, duration: .32, ease: 'power3.inOut' }, t + hold);
    tl.set(wr, { opacity: 0 }, t + hold + .32);
    tl.set(el, { visibility: 'visible' }, t + hold + .32);
  };
  const cur = mkCursor('#ccur', '#crip', 1150, 760);
  gsap.set('#ccur', { opacity: 0 });
  const sideTo = (t, i) => {
    tl.to('#sideAct', { y: i * 38, duration: .45, ease: 'power3.inOut' }, t);
    qa('.mi').forEach((m, k) => tl.to(m, { color: k === i ? '#3235cd' : '#3a3a44', fontWeight: k === i ? 700 : 500, duration: .25 }, t + .1));
  };
  gsap.set('#sideAct', { y: 38 });
  gsap.set('#mi1', { color: '#3235cd', fontWeight: 700 });

  const order = BASE.map(d => rowEl[d.id]);
  order.forEach((r, i) => gsap.set(r, { y: i * ROWH }));
  NEW.forEach(d => gsap.set(rowEl[d.id], { y: 0, opacity: 0 }));
  let kn = 14;
  const flash = (el, t, c = '#d5f3e0') => {
    const f = q('.fresh', el);
    tl.set(f, { backgroundColor: c }, t);
    tl.fromTo(f, { opacity: 1 }, { opacity: 0, duration: 1.2, ease: 'power1.in', immediateRender: false }, t);
  };
  const insert = (el, t) => {
    const p = scr(233, ROW0), s = CS.z * SK, w = 1022;
    const [wr, c] = clone(el, w, ROWH, p.x + w * s / 2, p.y + ROWH * s / 2, s, 'prow');
    c.style.cssText = 'position:absolute;left:0;top:0;width:100%';
    q('.fresh', c).style.opacity = 1;
    tl.fromTo(wr, { opacity: 0, x: 600, y: -380, rotation: 7, scale: s * 1.4, boxShadow: '0 50px 90px rgba(20,22,80,.45)' },
      { opacity: 1, x: 0, y: 0, rotation: 0, scale: s, boxShadow: '0 0px 0px rgba(20,22,80,0)', duration: .5, ease: 'power3.out', immediateRender: false }, t);
    tl.set(wr, { opacity: 0 }, t + .5);
    order.forEach((r, i) => tl.to(r, { y: (i + 1) * ROWH, duration: .45, ease: 'power3.inOut' }, t + .05));
    order.unshift(el);
    tl.set(el, { opacity: 1 }, t + .5);
    tl.fromTo(q('.fresh', el), { opacity: 1 }, { opacity: 0, duration: 1.8, ease: 'power1.in', immediateRender: false }, t + .5);
    kn++;
    tl.set('#kN', { textContent: String(kn) }, t + .5);
    tl.fromTo('#kN', { scale: 1.5 }, { scale: 1, duration: .45, ease: 'back.out(3)', immediateRender: false }, t + .5);
    tl.set('#bellN', { textContent: String(kn - 11) }, t + .5);
  };
  const toast = (i, t) => {
    if (i) tl.to('#ts' + (i - 1), { opacity: 0, y: -10, duration: .2 }, t - .05);
    tl.fromTo('#ts' + i, { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: .35, ease: 'back.out(2.5)', immediateRender: false }, t);
  };
  gsap.set('#dev', { opacity: 0, filter: 'blur(0px)' });

  // 01 자동 수집
  title(7.75, 1);
  caption(8.55, 1, '들어온 문의는 <em>자동으로 한 목록에</em>', '당근·네이버·메타·구글, 매체별로 따로 볼 필요 없이');
  tl.from('#steps i', { opacity: 0, y: -16, stagger: .05, duration: .4 }, 8.5);
  tl.fromTo('#dev', { y: 160, scale: .86, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: .9, ease: 'expo.out', immediateRender: false }, 8.55);
  cam(8.6, 733, 300, 1.22, .8);
  [9.35, 10.0, 10.65].forEach((t, i) => { toast(i, t - .1); insert(rowEl[NEW[i].id], t); });

  // 02 중복·재문의
  tl.to('#ts2', { opacity: 0, y: -10, duration: .2 }, 11.3);
  tl.to('#dev', { x: -2300, duration: .36, ease: 'power3.in' }, 11.3);
  gsap.set('#bt2', { opacity: 0 });
  tl.fromTo('#bt2', { opacity: 1, x: 1900, skewX: -14 }, { x: 0, skewX: 0, duration: .34, ease: 'power3.out', immediateRender: false }, 11.5);
  tl.to('#bt2', { x: -1900, skewX: 14, duration: .3, ease: 'power3.in' }, 12.02);
  tl.set('#bt2', { opacity: 0 }, 12.32);
  tl.fromTo('#dev', { x: 2300 }, { x: 0, duration: .42, ease: 'power3.out', immediateRender: false }, 12.12);
  caption(12.15, 2, '중복번호·재문의는 <em>알아서 체크</em>', '같은 번호로 다시 들어오면 바로 표시', 11.3);
  toast(3, 12.1); insert(rowEl.n3, 12.2);
  tl.to('#ts3', { opacity: 0, duration: .3 }, 13.3);
  gsap.set(['#tDup', '#tRe'], { opacity: 0 });
  cam(12.85, 660, 516, 1.5, .7);
  tl.fromTo('#scanl', { y: ROW0, opacity: 1 }, { y: ROW0 + 8 * ROWH, duration: .5, ease: 'power1.inOut', immediateRender: false }, 13.05);
  tl.to('#scanl', { opacity: 0, duration: .15 }, 13.55);
  const phNew = q('.ph2', rowEl.n3), phOld = q('.ph2', rowEl.i3);
  tl.to([phNew, phOld], { backgroundColor: '#ffe27a', duration: .3 }, 13.55);
  const pn = pos(phNew, Z), po = pos(phOld, Z);
  const a1 = scr(pn.r + 6, pn.y), a2 = scr(po.r + 6, po.y + order.indexOf(rowEl.i3) * ROWH);
  const mc = { x: 1186, y1: 470, y2: 590 };
  [[q('#ml1'), a1, mc.y1], [q('#ml2'), a2, mc.y2]].forEach(([pth, a, y], i) => {
    pth.setAttribute('d', `M${a.x} ${a.y} C${a.x + 140} ${a.y} ${mc.x - 140} ${y} ${mc.x} ${y}`);
    const L = pth.getTotalLength();
    gsap.set(pth, { strokeDasharray: L, strokeDashoffset: L });
    tl.to(pth, { strokeDashoffset: 0, duration: .45, ease: 'power2.inOut' }, 13.7 + i * .08);
  });
  tl.fromTo('#mcard', { opacity: 0, x: 120, scale: .9 }, { opacity: 1, x: 0, scale: 1, duration: .55, ease: 'back.out(1.6)', immediateRender: false }, 13.95);
  tl.fromTo('#tDup', { opacity: 0, scale: .3 }, { opacity: 1, scale: 1, duration: .4, ease: 'back.out(3)', immediateRender: false }, 14.3);
  tl.fromTo('#tRe', { opacity: 0, scale: .3 }, { opacity: 1, scale: 1, duration: .4, ease: 'back.out(3)', immediateRender: false }, 14.42);
  tl.to(['#mcard', '#ml1', '#ml2'], { opacity: 0, duration: .3 }, 15.25);
  tl.to([phNew, phOld], { backgroundColor: 'rgba(255,226,122,0)', duration: .3 }, 15.25);

  // 03 담당자·진행상태
  const stP = pos(q('.c6 .sel', rowEl.n3), Z);
  cam(15.35, stP.x, stP.y, 4, .55, 'power3.in');
  const zf = q('#zfill'), z4 = scr(stP.l, stP.t), k4 = CS.z * SK;
  gsap.set(zf, { left: z4.x, top: z4.y, width: stP.w * k4, height: stP.h * k4, borderRadius: 8 * k4, backgroundColor: '#eef0ff', opacity: 0 });
  tl.to(zf, { opacity: 1, duration: .08 }, 15.8);
  tl.to(zf, { left: 0, top: 0, width: 1920, height: 1080, borderRadius: 0, backgroundColor: '#3235cd', duration: .36, ease: 'power3.inOut' }, 15.84);
  gsap.set('#bt3', { opacity: 0 });
  tl.fromTo('#bt3', { opacity: 0, scale: 1.5, filter: 'blur(12px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: .32, ease: 'expo.out', immediateRender: false }, 16.0);
  tl.to('#bt3', { opacity: 0, scale: .92, duration: .18 }, 16.5);
  cam(16.45, 930, 400, 1.75, .01);
  const z5 = scr(stP.l, stP.t), k5 = CS.z * SK;
  tl.to(zf, { left: z5.x, top: z5.y, width: stP.w * k5, height: stP.h * k5, borderRadius: 8 * k5, backgroundColor: '#eef0ff', duration: .42, ease: 'power3.inOut' }, 16.55);
  tl.to(zf, { opacity: 0, duration: .12 }, 16.97);
  caption(16.6, 3, '담당자·진행상태는 <em>클릭 한 번</em>', '누가 맡았는지, 어디까지 됐는지 묻지 않아도', 15.4);
  cur.move(1000, 520, 16.0, .01);
  cur.show(16.6);
  cur.move(868, 313, 16.65, .5);
  cur.click(17.2);
  const dd1 = q('#dd1'), dd2 = q('#dd2');
  tl.fromTo(dd1, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: .22, immediateRender: false }, 17.25);
  cur.move(868, 382, 17.45, .3);
  tl.to(q('.hv', dd1), { y: 32, duration: .25, ease: 'power2.out' }, 17.5);
  cur.click(17.85);
  tl.to(dd1, { opacity: 0, duration: .15 }, 17.92);
  const stN = q('.c6 .sel', rowEl.n3), mgN = q('.c7 .sel', rowEl.n3);
  frames(stN, ['상담중'], 17.92, .01);
  const ps = pos(stN, Z), pm = pos(mgN, Z);
  lift(stN, 17.95, .5, { lx: ps.l, ly: ps.t, setup: c => { c.textContent = '상담중'; } });
  cur.move(984, 313, 18.15, .4);
  cur.click(18.6);
  tl.fromTo(dd2, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: .22, immediateRender: false }, 18.65);
  cur.move(984, 382, 18.85, .3);
  tl.to(q('.hv', dd2), { y: 32, duration: .25, ease: 'power2.out' }, 18.9);
  cur.click(19.25);
  tl.to(dd2, { opacity: 0, duration: .15 }, 19.32);
  frames(mgN, ['담당자 A'], 19.32, .01);
  tl.to(mgN, { borderColor: '#b6e2c3', backgroundColor: '#e7f7ec', color: '#137a3a', duration: .2 }, 19.32);
  lift(mgN, 19.35, .55, { lx: pm.l, ly: pm.t, rot: 3, setup: c => { c.textContent = '담당자 A'; c.classList.add('on'); } });
  flash(rowEl.n3, 19.4);

  // 04 상담 기록
  gsap.set('#sweep', { x: 2000 });
  tl.to('#sweep', { x: 0, duration: .4, ease: 'power3.out' }, 20.2);
  tl.fromTo('#sweep .bigt', { x: 320 }, { x: 0, duration: .55, ease: 'power3.out', immediateRender: false }, 20.2);
  tl.to('#sweep', { x: -2000, duration: .36, ease: 'power3.in' }, 20.88);
  caption(21.05, 4, '상담 기록은 <em>세 번 클릭</em>이면 끝', '통화 결과 → 다음 약속 → 저장', 20.2);
  cam(20.2, 640, 400, 1, .6);
  const nm = pos(q('.nm', rowEl.n3), Z);
  cur.move(nm.x, nm.y, 21.0, .45);
  cur.click(21.5);
  tl.to('#dim', { opacity: 1, duration: .35 }, 21.55);
  tl.to('#call', { x: 0, duration: .55, ease: 'expo.out' }, 21.55);
  cam(21.9, 960, 330, 1.3, .6);
  const m2 = pos('#memo2', Z);
  cur.move(m2.x + 200, m2.y + 20, 21.95, .4);
  tl.to('#memo2', { borderColor: '#3235cd', boxShadow: '0 0 0 3px rgba(50,53,205,.14)', duration: .2 }, 22.3);
  tl.set('#caret2', { opacity: 1 }, 22.3);
  cur.show(22.35, false);
  frames('#memo2t', typeFrames('', '해운대 창업 희망 · 비용 안내 완료'), 22.4, .028);
  tl.set('#caret2', { opacity: 0 }, 23.55);
  tl.to('#memo2', { borderColor: '#e4e4ec', boxShadow: '0 0 0 0 rgba(50,53,205,0)', duration: .2 }, 23.55);
  tl.to('#st1 .no', { backgroundColor: '#16a34a', duration: .2 }, 23.55);
  frames('#st1 .no', ['✓'], 23.55, .01);
  cam(23.45, 960, 470, 1.3, .5);
  const cd = pos('#cDone', Z), cm = pos('#cMeet', Z), cs = pos('#cSave', Z);
  const sbadge = (t, n, b, label) => {
    const e = document.createElement('div');
    e.className = 'sbadge';
    e.innerHTML = `<i>${n}</i><span>${label}</span>`;
    e.style.top = (scr(0, b.y).y - 36) + 'px';
    pops.appendChild(e);
    tl.fromTo(e, { opacity: 0, x: -60, scale: .4 }, { opacity: 1, x: 0, scale: 1, duration: .45, ease: 'back.out(2.4)', immediateRender: false }, t);
    tl.to(e, { opacity: 0, x: 40, duration: .3, ease: 'power2.in' }, 25.5 + n * .05);
  };
  cur.move(cd.x, cd.y - 60, 23.45, .01);
  cur.show(23.5);
  cur.move(cd.x, cd.y, 23.55, .3);
  cur.click(23.9); sbadge(23.9, 1, cd, '통화 완료');
  tl.to('#cDone', { backgroundColor: '#3235cd', borderColor: '#3235cd', color: '#fff', duration: .15 }, 23.92);
  tl.to('#st2 .no', { backgroundColor: '#16a34a', duration: .2 }, 23.95);
  frames('#st2 .no', ['✓'], 23.95, .01);
  cur.move(cm.x, cm.y, 24.1, .3);
  cur.click(24.45); sbadge(24.45, 2, cm, '미팅 예약');
  tl.to('#cMeet', { backgroundColor: '#3235cd', borderColor: '#3235cd', color: '#fff', duration: .15 }, 24.47);
  tl.fromTo('#when', { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: .35, ease: 'back.out(2)', immediateRender: false }, 24.55);
  tl.to('#st3 .no', { backgroundColor: '#16a34a', duration: .2 }, 24.6);
  frames('#st3 .no', ['✓'], 24.6, .01);
  frames('#nextAp', ['12/17 (목) 14:00'], 24.6, .01);
  tl.set('#nextAp', { color: '#5b3fd6' }, 24.6);
  cur.move(cs.x, cs.y, 24.7, .3);
  cur.click(25.05); sbadge(25.05, 3, cs, '상담 저장');
  tl.to('#cSave', { scale: .93, duration: .08, yoyo: true, repeat: 1 }, 25.05);
  tl.fromTo('#saved', { opacity: 0, x: 12 }, { opacity: 1, x: 0, duration: .3, immediateRender: false }, 25.15);

  // 05 캘린더
  caption(25.65, 5, '약속은 <em>캘린더에 바로</em>', '미팅·재연락 약속이 날짜별로 정리');
  const wh = pos('#when', Z), dy = pos('#dy17', Z);
  const ex = dy.l + 7, ey = dy.t + 7 + 22 + 4;
  const st0 = scr(wh.l, wh.t + 9), s0 = 1.4 * CS.z * SK;
  const sc = q('#flyChip').cloneNode(true);
  sc.removeAttribute('id');
  pops.appendChild(sc);
  gsap.set(sc, { x: st0.x, y: st0.y, scale: s0, transformOrigin: '0 0' });
  gsap.set('#flyChip', { x: ex, y: ey, scale: 1, transformOrigin: '0 0' });
  tl.set(sc, { opacity: 1 }, 25.35);
  tl.to(sc, { x: 760, y: 420, scale: 3.2, rotation: -4, boxShadow: '0 40px 80px rgba(60,40,160,.35)', duration: .55, ease: 'power3.out' }, 25.4);
  cur.show(25.35, false);
  tl.to('#call', { x: 660, duration: .5, ease: 'power3.in' }, 25.45);
  tl.to('#dim', { opacity: 0, duration: .4 }, 25.55);
  tl.to('#dev', { filter: 'blur(4px)', duration: .3 }, 25.4);
  tl.to('#dev', { filter: 'blur(0px)', duration: .35 }, 25.95);
  cam(25.45, 640, 400, 1, .5);
  sideTo(25.7, 3);
  tl.set('#pCal', { visibility: 'visible', opacity: 0 }, 25.8);
  tl.to('#pCal', { opacity: 1, duration: .3 }, 25.8);
  tl.set('#pDB', { visibility: 'hidden' }, 26.1);
  const tg = scr(ex, ey);
  tl.to(sc, { x: tg.x, y: tg.y, scale: SK, rotation: 0, boxShadow: '0 0px 0px rgba(60,40,160,0)', duration: .6, ease: 'power3.inOut' }, 26.0);
  tl.set(sc, { opacity: 0 }, 26.6);
  tl.set('#flyChip', { opacity: 1 }, 26.6);
  tl.fromTo('#ring17', { opacity: 1, scale: 1.3 }, { opacity: 1, scale: 1, duration: .45, ease: 'back.out(3)', immediateRender: false }, 26.6);
  cam(26.7, dy.x, dy.y, 1.75, .7);
  tl.to('#flyChip', { scale: 1.08, duration: .3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 27.4);

  // 06 성과 현황
  tl.to('#dev', { y: -1150, duration: .32, ease: 'power3.in' }, 27.95);
  const FT = 28.27;
  tl.set('#dev', { y: 1150 }, FT);
  cam(FT, 744, 400, 1.2, .01);
  tl.set('#sideAct', { y: 5 * 38 }, FT);
  qa('.mi').forEach((m, k) => tl.set(m, { color: k === 5 ? '#3235cd' : '#3a3a44', fontWeight: k === 5 ? 700 : 500 }, FT));
  tl.set('#flyChip', { opacity: 0 }, FT);
  tl.set('#pStat', { visibility: 'visible', opacity: 1 }, FT);
  tl.set('#pCal', { visibility: 'hidden' }, FT);
  gsap.set('#bt6', { opacity: 0 });
  tl.fromTo('#bt6', { opacity: 0, scale: 1.55, filter: 'blur(12px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: .32, ease: 'expo.out', immediateRender: false }, FT);
  tl.to('#bt6', { x: -560, y: -400, scale: .36, opacity: 0, duration: .32, ease: 'power3.in' }, 28.78);
  tl.to('#dev', { y: 0, duration: .5, ease: 'power3.out' }, 28.78);
  caption(28.95, 6, '성과와 놓친 고객도 <em>숫자로 한눈에</em>', '진행상태 · 연락 지연 · 미배정까지', 27.95);
  [[128, '#sk1'], [94, '#sk2'], [14, '#sk3'], [20, '#sk4']].forEach(([v, id]) => counter(id, v, 29.05, 1.0));
  [34, 32, 22, 6, 14, 12, 8].forEach((v, i) => {
    tl.from('#bs' + i, { scaleX: 0, duration: .8, ease: 'expo.out' }, 29.15 + i * .07);
    counter('#bv' + i, v, 29.15 + i * .07, .8);
  });
  [[31, 1], [12, 2], [9, 3], [21, 4]].forEach(([v, k]) => {
    counter('#a' + k, v, 29.45, .9);
    tl.to('#ab' + k, { scaleX: v / 40, duration: .9, ease: 'expo.out' }, 29.45);
  });
  const pa = pos('#attLate', Z), LT = 30.3, LK = 1.35, LDX = -230, LDY = -150;
  lift('#attLate', LT, 1.3, { lx: pa.l, ly: pa.t, k: LK, dx: LDX, dy: LDY, rot: -2, cls: 'lift12', setup: c => {
    c.style.background = '#fff'; c.style.borderColor = '#e5484d';
    q('b', c).textContent = '9'; q('s', c).style.transform = 'scaleX(.225)';
  } });
  tl.to('#attLate', { borderColor: '#e5484d', duration: .3 }, LT);
  const dimmed = ['#pStat .scard.sl', '#pStat .skpis', ...qa('#pStat .att').filter(e => e.id !== 'attLate')];
  tl.to(dimmed, { opacity: .28, duration: .3 }, LT);
  tl.to(dimmed, { opacity: 1, duration: .3 }, LT + 1.35);
  const pl = scr(pa.l, pa.t), ls = CS.z * SK;
  const lc = { x: pl.x + pa.w * ls / 2 + LDX, y: pl.y + pa.h * ls / 2 + LDY };
  gsap.set('#missL', { left: lc.x + pa.w * ls * LK / 2 + 26, top: lc.y - 88 });
  tl.fromTo('#missL', { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: .45, ease: 'expo.out', immediateRender: false }, LT + .2);
  tl.to('#missL', { opacity: 0, x: 20, duration: .25 }, LT + 1.2);
  wipe(32.3);
}

// ── D 그 밖에 ──────────────────────────────────────────────
function D() {
  scene('#d', 32.3, 35.7);
  inChars('#d .dt', 32.4, .02, .6);
  tl.from('.dc', { y: 110, scale: .92, opacity: 0, stagger: .12, duration: .75, ease: 'expo.out' }, 32.55);
  tl.to('#tg', { backgroundColor: '#3235cd', duration: .25 }, 33.3);
  tl.to('#tgk', { x: 42, duration: .3, ease: 'back.out(2)' }, 33.3);
  tl.to('#tgl', { color: '#3235cd', duration: .25 }, 33.35);
  tl.to('#dc1 .lgs span', { opacity: 1, duration: .3, stagger: .1 }, 33.5);
  tl.from('#dc2 .rr', { opacity: 0, x: -40, duration: .45, stagger: .14, ease: 'expo.out' }, 33.1);
  const cur = mkCursor('#dcur', '#drip', 1700, 1000);
  cur.move(1540, 842, 33.05, .6);
  cur.click(33.75);
  tl.to('#addf', { scale: .95, duration: .08, yoyo: true, repeat: 1 }, 33.75);
  tl.fromTo('#nw', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .45, ease: 'back.out(2)', immediateRender: false }, 33.9);
  wipe(35.7);
}

// ── E 아웃트로 ─────────────────────────────────────────────
function E() {
  scene('#e', 35.7, TOTAL + 1);
  tl.fromTo('#e .b1', { x: 0, y: 0 }, { x: 200, y: 100, duration: 5.3, ease: 'sine.inOut', immediateRender: false }, 35.7);
  tl.fromTo('#e .b2', { x: 0, y: 0 }, { x: -220, y: -80, duration: 5.3, ease: 'sine.inOut', immediateRender: false }, 35.7);
  tl.from('#eV', { scale: 0, rotation: -40, duration: .6, ease: 'back.out(2.2)' }, 35.85);
  tl.from(['#eS', '#eW'], { opacity: 0, x: -60, duration: .65, ease: 'expo.out', stagger: .08 }, 35.95);
  gsap.set('#eShine', { x: -400 });
  tl.to('#eShine', { x: 1900, duration: 1.0, ease: 'power2.inOut' }, 36.5);
  inChars('#e .ecp', 36.3, .025, .65);
  gsap.set('#ect', { xPercent: -50 });
  tl.from('#ect', { opacity: 0, y: 30, duration: .7, ease: 'expo.out' }, 37.0);
  ['#ctaR1', '#ctaR2'].forEach((r, i) => tl.fromTo(r, { opacity: .8, scale: 1 }, { opacity: 0, scale: 1.35, duration: .9, ease: 'power2.out', immediateRender: false }, 37.6 + i * .9));
  tl.from('#eby', { opacity: 0, duration: .6 }, 37.4);
  tl.from('#emasc', { y: 480, rotation: -10, duration: .85, ease: 'back.out(1.5)' }, 36.7);
  tl.to('#emasc', { rotation: 5, y: -12, duration: .55, ease: 'sine.inOut', yoyo: true, repeat: 5, transformOrigin: '50% 100%' }, 37.6);
}

function build() {
  buildDOM();
  splitText();
  gsap.set('#wipe .wa, #wipe .wb', { xPercent: -125, skewX: -12 });
  tl.fromTo('#progress', { scaleX: 0 }, { scaleX: 1, duration: 35.7, ease: 'none' }, 0);
  tl.to('#progress', { opacity: 0, duration: .3 }, 35.7);
  A(); B(); C(); D(); E();
  tl.set({}, {}, TOTAL);
  window.__dur = TOTAL;
  window.__seek = t => { tl.seek(t, false); };
  const m = location.hash.match(/t=([\d.]+)/);
  if (location.hash.includes('play')) tl.play(m ? +m[1] : 0);
  else tl.seek(m ? +m[1] : 0, false);
  window.__ready = true;
}

const imgsLoaded = Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
const fontsLoaded = Promise.all(['300 20px Pop', '600 20px Pop', '700 20px Pop', '800 20px Pop', '300 20px Pret', '800 20px Pret'].map(f => document.fonts.load(f, 'A가')));
Promise.all([fontsLoaded, imgsLoaded]).then(() => document.fonts.ready).then(build);
