// =============================================================
// 輸入法卡帶：五種新玩法＋檢定用的「逐句練習」
//   每個玩法：setup(G) 擺場景、update(G,dt) 每格移動、onComplete(G,t) 打完一個目標
//   「打」就是遊戲動作：打完障礙物上的字才跳過、打完怪物頭上的字塔才開火……
// =============================================================
(function () {
  const C = window.TYPING_CONFIG, TK = window.TK;
  const { rand, pick, esc } = TK;
  const lerp = (a, b, k) => a + (b - a) * Math.max(0, Math.min(1, k));
  const el = (cls, html, parent) => { const d = document.createElement('div'); d.className = cls; if (html != null) d.innerHTML = html; (parent || TK.current.arena).appendChild(d); return d; };
  const lenUnits = (t, lang) => (lang === 'en' ? t.chars.length : t.chars.length * 2.5);   // 中文一個字約等於英文 2.5 個字母的份量
  // 塔防魔王：英文一次兩個單字；中文一次一個字（或一個完整的詞），所以中文魔王血多一倍
  const bossText = G => G.lang === 'en' ? G.src.long().split(' ').filter(Boolean).slice(0, 2).join(' ') : G.src.short();
  const bossLives = G => C.tower.bossWords * (G.lang === 'en' ? 1 : 2);
  TK.MODES = {};

  // ---------------------------------------------------------- 跑酷
  TK.MODES.parkour = {
    id: 'parkour', icon: '🏃', name: '跑酷', kind: 'short', seconds: C.parkour.seconds, hearts: C.parkour.hearts,
    desc: '障礙物上有字，在撞到之前打完，勇者就跳過去。越跑越快！',
    setup(G) {
      const P = C.parkour;
      G.arena.innerHTML = '<div class="pk-sky"></div><div class="pk-hill"></div><div class="pk-ground"></div>';
      G.groundY = () => G.H() * 0.74;
      G.runner = el('pk-runner', '<span>🏃</span>');
      G.speed = P.startSpeed; G.dist = 0; G.nextSpawn = 0.6;
    },
    hudExtra: G => `<span>📏 ${Math.floor(G.dist)} 公尺</span>`,
    suggest: G => G.targets.filter(t => t.targetable).sort((a, b) => a.x - b.x)[0],
    update(G, dt) {
      // 速度最多加到第 90 秒的程度（文章段落玩 10 分鐘也不會越跑越快到打不完）
      const P = C.parkour, ref = Math.min(G.t, P.seconds), k = ref / P.seconds;
      G.speed = P.startSpeed + P.speedUpPerSec * ref;
      G.dist += G.speed * dt / 20;
      G.arena.style.setProperty('--pk-speed', (60 / G.speed * 6).toFixed(2) + 's');
      G.nextSpawn -= dt;
      if (G.nextSpawn <= 0) {
        const t = G.addTarget(G.src.short(G.firstChars()), { sprite: pick(['🪨', '🌵', '🚧', '🪵', '🔥', '🧱']), cls: 'pk-ob' });
        t.x = G.W() + 10; t.y = G.groundY() - 92;
        G.nextSpawn = lerp(P.gapSec[0], P.gapSec[1], k) * (0.8 + 0.25 * Math.min(4, t.chars.length / (G.lang === 'en' ? 4 : 1.5)));
      }
      const rx = G.W() * 0.12;
      G.runner.style.left = rx + 'px'; G.runner.style.top = (G.groundY() - 64) + 'px';
      G.targets.slice().forEach(t => {
        t.x -= G.speed * dt; t.prio = -t.x;
        if (t.alive && t.x < rx + 34 && t.x > rx - 40) {
          G.hearts--; G.remove(t, 'crash');
          G.runner.classList.remove('hurt'); void G.runner.offsetWidth; G.runner.classList.add('hurt');
          G.toast('💥 撞到了！'); G.setHud();
          if (G.hearts <= 0) G.end(false, { reason: '勇者撞倒了' });
        } else if (t.x < -120) G.remove(t);
      });
    },
    onComplete(G, t) {
      G.score += 10 + lenUnits(t, G.lang) * 2;
      G.runner.classList.remove('jump'); void G.runner.offsetWidth; G.runner.classList.add('jump');
      G.floatText(t.x, t.y - 10, '+跳過！', 'good');
      G.remove(t, 'boom');
    }
  };

  // ---------------------------------------------------------- 塔防
  TK.MODES.tower = {
    id: 'tower', icon: '🏰', name: '塔防', kind: 'short',
    desc: '怪物頭上有字，打第一個字就瞄準它，打完箭塔就開火。守住城堡！',
    setup(G) {
      const T = C.tower;
      G.arena.innerHTML = '<div class="td-field"><div class="td-lane"></div><div class="td-lane"></div><div class="td-lane"></div></div>';
      G.castle = el('td-castle', '🏰'); G.towerEl = el('td-tower', '🗼');
      G.hp = T.castleHp; G.wave = 0; G.toSpawn = 0; G.spawnT = 0; G.waveGap = 1.5;
      G.startWave = () => {
        G.wave++; G.toSpawn = T.waves[G.wave - 1]; G.spawnT = 1.2;
        G.toast(G.wave === T.waves.length ? '👑 魔王來了！' : `🌊 第 ${G.wave} 波`, 'big');
      };
      G.startWave();
    },
    hudExtra: G => `<span>🏰 ${G.hp}/${C.tower.castleHp}</span><span>🌊 ${G.wave}/${C.tower.waves.length}</span>`,
    suggest: G => G.targets.filter(t => t.targetable).sort((a, b) => a.x - b.x)[0],
    update(G, dt) {
      const T = C.tower, last = G.wave === T.waves.length;
      const lanes = [0.27, 0.52, 0.77].map(f => G.H() * f - 40);
      if (G.toSpawn > 0) {
        G.spawnT -= dt;
        if (G.spawnT <= 0) {
          G.toSpawn--; G.spawnT = rand(1.3, 2.4) - G.wave * 0.12;
          const boss = last;
          const t = G.addTarget(boss ? bossText(G) : G.src.short(G.firstChars()),
            { sprite: boss ? '🐉' : pick(['👾', '👹', '👻', '🧟', '🦇', '🕷️', '🐗']), cls: boss ? 'td-mon boss' : 'td-mon', extra: boss ? '<div class="bossbar"><i></i></div>' : '' });
          t.boss = boss; t.lives = boss ? bossLives(G) : 1; t.maxLives = t.lives;
          t.x = G.W() + 10; t.y = boss ? G.H() * 0.45 - 60 : pick(lanes);
          const ws = lerp(T.walkSec[0], T.walkSec[1], (G.wave - 1) / (T.waves.length - 1)) * (boss ? 1.6 : 1);
          t.v = (G.W() - 110) / ws;
        }
      }
      G.targets.slice().forEach(t => {
        t.x -= t.v * dt; t.prio = -t.x;
        if (t.alive && t.x < 70) {
          G.hp -= t.boss ? 4 : 1; G.remove(t, 'crash');
          G.castle.classList.remove('hurt'); void G.castle.offsetWidth; G.castle.classList.add('hurt');
          G.setHud();
          if (G.hp <= 0) G.end(false, { reason: '城堡被攻破了' });
        }
      });
      if (!G.over && G.toSpawn === 0 && G.targets.length === 0) {
        G.waveGap -= dt;
        if (G.waveGap <= 0) { G.waveGap = 1.8; if (last) G.end(true, { reason: '守住城堡！' }); else G.startWave(); }
      }
    },
    onComplete(G, t) {
      const shot = el('td-shot', '⚡'); shot.style.left = '80px'; shot.style.top = (G.H() * 0.5 - 30) + 'px';
      requestAnimationFrame(() => { shot.style.left = (t.x + 10) + 'px'; shot.style.top = (t.y + 30) + 'px'; });
      setTimeout(() => shot.remove(), 300);
      G.score += 10 + lenUnits(t, G.lang) * 3;
      t.lives--;
      if (t.lives > 0) {   // 魔王：要打好幾段才倒
        const s = bossText(G);
        t.text = s; t.chars = Array.from(s); t.pos = 0; G.drawLabel(t);
        t.el.querySelector('.bossbar i').style.width = (t.lives / t.maxLives * 100) + '%';
        t.x = Math.min(G.W() - 80, t.x + 90);
        G.floatText(t.x, t.y, '魔王受傷！', 'good');
      } else { G.floatText(t.x, t.y, '+' + Math.round(10 + lenUnits(t, G.lang) * 3), 'good'); G.remove(t, 'boom'); }
    }
  };

  // ---------------------------------------------------------- 卡牌對戰
  const CARD_TYPES = [
    { k: 'atk', icon: '⚔️', name: '攻擊', w: 5 }, { k: 'def', icon: '🛡️', name: '護盾', w: 2 },
    { k: 'heal', icon: '💚', name: '治療', w: 2 }, { k: 'pow', icon: '⚡', name: '重擊', w: 1 }
  ];
  const pickType = () => { const all = CARD_TYPES.flatMap(c => Array(c.w).fill(c)); return pick(all); };
  TK.MODES.cards = {
    id: 'cards', icon: '🃏', name: '卡牌對戰', kind: 'short',
    desc: '手上的卡牌寫著卡名，打出卡名就出牌。字越長，傷害越高！',
    setup(G) {
      const K = C.cards;
      G.arena.innerHTML = `<div class="cd-enemy"><div class="cd-eicon"></div><div class="cd-ename"></div>
        <div class="bar hp"><i></i><b></b></div><div class="bar atk"><i></i></div><div class="cd-intent"></div></div>
        <div class="cd-me"><div class="cd-mestat"></div><div class="cd-hand"></div></div>`;
      G.php = K.playerHp; G.shield = 0; G.ei = -1;
      G.hand = G.arena.querySelector('.cd-hand');
      G.nextEnemy = () => {
        G.ei++; const e = K.enemies[G.ei];
        G.enemy = Object.assign({ cur: e.hp, timer: e.every }, e);
        G.arena.querySelector('.cd-eicon').textContent = e.icon;
        G.arena.querySelector('.cd-ename').textContent = `第 ${G.ei + 1} 戰　${e.name}`;
        G.nextAtk = Math.round(rand(e.atk[0], e.atk[1]));
        G.drawStats();
      };
      G.drawStats = () => {
        const e = G.enemy;
        G.arena.querySelector('.hp i').style.width = (e.cur / e.hp * 100) + '%';
        G.arena.querySelector('.hp b').textContent = `❤️ ${Math.max(0, Math.ceil(e.cur))}/${e.hp}`;
        G.arena.querySelector('.cd-intent').textContent = `下一擊 ⚔️ ${G.nextAtk}`;
        G.arena.querySelector('.cd-mestat').innerHTML = `🧑‍🎓 你　❤️ ${Math.max(0, Math.ceil(G.php))}/${C.cards.playerHp}　🛡️ ${G.shield}`;
      };
      G.deal = () => {
        const ty = pickType(), name = G.src.short(G.firstChars());
        const units = G.lang === 'en' ? name.length : [...name].length * 2.5;
        const power = Math.max(3, Math.round(units * 1.3));
        const val = { atk: power, def: Math.round(power * 0.8), heal: Math.round(power * 0.6), pow: Math.round(power * 1.6) }[ty.k];
        return G.addTarget(name, { free: true, parent: G.hand, cls: 'cd-card t-' + ty.k, ty, val,
          extra: `<div class="cd-ty">${ty.icon} ${ty.name}</div><div class="cd-val">${val}</div>` });
      };
      G.nextEnemy();
      for (let i = 0; i < 4; i++) G.deal();
    },
    hudExtra: G => `<span>🃏 ${G.ei + 1}/${C.cards.enemies.length}</span>`,
    suggest: G => G.targets[0],
    update(G, dt) {
      const e = G.enemy; if (!e) return;
      e.timer -= dt;
      G.arena.querySelector('.atk i').style.width = Math.max(0, e.timer / e.every * 100) + '%';
      if (e.timer <= 0) {
        e.timer = e.every;
        let dmg = G.nextAtk; const blocked = Math.min(G.shield, dmg); G.shield -= blocked; dmg -= blocked;
        G.php -= dmg;
        G.toast(`${e.icon} 攻擊！${blocked ? `🛡️ 擋下 ${blocked}，` : ''}受到 ${dmg} 傷害`, dmg ? 'bad' : '');
        G.arena.querySelector('.cd-me').classList.remove('hurt'); void G.arena.offsetWidth; G.arena.querySelector('.cd-me').classList.add('hurt');
        G.nextAtk = Math.round(rand(e.atk[0], e.atk[1]));
        G.drawStats();
        if (G.php <= 0) G.end(false, { reason: '被打倒了' });
      }
    },
    onComplete(G, t) {
      const e = G.enemy;
      G.score += t.val * 2;
      if (t.ty.k === 'atk' || t.ty.k === 'pow') { e.cur -= t.val; G.floatText(G.W() / 2, 70, `-${t.val}`, 'bad');
        const ic = G.arena.querySelector('.cd-eicon'); ic.classList.remove('hurt'); void ic.offsetWidth; ic.classList.add('hurt'); }
      if (t.ty.k === 'def') { G.shield += t.val; G.toast(`🛡️ 護盾 +${t.val}`); }
      if (t.ty.k === 'heal') { G.php = Math.min(C.cards.playerHp, G.php + t.val); G.toast(`💚 回血 +${t.val}`, 'good'); }
      G.remove(t, 'boom');
      setTimeout(() => { if (!G.over) { G.deal(); G.updateHint(); } }, 250);
      if (e.cur <= 0) {
        G.score += 50;
        if (G.ei >= C.cards.enemies.length - 1) { G.end(true, { reason: '打倒全部對手！' }); return; }
        G.toast(`🎉 打倒 ${e.name}！回血 +6`, 'big'); G.php = Math.min(C.cards.playerHp, G.php + 6);
        G.nextEnemy();
      }
      G.drawStats();
    }
  };

  // ---------------------------------------------------------- 經營小店
  const FOOD = { pizza: '🍕', burger: '🍔', noodles: '🍜', salad: '🥗', soup: '🍲', steak: '🥩', sushi: '🍣', taco: '🌮', rice: '🍚', bread: '🍞', cake: '🍰', cookie: '🍪', donut: '🍩', pancake: '🥞', waffle: '🧇', sandwich: '🥪', hotdog: '🌭', fries: '🍟', pasta: '🍝', curry: '🍛', dumpling: '🥟', omelet: '🍳', yogurt: '🥛', juice: '🧃', milk: '🥛', coffee: '☕', tea: '🍵', lemonade: '🍋', icecream: '🍦', pudding: '🍮', popcorn: '🍿', muffin: '🧁', bagel: '🥯', cereal: '🥣', cheese: '🧀', chicken: '🍗', shrimp: '🍤', tofu: '🍢', mango: '🥭', banana: '🍌' };
  const foodIcon = s => {
    if (FOOD[s]) return FOOD[s];
    const zh = [['麵', '🍜'], ['飯', '🍛'], ['餃', '🥟'], ['包', '🥟'], ['湯', '🍲'], ['茶', '🧋'], ['奶', '🥛'], ['汁', '🧃'], ['冰', '🍧'], ['糕', '🍰'], ['餅', '🥞'], ['雞', '🍗'], ['堡', '🍔'], ['薯', '🍟'], ['披薩', '🍕'], ['壽司', '🍣'], ['布丁', '🍮'], ['豆漿', '🥛'], ['咖哩', '🍛']];
    for (const [k, v] of zh) if (s.includes(k)) return v;
    return pick(['🍜', '🍔', '🍕', '🍣', '🍰', '🧋', '🥟', '🍛', '🍝', '🥗']);
  };
  TK.MODES.shop = {
    id: 'shop', icon: '🍜', name: '經營小店', kind: 'short', seconds: C.shop.seconds,
    desc: '客人來點餐，打對菜名才出餐。出餐越快，小費越多！（建議教材選「菜單」）',
    setup(G) {
      const S = C.shop;
      G.arena.innerHTML = '<div class="sh-wall"><div class="sh-sign">🏮 勇者小吃店 🏮</div></div><div class="sh-seats"></div><div class="sh-counter">🍳 🥘 🍳</div>';
      G.money = 0; G.rep = S.reputation; G.served = 0;
      const seats = G.arena.querySelector('.sh-seats');
      G.seats = Array.from({ length: S.seats }, () => ({ el: el('sh-seat', '', seats), cust: null, wait: rand(0.3, 2) }));
    },
    hudExtra: G => `<span>💰 $${G.money}</span><span>⭐ 口碑 ${'★'.repeat(Math.max(0, G.rep))}${'☆'.repeat(Math.max(0, C.shop.reputation - G.rep))}</span>`,
    suggest: G => G.targets.filter(t => t.targetable).sort((a, b) => b.prio - a.prio)[0],
    update(G, dt) {
      const S = C.shop, k = Math.min(1, G.t / S.seconds);
      G.seats.forEach(st => {
        if (!st.cust) {
          st.wait -= dt;
          if (st.wait <= 0) {
            const dish = G.src.short(G.firstChars());
            const full = lerp(S.patienceSec[0], S.patienceSec[1], k) + [...dish].length * (G.lang === 'en' ? 0.35 : 0.9);
            const t = G.addTarget(dish, { free: true, parent: st.el, cls: 'sh-cust',
              sprite: pick(['👦', '👧', '🧑', '👩', '👨', '🧓', '👵', '👴', '🧑‍🎓', '👮', '🧑‍🍳']),
              extra: `<div class="sh-food">${foodIcon(dish)}</div><div class="bar pt"><i></i></div>` });
            t.full = full; t.left = full; st.cust = t; t.seat = st;
          }
        } else {
          const t = st.cust; t.left -= dt; t.prio = -t.left;
          const r = Math.max(0, t.left / t.full);
          const bar = t.el.querySelector('.pt i'); bar.style.width = (r * 100) + '%'; bar.style.background = r > .5 ? '#5cb85c' : r > .25 ? '#f0ad4e' : '#d9534f';
          if (t.left <= 0 && t.alive) {
            G.rep--; G.remove(t, 'angry'); st.cust = null; st.wait = rand(1, 2.5);
            G.toast('😡 客人等太久走掉了，口碑 -1', 'bad'); G.setHud();
            if (G.rep <= 0) G.end(false, { reason: '口碑掉光，小店今天提早打烊' });
          }
        }
      });
    },
    onTimeUp(G) { G.end(G.money >= C.shop.goal[0], { reason: `打烊！今天營業額 $${G.money}（目標 $${C.shop.goal[0]}）` }); },
    onComplete(G, t) {
      const price = 5 + Math.round(lenUnits(t, G.lang)), tip = Math.round(price * Math.max(0, t.left / t.full) * 1.2);
      G.money += price + tip; G.score += price + tip; G.served++;
      G.floatText(t.el.parentElement.offsetLeft + 20, 40, `$${price}＋小費 $${tip}`, 'good');
      const st = t.seat; G.remove(t, 'happy'); st.cust = null; st.wait = rand(0.6, 2.2);
    }
  };

  // ---------------------------------------------------------- 全班生存（單機版：你＋電腦同學）
  const MATES = ['🐯 小虎', '🐼 胖達', '🐰 小兔', '🦊 狐狸', '🐸 呱呱', '🐧 企鵝', '🐨 無尾熊', '🦁 獅王', '🐵 猴猴', '🐶 旺財', '🐱 喵喵'];
  TK.MODES.survival = {
    id: 'survival', icon: '👥', name: '全班生存', kind: 'long', keepLock: true,
    desc: '大家打同一句，太慢或打錯太多就出局，撐到最後就贏！（目前先跟電腦同學比，連線全班版要接學校伺服器）',
    setup(G) {
      const V = C.survival;
      G.arena.innerHTML = '<div class="sv-top"><div class="sv-round"></div><div class="sv-time bar"><i></i></div><div class="sv-sent"></div><div class="sv-err"></div></div><div class="sv-list"></div>';
      G.players = [{ name: '🧑‍🎓 你', me: true, alive: true }].concat(MATES.slice(0, V.classmates).map(n => ({ name: n, alive: true, wpm: rand(V.aiWpm[0], V.aiWpm[1]) })));
      G.round = 0; G.phase = 'wait'; G.phaseT = 1.2;
      G.list = G.arena.querySelector('.sv-list');
      G.drawList = () => {
        G.list.innerHTML = G.players.map(p => `<div class="sv-p ${p.me ? 'me' : ''} ${p.alive ? '' : 'out'}"><span>${p.name}</span><div class="bar"><i style="width:${Math.min(100, (p.prog || 0) * 100)}%"></i></div><span class="st">${p.alive ? (p.fin != null ? '✅' : '') : '❌ ' + (p.why || '')}</span></div>`).join('');
      };
      G.drawList();
    },
    ignoreInput: G => G.phase !== 'type' || G.players[0].fin != null || !G.players[0].alive,
    hudExtra: G => `<span>👥 剩 ${G.players.filter(p => p.alive).length} 人</span><span>🔁 第 ${G.round}/${C.survival.rounds} 回</span>`,
    update(G, dt) {
      const V = C.survival, me = G.players[0];
      if (G.phase === 'wait') {
        G.phaseT -= dt;
        G.arena.querySelector('.sv-round').textContent = `第 ${G.round + 1} 回合　${Math.ceil(G.phaseT)}…`;
        if (G.phaseT <= 0) {
          G.round++; G.phase = 'type'; G.rt = 0; G.roundErr = 0;
          const s = G.src.long();
          const cps = (C.goalSpeed * (G.lang === 'en' ? 5 : 1)) / 60;
          G.limit = [...s].length / cps * lerp(V.slackStart, V.slackEnd, (G.round - 1) / Math.max(1, V.rounds - 1));
          G.players.forEach(p => { p.prog = 0; p.fin = null; if (!p.me && p.alive) { p.need = [...s].length / ((p.wpm * (G.lang === 'en' ? 5 : 1)) / 60) * rand(0.85, 1.2); p.slip = Math.random() < 0.07; } });
          const t = G.addTarget(s, { free: true, parent: G.arena.querySelector('.sv-sent'), cls: 'sv-target' });
          G.locked = t; G.drawLabel(t); G.cur = t;
          G.arena.querySelector('.sv-round').textContent = `第 ${G.round} 回合：大家一起打這一句！`;
          G.arena.querySelector('.sv-err').textContent = `打錯 0／${V.errorsOut} 次就出局`;
          G.updateHint();
        }
        return;
      }
      if (G.phase !== 'type') { G.phaseT -= dt; if (G.phaseT <= 0) G.phase = 'wait', G.phaseT = 2; return; }
      G.rt += dt;
      G.arena.querySelector('.sv-time i').style.width = Math.max(0, 100 - G.rt / G.limit * 100) + '%';
      G.players.forEach(p => {
        if (p.me || !p.alive || p.fin != null) return;
        p.prog = Math.min(1, G.rt / p.need);
        if (p.slip && p.prog > 0.5) { p.alive = false; p.why = '打錯太多'; }
        else if (p.prog >= 1) p.fin = G.rt;
      });
      if (me.alive && me.fin == null) me.prog = G.cur ? G.cur.pos / G.cur.chars.length : 0;
      const waiting = G.players.some(p => p.alive && p.fin == null);
      if (G.rt >= G.limit || !waiting) TK.MODES.survival.closeRound(G);
      if (Math.floor(G.rt * 5) !== Math.floor((G.rt - dt) * 5)) G.drawList();
    },
    closeRound(G) {
      const V = C.survival, me = G.players[0];
      G.players.forEach(p => { if (p.alive && p.fin == null) { p.alive = false; p.why = '時間到沒打完'; } });
      let alive = G.players.filter(p => p.alive);
      if (alive.length > 2) {   // 這回合最慢的那位出局
        const slow = alive.sort((a, b) => b.fin - a.fin)[0]; slow.alive = false; slow.why = '這回合最慢';
      }
      if (G.cur && G.cur.alive) G.remove(G.cur); G.cur = null; G.locked = null;
      G.drawList();
      alive = G.players.filter(p => p.alive);
      const rank = G.players.filter(p => p.alive).length + (me.alive ? 0 : 1);
      if (!me.alive) { G.end(false, { reason: `你在第 ${G.round} 回合出局（${me.why}），名次：第 ${rank} 名` }); return; }
      if (alive.length === 1 || G.round >= V.rounds) { G.score += 100; G.end(true, { reason: alive.length === 1 ? '🏆 全班最後一位倖存者！' : `撐過 ${V.rounds} 回合，和 ${alive.length - 1} 位同學一起存活` }); return; }
      G.phase = 'rest'; G.phaseT = 1.6;
      G.arena.querySelector('.sv-round').textContent = `第 ${G.round} 回合結束，還剩 ${alive.length} 人`;
      G.updateHint();
    },
    onError(G) {
      if (!G.cur) return;
      G.roundErr++;
      G.arena.querySelector('.sv-err').textContent = `打錯 ${G.roundErr}／${C.survival.errorsOut} 次就出局`;
      if (G.roundErr >= C.survival.errorsOut) { const me = G.players[0]; me.alive = false; me.why = '打錯太多'; TK.MODES.survival.closeRound(G); }
    },
    onComplete(G, t) {
      const me = G.players[0]; me.fin = G.rt; me.prog = 1; G.score += 20 + Math.max(0, Math.round((G.limit - G.rt) * 3));
      G.locked = null; t.targetable = false;
      G.arena.querySelector('.sv-round').textContent = '✅ 你打完了！等其他同學…';
      G.drawList();
    }
  };

  // ---------------------------------------------------------- 逐句練習（檢定之路第 1～3 關用）
  TK.MODES.drill = {
    id: 'drill', icon: '📏', name: '逐句練習', kind: 'long', keepLock: true, hidden: true,
    setup(G) {
      G.arena.innerHTML = '<div class="dr-box"><div class="dr-cur"></div><div class="dr-next"></div></div>';
      G.queue = [G.src.long(), G.src.long()];
      G.nextLine = () => {
        const s = G.queue.shift(); G.queue.push(G.src.long());
        const t = G.addTarget(s, { free: true, parent: G.arena.querySelector('.dr-cur'), cls: 'dr-target' });
        G.locked = t; G.drawLabel(t);
        G.arena.querySelector('.dr-next').textContent = '下一句：' + G.queue[0];
      };
      G.nextLine();
    },
    update() { },
    onTimeUp(G) { G.end(true, { reason: '時間到' }); },
    onComplete(G, t) { G.score += t.chars.length; G.remove(t); G.nextLine(); G.updateHint(); }
  };
})();
