// 物理实验数据：器材、现象规则
// 每个器材包含：id、名称、类型、图标(emoji)、说明、可视化参数

const PHYSICS_APPARATUS = [
  // === 力学 ===
  {
    id: 'spring_balance',
    name: '弹簧测力计',
    category: '力学',
    type: 'meter',
    icon: '⚖️',
    unit: 'N',
    desc: '测量力的大小，量程 0~5N',
    visual: { w: 40, h: 120, color: '#c62828' }
  },
  {
    id: 'mass_weight',
    name: '砝码',
    category: '力学',
    type: 'object',
    icon: '🏋️',
    unit: 'g',
    desc: '标准质量砝码，可设置质量 50g/100g/200g',
    visual: { w: 50, h: 30, color: '#78909c' }
  },
  {
    id: 'cart',
    name: '小车',
    category: '力学',
    type: 'object',
    icon: '🛒',
    unit: '',
    desc: '力学实验小车，可在桌面滑动',
    visual: { w: 80, h: 40, color: '#1565c0' }
  },
  {
    id: 'lever',
    name: '杠杆',
    category: '力学',
    type: 'object',
    icon: '🪜',
    unit: '',
    desc: '等臂杠杆，支点居中，两端可挂砝码',
    visual: { w: 240, h: 20, color: '#8d6e63' }
  },
  {
    id: 'pendulum',
    name: '单摆',
    category: '力学',
    type: 'object',
    icon: '🕰️',
    unit: '',
    desc: '单摆，可调摆长与摆角',
    visual: { w: 20, h: 180, color: '#37474f' }
  },
  {
    id: 'inclined_plane',
    name: '斜面',
    category: '力学',
    type: 'object',
    icon: '📐',
    unit: '°',
    desc: '可调角度斜面，配合小车做牛顿第二定律实验',
    visual: { w: 260, h: 120, color: '#ffb300' }
  },

  // === 电学 ===
  {
    id: 'battery',
    name: '电源',
    category: '电学',
    type: 'source',
    icon: '🔋',
    unit: 'V',
    desc: '可调直流电源 0~12V',
    visual: { w: 50, h: 70, color: '#2e7d32' }
  },
  {
    id: 'bulb',
    name: '灯泡',
    category: '电学',
    type: 'load',
    icon: '💡',
    unit: 'Ω',
    desc: '小灯泡，电阻约 10Ω',
    visual: { w: 40, h: 40, color: '#ffd54f' }
  },
  {
    id: 'resistor',
    name: '电阻',
    category: '电学',
    type: 'load',
    icon: '⏚',
    unit: 'Ω',
    desc: '定值电阻，可调阻值',
    visual: { w: 60, h: 24, color: '#ef6c00' }
  },
  {
    id: 'wire',
    name: '导线',
    category: '电学',
    type: 'wire',
    icon: '〰️',
    unit: '',
    desc: '连接电路元件',
    visual: { w: 100, h: 4, color: '#546e7a' }
  },
  {
    id: 'ammeter',
    name: '电流表',
    category: '电学',
    type: 'meter',
    icon: '🔁',
    unit: 'A',
    desc: '测量电流，串联接入',
    visual: { w: 50, h: 50, color: '#1e88e5' }
  },
  {
    id: 'voltmeter',
    name: '电压表',
    category: '电学',
    type: 'meter',
    icon: '🔌',
    unit: 'V',
    desc: '测量电压，并联接入',
    visual: { w: 50, h: 50, color: '#e53935' }
  },
  {
    id: 'magnet',
    name: '磁铁',
    category: '电磁',
    type: 'object',
    icon: '🧲',
    unit: '',
    desc: '条形磁铁，N/S 极',
    visual: { w: 60, h: 20, color: '#c62828' }
  },
  {
    id: 'compass',
    name: '指南针',
    category: '电磁',
    type: 'meter',
    icon: '🧭',
    unit: '',
    desc: '显示磁场方向',
    visual: { w: 40, h: 40, color: '#00695c' }
  },

  // === 光学 ===
  {
    id: 'convex_lens',
    name: '凸透镜',
    category: '光学',
    type: 'lens',
    icon: '🔍',
    unit: 'f',
    desc: '凸透镜，可调焦距，成像规律实验',
    visual: { w: 20, h: 80, color: '#90caf9' }
  },
  {
    id: 'concave_lens',
    name: '凹透镜',
    category: '光学',
    type: 'lens',
    icon: '🔎',
    unit: 'f',
    desc: '凹透镜，发散光线',
    visual: { w: 20, h: 80, color: '#b3e5fc' }
  },
  {
    id: 'laser',
    name: '激光笔',
    category: '光学',
    type: 'source',
    icon: '🔦',
    unit: '',
    desc: '平行光源，演示光路',
    visual: { w: 60, h: 20, color: '#e53935' }
  },
  {
    id: 'mirror',
    name: '平面镜',
    category: '光学',
    type: 'lens',
    icon: '🪞',
    unit: '',
    desc: '平面镜，反射光路',
    visual: { w: 20, h: 100, color: '#b0bec5' }
  },
  {
    id: 'screen',
    name: '光屏',
    category: '光学',
    type: 'object',
    icon: '🖥️',
    unit: '',
    desc: '承接实像的白屏',
    visual: { w: 120, h: 100, color: '#eceff1' }
  },

  // === 热学 ===
  {
    id: 'thermometer',
    name: '温度计',
    category: '热学',
    type: 'meter',
    icon: '🌡️',
    unit: '℃',
    desc: '测量温度 -20~110℃',
    visual: { w: 16, h: 100, color: '#e53935' }
  },
  {
    id: 'heater',
    name: '加热器',
    category: '热学',
    type: 'source',
    icon: '🔥',
    unit: 'W',
    desc: '可调功率加热器',
    visual: { w: 60, h: 40, color: '#ff7043' }
  }
];

// 物理器材的默认可调属性
const PHYSICS_PROPS = {
  spring_balance: [],
  mass_weight: [{ key: 'mass', label: '质量(g)', min: 10, max: 1000, step: 10, default: 100 }],
  cart: [{ key: 'mass', label: '质量(g)', min: 50, max: 1000, step: 50, default: 200 }],
  lever: [],
  pendulum: [
    { key: 'length', label: '摆长(cm)', min: 10, max: 100, step: 5, default: 50 },
    { key: 'angle', label: '摆角(°)', min: 5, max: 60, step: 1, default: 30 }
  ],
  inclined_plane: [{ key: 'angle', label: '倾角(°)', min: 5, max: 60, step: 1, default: 30 }],
  battery: [{ key: 'voltage', label: '电压(V)', min: 0, max: 12, step: 0.5, default: 6 }],
  bulb: [],
  resistor: [{ key: 'resistance', label: '阻值(Ω)', min: 1, max: 100, step: 1, default: 20 }],
  wire: [],
  ammeter: [],
  voltmeter: [],
  magnet: [],
  compass: [],
  convex_lens: [{ key: 'focal', label: '焦距(cm)', min: 5, max: 30, step: 1, default: 10 }],
  concave_lens: [{ key: 'focal', label: '焦距(cm)', min: 5, max: 30, step: 1, default: 10 }],
  laser: [],
  mirror: [],
  screen: [],
  thermometer: [],
  heater: [{ key: 'power', label: '功率(W)', min: 10, max: 200, step: 10, default: 60 }]
};

// 物理定律/公式说明（用于"原理讲解"）
const PHYSICS_LAWS = {
  lever: {
    name: '杠杆平衡条件',
    formula: 'F₁ · L₁ = F₂ · L₂',
    text: '动力 × 动力臂 = 阻力 × 阻力臂。当杠杆在水平位置平衡时，作用在杠杆上的力与它到支点距离的乘积相等。'
  },
  pendulum: {
    name: '单摆周期公式',
    formula: 'T = 2π√(L/g)',
    text: '单摆周期与摆长平方根成正比，与摆球质量无关。g 取 9.8 m/s²。'
  },
  inclined_plane: {
    name: '牛顿第二定律',
    formula: 'F = m · a = mg·sinθ',
    text: '小车沿斜面下滑的加速度 a = g·sinθ（忽略摩擦），与质量无关。'
  },
  ohm: {
    name: '欧姆定律',
    formula: 'I = U / R',
    text: '导体中的电流与两端电压成正比，与电阻成反比。'
  },
  lens: {
    name: '透镜成像公式',
    formula: '1/f = 1/u + 1/v',
    text: '物距 u、像距 v 与焦距 f 的关系。u>2f 成倒立缩小实像；f<u<2f 成倒立放大实像；u<f 成正立放大虚像。'
  }
};

// 高中物理核心实验预设（含步骤、原理、涉及器材）
const PHYSICS_EXPERIMENTS = [
  // === 必修1：直线运动与力 ===
  {
    id: 'phy_velocity',
    name: '测定匀变速直线运动的加速度（打点计时器）',
    level: '高中', category: '必修1·匀变速直线运动',
    apparatus: ['cart', 'inclined_plane'],
    steps: ['安装打点计时器', '释放小车沿斜面下滑', '测量纸带点距', '计算加速度'],
    principle: '利用 v-t 图像或逐差法求加速度。a = (v₂-v₁)/t。',
    law: 'inclined_plane'
  },
  {
    id: 'phy_newton2',
    name: '探究加速度与力、质量的关系（牛顿第二定律）',
    level: '高中', category: '必修1·牛顿运动定律',
    apparatus: ['cart', 'inclined_plane', 'spring_balance', 'mass_weight'],
    steps: ['保持质量不变，改变拉力', '保持拉力不变，改变质量', '测量加速度'],
    principle: '物体加速度与合外力成正比，与质量成反比：F = ma。',
    law: 'inclined_plane'
  },
  {
    id: 'phy_freefall',
    name: '研究自由落体运动',
    level: '高中', category: '必修1·匀变速直线运动',
    apparatus: ['mass_weight'],
    steps: ['从静止释放物体', '记录下落时间与距离', '计算重力加速度 g'],
    principle: '自由落体是初速度为 0 的匀加速直线运动，h = ½gt²，g≈9.8m/s²。',
    law: 'inclined_plane'
  },
  {
    id: 'phy_force_synthesis',
    name: '验证力的平行四边形定则',
    level: '高中', category: '必修1·相互作用',
    apparatus: ['spring_balance'],
    steps: ['用两个测力计拉同一结点', '记录两分力方向大小', '用平行四边形定则合成', '与合力对比'],
    principle: '两个力的合力遵循平行四边形定则。',
    law: 'lever'
  },
  {
    id: 'phy_equilibrium',
    name: '探究共点力的平衡条件',
    level: '高中', category: '必修1·相互作用',
    apparatus: ['spring_balance', 'mass_weight'],
    steps: ['物体受多个力静止', '记录各力大小方向', '验证合力为零'],
    principle: '物体平衡时，所受合外力为零：ΣF = 0。',
    law: 'lever'
  },

  // === 必修2：曲线运动与能量 ===
  {
    id: 'phy_energy',
    name: '验证机械能守恒定律',
    level: '高中', category: '必修2·机械能',
    apparatus: ['mass_weight', 'spring_balance'],
    steps: ['让重物自由下落', '测量初末位置速度', '验证 mgh = ½mv²'],
    principle: '只有重力做功时，机械能守恒：mgh + ½mv² = 常量。',
    law: 'pendulum'
  },
  {
    id: 'phy_pendulum',
    name: '用单摆测定重力加速度',
    level: '高中', category: '选修·机械振动',
    apparatus: ['pendulum'],
    steps: ['固定摆长', '测周期 T', '由 T=2π√(L/g) 求 g'],
    principle: '单摆周期 T = 2π√(L/g)，可据此测当地重力加速度。',
    law: 'pendulum'
  },
  {
    id: 'phy_projectile',
    name: '研究平抛运动',
    level: '高中', category: '必修2·曲线运动',
    apparatus: ['cart', 'inclined_plane'],
    steps: ['小球从斜面滚下水平抛出', '记录轨迹', '分析水平匀速、竖直自由落体'],
    principle: '平抛运动可分解为水平匀速直线运动与竖直自由落体运动。',
    law: 'inclined_plane'
  },

  // === 选修3-1：电学 ===
  {
    id: 'phy_ohm',
    name: '探究欧姆定律（电流与电压、电阻关系）',
    level: '高中', category: '选修3-1·恒定电流',
    apparatus: ['battery', 'resistor', 'ammeter', 'voltmeter', 'wire'],
    steps: ['连接电路', '改变电压测电流', '换不同电阻重复'],
    principle: 'I = U/R，电流与电压成正比，与电阻成反比。',
    law: 'ohm'
  },
  {
    id: 'phy_measure_r',
    name: '伏安法测电阻',
    level: '高中', category: '选修3-1·恒定电流',
    apparatus: ['battery', 'resistor', 'ammeter', 'voltmeter', 'wire'],
    steps: ['电流表外接测电压电流', 'R = U/I', '多次测量取平均'],
    principle: 'R = U/I。外接法适合小电阻，内接法适合大电阻。',
    law: 'ohm'
  },
  {
    id: 'phy_emf',
    name: '测电源电动势和内阻',
    level: '高中', category: '选修3-1·恒定电流',
    apparatus: ['battery', 'resistor', 'ammeter', 'voltmeter', 'wire'],
    steps: ['改变外电阻', '测多组 U、I', '作 U-I 图像求 E 和 r'],
    principle: 'U = E - Ir，U-I 图像纵截距为电动势 E，斜率绝对值为内阻 r。',
    law: 'ohm'
  },
  {
    id: 'phy_multi_meter',
    name: '多用电表的使用',
    level: '高中', category: '选修3-1·恒定电流',
    apparatus: ['battery', 'resistor', 'ammeter', 'voltmeter'],
    steps: ['选择量程', '欧姆调零', '测量'],
    principle: '多用电表可测电压、电流、电阻。',
    law: 'ohm'
  },
  {
    id: 'phy_magnet_field',
    name: '观察磁场对电流的作用（安培力）',
    level: '高中', category: '选修3-1·磁场',
    apparatus: ['magnet', 'compass', 'wire'],
    steps: ['导线置于磁场中', '通电观察导线受力', '改变电流方向'],
    principle: '通电导线在磁场中受安培力 F = BIL·sinθ，方向用左手定则判断。',
    law: 'ohm'
  },

  // === 光学 ===
  {
    id: 'phy_lens_imaging',
    name: '探究凸透镜成像规律',
    level: '高中', category: '选修3-4·光学',
    apparatus: ['convex_lens', 'laser', 'screen'],
    steps: ['调整物距 u', '移动光屏找清晰像', '记录像距与像的性质'],
    principle: '1/f = 1/u + 1/v。u>2f 倒立缩小；f<u<2f 倒立放大；u<f 正立放大虚像。',
    law: 'lens'
  },
  {
    id: 'phy_refraction',
    name: '测定玻璃的折射率',
    level: '高中', category: '选修3-4·光学',
    apparatus: ['laser', 'convex_lens'],
    steps: ['光线射入玻璃', '测入射角折射角', 'n = sin i / sin r'],
    principle: '折射定律 n = sin i / sin r。',
    law: 'lens'
  },
  {
    id: 'phy_reflection',
    name: '光的反射定律',
    level: '初中', category: '光学',
    apparatus: ['laser', 'mirror'],
    steps: ['光线射向平面镜', '观察反射光线', '验证入射角=反射角'],
    principle: '反射角等于入射角，反射光线、入射光线与法线共面。',
    law: 'lens'
  },

  // === 热学 ===
  {
    id: 'phy_ideal_gas',
    name: '探究气体等温变化（玻意耳定律）',
    level: '高中', category: '选修3-3·气体',
    apparatus: ['thermometer', 'heater'],
    steps: ['保持温度不变', '改变体积测压强', '验证 pV = 常量'],
    principle: '一定质量气体在温度不变时，pV = 常量（玻意耳定律）。',
    law: 'inclined_plane'
  }
];

window.PHYSICS_DATA = { PHYSICS_APPARATUS, PHYSICS_PROPS, PHYSICS_LAWS, PHYSICS_EXPERIMENTS };
