// 安全教育：危险操作规则库
// 每个危险操作：id、名称、触发条件、后果现象、安全警告、正确做法、等级

const SAFETY_RULES = [
  // === 化学类危险操作 ===
  {
    id: 'alcohol_lamp_to_lamp',
    name: '用酒精灯点燃另一盏酒精灯',
    category: '化学',
    level: '高',
    icon: '🔥',
    trigger: { type: 'lamp_to_lamp' },
    effect: { kind: 'fire_spread', color: '#ff5722' },
    danger: '酒精灯倾倒或酒精外溢时，火焰会顺着酒精蔓延，极易引发大面积火灾，灼伤操作者。',
    correct: '应使用火柴或打火机点燃酒精灯，严禁用燃着的酒精灯去点燃另一盏酒精灯。',
    warning: '禁止用酒精灯对点！'
  },
  {
    id: 'water_to_acid',
    name: '将水倒入浓硫酸',
    category: '化学',
    level: '极高',
    icon: '💥',
    trigger: { type: 'water_to_acid' },
    effect: { kind: 'explosion', color: '#ff9800' },
    danger: '浓硫酸遇水会剧烈放热，水滴会瞬间沸腾飞溅，浓硫酸飞溅到皮肤和眼睛会造成严重灼伤甚至失明。',
    correct: '稀释浓硫酸时，必须"酸入水"，沿器壁缓慢倒入水中并不断搅拌，严禁"水入酸"。',
    warning: '严禁将水倒入浓硫酸！'
  },
  {
    id: 'heat_sealed',
    name: '加热密闭容器',
    category: '化学',
    level: '高',
    icon: '🧨',
    trigger: { type: 'heat_sealed' },
    effect: { kind: 'explosion', color: '#d32f2f' },
    danger: '密闭容器受热后内部气体膨胀，压力急剧增大，会导致容器炸裂，碎片飞溅伤人。',
    correct: '加热液体时容器口不能密闭，应留出通气口或使用带导管的装置。',
    warning: '禁止加热密闭容器！'
  },
  {
    id: 'smell_direct',
    name: '直接闻气体气味',
    category: '化学',
    level: '中',
    icon: '👃',
    trigger: { type: 'smell_direct' },
    effect: { kind: 'gas_irritate', color: '#9ccc65' },
    danger: '直接凑近瓶口闻气体，有毒或刺激性气体（如氯气、氨气、二氧化硫）会损伤呼吸道。',
    correct: '应采用"扇闻法"：用手在瓶口上方轻轻扇动，使少量气体飘入鼻孔。',
    warning: '禁止直接凑近瓶口闻气体！'
  },
  {
    id: 'taste_reagent',
    name: '品尝化学试剂',
    category: '化学',
    level: '极高',
    icon: '👅',
    trigger: { type: 'taste_reagent' },
    effect: { kind: 'poison', color: '#7b1fa2' },
    danger: '化学试剂可能具有毒性和腐蚀性，品尝会直接造成中毒或消化道灼伤，后果不堪设想。',
    correct: '实验室任何试剂都严禁品尝，也不得用于饮食。',
    warning: '严禁品尝任何化学试剂！'
  },
  {
    id: 'mix_unknown',
    name: '随意混合未知药品',
    category: '化学',
    level: '高',
    icon: '☠️',
    trigger: { type: 'mix_unknown' },
    effect: { kind: 'explosion', color: '#ff7043' },
    danger: '不了解性质的药品混合后可能发生剧烈反应、爆炸或产生有毒气体。',
    correct: '实验前必须了解药品性质，按实验规程操作，严禁随意混合未知试剂。',
    warning: '禁止随意混合未知药品！'
  },
  {
    id: 'na_hand',
    name: '用手直接拿取金属钠',
    category: '化学',
    level: '极高',
    icon: '✋',
    trigger: { type: 'na_hand' },
    effect: { kind: 'burn', color: '#ff9800' },
    danger: '金属钠遇皮肤上的水分会剧烈反应放热并生成强碱，造成严重化学灼伤。',
    correct: '取用金属钠必须用镊子，并佩戴防护手套，剩余钠放回煤油中保存。',
    warning: '严禁徒手接触金属钠！'
  },
  {
    id: 'pour_back',
    name: '把剩余药品倒回原瓶',
    category: '化学',
    level: '中',
    icon: '🔄',
    trigger: { type: 'pour_back' },
    effect: { kind: 'contaminate', color: '#78909c' },
    danger: '倒回剩余药品会污染整瓶试剂，导致后续实验失败或产生未知危险。',
    correct: '取用药品要按需取量，多余药品放入指定容器，严禁倒回原瓶。',
    warning: '禁止将剩余药品倒回原瓶！'
  },

  // === 物理类危险操作 ===
  {
    id: 'high_voltage',
    name: '用身体接触高压电路',
    category: '物理',
    level: '极高',
    icon: '⚡',
    trigger: { type: 'touch_circuit' },
    effect: { kind: 'shock', color: '#ffee58' },
    danger: '人体是导体，接触带电电路会发生触电，高压下可致心脏骤停甚至死亡。',
    correct: '连接电路前先断开电源，严禁带电操作，实验时保持双手干燥。',
    warning: '严禁触摸带电电路！'
  },
  {
    id: 'laser_eye',
    name: '用激光笔直射眼睛',
    category: '物理',
    level: '高',
    icon: '🔦',
    trigger: { type: 'laser_eye' },
    effect: { kind: 'dazzle', color: '#e53935' },
    danger: '激光直射眼睛会灼伤视网膜，造成永久性视力损伤甚至失明。',
    correct: '激光实验时严禁用激光照射自己或他人的眼睛，观察光路应使用光屏。',
    warning: '禁止用激光照射眼睛！'
  },
  {
    id: 'touch_hot',
    name: '用手触摸正在加热的物体',
    category: '物理',
    level: '中',
    icon: '🌡️',
    trigger: { type: 'touch_hot' },
    effect: { kind: 'burn', color: '#ff7043' },
    danger: '正在加热的器材（如加热器、试管、坩埚）温度极高，徒手触摸会造成烫伤。',
    correct: '加热后的器材应使用坩埚钳或手套夹取，冷却后再接触。',
    warning: '禁止徒手触摸高温物体！'
  },
  {
    id: 'short_circuit',
    name: '电源直接短路（不接负载）',
    category: '物理',
    level: '高',
    icon: '🔋',
    trigger: { type: 'short_circuit' },
    effect: { kind: 'fire_spread', color: '#ff5722' },
    danger: '导线直接连接电源两极会形成短路，电流过大导致导线过热、起火甚至电源爆炸。',
    correct: '电路必须接入用电器（负载），严禁用导线直接连接电源两极。',
    warning: '严禁电源短路！'
  },

  // === 生物类危险操作 ===
  {
    id: 'touch_specimen',
    name: '用手直接接触培养微生物',
    category: '生物',
    level: '中',
    icon: '🦠',
    trigger: { type: 'touch_specimen' },
    effect: { kind: 'contaminate', color: '#66bb6a' },
    danger: '培养的微生物可能含有致病菌，徒手接触会污染样本并可能造成感染。',
    correct: '操作微生物时应佩戴手套，使用无菌工具，实验后彻底消毒洗手。',
    warning: '禁止徒手接触微生物培养物！'
  },
  {
    id: 'eat_in_lab',
    name: '在实验室饮食',
    category: '生物',
    level: '高',
    icon: '🍔',
    trigger: { type: 'eat_in_lab' },
    effect: { kind: 'poison', color: '#8d6e63' },
    danger: '实验室物品可能被化学品或微生物污染，在实验室饮食极易导致中毒或感染。',
    correct: '严禁在实验室饮食、饮水，实验后必须洗手才能进食。',
    warning: '严禁在实验室饮食！'
  },

  // === 补充：化学操作规范类 ===
  {
    id: 'test_tube_toward_people',
    name: '试管口对着人加热',
    category: '化学',
    level: '高',
    icon: '🧪',
    trigger: { type: 'tube_toward_people' },
    effect: { kind: 'splash', color: '#ff9800' },
    danger: '加热试管时，管口若朝向自己或他人，液体沸腾喷溅或暴沸时会直接溅到人身上，造成烫伤或灼伤。',
    correct: '加热试管时管口应朝向无人的方向（约 45° 斜向上），并不断移动试管使受热均匀，防止暴沸。',
    warning: '禁止试管口对着人加热！'
  },
  {
    id: 'heat_tube_dry',
    name: '加热未预热/干燥的试管',
    category: '化学',
    level: '中',
    icon: '🔥',
    trigger: { type: 'heat_tube_dry' },
    effect: { kind: 'explosion', color: '#ff7043' },
    danger: '试管受热不均匀或外壁有水珠时，局部骤热会导致试管炸裂，玻璃碎片飞溅伤人。',
    correct: '加热前应擦干试管外壁，先均匀预热（来回移动），再集中加热，且管口不得密闭。',
    warning: '禁止骤热或加热外壁有水的试管！'
  },
  {
    id: 'pour_hot_acid',
    name: '倾倒加热中的腐蚀性液体',
    category: '化学',
    level: '高',
    icon: '♨️',
    trigger: { type: 'pour_hot_acid' },
    effect: { kind: 'splash', color: '#ff9800' },
    danger: '热浓酸、浓碱等腐蚀性液体倾倒时若操作不稳，液体飞溅会灼伤皮肤和眼睛。',
    correct: '倾倒腐蚀性液体应使用玻璃棒引流，佩戴护目镜和手套，在通风处缓慢操作。',
    warning: '禁止徒手倾倒热腐蚀性液体！'
  },
  {
    id: 'boil_water_burst',
    name: '加热液体至暴沸（无沸石）',
    category: '化学',
    level: '中',
    icon: '💨',
    trigger: { type: 'boil_burst' },
    effect: { kind: 'splash', color: '#90caf9' },
    danger: '液体加热到沸点时若无沸石，会突然暴沸，液体瞬间喷出，造成烫伤。',
    correct: '加热液体前应加入沸石或碎瓷片防暴沸，且不要长时间无人看管加热。',
    warning: '加热液体需加沸石防暴沸！'
  },
  {
    id: 'open_flame_near_volatile',
    name: '明火附近使用挥发性溶剂',
    category: '化学',
    level: '极高',
    icon: '⛽',
    trigger: { type: 'flame_near_volatile' },
    effect: { kind: 'explosion', color: '#ff5722' },
    danger: '酒精、乙醚、汽油等挥发性溶剂蒸气遇明火会瞬间爆燃，引发爆炸和火灾。',
    correct: '使用挥发性溶剂必须远离明火和热源，在通风橱内操作，严禁与酒精灯同处。',
    warning: '禁止明火附近使用易燃溶剂！'
  },

  // === 补充：物理操作规范类 ===
  {
    id: 'load_ammeter_parallel',
    name: '电流表并联接入电路',
    category: '物理',
    level: '高',
    icon: '🔁',
    trigger: { type: 'ammeter_parallel' },
    effect: { kind: 'shock', color: '#ffee58' },
    danger: '电流表内阻极小，并联接入会形成近似短路，大电流烧毁电流表甚至引发电路起火。',
    correct: '电流表必须串联接入电路，且量程要大于被测电流；电压表才并联接入。',
    warning: '电流表严禁并联接入！'
  },
  {
    id: 'touch_lens_glass',
    name: '用手直接触摸光学镜头/镜片',
    category: '物理',
    level: '中',
    icon: '🔍',
    trigger: { type: 'touch_lens' },
    effect: { kind: 'contaminate', color: '#90a4ae' },
    danger: '用手触摸镜头会留下指纹和油污，影响透光率和成像质量，还可能划伤镜片。',
    correct: '拿取镜头应握住镜筒/边缘，用专用镜头纸清洁，严禁用手指触碰镜面。',
    warning: '禁止用手触摸镜片表面！'
  },
  {
    id: 'drop_heavy_weight',
    name: '高处放置重物且无固定',
    category: '物理',
    level: '中',
    icon: '🏋️',
    trigger: { type: 'drop_weight' },
    effect: { kind: 'drop', color: '#78909c' },
    danger: '砝码、重锤等重物放置在桌面边缘或高处，坠落会砸伤脚部或损坏设备。',
    correct: '重物应放置在桌面中央稳妥处，天平砝码用镊子取放，严禁随意堆叠。',
    warning: '重物需稳妥放置，防止坠落！'
  },

  // === 补充：生物操作规范类 ===
  {
    id: 'dissect_bare_hand',
    name: '徒手解剖（未戴手套）',
    category: '生物',
    level: '高',
    icon: '🔪',
    trigger: { type: 'dissect_bare' },
    effect: { kind: 'contaminate', color: '#ef5350' },
    danger: '解剖样本可能携带病菌，徒手操作易感染，且解剖刀锋利易割伤手指。',
    correct: '解剖实验必须佩戴手套和护目镜，使用解剖盘，用后工具高温消毒。',
    warning: '禁止徒手解剖！'
  }
];

window.SAFETY_DATA = { SAFETY_RULES };
