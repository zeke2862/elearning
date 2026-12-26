// 彩珠列車的共用地圖（打字版、JB2 版都用這一份）
// ---------- 軌道 ----------
const BASE = { x: 480, y: 270 };   // 發射台位置，跟著地圖換
// 自己設計的地圖：每一張都裁成一樣長（難度才公平），每一局隨機換一張
const TRACK = 2600;
function makePath(points) {
  const pts = [];
  for (const [x, y] of points) {
    const p = pts[pts.length - 1];
    if (!p) { pts.push({ x, y, d: 0 }); continue; }
    const step = Math.hypot(x - p.x, y - p.y), d = p.d + step;
    if (d >= TRACK) { const k = (TRACK - p.d) / step; pts.push({ x: p.x + (x - p.x) * k, y: p.y + (y - p.y) * k, d: TRACK }); break; }
    pts.push({ x, y, d });
  }
  return pts;
}
// 折線型：給轉彎點，轉角修圓
function corners(c, r = 45) {
  const out = [c[0]];
  for (let i = 1; i < c.length - 1; i++) {
    const near = q => { const dx = q[0] - c[i][0], dy = q[1] - c[i][1], l = Math.hypot(dx, dy), k = Math.min(r, l / 2) / l; return [c[i][0] + dx * k, c[i][1] + dy * k]; };
    const a = near(c[i - 1]), b = near(c[i + 1]);
    for (let t = 0; t <= 1.001; t += .1) out.push([0, 1].map(j => (1 - t) * (1 - t) * a[j] + 2 * t * (1 - t) * c[i][j] + t * t * b[j]));
  }
  out.push(c[c.length - 1]);
  return out;
}
const sin = Math.sin, cos = Math.cos, PI = Math.PI;
// 曲線型：f(圈數) 回傳座標
const curve = (turns, f) => Array.from({ length: Math.round(turns * 400) + 1 }, (_, i) => f(i / 400));
const ring = k => -PI / 2 + k * 2 * PI;
// 每張：名稱、路線、發射台位置。路線都是自己設計的
const MAPS = [
  ['大螺旋', curve(2.6, k => [480 + (450 - 105 * k) * cos(PI + k * 2 * PI), 270 + (245 - 72 * k) * sin(PI + k * 2 * PI)]), [480, 270]],
  ['方形迷城', corners([[20, 35], [925, 35], [925, 505], [45, 505], [45, 120], [830, 120], [830, 420], [140, 420], [140, 210], [700, 210]]), [480, 320]],
  ['愛心', curve(2.2, k => { const t = k * 2 * PI, z = 16.5 - 4 * k; return [480 + 1.5 * z * 16 * sin(t) ** 3, 250 - z * (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t))]; }), [480, 250]],
  ['大 W', corners([[30, 30], [180, 500], [330, 80], [480, 500], [630, 80], [780, 500], [930, 30]], 60), [480, 130]],
  ['直立水管', corners([[60, 10], [60, 490], [200, 490], [200, 50], [340, 50], [340, 490], [480, 490], [480, 50], [620, 50], [620, 490]], 70), [800, 270]],
  ['城堡大門', corners([[45, 535], [45, 40], [915, 40], [915, 500], [780, 500], [780, 160], [180, 160], [180, 500], [320, 500], [320, 290], [700, 290]]), [480, 440]],
  ['閃電', corners([[20, 40], [900, 40], [80, 270], [900, 270], [80, 505], [930, 505]], 60), [850, 390]],
  ['大星星', corners((() => { const pts = [[480, 25]]; for (let i = 1; i <= 17; i++) { const inner = i % 2, a = -PI / 2 + i * PI / 5, q = i > 10 ? .62 : 1; pts.push([480 + (inner ? 235 : 455) * q * cos(a), 285 + (inner ? 130 : 265) * q * sin(a)]); } return pts; })(), 35), [480, 285]],
  ['金字塔', corners([[30, 505], [480, 30], [930, 505], [150, 505], [480, 150], [760, 440], [280, 440], [480, 250], [590, 370]], 55), [860, 90]],
  ['花朵', curve(1.9, k => { const r = 1 - .36 * k + .13 * cos(ring(k) * 6); return [480 + 405 * r * cos(ring(k)), 270 + 232 * r * sin(ring(k))]; }), [480, 270]],
  ['迷宮', corners([[30, 30], [210, 30], [210, 480], [360, 480], [360, 110], [560, 110], [560, 500], [730, 500], [730, 40], [910, 40], [910, 510]]), [460, 300]],
  ['蛇行山路', corners([[20, 60], [250, 150], [480, 40], [710, 150], [920, 50], [920, 270], [710, 340], [480, 230], [250, 340], [50, 260], [50, 450], [250, 510], [480, 410], [710, 510], [920, 440]], 60), [830, 230]]
].map(([name, pts, base]) => [name, makePath(pts), base]);
let PATH = MAPS[0][1], END = TRACK, mapNo = -1;
function pickMap() {
  const want = +(location.search.match(/[?&]map=(\d+)/) || [])[1];   // 老師測試用：?map=1～12
  let n; do { n = Math.random() * MAPS.length | 0; } while (n === mapNo);   // 不連續兩局同一張
  if (MAPS[want - 1]) n = want - 1;
  mapNo = n; PATH = MAPS[n][1]; [BASE.x, BASE.y] = MAPS[n][2]; END = PATH[PATH.length - 1].d;
  return MAPS[n][0];
}
// 軌道上距離起點 d 的位置與方向
function at(d) {
  let lo = 0, hi = PATH.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (PATH[m].d < d) lo = m; else hi = m; }
  const a = PATH[lo], b = PATH[hi], k = (d - a.d) / ((b.d - a.d) || 1);
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, ang: Math.atan2(b.y - a.y, b.x - a.x) };
}
