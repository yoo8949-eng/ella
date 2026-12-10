// =================== 토론토 재산세·수도·쓰레기 요금 지원: scenes (one per paragraph) ===================
// Pure functions of t. at(pi,'키워드') = the second the narrator says that word (helpers.js).
const k_ = pi => (w, n = 0) => at(pi, w, n);
const R = 0.86;  // rough "content area" bottom (subtitles live below ~920px)

function donut(x, y, r, frac, k, color, lw = 30) {
  ring(x, y, r, 'rgba(255,255,255,.1)', lw);
  if (k <= 0) return;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.shadowColor = color; ctx.shadowBlur = 20;
  ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac * E.out(k)); ctx.stroke(); ctx.restore();
}
function heart(x, y, s, color) {
  withT(x, y, s, 0, 1, () => { ctx.save(); ctx.fillStyle = color; ctx.shadowColor = color; ctx.shadowBlur = 20; ctx.beginPath();
    ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -40, -60, 0, -30); ctx.bezierCurveTo(40, -60, 60, -10, 0, 30); ctx.fill(); ctx.restore(); });
}
function check(x, y, s, t, t0, color = C.green) {
  const k = E.out(P(t, t0, .4)); if (k <= 0) return;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  const p = [[-s, 0], [-s * .3, s * .7], [s, -s * .7]]; ctx.moveTo(x + p[0][0], y + p[0][1]);
  if (k < .4) { const f = k / .4; ctx.lineTo(x + lerp(p[0][0], p[1][0], f), y + lerp(p[0][1], p[1][1], f)); }
  else { ctx.lineTo(x + p[1][0], y + p[1][1]); const f = (k - .4) / .6; ctx.lineTo(x + lerp(p[1][0], p[2][0], f), y + lerp(p[1][1], p[2][1], f)); }
  ctx.stroke(); ctx.restore();
}
function popChip(str, x, y, size, t, t0, opt = {}) {
  const kk = pop(t, t0, .5); if (kk <= 0) return; if (kk < .05) cue('pop', t0);
  withT(x, y, kk, 0, 1, () => chip(str, 0, 0, size, opt));
}
const DARKCHIP = col => ({ bg: 'rgba(16,24,42,.95)', stroke: col, color: col });
function stampC(str, x, y, size, t, t0, color = C.red, rot = -.08) { stamp(str, x, y, size, t, t0, color, rot); if (t >= t0) cue('stamp', t0); }
// savings curve: 30만 원/월, 연 r, value after y years

// ---------- helpers for this video ----------
function row(y, lab, val, t, t0, col = C.white, opt = {}) {
  const kk = E.out(P(t, t0, .5)); if (kk <= 0) return; if (kk < .05) cue('pop', t0);
  const x0 = opt.x0 || 300, w = opt.w || 1320;
  ctx.save(); ctx.globalAlpha *= kk;
  panel(x0, y - 58 + (1 - kk) * 20, w, 116, { r: 18, fill: 'rgba(12,18,32,.9)', stroke: col, lw: 2 });
  text(lab, x0 + 40, y + (1 - kk) * 20, opt.size || 42, { w: 800, align: 'left', color: C.white });
  if (val) text(val, x0 + w - 40, y + (1 - kk) * 20, opt.vsize || 46, { w: 900, align: 'right', color: col });
  ctx.restore();
}
function card(x, y, w, h, head, sub, col, t, t0, opt = {}) {
  const kk = E.back(P(t, t0, .55)); if (kk <= 0) return; if (kk < .05) cue('pop', t0);
  withT(x, y, kk, 0, 1, () => {
    panel(-w / 2, -h / 2, w, h, { r: 20, fill: 'rgba(12,18,32,.92)', stroke: col, lw: 3 });
    if (opt.num) { circle(0, -h / 2 + 62, 34, col); text(opt.num, 0, -h / 2 + 64, 38, { w: 900, color: C.bg0 }); }
    text(head, 0, opt.num ? -h / 2 + 150 : -20, opt.hs || 40, { w: 900, color: col });
    if (sub) text(sub, 0, opt.num ? -h / 2 + 215 : 40, opt.ss || 28, { w: 600, color: C.white });
  });
}
function dots(x, y, n, filled, col) { for (let i = 0; i < n; i++) { circle(x + i * 44, y, 15, i < filled ? col : 'rgba(255,255,255,.12)'); } }
function envelope(x, y, s, col) { withT(x, y, s, 0, 1, () => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineJoin = 'round'; rrect(-60, -40, 120, 80, 8); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-60, -40); ctx.lineTo(0, 8); ctx.lineTo(60, -40); ctx.stroke(); ctx.restore(); }); }

// =================== scenes ===================
SC[0] = (t, s, e) => {
  const k = k_(0);
  const a = vis(t, s, k('문제는'), .4, .4);
  if (a > 0) {
    ctx.save(); ctx.globalAlpha *= a;
    const kh = pop(t, s + .2, .6); if (kh > 0) withT(560, 470, 2.2 * kh, 0, 1, () => I.house(C.white));
    label('올해 오른 재산세', 1280, 330, 44, t, k('재산세를'), { color: C.white, w: 800 });
    stampC('안 내도 될 수 있다', 1280, 450, 60, t, k('안 내도'), C.green);
    popChip('수도 요금', 1120, 620, 40, t, k('수도 요금'), DARKCHIP(C.cyan));
    popChip('쓰레기 요금', 1440, 620, 40, t, k('쓰레기'), DARKCHIP(C.cyan));
    label('일부 돌려받기', 1280, 720, 38, t, k('돌려받을'), { color: C.cyan, w: 800 });
    ctx.restore();
  }
  const b = vis(t, k('문제는'), e, .4, .3);
  if (b > 0) {
    ctx.save(); ctx.globalAlpha *= b;
    quoteBox('신청을 안 하면, 아무도 알려 주지 않는다', 300, 50, t, k('문제는'), C.white);
    popChip('브램턴', 760, 520, 46, t, k('브램턴'), DARKCHIP(C.amber));
    popChip('미시사가', 1160, 520, 46, t, k('미시사가'), DARKCHIP(C.amber));
    stampC('12월 31일 마감', W / 2, 700, 72, t, k('31일'));
    ctx.restore();
  }
};
SC[1] = (t, s, e) => {
  const k = k_(1);
  circle(W / 2, 330, 110 * E.back(P(t, s, .6)), C.red, .9);
  text('지식', W / 2, 310, 58, { w: 900, alpha: E.out(P(t, s + .2, .5)) });
  text('파노라마', W / 2, 365, 40, { w: 700, alpha: E.out(P(t, s + .3, .5)) });
  title('안녕하세요, 지식파노라마입니다', 530, 56, t, s + .2);
  const tq = k('어디서');
  if (t > tq) { cue('pop', tq); const kk = pop(t, tq, .5); withT(W / 2, 680, kk, 0, 1, () => { panel(-560, -60, 1120, 120, { r: 24, stroke: C.amber, lw: 3 }); text('지금 어디서 보고 계신가요?  댓글로 남겨 주세요', 0, 2, 40, { w: 800, color: C.amber }); }); }
  popChip('토론토', 760, 830, 40, t, k('토론토인지'), { bg: C.red });
  popChip('다른 도시', 1160, 830, 40, t, k('다른 도시'), DARKCHIP(C.white));
};
SC[2] = (t, s, e) => {
  const k = k_(2);
  title('예를 들어 볼게요', 220, 54, t, s + .1, { color: C.muted });
  const kp = pop(t, k('일흔두'), .6); if (kp > 0) { cue('pop', k('일흔두')); withT(520, 500, 2.6 * kp, 0, 1, () => I.person(C.amber)); }
  label('노스욕 · 72세 · 혼자 사심', 520, 700, 38, t, k('일흔두'), { color: C.amber, w: 800 });
  popChip('노인 연금 + 캐나다 연금', 1300, 340, 38, t, k('노인 연금'), DARKCHIP(C.white));
  label('소득은 많지 않음', 1300, 420, 34, t, k('많지'), { color: C.muted });
  const tb = k('재산세 고지서'); const kb = E.out(P(t, tb, 1.2));
  if (kb > 0) { [0, 1, 2, 3].forEach(i => { const h = (120 + i * 45) * Math.min(1, kb * 4 - i); if (h > 0) bar(1150 + i * 100, 760, 70, h, i === 3 ? C.red : C.cyan, '', null, 1, 24); }); label('재산세 해마다 ↑', 1300, 810, 34, t, tb, { color: C.red, w: 800 }); }
  popChip('+ 수도 · 쓰레기 요금', 1300, 870, 32, t, k('수도 요금'), DARKCHIP(C.cyan));
  stampC('사실은 안 내도 되는 분', 520, 820, 52, t, k('사실은'), C.green);
};
SC[3] = (t, s, e) => {
  const k = k_(3);
  title('토론토 시 · 재산세, 수도, 쓰레기 요금 지원', 300, 52, t, s + .1);
  label('Property Tax, Water & Solid Waste Relief', W / 2, 400, 40, t, k('영어로'), { color: C.amber, w: 800 });
  const tg = k('주 정부가'); popChip('주 정부 제도', 700, 600, 44, t, tg, DARKCHIP(C.muted)); if (t > tg + .5) xmark(700, 600, 50, t, tg + .5);
  popChip('토론토 시 제도', 1220, 600, 48, t, k('토론토 시 제도'), { bg: C.red });
  label('토론토에 집이 있는 분이 대상', W / 2, 720, 40, t, k('대상'), { color: C.white, w: 700 });
  label('다른 도시 제도도 뒤에서', W / 2, 820, 34, t, k('다른 도시'), { color: C.muted });
};
SC[4] = (t, s, e) => {
  const k = k_(4);
  title('네 가지 제도', 210, 60, t, s + .1);
  const C4 = [['재산세 인상분 취소', '오른 만큼 안 냄', C.green, '첫 번째'], ['재산세 인상분 유예', '오른 만큼 나중에', C.amber, '두 번째'], ['수도 요금 환급', '물값 일부 환급', C.cyan, '세 번째'], ['쓰레기 요금 환급', '통 크기별 환급', C.cyan, '네 번째']];
  C4.forEach(([h, sub, col, kw], i) => card(330 + i * 420, 520, 380, 400, h, sub, col, t, k(kw), { num: String(i + 1), hs: 34, ss: 28 }));
  const td = k('다만'); const kd = E.out(P(t, td, .5));
  if (kd > 0) { ctx.save(); ctx.globalAlpha *= kd; panel(560, 780, 380, 80, { r: 16, fill: 'rgba(255,181,71,.15)', stroke: C.amber, lw: 2 }); text('집 팔면 미룬 돈 갚기', 750, 820, 32, { w: 800, color: C.amber }); ctx.restore(); }
};
SC[5] = (t, s, e) => {
  const k = k_(5);
  title('공통 조건 3가지', 210, 60, t, s + .1);
  row(380, '① 집주인 + 배우자 소득 합계', '$62,000 이하', t, k('첫째'), C.amber);
  row(540, '② 1년 이상 소유 + 실제 거주', '1년+', t, k('둘째'), C.cyan);
  row(700, '③ 밀린 재산세 · 수도 요금', '없어야', t, k('셋째'), C.red);
};
SC[6] = (t, s, e) => {
  const k = k_(6);
  title('나이 · 장애 조건 (하나만 해당되면)', 200, 52, t, s + .1);
  const R6 = [['65세 이상', 4, '65세'], ['장애 급여 수급', 4, '장애 급여'], ['60~64세 + GIS 또는 배우자 수당', 4, '60세'], ['50세 이상 + 직장 연금', 3, '50세']];
  R6.forEach(([lab, n, kw], i) => { const tt = at(6, kw), y = 330 + i * 130, kk = E.out(P(t, tt, .5)); if (kk <= 0) return; if (kk < .05) cue('pop', tt);
    ctx.save(); ctx.globalAlpha *= kk; panel(260, y - 52, 1400, 104, { r: 16, fill: 'rgba(12,18,32,.9)', stroke: C.line });
    text(lab, 300, y, 40, { w: 800, align: 'left' }); dots(1300, y, 4, n, n === 4 ? C.green : C.amber); text(n + '/4', 1520, y, 38, { w: 900, color: n === 4 ? C.green : C.amber, align: 'left' }); ctx.restore(); });
  label('※ 재산세 취소 제외', 1300, 770, 28, t, at(6, '재산세 취소만'), { color: C.amber });
  popChip('나이는 그해 12월 31일 기준', W / 2, 860, 38, t, at(6, '12월 31일'), DARKCHIP(C.white));
};
SC[7] = (t, s, e) => {
  const k = k_(7);
  title('재산세 취소의 추가 조건', 220, 54, t, s + .1);
  label('집 평가액', W / 2, 340, 40, t, k('평가액이'), { color: C.muted });
  bigNum('$975,000 이하', W / 2, 440, 110, t, k('97만'), C.amber);
  const tm = k('시장에서'); popChip('시장 가격', 700, 640, 44, t, tm, DARKCHIP(C.muted)); if (t > tm + .5) xmark(700, 640, 50, t, tm + .5);
  popChip('고지서에 적힌 평가액', 1220, 640, 46, t, k('고지서에'), { bg: C.green, color: C.bg0 }); check(1220, 560, 30, t, k('고지서에') + .3);
  quoteBox('미리 포기하지 말고, 고지서부터 확인', 830, 42, t, k('포기하지'), C.white);
};
SC[8] = (t, s, e) => {
  const k = k_(8);
  title('수도 요금 환급', 210, 60, t, s + .1);
  popChip('수도 계량기', 560, 360, 40, t, k('계량기'), DARKCHIP(C.cyan));
  popChip('1년 400㎥ 미만', 560, 480, 40, t, k('400'), DARKCHIP(C.cyan));
  donut(1300, 430, 150, .3, P(t, k('30%'), 1.0), C.cyan, 34);
  if (t > k('30%')) { cue('pop', k('30%')); text('30%', 1300, 410, 80, { w: 900, color: C.cyan }); text('물값 환급', 1300, 480, 30, { w: 700, color: C.white }); }
  label('2026년 기준 1㎥당 약 $1.46', 1300, 650, 36, t, k('1달러'), { color: C.white, w: 800 });
  const te = k('150'); const ke = E.out(P(t, te, .5));
  if (ke > 0) { ctx.save(); ctx.globalAlpha *= ke; panel(360, 730, 1200, 120, { r: 20, stroke: C.green, lw: 3 }); text('예) 1년 150㎥ × $1.46 ≈ $200 남짓 환급', W / 2, 790, 44, { w: 900, color: C.green }); ctx.restore(); cue('pop', te); }
};
SC[9] = (t, s, e) => {
  const k = k_(9);
  title('쓰레기 요금 환급 (2026년, 1년)', 210, 54, t, s + .1);
  barChart([{ label: '작은 통', val: 227, t0: k('작은 통'), color: C.green, text: '$227' }, { label: '중간 통', val: 163, t0: k('중간 통'), color: C.cyan, text: '$163' },
            { label: '큰 통', val: 72, t0: k('큰 통'), color: C.amber, text: '$72' }, { label: '봉투만', val: 215, t0: k('봉투만'), color: C.green, text: '$215' },
            { label: '특대형', val: 0.01, t0: k('특대형'), color: C.red, text: '$0' }], 300, 760, 1320, 400, 240, t, { gap: 60, lsize: 30, vsize: 40 });
  stampC('특대형은 0원', 1580, 300, 50, t, k('한 푼도'));
  popChip('311 전화 → 통 줄이기 (수수료 없음)', W / 2, 860, 38, t, k('311'), { bg: C.green, color: C.bg0 });
};
SC[10] = (t, s, e) => {
  const k = k_(10);
  title('코업(Co-op) 지원금', 220, 64, t, s + .1, { color: C.amber });
  label('비영리 코업 1년 이상 거주 · 저소득 어르신이나 장애인', W / 2, 330, 36, t, k('비영리'), { color: C.white, w: 700 });
  label('재산세 고지서가 없어도 신청 가능', W / 2, 400, 34, t, k('고지서가'), { color: C.muted });
  card(560, 640, 340, 260, '$50', '재산세', C.green, t, k('50달러'), { hs: 80, ss: 34 });
  card(960, 640, 340, 260, '$200', '수도', C.cyan, t, k('200달러'), { hs: 80, ss: 34 });
  card(1360, 640, 340, 260, '$163', '쓰레기', C.amber, t, k('163달러'), { hs: 80, ss: 34 });
};

// 11 co-op application form walkthrough (mock-up of the 2026 Co-operative Housing Grant Program application)
function box(x, y, on, t, t0) { ctx.save(); ctx.strokeStyle = '#1b2433'; ctx.lineWidth = 3; ctx.strokeRect(x - 13, y - 13, 26, 26); ctx.restore(); if (on && t > t0) { ctx.save(); ctx.strokeStyle = '#0a8f4f'; ctx.lineWidth = 5; ctx.lineCap = 'round'; const k = E.out(P(t, t0, .35)); ctx.beginPath(); ctx.moveTo(x - 9, y); ctx.lineTo(x - 2, y + 8 * Math.min(1, k * 2)); if (k > .5) ctx.lineTo(x - 2 + 13 * (k - .5) * 2, y + 8 - 18 * (k - .5) * 2); ctx.stroke(); ctx.restore(); if (k < .1) cue('blip', t0); } }
function fieldLine(x, y, w, lab, val, t, t0) { text(lab, x, y - 30, 17, { w: 600, align: 'left', color: '#55607a' }); line(x, y + 14, x + w, y + 14, '#9aa3b5', 2); if (val && t > t0) text(val, x + 8, y + 2, 24, { w: 700, align: 'left', color: '#1a3d8f', alpha: E.out(P(t, t0, .4)) }); }
SC[11] = (t, s, e) => {
  const k = k_(11);
  const ka = E.out(P(t, s, .6)); if (ka <= 0) return;
  ctx.save(); ctx.globalAlpha *= ka;
  const X = 640, Y = 140, PW = 1060, PH = 760;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 30; ctx.fillStyle = '#f4f1ea'; ctx.fillRect(X, Y + (1 - ka) * 40, PW, PH); ctx.restore();
  text('Application', X + PW - 30, Y + 36, 22, { w: 800, align: 'right', color: '#1b2433' });
  text('2026 Co-operative Housing Grant Program', X + PW - 30, Y + 66, 20, { w: 700, align: 'right', color: '#1b2433' });
  // section 1
  const t1 = k('시니어인지'), t1b = k('지원금에');
  text('I am applying as a low income', X + 30, Y + 125, 20, { w: 600, align: 'left', color: '#1b2433' });
  box(X + 360, Y + 125, true, t, t1 + .4); text('Senior', X + 382, Y + 125, 20, { w: 600, align: 'left', color: '#1b2433' });
  box(X + 500, Y + 125, false, t, 0); text('Person with disabilities', X + 522, Y + 125, 20, { w: 600, align: 'left', color: '#1b2433' });
  [['Property Tax Grant', 30], ['Water Grant', 330], ['Solid Waste Grant', 560]].forEach(([l, dx], i) => { box(X + dx + 13, Y + 175, true, t, t1b + .3 + i * .25); text(l, X + dx + 36, Y + 175, 20, { w: 600, align: 'left', color: '#1b2433' }); });
  // section 2
  const t2 = k('이름과');
  fieldLine(X + 30, Y + 270, 480, 'Applicant Name (First and Last)', 'Kim, Young-hee', t, t2);
  fieldLine(X + 560, Y + 270, 220, 'Date of Birth (dd/mm/yyyy)', '15/03/1954', t, t2 + .5);
  fieldLine(X + 820, Y + 270, 210, 'Telephone Number', '416-000-0000', t, t2 + .9);
  fieldLine(X + 30, Y + 345, 620, 'Property Address', '123 Example St.', t, t2 + 1.3);
  fieldLine(X + 30, Y + 420, 620, 'Housing Co-Operative Name', 'Example Co-op', t, t2 + 1.7);
  // section 3
  const t3 = k('배우자와');
  fieldLine(X + 30, Y + 515, 560, 'Spouse Name', 'Kim, Chul-su', t, t3 + .3);
  text('Resides at the Property', X + 650, Y + 495, 18, { w: 600, align: 'left', color: '#55607a' });
  box(X + 663, Y + 525, true, t, k('같이 사는지')); text('Yes', X + 685, Y + 525, 20, { w: 600, align: 'left', color: '#1b2433' });
  box(X + 763, Y + 525, false, t, 0); text('No', X + 785, Y + 525, 20, { w: 600, align: 'left', color: '#1b2433' });
  // section 4
  const t4 = k('서명하고');
  text('Signature(s)', X + 30, Y + 600, 20, { w: 800, align: 'left', color: '#1b2433' });
  fieldLine(X + 30, Y + 660, 560, 'Applicant - Primary Member', '~ Y. Kim', t, t4 + .2);
  fieldLine(X + 650, Y + 660, 300, 'Date (dd/mm/yyyy)', '01/04/2027', t, t4 + .6);
  fieldLine(X + 30, Y + 725, 560, 'Spouse (if applicable)', '~ C. Kim', t, t4 + .9);
  // highlight + Korean labels
  const S = [[t1, 95, 115, '① 신청 유형 · 지원금 체크'], [t2, 225, 225, '② 신청인 정보'], [t3, 470, 85, '③ 배우자 · 조합원'], [t4, 575, 175, '④ 서명 · 날짜']];
  let cur = -1; S.forEach((q, i) => { if (t >= q[0] - .2) cur = i; });
  S.forEach(([tt, yy, hh, lab], i) => {
    const kk = E.out(P(t, tt - .2, .4)); if (kk <= 0) return; if (kk < .05) cue('pop', tt - .2);
    const act = i === cur;
    ctx.save(); ctx.globalAlpha *= act ? 1 : .45; ctx.strokeStyle = C.amber; ctx.lineWidth = act ? 5 : 2; ctx.strokeRect(X + 10, Y + yy, PW - 20, hh); ctx.restore();
    chip(lab, 320, Y + yy + hh / 2, 30, act ? { bg: C.amber, color: C.bg0 } : DARKCHIP(C.muted));
  });
  const tb = k('생년월일은'); const kb = E.out(P(t, tb, .4));
  if (kb > 0 && t < t3) { ctx.save(); ctx.globalAlpha *= kb; panel(X + 520, Y + 290, 330, 60, { r: 12, fill: C.red, stroke: null }); text('dd/mm/yyyy = 일/월/년', X + 685, Y + 320, 26, { w: 900, color: C.white }); ctx.restore(); }
  const tm = k('우편이나'); popChip('서류 첨부 → 우편 · 팩스', 1170, Y + PH - 30, 34, t, tm, { bg: C.green, color: C.bg0 });
  const tf = k('처음 신청하신다면'); const kf = E.out(P(t, tf, .4));
  if (kf > 0) { ctx.save(); ctx.globalAlpha *= kf; panel(X + 120, Y + 300, PW - 240, 150, { r: 20, fill: 'rgba(12,18,32,.95)', stroke: C.amber, lw: 4 }); text('처음 신청이라면', X + PW / 2, Y + 345, 34, { w: 800, color: C.amber }); text('코업 거주 계약서 사본도 함께!', X + PW / 2, Y + 405, 44, { w: 900, color: C.white }); ctx.restore(); cue('stamp', tf); }
  ctx.restore();
};
SC[12] = (t, s, e) => {
  const k = k_(12);
  const a = vis(t, s, k('이제'), .4, .4);
  if (a > 0) {
    ctx.save(); ctx.globalAlpha *= a;
    title('잠깐만요!', 300, 80, t, s + .1, { color: C.amber });
    subscribeRow(W / 2, 520, t, k('구독'), { bell: false });
    popChip('부모님께 공유하기', W / 2, 700, 46, t, k('공유'), { bg: C.green, color: C.bg0 });
    ctx.restore();
  }
  const b = vis(t, k('이제'), e, .4, .3);
  if (b > 0) { ctx.save(); ctx.globalAlpha *= b; title('신청 방법', 480, 100, t, k('이제')); ctx.restore(); if (t >= k('이제')) cue('impact', k('이제')); }
};
SC[13] = (t, s, e) => {
  const k = k_(13);
  stampC('해마다 새로 신청', W / 2, 300, 70, t, k('해마다'));
  label('작년에 받았어도, 다시 안 하면 끊김', W / 2, 430, 40, t, k('끊기거든요'), { color: C.white, w: 700 });
  const tu = k('우편'); const ku = pop(t, tu, .5); if (ku > 0) { cue('pop', tu); withT(700, 620, ku, 0, 1, () => { envelope(0, 0, 1.1, C.cyan); text('우편', 0, 90, 40, { w: 800, color: C.cyan }); }); }
  const tf = k('팩스'); const kf = pop(t, tf, .5); if (kf > 0) { cue('pop', tf); withT(1220, 620, kf, 0, 1, () => { panel(-70, -50, 140, 100, { r: 10, stroke: C.cyan, lw: 5, fill: 'rgba(0,0,0,0)' }); text('FAX', 0, 2, 36, { w: 900, color: C.cyan }); text('팩스', 0, 90, 40, { w: 800, color: C.cyan }); }); }
  label('주소 · 팩스 번호는 설명란에', W / 2, 850, 38, t, k('설명란'), { color: C.amber, w: 800 });
};
SC[14] = (t, s, e) => {
  const k = k_(14);
  title('준비할 서류 3가지', 210, 60, t, s + .1);
  card(400, 560, 480, 420, '세금 신고 결과 통지서', 'Notice of Assessment', C.amber, t, k('첫째'), { num: '1', hs: 34, ss: 28 });
  card(960, 560, 480, 420, '나이 증명', '출생증명서 · 운전면허증', C.cyan, t, k('둘째'), { num: '2', hs: 40, ss: 28 });
  card(1520, 560, 480, 420, '급여 증명', 'GIS · 배우자 수당 · 연금 · 장애 급여', C.green, t, k('셋째'), { num: '3', hs: 40, ss: 24 });
  label('집주인 모두 + 배우자 것', 400, 830, 30, t, k('모두와'), { color: C.white });
};
SC[15] = (t, s, e) => {
  const k = k_(15);
  title('정말 중요한 것', 220, 60, t, s + .1, { color: C.red });
  popChip('세금 신고', 520, 450, 50, t, k('세금 신고를'), { bg: C.cyan, color: C.bg0 });
  arrow(680, 450, 820, 450, C.white, 6, E.out(P(t, k('나오잖아요'), .5)));
  popChip('통지서', 960, 450, 50, t, k('나오잖아요'), DARKCHIP(C.white));
  arrow(1100, 450, 1240, 450, C.white, 6, E.out(P(t, k('나오잖아요') + .4, .5)));
  popChip('신청 가능', 1400, 450, 50, t, k('나오잖아요') + .6, { bg: C.green, color: C.bg0 });
  const tx = k('안 하시는'); if (t > tx) { xmark(520, 450, 70, t, tx); cue('buzz', tx); }
  stampC('소득이 적을수록 세금 신고는 꼭!', W / 2, 720, 60, t, k('소득이 적을수록'));
};
SC[16] = (t, s, e) => {
  const k = k_(16);
  const a = vis(t, s, k('승인되면'), .4, .4);
  if (a > 0) {
    ctx.save(); ctx.globalAlpha *= a;
    title('마감', 220, 64, t, s + .1);
    row(420, '2026년분', '11월 2일 마감 (종료)', t, k('11월'), C.red);
    row(580, '2027년분', '내년 봄 신청 시작', t, k('내년 봄'), C.green);
    label('지금부터 서류를 챙겨 두기', W / 2, 740, 40, t, k('챙겨'), { color: C.white, w: 700 });
    ctx.restore();
  }
  const b = vis(t, k('승인되면'), e, .4, .3);
  if (b > 0) {
    ctx.save(); ctx.globalAlpha *= b;
    title('승인되면', 220, 60, t, k('승인되면'));
    row(400, '재산세 계정에 바로 반영', '✓', t, k('반영'), C.green);
    row(560, '이미 다 냈다면 수표로 환급', '최대 120일', t, k('120일'), C.cyan);
    const tw = k('다르게'); const kw2 = E.out(P(t, tw, .5));
    if (kw2 > 0) { ctx.save(); ctx.globalAlpha *= kw2; panel(300, 680, 1320, 140, { r: 20, fill: 'rgba(255,59,71,.15)', stroke: C.red, lw: 3 }); text('사실과 다르게 적으면 → 전액 반환 + 매달 1.25% 이자', W / 2, 750, 42, { w: 900, color: C.red }); ctx.restore(); cue('buzz', tw); }
    ctx.restore();
  }
};
SC[17] = (t, s, e) => {
  const k = k_(17);
  title('다른 도시에 사신다면', 200, 58, t, s + .1);
  card(400, 420, 500, 230, '브램턴', '$590 · 12월 31일 마감', C.red, t, k('브램턴'), { hs: 50, ss: 32 });
  card(960, 420, 500, 230, '미시사가', '재산세 환급 · 12월 31일 마감', C.red, t, k('미시사가'), { hs: 50, ss: 30 });
  card(1520, 420, 500, 230, '해밀턴', '재산세 $241 + 수도 $175', C.amber, t, k('해밀턴'), { hs: 50, ss: 30 });
  card(680, 700, 500, 200, '마컴', '재산세 인상분 유예', C.cyan, t, k('마컴'), { hs: 46, ss: 30 });
  card(1240, 700, 500, 200, '본 · 리치먼드힐 · 오타와', '비슷한 제도 있음', C.cyan, t, k('본이나'), { hs: 38, ss: 30 });
  label('시청 홈페이지에서 "Property Tax Relief" 검색', W / 2, 860, 32, t, k('찾아보세요'), { color: C.amber, w: 700 });
};
SC[18] = (t, s, e) => {
  const k = k_(18);
  title('주 정부 지원도 있어요', 230, 58, t, s + .1);
  label('온타리오 시니어 재산세 지원금 (64세 이상 집주인)', W / 2, 360, 38, t, k('64세'), { color: C.white, w: 700 });
  bigNum('최대 $500', W / 2, 500, 140, t, k('500달러'), C.green);
  popChip('세금 신고만 하면 신청', W / 2, 680, 44, t, k('세금 신고만'), { bg: C.green, color: C.bg0 });
  label('자세한 내용: 세금 신고 혜택 영상', W / 2, 800, 34, t, k('앞선'), { color: C.muted });
};
SC[19] = (t, s, e) => {
  const k = k_(19);
  title('정리', 200, 64, t, s + .1);
  const L = [['토론토 집주인 · 65세 이상 또는 장애 급여', '65세'], ['집주인 + 배우자 소득 $62,000 이하', '6만'], ['재산세 취소·유예 + 수도·쓰레기 환급', '취소하거나'], ['해마다 신청 · 2027년분은 내년 봄', '해마다'], ['그 전에 세금 신고부터!', '세금 신고부터']];
  L.forEach(([lab, kw], i) => { const tt = at(19, kw), kk = E.out(P(t, tt, .4)); if (kk <= 0) return; if (kk < .05) cue('pop', tt);
    const y = 330 + i * 110; check(380, y, 24, t, tt, i === 4 ? C.amber : C.green); text(lab, 440, y, 42, { w: 800, align: 'left', alpha: kk, color: i === 4 ? C.amber : C.white }); });
};
SC[20] = (t, s, e) => {
  const k = k_(20);
  const kp = pop(t, s + .2, .6); if (kp > 0) withT(520, 520, 2.6 * kp, 0, 1, () => I.person(C.amber));
  label('노스욕 어머니', 520, 720, 40, t, s + .3, { color: C.amber, w: 800 });
  [['올해 세금 신고', '세금 신고를'], ['내년 봄에 신청', '내년 봄에'], ['작은 쓰레기통으로', '쓰레기통도']].forEach(([lab, kw], i) => {
    const tt = at(20, kw), kk = E.out(P(t, tt, .4)); if (kk <= 0) return; if (kk < .05) cue('pop', tt);
    const y = 380 + i * 140; check(1000, y, 26, t, tt); text(lab, 1060, y, 50, { w: 900, align: 'left', alpha: kk }); });
};
SC[21] = (t, s, e) => {
  const k = k_(21);
  const a = vis(t, s, k('도움이'), .4, .4);
  if (a > 0) {
    ctx.save(); ctx.globalAlpha *= a;
    title('부모님은 이 제도를 받고 계신가요?', 300, 58, t, s + .1);
    quoteBox('댓글로 경험을 나눠 주세요', 520, 50, t, k('댓글로'), C.amber);
    label('궁금한 점도 남겨 주시면 답해 드릴게요', W / 2, 680, 40, t, k('궁금한'), { color: C.white, w: 700 });
    ctx.restore();
  }
  const b = vis(t, k('도움이'), e, .4, .3);
  if (b > 0) {
    ctx.save(); ctx.globalAlpha *= b;
    subscribeRow(W / 2, 400, t, k('구독과'));
    circle(W / 2, 640, 80 * E.back(P(t, k('감사합니다'), .6)), C.red, .9);
    text('지식파노라마', W / 2, 640, 40, { w: 900, alpha: E.out(P(t, k('지식파노라마'), .5)) });
    label('끝까지 시청해 주셔서 감사합니다', W / 2, 800, 40, t, k('감사합니다'), { color: C.white });
    ctx.restore();
  }
};
