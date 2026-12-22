// 化学实验数据：物质库、反应规则、器材

const CHEM_SUBSTANCES = [
  // 酸
  { id: 'hcl', name: '盐酸', formula: 'HCl', state: 'liquid', color: 'transparent', type: 'acid', desc: '强酸，无色' },
  { id: 'h2so4', name: '硫酸', formula: 'H₂SO₄', state: 'liquid', color: 'transparent', type: 'acid', desc: '强酸，无色油状' },
  { id: 'hno3', name: '硝酸', formula: 'HNO₃', state: 'liquid', color: 'transparent', type: 'acid', desc: '强氧化性酸' },
  // 碱
  { id: 'naoh', name: '氢氧化钠', formula: 'NaOH', state: 'liquid', color: 'transparent', type: 'base', desc: '强碱，腐蚀性' },
  { id: 'nh3_h2o', name: '氨水', formula: 'NH₃·H₂O', state: 'liquid', color: 'transparent', type: 'base', desc: '弱碱，有刺激性气味' },
  // 盐溶液
  { id: 'cuso4', name: '硫酸铜', formula: 'CuSO₄', state: 'liquid', color: '#2196f3', type: 'salt', desc: '蓝色溶液' },
  { id: 'agno3', name: '硝酸银', formula: 'AgNO₃', state: 'liquid', color: 'transparent', type: 'salt', desc: '无色，遇氯离子沉淀' },
  { id: 'nacl', name: '氯化钠', formula: 'NaCl', state: 'liquid', color: 'transparent', type: 'salt', desc: '食盐水' },
  { id: 'bacl2', name: '氯化钡', formula: 'BaCl₂', state: 'liquid', color: 'transparent', type: 'salt', desc: '遇硫酸根沉淀' },
  { id: 'fecl3', name: '氯化铁', formula: 'FeCl₃', state: 'liquid', color: '#e65100', type: 'salt', desc: '棕黄色溶液' },
  { id: 'kmno4', name: '高锰酸钾', formula: 'KMnO₄', state: 'liquid', color: '#7b1fa2', type: 'salt', desc: '紫红色溶液，强氧化剂' },
  { id: 'k2cr2o7', name: '重铬酸钾', formula: 'K₂Cr₂O₇', state: 'liquid', color: '#ff6f00', type: 'salt', desc: '橙色溶液' },
  // 指示剂
  { id: 'phenolphthalein', name: '酚酞', formula: 'C₂₀H₁₄O₄', state: 'liquid', color: 'transparent', type: 'indicator', desc: '遇碱变红' },
  { id: 'litmus', name: '石蕊', formula: '', state: 'liquid', color: '#7e57c2', type: 'indicator', desc: '酸红碱蓝' },
  // 金属
  { id: 'zn', name: '锌粒', formula: 'Zn', state: 'solid', color: '#9e9e9e', type: 'metal', desc: '活泼金属' },
  { id: 'fe', name: '铁', formula: 'Fe', state: 'solid', color: '#616161', type: 'metal', desc: '银白色金属' },
  { id: 'mg', name: '镁条', formula: 'Mg', state: 'solid', color: '#cfd8dc', type: 'metal', desc: '燃烧发出耀眼白光' },
  { id: 'na', name: '钠', formula: 'Na', state: 'solid', color: '#eeeeee', type: 'metal', desc: '遇水剧烈反应' },
  // 其他
  { id: 'h2o2', name: '过氧化氢', formula: 'H₂O₂', state: 'liquid', color: 'transparent', type: 'other', desc: '双氧水' },
  { id: 'mno2', name: '二氧化锰', formula: 'MnO₂', state: 'solid', color: '#37474f', type: 'other', desc: '催化剂' },
  { id: 'na2co3', name: '碳酸钠', formula: 'Na₂CO₃', state: 'liquid', color: 'transparent', type: 'salt', desc: '纯碱，遇酸产生气泡' },
  { id: 'caco3', name: '碳酸钙', formula: 'CaCO₃', state: 'solid', color: '#eceff1', type: 'salt', desc: '石灰石，遇酸产生气泡' },
  { id: 'caoh2', name: '石灰水', formula: 'Ca(OH)₂', state: 'liquid', color: 'transparent', type: 'base', desc: '遇 CO₂ 变浑浊' }
];

const CHEM_APPARATUS = [
  { id: 'beaker', name: '烧杯', icon: '🥛', category: '容器', desc: '常用反应容器', visual: { w: 80, h: 80, color: '#cfd8dc' } },
  { id: 'test_tube', name: '试管', icon: '🧪', category: '容器', desc: '少量反应容器', visual: { w: 40, h: 120, color: '#cfd8dc' } },
  { id: 'flask', name: '锥形瓶', icon: '⚗️', category: '容器', desc: '滴定/振荡反应', visual: { w: 70, h: 80, color: '#cfd8dc' } },
  { id: 'alcohol_lamp', name: '酒精灯', icon: '🔥', category: '加热', desc: '提供热源', visual: { w: 50, h: 60, color: '#ff7043' } },
  { id: 'dropper', name: '胶头滴管', icon: '💧', category: '操作', desc: '滴加少量液体', visual: { w: 16, h: 80, color: '#90a4ae' } },
  { id: 'glass_rod', name: '玻璃棒', icon: '🥢', category: '操作', desc: '搅拌', visual: { w: 6, h: 100, color: '#b0bec5' } },
  { id: 'ph_paper', name: 'pH试纸', icon: '📄', category: '测量', desc: '检测酸碱度', visual: { w: 40, h: 40, color: '#fff176' } },
  { id: 'evaporating_dish', name: '蒸发皿', icon: '🍲', category: '容器', desc: '蒸发结晶', visual: { w: 70, h: 30, color: '#eceff1' } }
];

// 反应规则：反应物(物质id集合) -> { 产物说明, 颜色, 气泡, 沉淀, 放热, 火焰, 气味, 现象文字, 化学方程式, 需要加热 }
// 匹配时检查容器内是否同时存在对应物质
const CHEM_REACTIONS = [
  {
    name: '酸碱中和（盐酸+氢氧化钠）',
    reactants: ['hcl', 'naoh'],
    equation: 'HCl + NaOH → NaCl + H₂O',
    effect: { color: 'transparent', heat: true, gas: false, precipitate: null },
    text: '放出热量，溶液温度升高，无明显颜色变化。'
  },
  {
    name: '锌与盐酸反应',
    reactants: ['hcl', 'zn'],
    equation: 'Zn + 2HCl → ZnCl₂ + H₂↑',
    effect: { color: 'transparent', heat: true, gas: true, precipitate: null },
    text: '锌粒表面产生大量气泡，有氢气生成。'
  },
  {
    name: '镁条燃烧',
    reactants: ['mg'],
    needHeat: true,
    equation: '2Mg + O₂ → 2MgO',
    effect: { color: 'transparent', flame: '#ffffff', heat: true, gas: false, precipitate: null },
    text: '发出耀眼的白光，放出大量热，生成白色固体氧化镁。'
  },
  {
    name: '钠与水反应',
    reactants: ['na'],
    water: true,
    equation: '2Na + 2H₂O → 2NaOH + H₂↑',
    effect: { color: 'transparent', gas: true, heat: true, precipitate: null },
    text: '钠浮在水面熔成小球，四处游动，产生气体，发出嘶嘶声。'
  },
  {
    name: '硫酸铜与氢氧化钠',
    reactants: ['cuso4', 'naoh'],
    equation: 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄',
    effect: { color: 'transparent', precipitate: { color: '#42a5f5', name: '氢氧化铜蓝色沉淀' }, gas: false },
    text: '生成蓝色絮状沉淀氢氧化铜。'
  },
  {
    name: '硝酸银与氯化钠（检验氯离子）',
    reactants: ['agno3', 'nacl'],
    equation: 'AgNO₃ + NaCl → AgCl↓ + NaNO₃',
    effect: { color: 'transparent', precipitate: { color: '#fafafa', name: '氯化银白色沉淀' }, gas: false },
    text: '生成白色不溶于酸的沉淀氯化银。'
  },
  {
    name: '氯化钡与硫酸（检验硫酸根）',
    reactants: ['bacl2', 'h2so4'],
    equation: 'BaCl₂ + H₂SO₄ → BaSO₄↓ + 2HCl',
    effect: { color: 'transparent', precipitate: { color: '#fafafa', name: '硫酸钡白色沉淀' }, gas: false },
    text: '生成白色不溶于酸的沉淀硫酸钡。'
  },
  {
    name: '氯化铁与氢氧化钠',
    reactants: ['fecl3', 'naoh'],
    equation: 'FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl',
    effect: { color: 'transparent', precipitate: { color: '#b71c1c', name: '氢氧化铁红褐色沉淀' }, gas: false },
    text: '生成红褐色沉淀氢氧化铁。'
  },
  {
    name: '酚酞遇碱',
    reactants: ['naoh', 'phenolphthalein'],
    equation: '',
    effect: { color: '#e91e63', gas: false, precipitate: null },
    text: '酚酞遇碱变红色。'
  },
  {
    name: '石蕊遇酸',
    reactants: ['hcl', 'litmus'],
    equation: '',
    effect: { color: '#e53935', gas: false, precipitate: null },
    text: '石蕊遇酸变红色。'
  },
  {
    name: '碳酸钠与盐酸（产生气泡）',
    reactants: ['na2co3', 'hcl'],
    equation: 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑',
    effect: { color: 'transparent', gas: true, heat: false, precipitate: null },
    text: '产生大量气泡（CO₂），若通入石灰水会变浑浊。'
  },
  {
    name: '碳酸钙与盐酸',
    reactants: ['caco3', 'hcl'],
    equation: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑',
    effect: { color: 'transparent', gas: true, precipitate: null },
    text: '石灰石表面产生气泡，逐渐溶解。'
  },
  {
    name: '双氧水分解（二氧化锰催化）',
    reactants: ['h2o2', 'mno2'],
    equation: '2H₂O₂ --MnO₂--> 2H₂O + O₂↑',
    effect: { color: 'transparent', gas: true, precipitate: null },
    text: '加入二氧化锰后迅速产生大量气泡（氧气），MnO₂ 作催化剂。'
  },
  {
    name: '高锰酸钾受热分解',
    reactants: ['kmno4'],
    needHeat: true,
    equation: '2KMnO₄ --Δ--> K₂MnO₄ + MnO₂ + O₂↑',
    effect: { color: 'transparent', gas: true, precipitate: null },
    text: '加热后紫红色高锰酸钾分解产生氧气。'
  },
  {
    name: '石灰水变浑浊（检验 CO₂）',
    reactants: ['caoh2'],
    co2: true,
    equation: 'Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O',
    effect: { color: '#eceff1', precipitate: { color: '#f5f5f5', name: '碳酸钙白色浑浊' }, gas: false },
    text: '澄清石灰水变浑浊，生成碳酸钙。'
  },
  {
    name: '铁与硫酸铜（置换反应）',
    reactants: ['fe', 'cuso4'],
    equation: 'Fe + CuSO₄ → FeSO₄ + Cu',
    effect: { color: '#a5d6a7', gas: false, precipitate: { color: '#8d6e63', name: '红色铜析出' } },
    text: '铁表面覆盖红色铜，溶液蓝色逐渐变浅（生成 FeSO₄）。'
  }
];

// 高中化学核心实验预设
const CHEM_EXPERIMENTS = [
  {
    id: 'chem_acid_base',
    name: '酸碱中和滴定',
    level: '高中', category: '选修4·水溶液',
    substances: ['hcl', 'naoh', 'phenolphthalein'],
    apparatus: ['flask', 'dropper'],
    steps: ['取定量待测液', '滴加指示剂', '逐滴加标准液至变色', '计算浓度'],
    principle: '酸碱恰好完全反应时 H⁺ 与 OH⁻ 物质的量相等：c₁V₁ = c₂V₂。',
    reaction: 'hcl'
  },
  {
    id: 'chem_h2_generate',
    name: '锌与稀硫酸制取氢气',
    level: '高中', category: '必修1·金属',
    substances: ['zn', 'h2so4'],
    apparatus: ['test_tube', 'alcohol_lamp'],
    steps: ['锌粒放入试管', '加稀硫酸', '收集气体并验纯'],
    principle: 'Zn + H₂SO₄ → ZnSO₄ + H₂↑，活泼金属与酸反应置换出氢气。',
    reaction: 'zn'
  },
  {
    id: 'chem_o2_generate',
    name: '高锰酸钾/双氧水制取氧气',
    level: '初中', category: '气体制取',
    substances: ['h2o2', 'mno2', 'kmno4'],
    apparatus: ['test_tube', 'alcohol_lamp'],
    steps: ['组装装置', '加入药品', '加热/催化', '排水集气'],
    principle: '2KMnO₄--Δ-->K₂MnO₄+MnO₂+O₂↑；2H₂O₂--MnO₂-->2H₂O+O₂↑。',
    reaction: 'kmno4'
  },
  {
    id: 'chem_co2_generate',
    name: '碳酸钙与盐酸制取二氧化碳',
    level: '初中', category: '气体制取',
    substances: ['caco3', 'hcl', 'caoh2'],
    apparatus: ['test_tube'],
    steps: ['石灰石加稀盐酸', '收集 CO₂', '通入石灰水验证'],
    principle: 'CaCO₃+2HCl→CaCl₂+H₂O+CO₂↑；CO₂ 使澄清石灰水变浑浊。',
    reaction: 'caco3'
  },
  {
    id: 'chem_cl_test',
    name: '检验氯离子（Cl⁻）',
    level: '高中', category: '必修1·离子检验',
    substances: ['nacl', 'agno3'],
    apparatus: ['test_tube', 'dropper'],
    steps: ['取样液', '加硝酸银', '加稀硝酸验证沉淀不溶'],
    principle: 'Ag⁺ + Cl⁻ → AgCl↓（白色，不溶于稀硝酸）。',
    reaction: 'agno3'
  },
  {
    id: 'chem_so4_test',
    name: '检验硫酸根离子（SO₄²⁻）',
    level: '高中', category: '必修1·离子检验',
    substances: ['h2so4', 'bacl2'],
    apparatus: ['test_tube', 'dropper'],
    steps: ['取样液', '加氯化钡', '加稀盐酸验证沉淀不溶'],
    principle: 'Ba²⁺ + SO₄²⁻ → BaSO₄↓（白色，不溶于稀盐酸）。',
    reaction: 'bacl2'
  },
  {
    id: 'chem_fe_identify',
    name: 'Fe³⁺ 的检验（用 KSCN/碱）',
    level: '高中', category: '必修1·铁',
    substances: ['fecl3', 'naoh'],
    apparatus: ['test_tube', 'dropper'],
    steps: ['取 FeCl₃ 溶液', '加 NaOH', '观察红褐色沉淀'],
    principle: 'Fe³⁺ + 3OH⁻ → Fe(OH)₃↓（红褐色沉淀）。',
    reaction: 'fecl3'
  },
  {
    id: 'chem_displacement',
    name: '铁与硫酸铜置换反应',
    level: '初中', category: '金属活动性',
    substances: ['fe', 'cuso4'],
    apparatus: ['beaker'],
    steps: ['铁片放入硫酸铜溶液', '静置', '观察铁表面红色铜析出'],
    principle: 'Fe + CuSO₄ → FeSO₄ + Cu，活泼金属置换不活泼金属。',
    reaction: 'fe'
  },
  {
    id: 'chem_sodium_water',
    name: '钠与水的反应',
    level: '高中', category: '必修1·碱金属',
    substances: ['na'],
    apparatus: ['beaker'],
    steps: ['烧杯中加水', '投入钠块', '观察浮、熔、游、响现象'],
    principle: '2Na+2H₂O→2NaOH+H₂↑，钠浮在水面熔成小球四处游动。',
    reaction: 'na'
  },
  {
    id: 'chem_na2co3_hcl',
    name: '碳酸钠与盐酸反应',
    level: '高中', category: '必修1·钠的化合物',
    substances: ['na2co3', 'hcl'],
    apparatus: ['test_tube', 'dropper'],
    steps: ['取碳酸钠溶液', '滴加盐酸', '观察气泡产生'],
    principle: 'Na₂CO₃+2HCl→2NaCl+H₂O+CO₂↑。',
    reaction: 'na2co3'
  },
  {
    id: 'chem_indicator',
    name: '酸碱指示剂变色',
    level: '初中', category: '酸碱',
    substances: ['hcl', 'naoh', 'phenolphthalein', 'litmus'],
    apparatus: ['test_tube', 'dropper'],
    steps: ['取酸/碱溶液', '滴加指示剂', '观察颜色'],
    principle: '酚酞遇碱变红遇酸不变；石蕊遇酸变红遇碱变蓝。',
    reaction: 'phenolphthalein'
  }
];

window.CHEM_DATA = { CHEM_SUBSTANCES, CHEM_APPARATUS, CHEM_REACTIONS, CHEM_EXPERIMENTS };
