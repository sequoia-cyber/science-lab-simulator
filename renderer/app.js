// ===== 应用层：UI 绑定、侧栏、拖拽、实验搭建 =====

const canvas = document.getElementById('stage');
const engine = new LabEngine(canvas);

// 学科切换
let currentSubject = 'physics';
let currentPanel = 'apparatus';

const SUBJECT_NAMES = { physics: '物理', chemistry: '化学', biology: '生物' };

// ===== 顶部学科 Tab =====
document.querySelectorAll('#subject-tabs .tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('#subject-tabs .tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentSubject = tab.dataset.subject;
    currentPanel = 'apparatus';
    document.querySelectorAll('.s-tab').forEach(t => t.classList.remove('active'));
    document.querySelector('.s-tab[data-panel="apparatus"]').classList.add('active');
    renderSidebar();
  });
});

// ===== 侧栏面板切换 =====
document.querySelectorAll('.s-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.s-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentPanel = tab.dataset.panel;
    renderSidebar();
  });
});

// ===== 侧栏渲染 =====
function renderSidebar() {
  const el = document.getElementById('sidebar-content');
  el.innerHTML = '';

  if (currentPanel === 'apparatus') {
    renderApparatus(el);
  } else if (currentPanel === 'substance') {
    renderSubstances(el);
  } else if (currentPanel === 'experiments') {
    renderExperiments(el);
  } else if (currentPanel === 'safety') {
    renderSafety(el);
  }
}

function renderApparatus(el) {
  const data = getApparatus();
  // 按 category 分组
  const groups = {};
  data.forEach(a => {
    (groups[a.category] = groups[a.category] || []).push(a);
  });
  Object.keys(groups).forEach(cat => {
    const title = document.createElement('div');
    title.className = 'category-title';
    title.textContent = cat;
    el.appendChild(title);
    groups[cat].forEach(a => {
      el.appendChild(makeItemCard(a, 'apparatus'));
    });
  });
}

function renderSubstances(el) {
  const data = getSubstances();
  if (!data) {
    el.innerHTML = '<div style="color:#999;padding:20px;text-align:center">物理学科无物质库<br>（切换到化学/生物查看）</div>';
    return;
  }
  const title = document.createElement('div');
  title.className = 'category-title';
  title.textContent = currentSubject === 'chemistry' ? '化学试剂' : '生物样本';
  el.appendChild(title);
  data.forEach(s => {
    const card = makeItemCard(s, 'substance');
    // 显示公式/等级
    if (s.formula) {
      const d = card.querySelector('.item-desc');
      d.textContent = `${s.formula} · ${s.desc}`;
    }
    el.appendChild(card);
  });
}

function renderExperiments(el) {
  const exps = getExperiments();
  exps.forEach(exp => {
    const card = document.createElement('div');
    card.className = 'exp-card';
    card.innerHTML = `
      <div class="exp-name">${exp.name}</div>
      <span class="exp-tag">${exp.level} · ${exp.category}</span>
    `;
    card.addEventListener('click', () => buildExperiment(exp));
    el.appendChild(card);
  });
}

// ===== 安全专区 =====
function renderSafety(el) {
  const rules = window.SAFETY_DATA.SAFETY_RULES;
  // 提示
  const hint = document.createElement('div');
  hint.style.cssText = 'padding:10px;font-size:12px;color:#b91c1c;background:#fef2f2;border-radius:8px;margin-bottom:10px;line-height:1.6';
  hint.textContent = '点击下方危险操作，会在工作台演示真实后果（火焰蔓延/爆炸/飞溅等）并弹出安全警告。';
  el.appendChild(hint);

  // 按类别分组
  const groups = {};
  rules.forEach(r => {
    (groups[r.category] = groups[r.category] || []).push(r);
  });
  Object.keys(groups).forEach(cat => {
    const title = document.createElement('div');
    title.className = 'category-title';
    title.textContent = cat === '化学' ? '🧪 化学类' : cat === '物理' ? '⚡ 物理类' : '🔬 生物类';
    el.appendChild(title);

    groups[cat].forEach(r => {
      const card = document.createElement('div');
      card.className = 'exp-card';
      card.style.borderLeft = '4px solid #dc2626';
      card.innerHTML = `
        <div class="exp-name">${r.icon} ${r.name}</div>
        <span class="exp-tag" style="color:#dc2626;background:#fef2f2">危险等级：${r.level}</span>
      `;
      card.addEventListener('click', () => triggerSafetyDemo(r));
      el.appendChild(card);
    });
  });
}

// 一键触发危险操作演示
function triggerSafetyDemo(rule) {
  // 根据规则搭建对应场景，然后触发
  engine.clear();
  const cx = engine.w / 2, cy = engine.h / 2;

  // 根据触发类型搭场景
  switch (rule.trigger.type) {
    case 'lamp_to_lamp':
      // 两盏酒精灯
      const lamp1 = engine.addInstance('alcohol_lamp', cx - 60, cy, {
        subject: 'chemistry', name: '酒精灯', icon: '🔥', kind: 'apparatus', type: 'alcohol_lamp', w: 50, h: 60, defaultProps: {}, burning: true
      });
      engine.addInstance('alcohol_lamp', cx + 40, cy, {
        subject: 'chemistry', name: '酒精灯', icon: '🔥', kind: 'apparatus', type: 'alcohol_lamp', w: 50, h: 60, defaultProps: {}, burning: false
      });
      break;
    case 'water_to_acid':
      // 烧杯装浓硫酸，滴入水
      const beaker1 = engine.addInstance('beaker', cx, cy, {
        subject: 'chemistry', name: '烧杯', icon: '🥛', kind: 'container', type: 'beaker', w: 80, h: 80, defaultProps: {}
      });
      beaker1.contents.push({ id: 'h2so4', name: '浓硫酸', formula: 'H₂SO₄', color: 'transparent', state: 'liquid', type: 'acid' });
      break;
    case 'heat_sealed':
      const beaker2 = engine.addInstance('test_tube', cx, cy, {
        subject: 'chemistry', name: '试管(密闭)', icon: '🧪', kind: 'container', type: 'test_tube', w: 40, h: 120, defaultProps: {}, sealed: true
      });
      beaker2.contents.push({ id: 'h2o', name: '水', formula: 'H₂O', color: '#bbdefb', state: 'liquid' });
      const lamp2 = engine.addInstance('alcohol_lamp', cx, cy + 100, {
        subject: 'chemistry', name: '酒精灯', icon: '🔥', kind: 'apparatus', type: 'alcohol_lamp', w: 50, h: 60, defaultProps: {}, burning: true
      });
      break;
    case 'short_circuit':
      engine.addInstance('battery', cx - 80, cy, {
        subject: 'physics', name: '电源', icon: '🔋', kind: 'apparatus', type: 'battery', w: 50, h: 70, defaultProps: { voltage: 6 }
      });
      engine.addInstance('wire', cx + 40, cy, {
        subject: 'physics', name: '导线', icon: '〰️', kind: 'apparatus', type: 'wire', w: 100, h: 4, defaultProps: {}
      });
      break;
    case 'laser_eye':
      engine.addInstance('laser', cx, cy, {
        subject: 'physics', name: '激光笔', icon: '🔦', kind: 'apparatus', type: 'laser', w: 60, h: 20, defaultProps: {}
      });
      break;
    case 'touch_hot':
      engine.addInstance('heater', cx, cy, {
        subject: 'physics', name: '加热器', icon: '🔥', kind: 'apparatus', type: 'heater', w: 60, h: 40, defaultProps: { power: 100 }, burning: true
      });
      break;
    case 'na_hand':
      const na = engine.addInstance('na', cx, cy, {
        subject: 'chemistry', name: '钠', formula: 'Na', icon: '🧪', kind: 'substance', color: '#eeeeee', state: 'solid', type: 'metal'
      });
      break;
    case 'tube_toward_people':
    case 'heat_tube_dry':
    case 'boil_burst':
      // 试管加热类场景
      const tube = engine.addInstance('test_tube', cx, cy, {
        subject: 'chemistry', name: '试管', icon: '🧪', kind: 'container', type: 'test_tube', w: 40, h: 120, defaultProps: {}
      });
      tube.contents.push({ id: 'h2o', name: '水', formula: 'H₂O', color: '#bbdefb', state: 'liquid' });
      engine.addInstance('alcohol_lamp', cx, cy + 100, {
        subject: 'chemistry', name: '酒精灯', icon: '🔥', kind: 'apparatus', type: 'alcohol_lamp', w: 50, h: 60, defaultProps: {}, burning: true
      });
      break;
    case 'flame_near_volatile':
    case 'pour_hot_acid':
      // 烧杯 + 易燃液体/热酸 + 明火
      const fb = engine.addInstance('beaker', cx, cy, {
        subject: 'chemistry', name: '烧杯', icon: '🥛', kind: 'container', type: 'beaker', w: 80, h: 80, defaultProps: {}
      });
      fb.contents.push({ id: 'h2so4', name: '浓硫酸', formula: 'H₂SO₄', color: 'transparent', state: 'liquid', type: 'acid' });
      engine.addInstance('alcohol_lamp', cx + 100, cy, {
        subject: 'chemistry', name: '酒精灯', icon: '🔥', kind: 'apparatus', type: 'alcohol_lamp', w: 50, h: 60, defaultProps: {}, burning: true
      });
      break;
    case 'ammeter_parallel':
      // 电流表 + 电源 + 导线（并联错误接法）
      engine.addInstance('battery', cx - 100, cy, {
        subject: 'physics', name: '电源', icon: '🔋', kind: 'apparatus', type: 'battery', w: 50, h: 70, defaultProps: { voltage: 6 }
      });
      engine.addInstance('ammeter', cx, cy, {
        subject: 'physics', name: '电流表', icon: '🔁', kind: 'apparatus', type: 'ammeter', w: 50, h: 50, defaultProps: {}
      });
      engine.addInstance('wire', cx + 80, cy, {
        subject: 'physics', name: '导线', icon: '〰️', kind: 'apparatus', type: 'wire', w: 100, h: 4, defaultProps: {}
      });
      break;
    case 'touch_lens':
      engine.addInstance('convex_lens', cx, cy, {
        subject: 'physics', name: '凸透镜', icon: '🔍', kind: 'apparatus', type: 'convex_lens', w: 20, h: 80, defaultProps: { focal: 10 }
      });
      break;
    case 'drop_weight':
      engine.addInstance('mass_weight', cx, cy - 40, {
        subject: 'physics', name: '砝码', icon: '🏋️', kind: 'apparatus', type: 'mass_weight', w: 50, h: 30, defaultProps: { mass: 200 }
      });
      break;
    case 'dissect_bare':
    case 'touch_specimen':
      engine.addInstance('scalpel', cx, cy, {
        subject: 'biology', name: '解剖刀', icon: '🔪', kind: 'apparatus', type: 'scalpel', w: 8, h: 80, defaultProps: {}
      });
      break;
    default:
      // 默认：烧杯 + 通用
      const beaker3 = engine.addInstance('beaker', cx, cy, {
        subject: 'chemistry', name: '烧杯', icon: '🥛', kind: 'container', type: 'beaker', w: 80, h: 80, defaultProps: {}
      });
  }

  // 延迟触发，让场景先渲染
  setTimeout(() => {
    const target = engine.instances[0];
    if (target) engine._triggerSafety(rule.id, target);
  }, 400);
  engine._emit('change');
}



function makeItemCard(data, kind) {
  const card = document.createElement('div');
  card.className = 'item-card';
  card.draggable = true;
  card.innerHTML = `
    <div class="item-icon">${data.icon || '📦'}</div>
    <div class="item-info">
      <div class="item-name">${data.name}</div>
      <div class="item-desc">${data.desc || ''}</div>
    </div>
  `;
  card.addEventListener('dragstart', (e) => {
    const itemColor = kind === 'substance' ? (data.color || '#999') : (data.visual?.color || '#90a4ae');
    e.dataTransfer.setData('application/x-item', JSON.stringify({
      kind, subject: currentSubject,
      id: data.id, name: data.name, icon: data.icon, desc: data.desc,
      type: data.type, category: data.category,
      color: itemColor, state: data.state, formula: data.formula,
      w: data.visual?.w, h: data.visual?.h
    }));
    e.dataTransfer.effectAllowed = 'copy';
  });
  return card;
}

// ===== 数据获取 =====
function getApparatus() {
  if (currentSubject === 'physics') return window.PHYSICS_DATA.PHYSICS_APPARATUS;
  if (currentSubject === 'chemistry') return window.CHEM_DATA.CHEM_APPARATUS;
  return window.BIO_DATA.BIO_APPARATUS;
}
function getSubstances() {
  if (currentSubject === 'chemistry') return window.CHEM_DATA.CHEM_SUBSTANCES;
  if (currentSubject === 'biology') return window.BIO_DATA.BIO_SAMPLES;
  return null;
}
function getExperiments() {
  if (currentSubject === 'physics') return window.PHYSICS_DATA.PHYSICS_EXPERIMENTS;
  if (currentSubject === 'chemistry') return window.CHEM_DATA.CHEM_EXPERIMENTS;
  return window.BIO_DATA.BIO_EXPERIMENTS;
}

// ===== 拖放 =====
canvas.addEventListener('dragover', (e) => e.preventDefault());
canvas.addEventListener('drop', (e) => {
  e.preventDefault();
  const raw = e.dataTransfer.getData('application/x-item');
  if (!raw) return;
  const data = JSON.parse(raw);
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  dropItem(data, x, y);
  engine._emit('change');
});

function dropItem(data, x, y) {
  let inst = null;
  // 容器类器材
  if (data.kind === 'apparatus' && (data.type === 'beaker' || data.type === 'test_tube' || data.type === 'flask' || data.type === 'evaporating_dish' || data.type === 'petri_dish')) {
    inst = engine.addInstance(data.type, x, y, {
      ...data, kind: 'container',
      defaultProps: getDefaultProps(data.id)
    });
  }
  // 普通器材
  else if (data.kind === 'apparatus') {
    inst = engine.addInstance(data.type, x, y, {
      ...data, kind: 'apparatus',
      defaultProps: getDefaultProps(data.id),
      lit: false
    });
  }
  // 物质
  else if (data.kind === 'substance') {
    const bio = currentSubject === 'biology';
    inst = engine.addInstance(data.id, x, y, {
      ...data, kind: 'substance', bio,
      state: data.state || 'solid'
    });
  }
  // 放置后立即检测交互（物质入容器、加热、观察等）
  if (inst) engine._checkInteractions(inst);
  return inst;
}

function getDefaultProps(id) {
  const props = window.PHYSICS_DATA.PHYSICS_PROPS[id] || [];
  const obj = {};
  props.forEach(p => obj[p.key] = p.default);
  return obj;
}

// ===== 一键搭建实验 =====
function buildExperiment(exp) {
  engine.clear();
  engine.subject = currentSubject;
  const cx = engine.w / 2, cy = engine.h / 2;
  engine._log('info', `🧪 已搭建实验：${exp.name}（${exp.level}）`);
  engine._log('info', `📖 原理：${exp.principle}`);

  // 根据实验内容放置器材/物质
  const layout = {
    physics: layoutPhysics,
    chemistry: layoutChemistry,
    biology: layoutBiology
  }[currentSubject];
  layout(exp, cx, cy);

  // 展示原理
  showPrinciple(exp);

  engine._emit('change');
}

function layoutPhysics(exp, cx, cy) {
  const apps = exp.apparatus || [];
  const positions = [
    [cx - 200, cy], [cx - 100, cy], [cx, cy], [cx + 100, cy], [cx + 200, cy],
    [cx - 150, cy - 120], [cx + 150, cy - 120]
  ];
  apps.forEach((aId, idx) => {
    const a = window.PHYSICS_DATA.PHYSICS_APPARATUS.find(x => x.id === aId);
    if (!a) return;
    const pos = positions[idx] || [cx + (idx - 2) * 100, cy + 100];
    engine.addInstance(a.id, pos[0], pos[1], {
      subject: 'physics', name: a.name, icon: a.icon, kind: 'apparatus',
      type: a.type, w: a.visual?.w, h: a.visual?.h,
      defaultProps: getDefaultProps(a.id), lit: false
    });
  });
}

function layoutChemistry(exp, cx, cy) {
  // 容器
  const containerType = exp.apparatus?.find(a => ['flask','test_tube','beaker'].includes(a)) || 'test_tube';
  const container = engine.addInstance(containerType, cx, cy, {
    subject: 'chemistry', name: containerType === 'flask' ? '锥形瓶' : containerType === 'test_tube' ? '试管' : '烧杯',
    icon: '🧪', kind: 'container', type: containerType,
    w: containerType === 'test_tube' ? 40 : containerType === 'flask' ? 70 : 80,
    h: containerType === 'test_tube' ? 120 : 80,
    defaultProps: {}
  });
  // 物质放入容器
  (exp.substances || []).forEach((sId, idx) => {
    const s = window.CHEM_DATA.CHEM_SUBSTANCES.find(x => x.id === sId);
    if (!s) return;
    container.contents.push({
      id: s.id, name: s.name, formula: s.formula,
      color: s.color, state: s.state, type: s.type
    });
  });
  // 酒精灯
  if (exp.apparatus?.includes('alcohol_lamp')) {
    engine.addInstance('alcohol_lamp', cx, cy + 110, {
      subject: 'chemistry', name: '酒精灯', icon: '🔥', kind: 'apparatus',
      type: 'alcohol_lamp', w: 50, h: 60, defaultProps: {}
    });
  }
  // 触发反应
  engine._checkReaction(container);
}

function layoutBiology(exp, cx, cy) {
  // 显微镜
  engine.addInstance('microscope', cx, cy - 40, {
    subject: 'biology', name: '显微镜', icon: '🔬', kind: 'apparatus',
    type: 'microscope', w: 80, h: 90, defaultProps: {}
  });
  // 样本
  const sample = window.BIO_DATA.BIO_SAMPLES.find(s => s.id === exp.sample);
  if (sample) {
    engine.addInstance(sample.id, cx + 120, cy, {
      subject: 'biology', name: sample.name, icon: '🔬', kind: 'substance', bio: true,
      color: sample.color, state: 'solid'
    });
    // 自动观察
    setTimeout(() => showObservation(sample), 300);
  }
}

// ===== 显微镜观察 =====
engine.on('observe', (sample) => {
  const s = window.BIO_DATA.BIO_SAMPLES.find(x => x.name === sample.name);
  if (s) showObservation(s);
});

function showObservation(sample) {
  engine._log('ok', `🔬 显微镜观察：${sample.name}`);
  engine._log('info', `可见结构：${sample.features.join('、')}`);
  showPrinciple({ name: sample.name, principle: sample.desc, category: sample.level });
}

// ===== 原理讲解面板 =====
function showPrinciple(exp) {
  const box = document.getElementById('principle-box');
  const content = document.getElementById('principle-content');
  box.classList.remove('hidden');
  content.innerHTML = `
    <div style="font-weight:700;margin-bottom:6px">${exp.name}</div>
    ${exp.category ? `<div style="color:#6b7280;font-size:12px;margin-bottom:8px">${exp.category}</div>` : ''}
    <div style="line-height:1.7">${exp.principle || exp.text || ''}</div>
    ${exp.formula ? `<div style="font-family:Consolas,monospace;font-weight:700;margin-top:8px;color:#7c2d12">${exp.formula}</div>` : ''}
  `;
}

// ===== 结果日志 =====
engine.on('log', ({ type, text, equation }) => {
  const log = document.getElementById('result-log');
  const entry = document.createElement('div');
  entry.className = `log-entry ${type}`;
  const time = new Date().toLocaleTimeString('zh-CN', { hour12: false });
  entry.innerHTML = `
    <div class="log-time">${time}</div>
    <div>${text}</div>
    ${equation ? `<div class="log-equation">${equation}</div>` : ''}
  `;
  log.appendChild(entry);
  log.scrollTop = log.scrollHeight;
});

// ===== 属性条 =====
let propTarget = null;
engine.on('select', (inst) => {
  propTarget = inst;
  renderPropBar();
});
engine.on('change', () => { /* 属性条已由 select 触发，这里可刷新 */ });

function renderPropBar() {
  const bar = document.getElementById('prop-bar');
  if (!propTarget) { bar.classList.add('hidden'); bar.innerHTML = ''; return; }

  const props = getPropsFor(propTarget);
  if (!props || props.length === 0) { bar.classList.add('hidden'); bar.innerHTML = ''; return; }

  bar.classList.remove('hidden');
  let html = `<div style="font-weight:700;padding-right:4px">${propTarget.name}</div>`;
  props.forEach(p => {
    const val = propTarget.props[p.key] ?? p.default;
    html += `
      <div class="prop-group">
        <div class="prop-label">${p.label}：<span class="prop-value" id="pv-${p.key}">${val}</span></div>
        <input type="range" min="${p.min}" max="${p.max}" step="${p.step}" value="${val}"
          data-key="${p.key}" data-id="${propTarget.id}">
      </div>
    `;
  });
  html += `<span class="prop-close" id="prop-close">✕</span>`;
  bar.innerHTML = html;

  bar.querySelectorAll('input[type=range]').forEach(input => {
    input.addEventListener('input', () => {
      const key = input.dataset.key;
      const id = parseInt(input.dataset.id);
      const val = parseFloat(input.value);
      engine.updateProp(id, key, val);
      const pv = document.getElementById(`pv-${key}`);
      if (pv) pv.textContent = val;
    });
  });
  document.getElementById('prop-close').addEventListener('click', () => {
    engine.selected = null;
    propTarget = null;
    bar.classList.add('hidden');
    bar.innerHTML = '';
  });
}

function getPropsFor(inst) {
  if (inst.subject === 'physics') {
    return window.PHYSICS_DATA.PHYSICS_PROPS[inst.type] || [];
  }
  return [];
}

// ===== 帮助/清空 =====
document.getElementById('btn-help').addEventListener('click', () => {
  document.getElementById('help-modal').classList.remove('hidden');
});
document.getElementById('btn-close-help').addEventListener('click', () => {
  document.getElementById('help-modal').classList.add('hidden');
});
document.getElementById('help-modal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) e.currentTarget.classList.add('hidden');
});
document.getElementById('btn-clear').addEventListener('click', () => {
  engine.clear();
  document.getElementById('result-log').innerHTML = '';
  document.getElementById('principle-box').classList.add('hidden');
  document.getElementById('prop-bar').classList.add('hidden');
});

window.__showHelp = () => document.getElementById('help-modal').classList.remove('hidden');

// ===== 安全警告弹窗 =====
engine.on('safety', ({ rule }) => {
  document.getElementById('safety-title').textContent = `危险操作：${rule.name}`;
  document.getElementById('safety-warning').textContent = rule.warning;
  document.getElementById('safety-danger').textContent = rule.danger;
  document.getElementById('safety-correct').textContent = rule.correct;
  document.getElementById('safety-modal').classList.remove('hidden');
});
document.getElementById('safety-close').addEventListener('click', () => {
  document.getElementById('safety-modal').classList.add('hidden');
});
document.getElementById('safety-modal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) e.currentTarget.classList.add('hidden');
});

// 窗口尺寸变化
window.addEventListener('resize', () => engine.onResize());

// 初始化
renderSidebar();
engine._log('info', `欢迎使用科学实验模拟器！当前学科：${SUBJECT_NAMES[currentSubject]}`);
engine._log('info', '从左侧拖入器材/物质开始实验，或切到「实验」面板一键搭建高中核心实验。');
