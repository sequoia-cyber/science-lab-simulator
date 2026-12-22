// ===== 实验沙盒核心引擎 =====
// 负责：器材/物质实例、Canvas 渲染、拖拽交互、反应/现象模拟

class LabEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.instances = [];          // 工作台上的所有器材实例
    this.selected = null;         // 当前选中的实例
    this.subject = 'physics';     // 当前学科
    this.animFrame = null;
    this.particles = [];          // 粒子（气泡、火焰、光等）
    this.nextId = 1;

    this._bindEvents();
    this._resize();
    this._startLoop();
  }

  // === 实例管理 ===
  addInstance(type, x, y, data) {
    const inst = {
      id: this.nextId++,
      type,                         // 器材/物质 id
      subject: data.subject,
      name: data.name,
      icon: data.icon,
      kind: data.kind || 'apparatus', // apparatus | substance
      x, y,
      props: { ...(data.defaultProps || {}) },
      contents: [],                 // 容器内的物质
      heating: false,
      reactionCooldown: 0,
      ...data
    };
    this.instances.push(inst);
    return inst;
  }

  removeInstance(id) {
    this.instances = this.instances.filter(i => i.id !== id);
    if (this.selected && this.selected.id === id) this.selected = null;
  }

  clear() {
    this.instances = [];
    this.selected = null;
    this.particles = [];
  }

  findAt(x, y) {
    // 从上往下找（后添加的在上层）
    for (let i = this.instances.length - 1; i >= 0; i--) {
      const it = this.instances[i];
      if (Math.abs(x - it.x) < 50 && Math.abs(y - it.y) < 50) return it;
    }
    return null;
  }

  // === 交互事件 ===
  _bindEvents() {
    let dragging = null;
    let dragOffX = 0, dragOffY = 0;
    let moved = false;

    const getPos = (e) => {
      const r = this.canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    this.canvas.addEventListener('mousedown', (e) => {
      const p = getPos(e);
      const it = this.findAt(p.x, p.y);
      if (it) {
        this.selected = it;
        dragging = it;
        dragOffX = p.x - it.x;
        dragOffY = p.y - it.y;
        moved = false;
        this.canvas.style.cursor = 'grabbing';
        this._emit('select', it);
      } else {
        this.selected = null;
        this._emit('select', null);
      }
      this._emit('change');
    });

    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const p = getPos(e);
      if (Math.abs(p.x - dragging.x - dragOffX) > 2 || Math.abs(p.y - dragging.y - dragOffY) > 2) moved = true;
      dragging.x = p.x - dragOffX;
      dragging.y = p.y - dragOffY;
      this._emit('change');
    });

    window.addEventListener('mouseup', () => {
      if (dragging && moved) {
        this._checkInteractions(dragging);
      }
      dragging = null;
      this.canvas.style.cursor = 'default';
    });

    this.canvas.addEventListener('dblclick', (e) => {
      const p = getPos(e);
      const it = this.findAt(p.x, p.y);
      if (!it) return;
      // 双击酒精灯/加热器：切换点燃/熄灭
      if (it.type === 'alcohol_lamp' || it.type === 'heater') {
        it.burning = !it.burning;
        if (it.burning) {
          this._log('info', `🔥 点燃了 ${it.name}`);
        } else {
          this._log('info', `💨 熄灭了 ${it.name}`);
        }
      } else {
        this.removeInstance(it.id);
      }
      this._emit('change');
    });

    // 右键删除
    this.canvas.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      const p = getPos(e);
      const it = this.findAt(p.x, p.y);
      if (it) {
        this.removeInstance(it.id);
        this._emit('change');
      }
    });
  }

  on(name, cb) {
    this._handlers = this._handlers || {};
    (this._handlers[name] = this._handlers[name] || []).push(cb);
  }
  _emit(name, data) {
    (this._handlers[name] || []).forEach(cb => cb(data));
  }

  _resize() {
    const r = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = r.width;
    this.canvas.height = r.height;
    this.w = r.width;
    this.h = r.height;
  }
  onResize() { this._resize(); }

  // === 主循环 ===
  _startLoop() {
    const loop = () => {
      this._update();
      this._draw();
      this.animFrame = requestAnimationFrame(loop);
    };
    loop();
  }

  _update() {
    // 粒子动画（真实物理模拟）
    this.particles.forEach(p => {
      p.life -= 1;
      switch (p.kind) {
        case 'flame':   // 火焰：对流上升 + 摇曳
          p.x += p.vx + Math.sin(p.life * 0.3 + p.seed) * 0.4;
          p.y += p.vy;
          p.vy -= 0.06;   // 热空气加速上升
          p.size *= 0.985; // 逐渐变小（燃尽）
          break;
        case 'smoke':   // 烟雾：上升 + 扩散 + 随风飘
          p.x += p.vx + (p.wind || 0);
          p.y += p.vy;
          p.vy -= 0.02;
          p.size += 0.15; // 扩散变大
          break;
        case 'gas':     // 气泡：上升
          p.x += p.vx;
          p.y += p.vy;
          p.vy -= 0.05;
          break;
        case 'spark':   // 火花/碎片：重力抛物线
          p.x += p.vx;
          p.y += p.vy;
          p.vy += p.gravity || 0.15;  // 受重力下落
          p.vx *= 0.99;
          break;
        case 'droplet': // 液体飞溅：重力 + 减速
          p.x += p.vx;
          p.y += p.vy;
          p.vy += p.gravity || 0.25;
          p.vx *= 0.98;
          break;
        case 'shockwave': // 冲击波：扩散环
          p.size += p.speed || 4;
          break;
        case 'flash':   // 闪光：快速衰减
          p.size *= 0.9;
          break;
        default:
          p.x += p.vx;
          p.y += p.vy;
      }
    });
    this.particles = this.particles.filter(p => p.life > 0);

    // 反应冷却
    this.instances.forEach(it => {
      if (it.reactionCooldown > 0) it.reactionCooldown--;
    });

    // 持续产生气泡/火焰
    this.instances.forEach(it => {
      if (it.heating) {
        this._spawnFlame(it);
      }
      if (it.bubbling) {
        this._spawnGas(it);
      }
      // 燃烧中的物体持续产生火焰和烟雾
      if (it.burning) {
        this._spawnFlame(it, true);
        this._spawnSmoke(it);
      }
    });

    // 安全检测（节流：每 20 帧检测一次）
    this._safetyTick = (this._safetyTick || 0) + 1;
    if (this._safetyTick % 20 === 0) {
      this.checkSafety();
    }
  }

  _spawnFlame(it, big) {
    if (Math.random() < (big ? 0.7 : 0.3)) {
      const spread = big ? 40 : 20;
      this.particles.push({
        kind: 'flame',
        x: it.x + (Math.random()-0.5)*spread,
        y: it.y + (big ? 0 : it.h/2),
        vx: (Math.random()-0.5)*0.8,
        vy: -1 - Math.random()*1.5,
        life: 20 + Math.random()*25,
        size: (big ? 8 : 5) + Math.random()*8,
        color: ['#ff9800', '#ffca28', '#ff5722', '#f44336'][Math.floor(Math.random()*4)],
        seed: Math.random()*6.28
      });
    }
  }
  _spawnSmoke(it) {
    if (Math.random() < 0.4) {
      this.particles.push({
        kind: 'smoke',
        x: it.x + (Math.random()-0.5)*30,
        y: it.y - 10,
        vx: (Math.random()-0.5)*0.6,
        vy: -0.8 - Math.random()*0.8,
        life: 40 + Math.random()*40,
        size: 6 + Math.random()*8,
        color: 'rgba(90,90,95,',
        wind: 0.2
      });
    }
  }
  _spawnGas(it) {
    if (Math.random() < 0.4) {
      this.particles.push({
        kind: 'gas', x: it.x + (Math.random()-0.5)*it.w*0.7, y: it.y - 10,
        vx: (Math.random()-0.5)*1, vy: -1 - Math.random()*1.5,
        life: 30 + Math.random()*30, size: 3 + Math.random()*4,
        color: 'rgba(200,220,235,0.8)'
      });
    }
  }

  // === 绘制 ===
  _draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);

    // 选中高亮
    if (this.selected) {
      ctx.save();
      ctx.strokeStyle = '#4f46e5';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.strokeRect(this.selected.x - 55, this.selected.y - 55, 110, 110);
      ctx.restore();
    }

    // 绘制实例
    this.instances.forEach(it => this._drawInstance(ctx, it));

    // 绘制粒子
    this.particles.forEach(p => this._drawParticle(ctx, p));
  }

  _drawParticle(ctx, p) {
    ctx.save();
    const alpha = Math.max(0, Math.min(1, p.life / 30));

    switch (p.kind) {
      case 'flame': {
        // 火焰：径向渐变，内亮外暗，带透明
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        g.addColorStop(0, '#fff8e1');
        g.addColorStop(0.3, p.color);
        g.addColorStop(1, 'rgba(255,60,0,0)');
        ctx.globalAlpha = alpha;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 'smoke': {
        // 烟雾：灰色模糊圆，扩散
        ctx.globalAlpha = alpha * 0.35;
        ctx.fillStyle = p.color + alpha * 0.6 + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 'gas': {
        // 气泡：空心圆
        ctx.globalAlpha = alpha * 0.8;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (p.life / 40 + 0.5), 0, Math.PI * 2);
        ctx.stroke();
        break;
      }
      case 'spark': {
        // 火花/碎片：小亮线
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = p.color || '#ffab00';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 3, p.y - p.vy * 3);
        ctx.stroke();
        break;
      }
      case 'droplet': {
        // 液滴：椭圆，受重力
        ctx.globalAlpha = alpha * 0.9;
        ctx.fillStyle = p.color || '#ff9800';
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 'shockwave': {
        // 冲击波：扩散的描边环
        ctx.globalAlpha = alpha * 0.8;
        ctx.strokeStyle = p.color || '#ff9800';
        ctx.lineWidth = 3 * alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.stroke();
        break;
      }
      case 'flash': {
        // 闪光：强光晕
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.4, p.color || 'rgba(255,240,180,0.8)');
        g.addColorStop(1, 'rgba(255,200,0,0)');
        ctx.globalAlpha = alpha;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      default: {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color || '#fff';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  _drawInstance(ctx, it) {
    ctx.save();
    ctx.translate(it.x, it.y);

    // 容器
    if (it.kind === 'container') {
      this._drawContainer(ctx, it);
    }
    // 普通器材用图标+标签
    else if (it.kind === 'apparatus') {
      this._drawApparatus(ctx, it);
    }
    // 物质
    else if (it.kind === 'substance') {
      this._drawSubstance(ctx, it);
    }

    ctx.restore();
  }

  _drawContainer(ctx, it) {
    const w = it.w || 80, h = it.h || 80;
    // 容器内液体
    if (it.contents.length > 0) {
      const liquid = it.contents[it.contents.length - 1];
      ctx.fillStyle = liquid.color || '#2196f3';
      ctx.globalAlpha = 0.7;
      const lh = h * 0.6;
      ctx.fillRect(-w/2 + 4, h/2 - lh - 4, w - 8, lh);
      ctx.globalAlpha = 1;
    }
    // 容器壁
    ctx.strokeStyle = it.color || '#90a4ae';
    ctx.lineWidth = 3;
    if (it.type === 'test_tube') {
      // 试管形状
      ctx.beginPath();
      ctx.moveTo(-20, -h/2);
      ctx.lineTo(-20, h/2 - 20);
      ctx.arc(0, h/2 - 20, 20, Math.PI, 0);
      ctx.lineTo(20, -h/2);
      ctx.stroke();
    } else if (it.type === 'flask') {
      // 锥形瓶
      ctx.beginPath();
      ctx.moveTo(-12, -h/2);
      ctx.lineTo(-12, -h/4);
      ctx.lineTo(-w/2, h/2);
      ctx.lineTo(w/2, h/2);
      ctx.lineTo(12, -h/4);
      ctx.lineTo(12, -h/2);
      ctx.stroke();
    } else {
      // 烧杯等
      ctx.strokeRect(-w/2, -h/2, w, h);
      ctx.beginPath();
      ctx.moveTo(-w/2, -h/2 + 8);
      ctx.lineTo(-w/2 - 6, -h/2);
      ctx.lineTo(-w/2 + 6, -h/2);
      ctx.stroke();
    }
    // 标签
    ctx.fillStyle = '#37474f';
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(it.name, 0, h/2 + 16);
    // 内容物标签
    if (it.contents.length > 0) {
      const names = it.contents.map(c => c.name).join(' + ');
      ctx.font = '10px sans-serif';
      ctx.fillStyle = '#546e7a';
      ctx.fillText(names, 0, h/2 + 30);
    }
  }

  _drawApparatus(ctx, it) {
    const w = it.w || 50, h = it.h || 50;
    // 图标
    ctx.font = `${Math.max(w, h) * 0.7}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(it.icon || '📦', 0, -4);

    // 标签
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#37474f';
    ctx.font = '11px sans-serif';
    ctx.fillText(it.name, 0, h/2 + 14);

    // 特殊器材可视化
    if (it.type === 'bulb' && it.lit) {
      ctx.fillStyle = '#ffe082';
      ctx.globalAlpha = 0.6;
      ctx.beginPath();
      ctx.arc(0, 0, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    // 酒精灯/加热器燃烧火焰
    if (it.burning) {
      this._drawLampFlame(ctx, it);
    }
  }

  _drawLampFlame(ctx, it) {
    // 在器材顶部画火焰（径向渐变）
    const fx = 0, fy = -it.h/2 - 6;
    const g = ctx.createRadialGradient(fx, fy, 0, fx, fy, 16);
    g.addColorStop(0, '#fff8e1');
    g.addColorStop(0.4, '#ffca28');
    g.addColorStop(0.8, '#ff7043');
    g.addColorStop(1, 'rgba(255,60,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(fx, fy - 4, 8, 18, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawSubstance(ctx, it) {
    // 固体或液体小球
    ctx.fillStyle = it.color || '#999';
    ctx.beginPath();
    ctx.arc(0, 0, it.state === 'solid' ? 14 : 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#666';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#37474f';
    ctx.font = '10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(it.name, 0, 28);
  }

  // === 交互检测 ===
  _checkInteractions(moved) {
    // 检测：物质拖入容器
    if (moved.kind === 'substance') {
      const container = this._findNearbyContainer(moved);
      if (container) {
        this._mixSubstance(moved, container);
      }
    }
    // 检测：加热器/酒精灯靠近容器 → 加热
    if (moved.kind === 'apparatus' && (moved.type === 'alcohol_lamp' || moved.type === 'heater')) {
      const container = this._findNearbyContainer(moved);
      if (container) {
        // 酒精灯需点燃，加热器需通电才能加热
        if (moved.type === 'alcohol_lamp' && !moved.burning) {
          this._log('info', '酒精灯还未点燃（双击酒精灯点燃它）');
        } else {
          this._heatContainer(container);
        }
      } else {
        this._stopHeating();
      }
    }
    // 检测：样本拖到显微镜
    if (moved.kind === 'substance' && moved.bio) {
      const scope = this.instances.find(i => i.type === 'microscope');
      if (scope && Math.abs(moved.x - scope.x) < 60 && Math.abs(moved.y - scope.y) < 60) {
        this._emit('observe', moved);
      }
    }
    // 检测：酒精灯对点（用燃着的酒精灯去点另一盏）
    if (moved.kind === 'apparatus' && moved.type === 'alcohol_lamp' && moved.burning) {
      const otherLamp = this.instances.find(i => i !== moved && i.type === 'alcohol_lamp' && Math.hypot(i.x - moved.x, i.y - moved.y) < 50);
      if (otherLamp && !otherLamp.burning) {
        // 危险操作：用燃着的酒精灯点燃另一盏
        this._triggerSafety('alcohol_lamp_to_lamp', otherLamp);
        otherLamp.burning = true; // 火焰蔓延，第二盏也被点燃
      }
    }
    // 检测：灯泡通电（电源靠近导线/灯泡）
    this._checkCircuit();
  }

  _findNearbyContainer(item) {
    let best = null, bestD = 60;
    this.instances.forEach(i => {
      if (i === item) return;
      if (i.kind === 'container') {
        const d = Math.hypot(i.x - item.x, i.y - item.y);
        if (d < bestD) { bestD = d; best = i; }
      }
    });
    return best;
  }

  _mixSubstance(sub, container) {
    // 物质进入容器
    if (!container.contents.find(c => c.id === sub.id)) {
      container.contents.push({
        id: sub.id, name: sub.name, formula: sub.formula,
        color: sub.color, state: sub.state, type: sub.type
      });
      this._log('info', `${sub.name} 加入 ${container.name}`);
      this.removeInstance(sub.id);
      this._checkReaction(container);
    } else {
      this._log('info', `${container.name} 中已有 ${sub.name}`);
    }
  }

  _checkReaction(container) {
    if (container.reactionCooldown > 0) return;
    const chemReactions = window.CHEM_DATA.CHEM_REACTIONS;
    const ids = container.contents.map(c => c.id);

    for (const r of chemReactions) {
      const allIn = r.reactants.every(rId => ids.includes(rId));
      if (!allIn) continue;
      // 需要加热但未加热 → 跳过（但给出提示）
      if (r.needHeat && !container.heating) {
        this._log('info', `${r.name}：需要加热才能反应（拖动酒精灯到容器旁）`);
        continue;
      }
      // 需要水
      if (r.water && !ids.includes('h2o')) continue;

      this._applyReaction(container, r);
      container.reactionCooldown = 60;
      return;
    }
  }

  _applyReaction(container, r) {
    const eff = r.effect || {};
    // 变色
    if (eff.color) {
      container.contents.forEach(c => { if (c.id !== 'litmus' && c.id !== 'phenolphthalein') c.color = eff.color; });
      container.colorChanged = eff.color;
    }
    // 沉淀
    if (eff.precipitate) {
      container.precipitate = eff.precipitate;
    }
    // 气泡
    container.bubbling = !!eff.gas;
    if (!eff.gas) container.bubbling = false;
    // 火焰
    if (eff.flame) {
      this._flashWhite(container);
    }

    this._log('reaction', r.text, r.equation);
    this._emit('reaction', { container, reaction: r });
    this._emit('change');
  }

  _flashWhite(it) {
    for (let i = 0; i < 30; i++) {
      this.particles.push({
        kind: 'flame', x: it.x + (Math.random()-0.5)*60, y: it.y + (Math.random()-0.5)*60,
        vx: (Math.random()-0.5)*1, vy: -1 - Math.random(),
        life: 25, size: 8 + Math.random()*10, color: '#ffffff'
      });
    }
  }

  // ===== 特效发射器（真实物理模拟）=====
  // 火焰蔓延
  _effectFireSpread(x, y) {
    for (let i = 0; i < 40; i++) {
      this.particles.push({
        kind: 'flame',
        x: x + (Math.random()-0.5)*80,
        y: y + (Math.random()-0.5)*40,
        vx: (Math.random()-0.5)*2,
        vy: -1 - Math.random()*2,
        life: 30 + Math.random()*40,
        size: 10 + Math.random()*15,
        color: ['#ff9800', '#ffca28', '#ff5722', '#f44336'][Math.floor(Math.random()*4)],
        seed: Math.random()*6.28
      });
    }
    // 烟雾
    for (let i = 0; i < 15; i++) {
      this.particles.push({
        kind: 'smoke', x: x + (Math.random()-0.5)*60, y: y - 10,
        vx: (Math.random()-0.5)*1, vy: -1 - Math.random(),
        life: 50 + Math.random()*40, size: 8 + Math.random()*10,
        color: 'rgba(60,60,65,', wind: 0.3
      });
    }
  }

  // 爆炸：冲击波 + 火花碎片 + 烟雾 + 闪光
  _effectExplosion(x, y) {
    // 冲击波环
    for (let i = 0; i < 3; i++) {
      this.particles.push({
        kind: 'shockwave', x, y, size: 5 + i*8,
        vx: 0, vy: 0, life: 30 + i*5, speed: 4 + i*2,
        color: '#ff9800'
      });
    }
    // 火花碎片（重力抛物线）
    for (let i = 0; i < 50; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2 + Math.random() * 6;
      this.particles.push({
        kind: 'spark',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 3,
        gravity: 0.2,
        life: 25 + Math.random()*30,
        size: 2,
        color: ['#ffab00', '#ff6d00', '#ff3d00', '#ffd54f'][Math.floor(Math.random()*4)]
      });
    }
    // 烟雾
    for (let i = 0; i < 30; i++) {
      this.particles.push({
        kind: 'smoke', x: x + (Math.random()-0.5)*40, y: y + (Math.random()-0.5)*20,
        vx: (Math.random()-0.5)*2, vy: -1 - Math.random()*1.5,
        life: 40 + Math.random()*50, size: 10 + Math.random()*14,
        color: 'rgba(50,50,55,', wind: 0.2
      });
    }
    // 闪光
    this.particles.push({ kind: 'flash', x, y, size: 60, vx:0, vy:0, life: 15, color: 'rgba(255,240,180,0.9)' });
  }

  // 液体飞溅（浓硫酸溅出）
  _effectSplash(x, y, color) {
    for (let i = 0; i < 40; i++) {
      const ang = -Math.PI/2 + (Math.random()-0.5)*Math.PI;
      const spd = 2 + Math.random() * 7;
      this.particles.push({
        kind: 'droplet',
        x: x + (Math.random()-0.5)*20, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        gravity: 0.3,
        life: 20 + Math.random()*25,
        size: 2 + Math.random()*3,
        color: color || '#ff9800'
      });
    }
    // 蒸汽
    for (let i = 0; i < 10; i++) {
      this.particles.push({
        kind: 'smoke', x: x + (Math.random()-0.5)*30, y: y - 5,
        vx: (Math.random()-0.5)*1, vy: -1 - Math.random(),
        life: 30, size: 6 + Math.random()*6, color: 'rgba(200,200,200,', wind: 0.1
      });
    }
  }

  // 触电闪光
  _effectShock(x, y) {
    for (let i = 0; i < 5; i++) {
      this.particles.push({
        kind: 'flash', x: x + (Math.random()-0.5)*30, y: y + (Math.random()-0.5)*30,
        size: 30 + Math.random()*20, vx:0, vy:0, life: 10 + Math.random()*8,
        color: 'rgba(255,255,180,0.95)'
      });
    }
    // 电弧火花
    for (let i = 0; i < 30; i++) {
      this.particles.push({
        kind: 'spark', x, y,
        vx: (Math.random()-0.5)*6, vy: (Math.random()-0.5)*6,
        gravity: 0.1, life: 10 + Math.random()*15, size: 2,
        color: '#ffee58'
      });
    }
  }

  // 毒气扩散
  _effectPoison(x, y, color) {
    for (let i = 0; i < 40; i++) {
      this.particles.push({
        kind: 'smoke', x: x + (Math.random()-0.5)*30, y: y + (Math.random()-0.5)*20,
        vx: (Math.random()-0.5)*1.5, vy: -0.5 - Math.random(),
        life: 60 + Math.random()*40, size: 10 + Math.random()*12,
        color: 'rgba(147,112,219,', wind: 0.15
      });
    }
  }

  // 重物坠落（砝码等砸落）
  _effectDrop(x, y) {
    // 坠落的重物（快速下落 + 落地冲击）
    for (let i = 0; i < 20; i++) {
      this.particles.push({
        kind: 'spark', x: x + (Math.random()-0.5)*10, y: y - 20 - Math.random()*30,
        vx: (Math.random()-0.5)*1, vy: 6 + Math.random()*3,  // 快速下落
        gravity: 0.5, life: 15 + Math.random()*10, size: 3,
        color: '#78909c'
      });
    }
    // 落地冲击波
    this.particles.push({ kind: 'shockwave', x, y, size: 3, vx:0, vy:0, life: 18, speed: 5, color: '#90a4ae' });
  }

  // ===== 危险操作检测与触发 =====
  // 检测酒精灯对点、水入酸、短路等危险操作
  checkSafety() {
    const rules = (window.SAFETY_DATA && window.SAFETY_DATA.SAFETY_RULES) || [];
    const lamps = this.instances.filter(i => i.type === 'alcohol_lamp' && i.burning);

       // 1. 酒精灯对点：两盏燃着的酒精灯靠近
    for (let i = 0; i < lamps.length; i++) {
      for (let j = i+1; j < lamps.length; j++) {
        const d = Math.hypot(lamps[i].x - lamps[j].x, lamps[i].y - lamps[j].y);
        if (d < 50) {
          this._triggerSafety('alcohol_lamp_to_lamp', lamps[i]);
          return;
        }
      }
    }

    // 2. 加热密闭容器
    this.instances.forEach(it => {
      if (it.kind === 'container' && it.heating && it.sealed) {
        this._triggerSafety('heat_sealed', it);
        return;
      }
    });

    // 3. 电路短路：电源与导线直接相连且无负载
    const battery = this.instances.find(i => i.type === 'battery');
    const wire = this.instances.find(i => i.type === 'wire');
    const hasLoad = this.instances.some(i => i.type === 'bulb' || i.type === 'resistor');
    if (battery && wire && !hasLoad && battery.props.voltage > 0) {
      const d = Math.hypot(battery.x - wire.x, battery.y - wire.y);
      if (d < 120) {
        this._triggerSafety('short_circuit', battery);
        return;
      }
    }
  }

  // 触发危险操作：播放真实特效 + 弹出警告
  _triggerSafety(ruleId, target) {
    const rule = (window.SAFETY_DATA.SAFETY_RULES || []).find(r => r.id === ruleId);
    if (!rule) return;
    const { x, y } = target;

    // 根据后果类型播放对应特效
    switch (rule.effect.kind) {
      case 'fire_spread':
        this._effectFireSpread(x, y);
        break;
      case 'explosion':
        this._effectExplosion(x, y);
        break;
      case 'shock':
        this._effectShock(x, y);
        break;
      case 'poison':
        this._effectPoison(x, y, rule.effect.color);
        break;
      case 'burn':
        this._effectFireSpread(x, y);
        break;
      case 'gas_irritate':
        this._effectPoison(x, y, '#9ccc65');
        break;
      case 'dazzle':
        this.particles.push({ kind: 'flash', x, y, size: 50, vx:0, vy:0, life: 20, color: 'rgba(255,0,0,0.8)' });
        break;
      case 'contaminate':
        this._effectPoison(x, y, '#78909c');
        break;
      case 'splash':
        this._effectSplash(x, y, rule.effect.color || '#ff9800');
        break;
      case 'drop':
        this._effectDrop(x, y);
        break;
    }

    // 标记目标燃烧（用于持续火焰+烟雾）
    if (rule.effect.kind === 'fire_spread' || rule.effect.kind === 'explosion' || rule.effect.kind === 'burn') {
      if (target.kind === 'container' || target.type === 'alcohol_lamp') {
        target.burning = true;
      }
    }

    // 记录日志 + 触发警告弹窗
    this._log('danger', `⚠️ 危险操作：${rule.name}`);
    this._emit('safety', { rule, x, y });
    this._emit('change');
  }


  _heatContainer(container) {
    if (container.heating) return;
    container.heating = true;
    this._log('info', `🔥 开始加热 ${container.name}`);
    this._checkReaction(container);
    this._emit('change');
  }

  _stopHeating() {
    this.instances.forEach(i => { if (i.heating) { i.heating = false; this._log('info', `停止加热 ${i.name}`); } });
  }

  _checkCircuit() {
    // 简化电路检测：电源、灯泡、导线同时在台且靠近时，灯泡点亮
    const battery = this.instances.find(i => i.type === 'battery');
    const bulb = this.instances.find(i => i.type === 'bulb');
    const wire = this.instances.find(i => i.type === 'wire');
    if (battery && bulb) {
      const d = Math.hypot(battery.x - bulb.x, battery.y - bulb.y);
      const connected = d < 160 || wire;
      if (connected && battery.props.voltage > 0) {
        if (!bulb.lit) {
          bulb.lit = true;
          const R = bulb.props.resistance || 10;
          const I = battery.props.voltage / R;
          this._log('ok', `电路接通：U=${battery.props.voltage}V, I=${I.toFixed(2)}A（欧姆定律）`, `I = U/R = ${battery.props.voltage}/${R} = ${I.toFixed(2)}A`);
        }
      } else {
        bulb.lit = false;
      }
    }
    this._emit('change');
  }

  // 更新器材属性（从属性条）
  updateProp(id, key, value) {
    const it = this.instances.find(i => i.id === id);
    if (!it) return;
    it.props[key] = value;
    this._checkCircuit();
    this._emit('change');
  }

  // 日志
  _log(type, text, equation) {
    this._emit('log', { type, text, equation });
  }
}
