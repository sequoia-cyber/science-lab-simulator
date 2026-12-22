// 生物实验数据：器材、样本、观察规则

const BIO_APPARATUS = [
  { id: 'microscope', name: '显微镜', icon: '🔬', category: '观察', desc: '放大观察细胞与微生物', visual: { w: 80, h: 90, color: '#455a64' } },
  { id: 'petri_dish', name: '培养皿', icon: '🧫', category: '容器', desc: '培养微生物/观察', visual: { w: 80, h: 20, color: '#eceff1' } },
  { id: 'slide', name: '载玻片', icon: '🪟', category: '容器', desc: '放置样本', visual: { w: 60, h: 22, color: '#e3f2fd' } },
  { id: 'cover_slip', name: '盖玻片', icon: '▭', category: '容器', desc: '覆盖样本', visual: { w: 40, h: 16, color: '#e3f2fd' } },
  { id: 'tweezers', name: '镊子', icon: '🤏', category: '操作', desc: '夹取样本', visual: { w: 10, h: 90, color: '#90a4ae' } },
  { id: 'scalpel', name: '解剖刀', icon: '🔪', category: '操作', desc: '解剖样本', visual: { w: 8, h: 80, color: '#bdbdbd' } },
  { id: 'pipette', name: '移液管', icon: '💉', category: '操作', desc: '移取液体', visual: { w: 12, h: 100, color: '#90a4ae' } },
  { id: 'incubator', name: '恒温培养箱', icon: '♨️', category: '培养', desc: '恒定温度培养', visual: { w: 90, h: 80, color: '#80cbc4' } }
];

// 生物样本：可在显微镜/培养皿中观察
const BIO_SAMPLES = [
  { id: 'onion_epidermis', name: '洋葱表皮细胞', level: '高中', desc: '植物细胞，可见细胞壁、液泡', color: '#c5e1a5', features: ['细胞壁', '液泡', '细胞核'] },
  { id: 'human_cheek', name: '人口腔上皮细胞', level: '高中', desc: '动物细胞，无细胞壁', color: '#ffccbc', features: ['细胞膜', '细胞核', '细胞质'] },
  { id: 'elodea', name: '黑藻叶肉细胞', level: '高中', desc: '含叶绿体，可观察胞质环流', color: '#66bb6a', features: ['叶绿体', '细胞壁', '胞质环流'] },
  { id: 'blood_smear', name: '人血涂片', level: '高中', desc: '红细胞、白细胞、血小板', color: '#ef9a9a', features: ['红细胞', '白细胞', '血小板'] },
  { id: 'root_tip', name: '洋葱根尖分生区', level: '高中', desc: '有丝分裂各时期', color: '#dce775', features: ['间期', '前期', '中期', '后期', '末期'] },
  { id: 'stomata', name: '叶表皮气孔', level: '高中', desc: '保卫细胞与气孔', color: '#aed581', features: ['保卫细胞', '气孔'] },
  { id: 'paramecium', name: '草履虫', level: '高中', desc: '单细胞动物，纤毛运动', color: '#b3e5fc', features: ['纤毛', '食物泡', '伸缩泡'] },
  { id: 'euglena', name: '眼虫', level: '高中', desc: '单细胞，含叶绿体', color: '#81c784', features: ['鞭毛', '叶绿体', '眼点'] },
  { id: 'bacteria', name: '大肠杆菌', level: '高中', desc: '原核生物，无成形的细胞核', color: '#ffab91', features: ['细胞壁', '无核膜', '拟核'] },
  { id: 'yeast', name: '酵母菌', level: '高中', desc: '真菌，出芽生殖', color: '#ffe082', features: ['细胞壁', '出芽', '液泡'] },
  { id: 'mold', name: '青霉菌', level: '高中', desc: '真菌，孢子生殖', color: '#81d4fa', features: ['菌丝', '孢子'] },
  { id: 'onion_mitosis', name: '洋葱有丝分裂装片', level: '高中', desc: '植物细胞有丝分裂', color: '#dce775', features: ['间期', '前期', '中期', '后期', '末期'] },
  { id: 'drosophila', name: '果蝇', level: '高中', desc: '遗传学经典材料', color: '#bcaaa4', features: ['复眼', '翅', '红眼/白眼'] },
  { id: 'plant_leaf', name: '植物叶片', level: '高中', desc: '光合作用材料', color: '#66bb6a', features: ['叶肉', '叶绿体', '气孔'] },
  { id: 'starch_grain', name: '淀粉粒', level: '高中', desc: '碘液染色后变蓝', color: '#ffe0b2', features: ['淀粉粒'] }
];

// 生物实验预设（实验模板，含步骤与结论）
const BIO_EXPERIMENTS = [
  {
    id: 'exp_onion',
    name: '观察植物细胞（洋葱表皮）',
    level: '高中',
    category: '必修1',
    steps: ['取洋葱内表皮', '制作临时装片', '低倍镜下观察', '高倍镜下观察'],
    principle: '细胞是生命活动的基本单位。植物细胞有细胞壁、液泡等结构。',
    sample: 'onion_epidermis'
  },
  {
    id: 'exp_cheek',
    name: '观察动物细胞（人口腔上皮）',
    level: '高中',
    category: '必修1',
    steps: ['漱口后刮取口腔上皮', '涂片', '染色（碘液/龙胆紫）', '显微镜观察'],
    principle: '动物细胞无细胞壁，有细胞膜、细胞质和细胞核。',
    sample: 'human_cheek'
  },
  {
    id: 'exp_mitosis',
    name: '观察有丝分裂（洋葱根尖）',
    level: '高中',
    category: '必修1',
    steps: ['根尖培养', '解离', '漂洗', '染色', '制片观察'],
    principle: '细胞分裂过程分为间期、前期、中期、后期、末期。',
    sample: 'root_tip'
  },
  {
    id: 'exp_blood',
    name: '观察人血涂片',
    level: '高中',
    category: '必修1',
    steps: ['采血', '推片', '染色', '观察红细胞白细胞'],
    principle: '血液含红细胞（运输氧气）、白细胞（免疫）、血小板（凝血）。',
    sample: 'blood_smear'
  },
  {
    id: 'exp_starch',
    name: '检测生物组织中的糖类/淀粉',
    level: '高中',
    category: '必修1',
    steps: ['取样', '加碘液', '观察颜色变化'],
    principle: '淀粉遇碘液变蓝色，可用于检测淀粉。',
    sample: 'starch_grain'
  },
  {
    id: 'exp_paramecium',
    name: '观察草履虫',
    level: '高中',
    category: '必修1',
    steps: ['培养草履虫', '制片', '观察纤毛运动'],
    principle: '草履虫是单细胞动物，靠纤毛摆动运动。',
    sample: 'paramecium'
  },
  {
    id: 'exp_yeast',
    name: '观察酵母菌',
    level: '高中',
    category: '必修1',
    steps: ['培养酵母菌', '制片', '观察出芽生殖'],
    principle: '酵母菌是真核生物，可进行出芽生殖。',
    sample: 'yeast'
  },
  {
    id: 'exp_plasmid',
    name: '观察黑藻胞质环流',
    level: '高中',
    category: '必修1',
    steps: ['取黑藻叶', '制片', '观察叶绿体随胞质环流'],
    principle: '叶绿体随细胞质流动，体现细胞质是流动的。',
    sample: 'elodea'
  }
];

window.BIO_DATA = { BIO_APPARATUS, BIO_SAMPLES, BIO_EXPERIMENTS };
