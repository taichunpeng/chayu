/**
 * 茶语 · 中式茶道指南 App
 * 包含30+种茶叶冲泡方法
 */

// ==================== 茶叶数据库 ====================
const TEA_DATABASE = [
  // ===== 绿茶 =====
  {
    id: 'longjing',
    name: '西湖龙井',
    category: 'green',
    categoryName: '绿茶',
    emoji: '🌿',
    color: '#4a8a4a',
    tags: ['豆香', '栗香', '鲜爽'],
    description: '中国十大名茶之一，以"色绿、香郁、味甘、形美"著称。',
    methods: {
      hot: {
        name: '玻璃杯冲泡',
        temp: { value: 80, tip: '水温80°C，勿用沸水' },
        amount: { value: '3g/150ml', tip: '约1/3杯底' },
        water: { value: '150ml', tip: '建议使用纯净水' },
        vessel: { value: '玻璃杯', tip: '透明杯可观赏茶舞' },
        steepTimes: [60, 40, 40, 60],
        steps: [
          { title: '温杯', desc: '用热水烫洗玻璃杯，倒掉', duration: '30秒' },
          { title: '投茶', desc: '投入3g龙井茶', duration: '' },
          { title: '注水', desc: '沿杯壁缓缓注入80°C热水至1/3', duration: '' },
          { title: '静置', desc: '等待茶叶舒展释放香气', duration: '60秒' },
          { title: '续水', desc: '续水至七分满，即可品饮', duration: '' }
        ],
        tips: '龙井茶嫩芽细嫩，切忌用沸水冲泡，以免烫熟茶叶产生熟味。'
      },
      cold: {
        name: '冷泡法',
        temp: { value: '常温水', tip: '常温水或冰水' },
        amount: { value: '3g/200ml', tip: '茶水比1:70' },
        water: { value: '200ml', tip: '纯净水或矿泉水' },
        vessel: { value: '冷泡瓶', tip: '密封瓶或水壶' },
        steepTimes: [720, 0, 0, 0],
        steps: [
          { title: '投茶', desc: '将茶叶放入冷泡瓶中', duration: '' },
          { title: '注水', desc: '加入常温水或冰水', duration: '' },
          { title: '冷藏', desc: '放入冰箱冷藏4-12小时', duration: '4-12小时' },
          { title: '过滤', desc: '滤出茶汤即可饮用', duration: '' }
        ],
        tips: '冷泡龙井甘甜清冽，茶多酚释放较少，不伤胃。'
      }
    }
  },
  {
    id: 'biluochun',
    name: '碧螺春',
    category: 'green',
    categoryName: '绿茶',
    emoji: '🌀',
    color: '#4a8a4a',
    tags: ['花香', '果香', '浓郁'],
    description: '产于江苏苏州，以"吓煞人香"得名，花果香浓郁。',
    methods: {
      hot: {
        name: '上投法',
        temp: { value: 75, tip: '水温75-80°C' },
        amount: { value: '3g/150ml', tip: '茶叶细嫩' },
        water: { value: '150ml', tip: '七分满' },
        vessel: { value: '玻璃杯', tip: '高杯为宜' },
        steepTimes: [90, 60, 60, 90],
        steps: [
          { title: '温杯', desc: '热水烫杯后倒掉', duration: '30秒' },
          { title: '注水', desc: '先注入七分满的75°C热水', duration: '' },
          { title: '投茶', desc: '投入碧螺春茶叶', duration: '' },
          { title: '静置', desc: '看茶叶下沉茶毫飞舞', duration: '90秒' }
        ],
        tips: '碧螺春茶毫丰富，上投法可避免茶毫溢出。'
      }
    }
  },
  {
    id: 'huangshan',
    name: '黄山毛峰',
    category: 'green',
    categoryName: '绿茶',
    emoji: '⛰️',
    color: '#4a8a4a',
    tags: ['兰香', '醇厚', '回甘'],
    description: '安徽黄山特产，滋味醇厚，香气清鲜高长。',
    methods: {
      hot: {
        name: '中投法',
        temp: { value: 85, tip: '水温85°C' },
        amount: { value: '4g/200ml', tip: '茶水比1:50' },
        water: { value: '200ml', tip: '' },
        vessel: { value: '玻璃杯', tip: '或盖碗' },
        steepTimes: [120, 60, 60, 90],
        steps: [
          { title: '温杯', desc: '热水烫杯', duration: '30秒' },
          { title: '投茶', desc: '先投入茶叶' },
          { title: '注水', desc: '注入1/3热水浸润茶叶', duration: '' },
          { title: '续水', desc: '再注水至七分满', duration: '' },
          { title: '静置', desc: '等待茶汤析出', duration: '120秒' }
        ],
        tips: '黄山毛峰耐泡，可冲泡3-4次。'
      }
    }
  },
  {
    id: 'xinyang',
    name: '信阳毛尖',
    category: 'green',
    categoryName: '绿茶',
    emoji: '🎋',
    color: '#4a8a4a',
    tags: ['熟板栗香', '鲜爽', '明亮'],
    description: '河南信阳特产，以"细、圆、光、直、多白毫"著称。',
    methods: {
      hot: {
        name: '玻璃杯泡',
        temp: { value: 80, tip: '80-85°C' },
        amount: { value: '3g/150ml', tip: '3-4克' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '玻璃杯', tip: '透明杯' },
        steepTimes: [60, 45, 45, 60],
        steps: [
          { title: '烫杯', desc: '热水温杯后倒掉', duration: '20秒' },
          { title: '投茶', desc: '投入茶叶' },
          { title: '注水', desc: '沿杯壁注80°C水', duration: '' },
          { title: '浸泡', desc: '静置饮用', duration: '60秒' }
        ],
        tips: '信阳毛尖汤色嫩绿明亮，香气清高。'
      }
    }
  },
  {
    id: 'duanmu',
    name: '安吉白茶',
    category: 'green',
    categoryName: '绿茶',
    emoji: '🍃',
    color: '#7aaa5a',
    tags: ['鲜爽', '甘甜', '氨基酸高'],
    description: '浙江安吉特产，虽名为白茶实为绿茶，以高氨基酸著称。',
    methods: {
      hot: {
        name: '杯泡法',
        temp: { value: 75, tip: '切忌沸水，75°C为宜' },
        amount: { value: '3g/150ml', tip: '茶叶鲜嫩少放' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '玻璃杯', tip: '透明杯观汤色' },
        steepTimes: [90, 60, 60, 90],
        steps: [
          { title: '温杯', desc: '热水烫杯倒掉' },
          { title: '投茶', desc: '投入3g干茶' },
          { title: '注水', desc: '沿杯壁注入75°C水', duration: '' },
          { title: '等待', desc: '茶叶朵朵绽放', duration: '90秒' }
        ],
        tips: '安吉白茶氨基酸含量高，茶汤鲜爽甘甜，极怕沸水！'
      }
    }
  },

  // ===== 白茶 =====
  {
    id: 'baizheng',
    name: '白毫银针',
    category: 'white',
    categoryName: '白茶',
    emoji: '🌨️',
    color: '#b8a99a',
    tags: ['毫香', '清甜', '淡雅'],
    description: '白茶极品，满披白毫，如银似雪，滋味清鲜。',
    methods: {
      hot: {
        name: '盖碗冲泡',
        temp: { value: 90, tip: '90°C左右' },
        amount: { value: '5g/150ml', tip: '干茶5克' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '盖碗', tip: '白瓷盖碗最佳' },
        steepTimes: [180, 60, 60, 90],
        steps: [
          { title: '温碗', desc: '热水烫洗盖碗', duration: '30秒' },
          { title: '投茶', desc: '投入5g白毫银针' },
          { title: '醒茶', desc: '注入少量热水快速倒掉', duration: '10秒' },
          { title: '正式冲泡', desc: '注满热水盖盖', duration: '3分钟' },
          { title: '出汤', desc: '茶汤倒入公杯分饮', duration: '' }
        ],
        tips: '白毫银针耐冲泡，可煮可泡，老茶煮饮更佳。'
      },
      cook: {
        name: '煮茶法',
        temp: { value: '煮', tip: '小火慢煮' },
        amount: { value: '5g/500ml', tip: '1:100比例' },
        water: { value: '500ml', tip: '冷水下茶' },
        vessel: { value: '煮茶壶', tip: '玻璃或陶壶' },
        steepTimes: [300, 0, 0, 0],
        steps: [
          { title: '备茶', desc: '取5g干茶' },
          { title: '投茶', desc: '冷水下茶' },
          { title: '煮茶', desc: '小火煮沸后转慢炖', duration: '3-5分钟' },
          { title: '过滤', desc: '滤出茶汤', duration: '' }
        ],
        tips: '老白茶煮饮枣香药香浓郁，暖胃驱寒。'
      }
    }
  },
  {
    id: 'baimei',
    name: '贡眉/寿眉',
    category: 'white',
    categoryName: '白茶',
    emoji: '🍂',
    color: '#a09080',
    tags: ['枣香', '醇厚', '药香'],
    description: '白茶中产量最高，滋味醇厚，老茶更佳。',
    methods: {
      hot: {
        name: '盖碗泡',
        temp: { value: 100, tip: '可用沸水' },
        amount: { value: '5g/150ml', tip: '5克左右' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '盖碗', tip: '' },
        steepTimes: [120, 45, 45, 60],
        steps: [
          { title: '温碗', desc: '热水烫洗' },
          { title: '投茶', desc: '投入茶叶' },
          { title: '醒茶', desc: '快速洗茶一遍', duration: '10秒' },
          { title: '冲泡', desc: '沸水冲泡', duration: '2分钟' },
          { title: '出汤', desc: '分饮茶汤' }
        ],
        tips: '贡眉耐泡，可冲泡十余泡。'
      },
      cook: {
        name: '煮饮法',
        temp: { value: '煮', tip: '先泡后煮更佳' },
        amount: { value: '6g/600ml', tip: '' },
        water: { value: '600ml', tip: '' },
        vessel: { value: '煮茶壶', tip: '' },
        steepTimes: [360, 0, 0, 0],
        steps: [
          { title: '先泡', desc: '先用盖碗泡3-5道' },
          { title: '煮茶', desc: '将叶底放入壶中' },
          { title: '加水', desc: '注入冷水至壶1/2' },
          { title: '煮沸', desc: '小火煮5-8分钟', duration: '5-8分钟' }
        ],
        tips: '先泡后煮，茶汤层次更丰富。'
      }
    }
  },
  {
    id: 'shoumei',
    name: '白牡丹',
    category: 'white',
    categoryName: '白茶',
    emoji: '🌸',
    color: '#b8a99a',
    tags: ['花香', '清甜', '芽叶连枝'],
    description: '一芽一叶或一芽二叶，形似花朵绽放。',
    methods: {
      hot: {
        name: '盖碗泡',
        temp: { value: 90, tip: '90°C' },
        amount: { value: '5g/150ml', tip: '' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '盖碗', tip: '' },
        steepTimes: [150, 60, 60, 90],
        steps: [
          { title: '温杯' },
          { title: '投茶', desc: '5克茶叶' },
          { title: '醒茶', desc: '快速洗茶' },
          { title: '冲泡', desc: '90°C水', duration: '2.5分钟' },
          { title: '出汤' }
        ],
        tips: '白牡丹既有毫香又有花香，层次丰富。'
      }
    }
  },

  // ===== 黄茶 =====
  {
    id: 'junshan',
    name: '君山银针',
    category: 'yellow',
    categoryName: '黄茶',
    emoji: '🗡️',
    color: '#d4a017',
    tags: ['杏黄', '醇和', '毫香'],
    description: '湖南岳阳君山特产，中国名茶之一，茶芽挺直如针。',
    methods: {
      hot: {
        name: '玻璃杯泡',
        temp: { value: 85, tip: '85°C' },
        amount: { value: '3g/150ml', tip: '3克' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '玻璃杯', tip: '高杯' },
        steepTimes: [180, 90, 90, 120],
        steps: [
          { title: '温杯' },
          { title: '投茶', desc: '投入茶叶' },
          { title: '注水', desc: '85°C热水至七分' },
          { title: '浸泡', desc: '等待茶芽悬立', duration: '3分钟' }
        ],
        tips: '君山银针茶芽会在水中三起三落，极具观赏性。'
      }
    }
  },
  {
    id: 'maofeng',
    name: '蒙顶黄芽',
    category: 'yellow',
    categoryName: '黄茶',
    emoji: '🔔',
    color: '#c89820',
    tags: ['甘醇', '柔和', '黄汤'],
    description: '四川雅安蒙顶山特产，滋味甘醇柔和。',
    methods: {
      hot: {
        name: '杯泡法',
        temp: { value: 85, tip: '85°C' },
        amount: { value: '3g/150ml', tip: '' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '玻璃杯', tip: '' },
        steepTimes: [150, 90, 90, 120],
        steps: [
          { title: '温杯' },
          { title: '投茶' },
          { title: '注水', desc: '85°C热水' },
          { title: '浸泡', duration: '2.5分钟' }
        ],
        tips: '蒙顶黄芽黄叶黄汤，温和不刺激。'
      }
    }
  },

  // ===== 乌龙茶 =====
  {
    id: 'tieguanyin',
    name: '铁观音',
    category: 'oolong',
    categoryName: '乌龙茶',
    emoji: '🧘',
    color: '#8c6d3f',
    tags: ['观音韵', '清香', '回甘'],
    description: '福建安溪特产，音韵显著，七泡有余香。',
    methods: {
      hot: {
        name: '功夫茶',
        temp: { value: 100, tip: '必须用沸水' },
        amount: { value: '8g/110ml', tip: '盖碗1/3-1/2' },
        water: { value: '110ml', tip: '盖碗容量' },
        vessel: { value: '盖碗+紫砂壶', tip: '或盖碗+公道杯' },
        steepTimes: [60, 30, 30, 40, 50, 60, 90],
        steps: [
          { title: '温杯', desc: '热水烫洗盖碗', duration: '20秒' },
          { title: '投茶', desc: '投入8g干茶' },
          { title: '醒茶', desc: '沸水快速洗茶一道', duration: '15秒' },
          { title: '冲泡', desc: '高冲沸水至盖碗满', duration: '' },
          { title: '刮沫', desc: '用盖刮去茶沫' },
          { title: '出汤', desc: '倒入公道杯', duration: '60秒' },
          { title: '分茶', desc: '分入各杯' }
        ],
        tips: '铁观音讲究"清音韵"，茶汤入口后舌根回甘明显。'
      },
      cold: {
        name: '冷泡法',
        temp: { value: '常温水', tip: '冷水或冰水' },
        amount: { value: '5g/500ml', tip: '1:100' },
        water: { value: '500ml', tip: '' },
        vessel: { value: '冷泡瓶', tip: '密封瓶' },
        steepTimes: [480, 0, 0, 0],
        steps: [
          { title: '投茶', desc: '放入茶叶' },
          { title: '注水', desc: '常温水或冰水' },
          { title: '冷藏', desc: '冰箱4-8小时', duration: '4-8小时' },
          { title: '饮用', desc: '滤出茶汤' }
        ],
        tips: '冷泡铁观音甘甜突出，兰花香明显。'
      }
    }
  },
  {
    id: 'dahongpao',
    name: '大红袍',
    category: 'oolong',
    categoryName: '乌龙茶',
    emoji: '🔥',
    color: '#a05020',
    tags: ['岩韵', '炭香', '浓郁'],
    description: '武夷山岩茶之王，岩韵显著，滋味醇厚。',
    methods: {
      hot: {
        name: '功夫茶',
        temp: { value: 100, tip: '沸水冲泡' },
        amount: { value: '8g/110ml', tip: '8克' },
        water: { value: '110ml', tip: '' },
        vessel: { value: '盖碗', tip: '紫砂壶更佳' },
        steepTimes: [90, 45, 45, 60, 90, 120, 180],
        steps: [
          { title: '温杯' },
          { title: '投茶', desc: '8克茶叶' },
          { title: '醒茶', desc: '沸水洗茶一道', duration: '20秒' },
          { title: '冲泡', desc: '沸水高冲', duration: '90秒' },
          { title: '出汤', desc: '茶汤出尽' },
          { title: '分茶' },
          { title: '品饮' }
        ],
        tips: '大红袍耐冲泡可达七八泡，岩韵层层递进。'
      },
      cook: {
        name: '煮茶法',
        temp: { value: '煮', tip: '先泡后煮' },
        amount: { value: '10g/1000ml', tip: '叶底煮茶' },
        water: { value: '1000ml', tip: '' },
        vessel: { value: '煮茶壶', tip: '' },
        steepTimes: [600, 0, 0, 0],
        steps: [
          { title: '先泡', desc: '用盖碗泡5道' },
          { title: '投底', desc: '叶底放入茶壶' },
          { title: '煮茶', desc: '加水煮沸后小火', duration: '10分钟' }
        ],
        tips: '煮过的大红袍枣香木质香浓郁。'
      }
    }
  },
  {
    id: 'dongding',
    name: '冻顶乌龙',
    category: 'oolong',
    categoryName: '乌龙茶',
    emoji: '❄️',
    color: '#8a6030',
    tags: ['焦糖香', '醇厚', '喉韵'],
    description: '台湾南投鹿谷乡特产，发酵度较高，炭焙香明显。',
    methods: {
      hot: {
        name: '功夫茶',
        temp: { value: 95, tip: '95°C' },
        amount: { value: '8g/150ml', tip: '' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '盖碗', tip: '' },
        steepTimes: [90, 45, 45, 60, 90],
        steps: [
          { title: '温杯' },
          { title: '投茶' },
          { title: '醒茶', desc: '洗茶一遍' },
          { title: '冲泡', duration: '90秒' },
          { title: '出汤分饮' }
        ],
        tips: '冻顶乌龙茶汤金黄明亮，喉韵深沉。'
      }
    }
  },
  {
    id: '东方美人',
    name: '东方美人',
    category: 'oolong',
    categoryName: '乌龙茶',
    emoji: '👸',
    color: '#c87820',
    tags: ['蜜香', '果香', '白毫'],
    description: '台湾特有，因被小绿叶蝉叮咬而形成独特蜜香。',
    methods: {
      hot: {
        name: '杯泡法',
        temp: { value: 90, tip: '90°C' },
        amount: { value: '5g/200ml', tip: '可使用飘逸杯' },
        water: { value: '200ml', tip: '' },
        vessel: { value: '飘逸杯/盖碗', tip: '' },
        steepTimes: [120, 60, 60, 90],
        steps: [
          { title: '温杯' },
          { title: '投茶', desc: '5克茶叶' },
          { title: '注水', desc: '90°C热水' },
          { title: '浸泡', duration: '2分钟' }
        ],
        tips: '东方美人冲泡时蜜香扑鼻，口感甘甜。'
      }
    }
  },
  {
    id: '凤凰单丛',
    name: '凤凰单丛',
    category: 'oolong',
    categoryName: '乌龙茶',
    emoji: '🦅',
    color: '#8a5530',
    tags: ['蜜兰香', '芝兰香', '高香'],
    description: '广东潮州特产，香型丰富，有"茶中香水"之称。',
    methods: {
      hot: {
        name: '功夫茶',
        temp: { value: 100, tip: '沸水' },
        amount: { value: '8g/110ml', tip: '' },
        water: { value: '110ml', tip: '' },
        vessel: { value: '盖碗', tip: '建议白瓷盖碗' },
        steepTimes: [60, 30, 30, 45, 60, 90],
        steps: [
          { title: '温杯' },
          { title: '投茶', desc: '8克' },
          { title: '醒茶', desc: '洗茶一道' },
          { title: '冲泡', duration: '60秒' },
          { title: '出汤' }
        ],
        tips: '凤凰单丛香气高扬，一杯茶满室生香。'
      }
    }
  },

  // ===== 红茶 =====
  {
    id: 'zhengshan',
    name: '正山小种',
    category: 'black',
    categoryName: '红茶',
    emoji: '🪵',
    color: '#b02828',
    tags: ['桂圆香', '松木香', '醇甜'],
    description: '世界红茶鼻祖，产于武夷山桐木关，带独特松木香。',
    methods: {
      hot: {
        name: '功夫泡',
        temp: { value: 100, tip: '沸水' },
        amount: { value: '5g/150ml', tip: '5克' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '盖碗', tip: '或紫砂壶' },
        steepTimes: [60, 45, 45, 60],
        steps: [
          { title: '温杯' },
          { title: '投茶', desc: '5克干茶' },
          { title: '醒茶', desc: '快速洗茶一遍' },
          { title: '冲泡', desc: '沸水冲泡', duration: '60秒' },
          { title: '出汤分饮' }
        ],
        tips: '正山小种可加牛奶、蜂蜜调饮，亦可煮奶茶。'
      },
      milk: {
        name: '奶茶调饮',
        temp: { value: 100, tip: '先泡茶再调饮' },
        amount: { value: '8g/300ml', tip: '浓茶底' },
        water: { value: '300ml', tip: '' },
        vessel: { value: '煮茶壶', tip: '' },
        steepTimes: [300, 0, 0, 0],
        steps: [
          { title: '煮茶', desc: '茶叶加水煮3分钟', duration: '3分钟' },
          { title: '过滤', desc: '滤出茶汤' },
          { title: '调饮', desc: '茶:奶=1:1，加糖' }
        ],
        tips: '正山小种是制作港式奶茶的上等茶底。'
      },
      cook: {
        name: '煮奶茶',
        temp: { value: '煮', tip: '茶奶同煮' },
        amount: { value: '5g/400ml', tip: '茶+400ml奶' },
        water: { value: '400ml', tip: '纯牛奶' },
        vessel: { value: '小奶锅', tip: '' },
        steepTimes: [300, 0, 0, 0],
        steps: [
          { title: '备料', desc: '茶叶+牛奶' },
          { title: '小火煮', desc: '小火慢煮并搅拌', duration: '3-5分钟' },
          { title: '过滤', desc: '滤出茶渣' },
          { title: '调味', desc: '加糖调味' }
        ],
        tips: '煮奶茶奶香茶香融合，丝滑浓郁。'
      }
    }
  },
  {
    id: 'keemun',
    name: '祁门红茶',
    category: 'black',
    categoryName: '红茶',
    emoji: '🏵️',
    color: '#c0392b',
    tags: ['祁门香', '玫瑰花香', '甜醇'],
    description: '世界三大高香红茶之一，工夫红茶代表。',
    methods: {
      hot: {
        name: '清饮',
        temp: { value: 90, tip: '90°C' },
        amount: { value: '3g/150ml', tip: '3克' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '盖碗/紫砂', tip: '或玻璃杯' },
        steepTimes: [60, 45, 45, 60],
        steps: [
          { title: '温杯' },
          { title: '投茶' },
          { title: '注水', desc: '90°C水' },
          { title: '浸泡', duration: '60秒' }
        ],
        tips: '祁门红茶清饮最能体会其独特玫瑰花香。'
      },
      milk: {
        name: '英式奶茶',
        temp: { value: 90, tip: '先泡浓茶' },
        amount: { value: '4g/200ml', tip: '浓茶底' },
        water: { value: '200ml', tip: '' },
        vessel: { value: '茶壶', tip: '' },
        steepTimes: [300, 0, 0, 0],
        steps: [
          { title: '泡茶', desc: '90°C水浸泡5分钟', duration: '5分钟' },
          { title: '过滤', desc: '滤出茶汤' },
          { title: '加奶', desc: '加入温热牛奶' },
          { title: '调匀', desc: '茶奶比例约2:1' }
        ],
        tips: '英式奶茶讲究先茶后奶再糖。'
      }
    }
  },
  {
    id: 'dianhong',
    name: '滇红',
    category: 'black',
    categoryName: '红茶',
    emoji: '🌅',
    color: '#c04828',
    tags: ['蜜糖香', '金圈', '浓郁'],
    description: '云南大叶种红茶，芽叶肥壮，金毫显露。',
    methods: {
      hot: {
        name: '盖碗泡',
        temp: { value: 95, tip: '95°C' },
        amount: { value: '5g/150ml', tip: '' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '盖碗', tip: '' },
        steepTimes: [60, 45, 45, 60],
        steps: [
          { title: '温杯' },
          { title: '投茶' },
          { title: '醒茶', desc: '快速洗茶' },
          { title: '冲泡', duration: '60秒' }
        ],
        tips: '滇红茶汤金黄透亮，有明显金圈。'
      },
      cook: {
        name: '煮红茶',
        temp: { value: '煮', tip: '叶底可煮' },
        amount: { value: '8g/800ml', tip: '' },
        water: { value: '800ml', tip: '' },
        vessel: { value: '煮茶壶', tip: '' },
        steepTimes: [360, 0, 0, 0],
        steps: [
          { title: '泡茶', desc: '先用盖碗泡3道' },
          { title: '煮底', desc: '叶底加水煮', duration: '5-6分钟' }
        ],
        tips: '煮过的滇红汤感更加醇厚丝滑。'
      }
    }
  },
  {
    id: 'keemun_mao',
    name: '英德红茶',
    category: 'black',
    categoryName: '红茶',
    emoji: '🍁',
    color: '#b83030',
    tags: ['花香', '甜爽', '明亮'],
    description: '广东英德特产，品质优异，适合清饮。',
    methods: {
      hot: {
        name: '杯泡',
        temp: { value: 90, tip: '90°C' },
        amount: { value: '3g/150ml', tip: '' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '玻璃杯', tip: '可观赏' },
        steepTimes: [60, 45, 45],
        steps: [
          { title: '温杯' },
          { title: '投茶' },
          { title: '注水', duration: '60秒' }
        ],
        tips: '英德红茶香气清雅，适合日常饮用。'
      }
    }
  },

  // ===== 黑茶 =====
  {
    id: 'puerh',
    name: '普洱熟茶',
    category: 'dark',
    categoryName: '黑茶',
    emoji: '🪵',
    color: '#3a2818',
    tags: ['陈香', '醇滑', '暖胃'],
    description: '云南普洱茶熟茶，经过渥堆发酵，汤醇滑暖胃。',
    methods: {
      hot: {
        name: '功夫泡',
        temp: { value: 100, tip: '必须沸水' },
        amount: { value: '8g/150ml', tip: '8克' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '盖碗', tip: '紫砂壶更佳' },
        steepTimes: [30, 20, 25, 35, 50, 80],
        steps: [
          { title: '温杯' },
          { title: '投茶', desc: '8克普洱熟茶' },
          { title: '醒茶', desc: '沸水快速洗茶2遍', duration: '20秒' },
          { title: '冲泡', desc: '沸水快速出汤', duration: '30秒' },
          { title: '出汤', desc: '茶汤倒尽' }
        ],
        tips: '普洱熟茶耐泡，醒茶很重要，可去除仓储味。'
      },
      cook: {
        name: '煮茶',
        temp: { value: '煮', tip: '宜煮老茶' },
        amount: { value: '10g/1000ml', tip: '1:100' },
        water: { value: '1000ml', tip: '' },
        vessel: { value: '煮茶壶', tip: '陶壶或玻璃壶' },
        steepTimes: [480, 0, 0, 0],
        steps: [
          { title: '醒茶', desc: '干茶醒发30分钟' },
          { title: '投茶', desc: '冷水下茶' },
          { title: '煮沸', desc: '大火烧开转小火', duration: '8分钟' },
          { title: '滤出', desc: '茶汤倒入保温瓶' }
        ],
        tips: '煮普洱茶汤醇厚甘滑，暖身暖胃。'
      },
     闷: {
        name: '闷泡法',
        temp: { value: 100, tip: '沸水焖' },
        amount: { value: '6g/500ml', tip: '1:80' },
        water: { value: '500ml', tip: '保温杯' },
        vessel: { value: '保温杯/焖泡壶', tip: '' },
        steepTimes: [1800, 0, 0, 0],
        steps: [
          { title: '烫杯', desc: '热水烫洗保温杯' },
          { title: '投茶', desc: '投入茶叶' },
          { title: '注水', desc: '沸水注满' },
          { title: '闷泡', desc: '盖紧杯盖', duration: '30分钟' },
          { title: '饮用', desc: '倒出饮用，茶叶可反复闷泡' }
        ],
        tips: '闷泡法适合办公、旅行，茶汤浓醇。'
      }
    }
  },
  {
    id: 'puerh_raw',
    name: '普洱生茶',
    category: 'dark',
    categoryName: '黑茶',
    emoji: '🎋',
    color: '#4a3020',
    tags: ['苦涩化甘', '存放转化', '陈化'],
    description: '云南普洱茶生茶，新茶苦涩刺激，经年转化陈香。',
    methods: {
      hot: {
        name: '功夫泡',
        temp: { value: 100, tip: '沸水' },
        amount: { value: '8g/150ml', tip: '8克' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '盖碗', tip: '或紫砂壶' },
        steepTimes: [45, 30, 30, 40, 50, 60, 90],
        steps: [
          { title: '温杯' },
          { title: '投茶' },
          { title: '醒茶', desc: '洗茶一道', duration: '20秒' },
          { title: '冲泡', duration: '45秒' },
          { title: '出汤' }
        ],
        tips: '普洱生茶新茶苦涩，正常现象，苦涩化甘是品质体现。'
      },
      cook: {
        name: '煮老茶',
        temp: { value: '煮', tip: '老生茶可煮' },
        amount: { value: '10g/800ml', tip: '' },
        water: { value: '800ml', tip: '' },
        vessel: { value: '煮茶壶', tip: '' },
        steepTimes: [420, 0, 0, 0],
        steps: [
          { title: '醒茶', desc: '老茶先醒' },
          { title: '泡茶', desc: '先泡3-5道' },
          { title: '煮叶', desc: '叶底煮水', duration: '7分钟' }
        ],
        tips: '十年以上老生茶煮饮枣香药香浓郁。'
      }
    }
  },
  {
    id: 'liubao',
    name: '六堡茶',
    category: 'dark',
    categoryName: '黑茶',
    emoji: '🏺',
    color: '#3a2515',
    tags: ['槟榔香', '陈醇', '祛湿'],
    description: '广西梧州特产，因祛湿功效著称，有独特槟榔香。',
    methods: {
      hot: {
        name: '功夫泡',
        temp: { value: 100, tip: '沸水' },
        amount: { value: '8g/150ml', tip: '' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '盖碗', tip: '' },
        steepTimes: [45, 30, 35, 45],
        steps: [
          { title: '温杯' },
          { title: '投茶' },
          { title: '醒茶', desc: '洗茶一遍' },
          { title: '冲泡', duration: '45秒' }
        ],
        tips: '六堡茶汤醇厚，存放得当有独特槟榔香。'
      },
      cook: {
        name: '煮茶',
        temp: { value: '煮', tip: '宜煮' },
        amount: { value: '8g/600ml', tip: '' },
        water: { value: '600ml', tip: '' },
        vessel: { value: '煮茶壶', tip: '' },
        steepTimes: [360, 0, 0, 0],
        steps: [
          { title: '泡茶', desc: '先泡3道' },
          { title: '煮底', desc: '叶底煮水', duration: '6分钟' }
        ],
        tips: '六堡茶煮饮最能体现其醇厚甘滑。'
      }
    }
  },

  // ===== 花茶 =====
  {
    id: 'jasmine',
    name: '茉莉花茶',
    category: 'flower',
    categoryName: '花茶',
    emoji: '🌸',
    color: '#d4608a',
    tags: ['茉莉花香', '鲜灵', '窨制'],
    description: '茶叶与茉莉花多次窨制，香气鲜灵持久。',
    methods: {
      hot: {
        name: '盖碗泡',
        temp: { value: 85, tip: '85°C，不宜沸水' },
        amount: { value: '3g/150ml', tip: '3克' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '盖碗', tip: '玻璃杯亦可' },
        steepTimes: [60, 45, 45, 60],
        steps: [
          { title: '温碗', desc: '热水烫洗' },
          { title: '投茶', desc: '投入茉莉花茶' },
          { title: '注水', desc: '85°C热水' },
          { title: '浸泡', duration: '60秒' },
          { title: '出汤' }
        ],
        tips: '茉莉花茶切忌沸水，高温会烫熟茶叶，香气尽失。'
      },
      cold: {
        name: '冷泡',
        temp: { value: '常温水', tip: '冷水' },
        amount: { value: '3g/300ml', tip: '1:100' },
        water: { value: '300ml', tip: '' },
        vessel: { value: '冷泡瓶', tip: '' },
        steepTimes: [360, 0, 0, 0],
        steps: [
          { title: '投茶' },
          { title: '注水', desc: '常温水' },
          { title: '冷藏', duration: '4-6小时' },
          { title: '过滤饮用' }
        ],
        tips: '冷泡茉莉花茶花香清雅，甘甜不苦。'
      }
    }
  },
  {
    id: 'gongfu_flower',
    name: '茉莉银针',
    category: 'flower',
    categoryName: '花茶',
    emoji: '✨',
    color: '#e8a0b0',
    tags: ['白毫', '花香', '鲜爽'],
    description: '以白毫银针为茶坯窨制，档次最高。',
    methods: {
      hot: {
        name: '杯泡',
        temp: { value: 80, tip: '80°C' },
        amount: { value: '3g/150ml', tip: '' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '玻璃杯', tip: '观赏茶舞' },
        steepTimes: [90, 60, 60],
        steps: [
          { title: '温杯' },
          { title: '投茶' },
          { title: '注水', duration: '90秒' }
        ],
        tips: '茉莉银针茶毫飞舞，香气清雅。'
      }
    }
  },
  {
    id: 'rose',
    name: '玫瑰花茶',
    category: 'flower',
    categoryName: '花茶',
    emoji: '🌹',
    color: '#c04868',
    tags: ['玫瑰花香', '美容', '理气'],
    description: '重瓣玫瑰窨制，香气浓郁，美容养颜。',
    methods: {
      hot: {
        name: '杯泡',
        temp: { value: 85, tip: '85°C' },
        amount: { value: '3-5朵/200ml', tip: '3-5朵' },
        water: { value: '200ml', tip: '' },
        vessel: { value: '玻璃杯', tip: '可加蜂蜜' },
        steepTimes: [180, 120, 120],
        steps: [
          { title: '温杯' },
          { title: '投花', desc: '放入玫瑰花蕾' },
          { title: '注水', desc: '85°C热水' },
          { title: '浸泡', duration: '3分钟' }
        ],
        tips: '玫瑰花茶可搭配红枣、枸杞，养颜美容。'
      },
      cook: {
        name: '煮花茶',
        temp: { value: '煮', tip: '可煮' },
        amount: { value: '5朵/400ml', tip: '' },
        water: { value: '400ml', tip: '' },
        vessel: { value: '煮茶壶', tip: '' },
        steepTimes: [300, 0, 0, 0],
        steps: [
          { title: '投花', desc: '放入玫瑰花' },
          { title: '煮沸', desc: '小火煮3分钟', duration: '3分钟' },
          { title: '饮用', desc: '可加蜂蜜或冰糖' }
        ],
        tips: '煮过的玫瑰花茶汤色更深，香气更浓。'
      }
    }
  },

  // ===== 柑橘茶 =====
  {
    id: 'chenpi',
    name: '陈皮普洱',
    category: 'citrus',
    categoryName: '陈皮茶',
    emoji: '🍊',
    color: '#e07820',
    tags: ['陈皮香', '醇和', '理气'],
    description: '陈皮与普洱熟茶搭配，醇厚回甘，理气健脾。',
    methods: {
      hot: {
        name: '功夫泡',
        temp: { value: 100, tip: '沸水' },
        amount: { value: '6g陈皮+6g普洱', tip: '1:1比例' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '盖碗', tip: '' },
        steepTimes: [45, 30, 40, 50],
        steps: [
          { title: '温杯' },
          { title: '投茶', desc: '陈皮+普洱' },
          { title: '醒茶', desc: '洗茶一遍' },
          { title: '冲泡', duration: '45秒' }
        ],
        tips: '陈皮普洱越陈越香，胃寒者最适合。'
      },
      cook: {
        name: '煮茶',
        temp: { value: '煮', tip: '宜煮' },
        amount: { value: '8g+400ml', tip: '' },
        water: { value: '400ml', tip: '' },
        vessel: { value: '煮茶壶', tip: '' },
        steepTimes: [360, 0, 0, 0],
        steps: [
          { title: '投茶', desc: '陈皮普洱放入' },
          { title: '煮茶', desc: '小火煮5-6分钟', duration: '6分钟' }
        ],
        tips: '煮过的陈皮普洱陈皮味更浓，暖胃效果佳。'
      }
    }
  },
  {
    id: 'chenpi_alone',
    name: '陈皮茶',
    category: 'citrus',
    categoryName: '陈皮茶',
    emoji: '🍂',
    color: '#c86818',
    tags: ['陈香', '理气', '祛痰'],
    description: '三年以上新会陈皮，越陈越香。',
    methods: {
      hot: {
        name: '盖碗泡',
        temp: { value: 100, tip: '沸水' },
        amount: { value: '3g/150ml', tip: '约1瓣' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '盖碗/煮茶壶', tip: '' },
        steepTimes: [60, 45, 45, 60],
        steps: [
          { title: '温杯' },
          { title: '投陈皮', desc: '陈皮洗净置入' },
          { title: '醒皮', desc: '沸水洗茶一遍' },
          { title: '冲泡', duration: '60秒' }
        ],
        tips: '优质陈皮可泡十余次，香气持久。'
      },
      cook: {
        name: '煮陈皮',
        temp: { value: '煮', tip: '建议煮饮' },
        amount: { value: '3g/500ml', tip: '' },
        water: { value: '500ml', tip: '' },
        vessel: { value: '煮茶壶', tip: '' },
        steepTimes: [420, 0, 0, 0],
        steps: [
          { title: '洗皮', desc: '热水冲洗' },
          { title: '投茶', desc: '陈皮置入' },
          { title: '煮水', desc: '小火煮7分钟', duration: '7分钟' },
          { title: '饮用' }
        ],
        tips: '陈皮煮水可反复煮至无味，存放更久。'
      }
    }
  },

  // ===== 草本茶 =====
  {
    id: 'chrysanthemum',
    name: '菊花茶',
    category: 'herbal',
    categoryName: '草本茶',
    emoji: '🌼',
    color: '#d4a017',
    tags: ['清热', '明目', '甘甜'],
    description: '杭白菊或贡菊，清热降火，明目养颜。',
    methods: {
      hot: {
        name: '杯泡',
        temp: { value: 90, tip: '90°C' },
        amount: { value: '5-8朵/200ml', tip: '5-8朵' },
        water: { value: '200ml', tip: '' },
        vessel: { value: '玻璃杯', tip: '可加枸杞' },
        steepTimes: [180, 120, 120],
        steps: [
          { title: '温杯' },
          { title: '投菊', desc: '放入菊花' },
          { title: '注水', desc: '90°C热水' },
          { title: '浸泡', duration: '3分钟' }
        ],
        tips: '菊花茶可搭配枸杞、冰糖，润肺明目。'
      },
      cold: {
        name: '冷泡',
        temp: { value: '常温水', tip: '可冰镇' },
        amount: { value: '5朵/300ml', tip: '' },
        water: { value: '300ml', tip: '' },
        vessel: { value: '冷泡瓶', tip: '' },
        steepTimes: [240, 0, 0, 0],
        steps: [
          { title: '投菊' },
          { title: '注水', desc: '常温水' },
          { title: '冷藏', duration: '3-4小时' },
          { title: '饮用' }
        ],
        tips: '冷泡菊花茶清甜不苦，冰镇更爽。'
      }
    }
  },
  {
    id: 'goji',
    name: '枸杞茶',
    category: 'herbal',
    categoryName: '草本茶',
    emoji: '🫐',
    color: '#c84030',
    tags: ['滋补', '明目', '甘甜'],
    description: '宁夏枸杞，滋补肝肾，益精明目。',
    methods: {
      hot: {
        name: '杯泡',
        temp: { value: 80, tip: '80°C' },
        amount: { value: '10粒/200ml', tip: '10-15粒' },
        water: { value: '200ml', tip: '' },
        vessel: { value: '玻璃杯', tip: '' },
        steepTimes: [300, 180, 180],
        steps: [
          { title: '投枸杞', desc: '放入枸杞' },
          { title: '注水', desc: '80°C热水' },
          { title: '浸泡', duration: '5分钟' }
        ],
        tips: '枸杞茶水温勿高，高温会破坏营养成分。'
      },
      cook: {
        name: '煮枸杞',
        temp: { value: '煮', tip: '可与红枣同煮' },
        amount: { value: '15粒/400ml', tip: '' },
        water: { value: '400ml', tip: '' },
        vessel: { value: '小奶锅', tip: '' },
        steepTimes: [300, 0, 0, 0],
        steps: [
          { title: '投料', desc: '枸杞+红枣' },
          { title: '煮水', desc: '小火煮5分钟', duration: '5分钟' }
        ],
        tips: '枸杞红枣茶补气养血，暖身暖胃。'
      }
    }
  },
  {
    id: 'laohua',
    name: '老白茶',
    category: 'herbal',
    categoryName: '草本茶',
    emoji: '🍵',
    color: '#8a7a60',
    tags: ['药香', '枣香', '煮饮'],
    description: '三年以上白茶，药香枣香显著，功效多样。',
    methods: {
      hot: {
        name: '盖碗泡',
        temp: { value: 100, tip: '可用沸水' },
        amount: { value: '5g/150ml', tip: '' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '盖碗', tip: '' },
        steepTimes: [120, 60, 60, 90],
        steps: [
          { title: '温碗' },
          { title: '投茶' },
          { title: '醒茶', desc: '洗茶一遍' },
          { title: '冲泡', duration: '2分钟' }
        ],
        tips: '老白茶越煮越香，建议先泡后煮。'
      },
      cook: {
        name: '煮老茶',
        temp: { value: '煮', tip: '先泡后煮' },
        amount: { value: '6g/800ml', tip: '' },
        water: { value: '800ml', tip: '' },
        vessel: { value: '煮茶壶', tip: '' },
        steepTimes: [480, 0, 0, 0],
        steps: [
          { title: '泡茶', desc: '盖碗泡3道' },
          { title: '煮底', desc: '叶底煮水', duration: '8分钟' }
        ],
        tips: '老白茶煮饮枣香药香浓郁，暖胃驱寒。'
      },
     闷: {
        name: '闷泡',
        temp: { value: 100, tip: '沸水焖' },
        amount: { value: '5g/500ml', tip: '1:100' },
        water: { value: '500ml', tip: '' },
        vessel: { value: '保温杯', tip: '' },
        steepTimes: [2400, 0, 0, 0],
        steps: [
          { title: '投茶' },
          { title: '注水', desc: '沸水' },
          { title: '闷泡', duration: '40分钟' },
          { title: '饮用' }
        ],
        tips: '老白茶闷泡茶汤醇厚，适合办公旅行。'
      }
    }
  },
  {
    id: 'yinhua',
    name: '金银花茶',
    category: 'herbal',
    categoryName: '草本茶',
    emoji: '🌼',
    color: '#d4b028',
    tags: ['清热解毒', '凉血', '花香'],
    description: '金银花干花，清热解毒，凉血止痢。',
    methods: {
      hot: {
        name: '杯泡',
        temp: { value: 90, tip: '90°C' },
        amount: { value: '3g/200ml', tip: '3-5克' },
        water: { value: '200ml', tip: '' },
        vessel: { value: '玻璃杯', tip: '可加蜂蜜' },
        steepTimes: [180, 120],
        steps: [
          { title: '投花' },
          { title: '注水', duration: '3分钟' },
          { title: '饮用' }
        ],
        tips: '金银花茶性寒，体质虚寒者少饮。'
      }
    }
  },
  {
    id: 'laifuti',
    name: '来凤藤茶',
    category: 'herbal',
    categoryName: '草本茶',
    emoji: '🌿',
    color: '#6a9a50',
    tags: ['回甘', '土家神茶', '清咽'],
    description: '湖北来凤特产，入口微苦，回甘持久。',
    methods: {
      hot: {
        name: '杯泡',
        temp: { value: 100, tip: '沸水' },
        amount: { value: '3g/150ml', tip: '' },
        water: { value: '150ml', tip: '' },
        vessel: { value: '玻璃杯', tip: '需洗茶' },
        steepTimes: [60, 45, 60],
        steps: [
          { title: '烫杯' },
          { title: '投茶', desc: '干茶满铺杯底' },
          { title: '洗茶', desc: '沸水快速洗茶倒掉', duration: '10秒' },
          { title: '正式冲泡', duration: '60秒' }
        ],
        tips: '藤茶表面有白霜（藤茶素），洗茶可去除。'
      }
    }
  }
];

// ==================== 茶知识数据 ====================
const TEA_KNOWLEDGE = [
  {
    id: 'green',
    name: '绿茶',
    emoji: '🌿',
    color: '#4a8a4a',
    char: '绿',
    description: '不发酵茶，以茶树新梢为原料，经杀青、揉捻、干燥而成。',
    features: ['清汤绿叶', '鲜爽回甘', '富含茶多酚'],
    process: '采摘 → 杀青 → 揉捻 → 干燥',
    famousTeas: ['西湖龙井', '碧螺春', '黄山毛峰', '安吉白茶'],
    tempRange: '75-85°C',
    storage: '冰箱冷藏，忌异味'
  },
  {
    id: 'white',
    name: '白茶',
    emoji: '🌨️',
    color: '#a09080',
    char: '白',
    description: '轻微发酵茶，加工工艺简单，最大程度保留茶叶自然形态。',
    features: ['满披白毫', '汤色淡黄', '甘甜清鲜'],
    process: '采摘 → 萎凋 → 干燥',
    famousTeas: ['白毫银针', '白牡丹', '贡眉', '寿眉'],
    tempRange: '85-95°C',
    storage: '常温干燥避光，越陈越香'
  },
  {
    id: 'yellow',
    name: '黄茶',
    emoji: '🌾',
    color: '#c89820',
    char: '黄',
    description: '轻发酵茶，制作工艺与绿茶相似，多一道"闷黄"工序。',
    features: ['黄汤黄叶', '滋味甘醇', '温和不刺激'],
    process: '采摘 → 杀青 → 闷黄 → 干燥',
    famousTeas: ['君山银针', '蒙顶黄芽', '霍山黄芽'],
    tempRange: '85°C左右',
    storage: '常温防潮，避光保存'
  },
  {
    id: 'oolong',
    name: '乌龙茶',
    emoji: '🧘',
    color: '#8a6030',
    char: '乌',
    description: '半发酵茶，发酵程度从15%到70%不等，香气丰富多变。',
    features: ['香气高扬', '韵味独特', '回甘明显'],
    process: '采摘 → 萎凋 → 摇青 → 炒青 → 揉捻 → 干燥',
    famousTeas: ['铁观音', '大红袍', '冻顶乌龙', '凤凰单丛'],
    tempRange: '95-100°C',
    storage: '常温避光，密封防潮'
  },
  {
    id: 'black',
    name: '红茶',
    emoji: '🍁',
    color: '#b02828',
    char: '红',
    description: '全发酵茶，茶汤红亮，滋味醇厚，适合调饮。',
    features: ['红汤红叶', '醇甜温润', '适合调饮'],
    process: '采摘 → 萎凋 → 揉捻 → 发酵 → 干燥',
    famousTeas: ['正山小种', '祁门红茶', '滇红', '英德红茶'],
    tempRange: '90-95°C',
    storage: '常温密封，防潮防晒'
  },
  {
    id: 'dark',
    name: '黑茶',
    emoji: '🏺',
    color: '#3a2515',
    char: '黑',
    description: '后发酵茶，经过渥堆发酵，汤醇滑，陈香明显。',
    features: ['汤醇滑厚', '陈香显著', '可煮可泡'],
    process: '采摘 → 杀青 → 揉捻 → 干燥 → 渥堆 → 蒸压',
    famousTeas: ['普洱熟茶', '普洱生茶', '六堡茶', '安化黑茶'],
    tempRange: '100°C',
    storage: '通风干燥，越陈越佳'
  }
];

// ==================== 茶道小知识 ====================
const TEA_TIPS = [
  "泡茶水温：绿茶75-85°C，乌龙/红茶95-100°C，黑茶必须沸水",
  "投茶量：一般茶水比1:50-1:80，可根据个人口味调整",
  "醒茶（洗茶）：去除茶叶表面杂质，唤醒茶叶，第一道茶可倒掉",
  "茶汤出尽：每次出汤要倒干净，避免茶叶过度浸泡",
  "泡茶用水：山泉水最佳，纯净水次之，忌用自来水",
  "紫砂壶泡茶：开壶后只用一种茶，养出独特茶香",
  "新茶不宜马上喝：绿茶新茶存放半月后口感更佳",
  "隔夜茶：隔夜茶不宜喝，但可用来浇花、漱口",
  "茶的健康功效：绿茶抗氧化，红茶暖胃，黑茶助消化",
  "茶的健康功效：花茶美容养颜，草本茶清热解毒",
  "品茶温度：茶汤以40-60°C品饮为宜，忌过烫",
  "存茶原则：避光、防潮、防异味、恒温"
];

// ==================== App 状态 ====================
let appState = {
  currentPage: 'home',
  selectedTea: null,
  selectedMethod: null,
  currentSteep: 1,
  timerInterval: null,
  timerSeconds: 0,
  timerRunning: false,
  timerTotalSeconds: 0,
  viewMode: 'grid',
  searchQuery: '',
  currentCategory: 'all',
  teaNotes: {}
};

// ==================== 初始化 ====================
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  renderTeaGrid();
  renderKnowledge();
  renderTipsCarousel();
  setupEventListeners();
  loadTeaNotes();
  setupPWA();
}

// ==================== 渲染茶叶网格 ====================
function renderTeaGrid() {
  const grid = document.getElementById('tea-grid');
  let teas = [...TEA_DATABASE];

  // 分类筛选
  if (appState.currentCategory !== 'all') {
    teas = teas.filter(t => t.category === appState.currentCategory);
  }

  // 搜索筛选
  if (appState.searchQuery) {
    const q = appState.searchQuery.toLowerCase();
    teas = teas.filter(t =>
      t.name.includes(q) ||
      t.tags.some(tag => tag.toLowerCase().includes(q)) ||
      t.description.includes(q)
    );
  }

  // 更新结果计数
  document.getElementById('result-count').textContent = `共 ${teas.length} 种茶`;

  if (teas.length === 0) {
    grid.innerHTML = `
      <div class="no-result">
        <div class="no-result-emoji">🔍</div>
        <div class="no-result-text">没有找到匹配的茶叶</div>
      </div>
    `;
    return;
  }

  grid.innerHTML = teas.map(tea => {
    const isSelected = appState.selectedTea && appState.selectedTea.id === tea.id;
    const methods = Object.keys(tea.methods).map(m => {
      const methodNames = { hot: '热泡', cold: '冷泡', cook: '煮茶', milk: '奶茶', 闷: '闷泡' };
      return `<span class="tea-tag ${m === 'cold' || m === 'cook' || m === '闷' ? 'special' : ''}">${methodNames[m]}</span>`;
    }).join('');

    return `
      <div class="tea-card ${isSelected ? 'selected' : ''}"
           style="--card-color: ${tea.color}"
           data-tea-id="${tea.id}"
           onclick="selectTea('${tea.id}')">
        <div class="tea-card-emoji">${tea.emoji}</div>
        <div class="tea-card-name">${tea.name}</div>
        <div class="tea-card-category">${tea.categoryName}</div>
        <div class="tea-card-tags">${methods}</div>
      </div>
    `;
  }).join('');

  // 设置视图模式
  grid.className = 'tea-grid' + (appState.viewMode === 'list' ? ' list-view' : '');
}

// ==================== 渲染茶典页面 ====================
function renderKnowledge() {
  const grid = document.getElementById('knowledge-grid');

  grid.innerHTML = TEA_KNOWLEDGE.map(k => {
    const color = k.color;
    const teasChips = k.famousTeas.map(t =>
      `<span class="know-tea-chip" onclick="searchTea('${t}')">${t}</span>`
    ).join('');

    return `
      <div class="know-card" data-char="${k.char}" style="--card-color: ${color}">
        <div class="know-card-header" data-char="${k.char}" style="background: linear-gradient(135deg, ${color}, ${color}dd)">
          <div class="know-emoji">${k.emoji}</div>
          <div>
            <div class="know-card-title">${k.name}</div>
            <div class="know-card-sub">${k.famousTeas.length}种名茶</div>
          </div>
        </div>
        <div class="know-card-body">
          <div class="know-section-title">特点</div>
          <div class="know-text">${k.features.join('、')}</div>

          <div class="know-section-title">工艺</div>
          <div class="know-text">${k.process}</div>

          <div class="know-section-title">代表名茶</div>
          <div class="know-teas">${teasChips}</div>

          <div class="know-section-title">冲泡温度</div>
          <div class="know-text">${k.tempRange}</div>

          <div class="know-section-title">存放建议</div>
          <div class="know-text">${k.storage}</div>
        </div>
      </div>
    `;
  }).join('');
}

// ==================== 渲染小贴士轮播 ====================
function renderTipsCarousel() {
  const inner = document.getElementById('tips-inner');
  const tipsHTML = TEA_TIPS.map(t => `<div class="tip-item">${t}</div>`).join('');
  inner.innerHTML = tipsHTML + tipsHTML; // 复制一份实现无缝循环
}

// ==================== 茶叶选择 ====================
function selectTea(teaId) {
  const tea = TEA_DATABASE.find(t => t.id === teaId);
  if (!tea) return;

  appState.selectedTea = tea;

  // 默认选择热泡方法，如果没有则选择第一个
  appState.selectedMethod = tea.methods.hot || Object.keys(tea.methods)[0];

  // 更新UI选中状态
  document.querySelectorAll('.tea-card').forEach(card => {
    card.classList.toggle('selected', card.dataset.teaId === teaId);
  });

  // 切换到冲泡页面
  switchPage('brew');
}

// ==================== 冲泡页面渲染 ====================
function renderBrewPage() {
  const tea = appState.selectedTea;

  // 空状态
  document.getElementById('brew-empty-hint').style.display = tea ? 'none' : 'block';
  document.getElementById('brew-content').style.display = tea ? 'block' : 'none';

  if (!tea) return;

  const method = appState.selectedMethod;
  const methodData = tea.methods[method];

  // 头部信息
  document.getElementById('brew-tea-emoji').textContent = tea.emoji;
  document.getElementById('brew-tea-name').textContent = tea.name;
  document.getElementById('brew-tea-category').textContent = tea.categoryName + ' · ' + tea.tags.join('、');

  // 方法标签
  const methodsList = Object.keys(tea.methods);
  const methodNames = { hot: '热泡', cold: '冷泡', cook: '煮茶', milk: '奶茶', 闷: '闷泡' };
  const badges = methodsList.map(m =>
    `<span class="method-badge" style="${m === method ? 'background:rgba(255,255,255,0.4)' : ''}">${methodNames[m]}</span>`
  ).join('');
  document.getElementById('brew-method-badges').innerHTML = badges;

  // 背景色
  document.getElementById('brew-header-bg').style.background = `linear-gradient(135deg, ${tea.color}dd, ${tea.color})`;

  // 方法切换
  const methodTabsWrap = document.getElementById('method-tabs-wrap');
  const methodTabs = document.getElementById('method-tabs');

  if (methodsList.length > 1) {
    methodTabsWrap.style.display = 'block';
    methodTabs.innerHTML = methodsList.map(m => `
      <button class="method-tab ${m === method ? 'active' : ''}" onclick="switchMethod('${m}')">
        ${methodNames[m]}
      </button>
    `).join('');
  } else {
    methodTabsWrap.style.display = 'none';
  }

  // 参数面板
  document.getElementById('param-temp-val').textContent = methodData.temp.value + (typeof methodData.temp.value === 'number' ? '°C' : '');
  document.getElementById('param-temp-tip').textContent = methodData.temp.tip;

  document.getElementById('param-amount-val').textContent = methodData.amount.value;
  document.getElementById('param-amount-tip').textContent = methodData.amount.tip;

  document.getElementById('param-water-val').textContent = methodData.water.value;
  document.getElementById('param-water-tip').textContent = methodData.water.tip;

  document.getElementById('param-vessel-val').textContent = methodData.vessel.value;
  document.getElementById('param-vessel-tip').textContent = methodData.vessel.tip;

  // 温度进度条
  const tempBarWrap = document.getElementById('temp-bar-wrap');
  const tempBarFill = document.getElementById('temp-bar-fill');
  if (typeof methodData.temp.value === 'number') {
    tempBarWrap.style.display = 'block';
    const pct = (methodData.temp.value / 100) * 100;
    tempBarFill.style.width = pct + '%';
    // 颜色渐变：绿->黄->红
    if (methodData.temp.value < 80) {
      tempBarFill.style.background = 'linear-gradient(90deg, #5b9e5e, #8c6d3f)';
    } else if (methodData.temp.value < 95) {
      tempBarFill.style.background = 'linear-gradient(90deg, #8c6d3f, #c89820)';
    } else {
      tempBarFill.style.background = 'linear-gradient(90deg, #c89820, #c0392b)';
    }
  } else {
    tempBarWrap.style.display = 'none';
  }

  // 特殊提示
  const specialBanner = document.getElementById('special-tip-banner');
  if (methodData.tips) {
    specialBanner.style.display = 'flex';
    document.getElementById('special-tip-icon').textContent = '💡';
    document.getElementById('special-tip-title').textContent = '冲泡小贴士';
    document.getElementById('special-tip-text').textContent = methodData.tips;
  } else {
    specialBanner.style.display = 'none';
  }

  // 步骤列表
  const stepsList = document.getElementById('steps-list');
  stepsList.innerHTML = methodData.steps.map((step, i) => `
    <div class="step-item" data-step="${i}" onclick="toggleStep(this)">
      <div class="step-num">${i + 1}</div>
      <div class="step-content">
        <div class="step-title">${step.title}</div>
        <div class="step-desc">${step.desc || ''}</div>
      </div>
      ${step.duration ? `<div class="step-duration">${step.duration}</div>` : ''}
    </div>
  `).join('');

  // 更新计时器
  updateTimerDisplay();

  // 更新笔记
  const noteKey = `${tea.id}_${method}`;
  document.getElementById('tea-note').value = appState.teaNotes[noteKey] || '';
}

// ==================== 切换冲泡方法 ====================
function switchMethod(method) {
  appState.selectedMethod = method;
  appState.currentSteep = 1;
  stopTimer();
  renderBrewPage();
}

// ==================== 计时器功能 ====================
function updateTimerDisplay() {
  const tea = appState.selectedTea;
  if (!tea) return;

  const method = appState.selectedMethod;
  const methodData = tea.methods[method];
  const steepTimes = methodData.steepTimes.filter(t => t > 0);
  const currentTime = steepTimes[appState.currentSteep - 1] || 0;

  // 更新当前泡数
  document.getElementById('steep-num').textContent = appState.currentSteep;

  // 更新计时器显示
  const mins = Math.floor(appState.timerSeconds / 60);
  const secs = appState.timerSeconds % 60;
  document.getElementById('timer-time').textContent =
    `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

  // 更新提示
  if (appState.timerRunning) {
    document.getElementById('timer-steep-hint').textContent = `第${appState.currentSteep}泡进行中`;
  } else if (currentTime > 0) {
    document.getElementById('timer-steep-hint').textContent = `建议浸泡 ${currentTime}秒`;
  } else {
    document.getElementById('timer-steep-hint').textContent = method === 'cook' || method === '闷' ? '煮/闷泡中' : '准备冲泡';
  }

  // 更新进度环
  if (currentTime > 0 && appState.timerTotalSeconds > 0) {
    const progress = appState.timerSeconds / appState.timerTotalSeconds;
    const circumference = 2 * Math.PI * 52;
    const offset = circumference * (1 - progress);
    document.getElementById('ring-progress').style.strokeDashoffset = offset;

    // 紧急/完成状态
    const ring = document.getElementById('ring-progress');
    ring.classList.toggle('urgent', progress > 0.85);
    ring.classList.toggle('done-glow', progress >= 1);
  } else {
    document.getElementById('ring-progress').style.strokeDashoffset = 0;
    document.getElementById('ring-progress').classList.remove('urgent', 'done-glow');
  }

  // 更新泡数预览
  const preview = document.getElementById('steep-times-preview');
  preview.innerHTML = steepTimes.map((t, i) => {
    let cls = '';
    if (i + 1 < appState.currentSteep) cls = 'done';
    else if (i + 1 === appState.currentSteep) cls = 'current';
    return `<span class="steep-badge ${cls}">${t}秒</span>`;
  }).join('');
}

function startTimer() {
  if (appState.timerRunning) {
    pauseTimer();
    return;
  }

  const tea = appState.selectedTea;
  const method = appState.selectedMethod;
  const methodData = tea.methods[method];
  const steepTimes = methodData.steepTimes.filter(t => t > 0);
  const targetTime = steepTimes[appState.currentSteep - 1] || 0;

  if (targetTime === 0) return;

  if (appState.timerSeconds === 0) {
    appState.timerTotalSeconds = targetTime;
    appState.timerSeconds = targetTime;
  }

  appState.timerRunning = true;

  document.getElementById('timer-btn-icon').textContent = '⏸';
  document.getElementById('timer-btn-text').textContent = '暂停';

  appState.timerInterval = setInterval(() => {
    appState.timerSeconds--;

    if (appState.timerSeconds <= 0) {
      timerComplete();
    } else {
      updateTimerDisplay();
    }
  }, 1000);
}

function pauseTimer() {
  appState.timerRunning = false;
  clearInterval(appState.timerInterval);

  document.getElementById('timer-btn-icon').textContent = '▶';
  document.getElementById('timer-btn-text').textContent = '继续';
}

function stopTimer() {
  pauseTimer();
  appState.timerSeconds = 0;
  appState.timerTotalSeconds = 0;
  updateTimerDisplay();
}

function timerComplete() {
  pauseTimer();
  appState.timerSeconds = 0;
  updateTimerDisplay();

  // 震动提醒
  if (navigator.vibrate) {
    navigator.vibrate([200, 100, 200]);
  }

  // 显示弹窗
  document.getElementById('timer-done-overlay').classList.remove('hidden');

  // 播放提示音
  playNotificationSound();
}

function playNotificationSound() {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(880, audioContext.currentTime);
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  } catch (e) {
    console.log('Audio not supported');
  }
}

function changeSteep(delta) {
  const tea = appState.selectedTea;
  const method = appState.selectedMethod;
  const steepCount = tea.methods[method].steepTimes.filter(t => t > 0).length;

  const newSteep = appState.currentSteep + delta;
  if (newSteep >= 1 && newSteep <= steepCount) {
    appState.currentSteep = newSteep;
    stopTimer();
    updateTimerDisplay();
  }
}

// ==================== 页面切换 ====================
function switchPage(page) {
  appState.currentPage = page;

  // 更新顶部导航
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === page);
  });

  // 更新底部导航
  document.querySelectorAll('.bottom-nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === page);
  });

  // 切换页面显示
  document.querySelectorAll('.page').forEach(p => {
    p.classList.toggle('active', p.id === `page-${page}`);
  });

  // 冲泡页面特殊处理
  if (page === 'brew') {
    renderBrewPage();
  }
}

// ==================== 事件监听 ====================
function setupEventListeners() {
  // 导航按钮
  document.querySelectorAll('.nav-btn, .bottom-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchPage(btn.dataset.page));
  });

  // 搜索
  const searchInput = document.getElementById('tea-search');
  const searchClear = document.getElementById('search-clear');

  searchInput.addEventListener('input', (e) => {
    appState.searchQuery = e.target.value;
    searchClear.style.display = e.target.value ? 'flex' : 'none';
    renderTeaGrid();
  });

  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    appState.searchQuery = '';
    searchClear.style.display = 'none';
    renderTeaGrid();
  });

  // 分类标签
  document.querySelectorAll('.cat-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      appState.currentCategory = tab.dataset.category;
      renderTeaGrid();
    });
  });

  // 视图切换
  document.getElementById('view-grid-btn').addEventListener('click', () => {
    appState.viewMode = 'grid';
    document.getElementById('view-grid-btn').classList.add('active');
    document.getElementById('view-list-btn').classList.remove('active');
    renderTeaGrid();
  });

  document.getElementById('view-list-btn').addEventListener('click', () => {
    appState.viewMode = 'list';
    document.getElementById('view-list-btn').classList.add('active');
    document.getElementById('view-grid-btn').classList.remove('active');
    renderTeaGrid();
  });

  // 计时器按钮
  document.getElementById('timer-start-btn').addEventListener('click', startTimer);
  document.getElementById('timer-reset-btn').addEventListener('click', stopTimer);
  document.getElementById('steep-dec').addEventListener('click', () => changeSteep(-1));
  document.getElementById('steep-inc').addEventListener('click', () => changeSteep(1));

  // 计时结束弹窗
  document.getElementById('timer-done-close').addEventListener('click', () => {
    document.getElementById('timer-done-overlay').classList.add('hidden');
  });

  // 保存笔记
  document.getElementById('save-note-btn').addEventListener('click', saveTeaNote);

  // 页面可见性处理（计时器后台运行）
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && appState.timerRunning) {
      // 后台继续运行
    }
  });
}

// ==================== 步骤标记 ====================
function toggleStep(el) {
  el.classList.toggle('done');
}

// ==================== 搜索茶叶 ====================
function searchTea(query) {
  appState.searchQuery = query;
  document.getElementById('tea-search').value = query;
  document.getElementById('search-clear').style.display = 'flex';
  switchPage('home');

  // 延迟渲染确保页面切换完成
  setTimeout(() => {
    renderTeaGrid();
  }, 100);
}

// ==================== 笔记功能 ====================
function saveTeaNote() {
  const tea = appState.selectedTea;
  if (!tea) return;

  const noteKey = `${tea.id}_${appState.selectedMethod}`;
  const note = document.getElementById('tea-note').value;

  appState.teaNotes[noteKey] = note;
  localStorage.setItem('teaNotes', JSON.stringify(appState.teaNotes));

  showToast('笔记已保存');
}

function loadTeaNotes() {
  try {
    const saved = localStorage.getItem('teaNotes');
    if (saved) {
      appState.teaNotes = JSON.parse(saved);
    }
  } catch (e) {
    console.log('Failed to load notes');
  }
}

// ==================== Toast 提示 ====================
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

// ==================== PWA 配置 ====================
function setupPWA() {
  // 注册 Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
      .then(reg => console.log('SW registered'))
      .catch(err => console.log('SW registration failed:', err));
  }
}
