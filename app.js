const STORAGE_KEY = "pregnancyFoodTracker.v2";

const systemFoods = [
  food("sys-soda-cracker", "苏打饼干", "system", "safe", ["面粉", "盐"], "即食", "常温", ["低气味", "干", "咸", "碳水"], "低气味、小口吃，适合先垫胃。"),
  food("sys-dry-toast", "干吐司", "system", "safe", ["面包"], "烤", "常温", ["低气味", "干", "碳水"], "清淡、干爽，适合晨起或空腹时先小口。"),
  food("sys-rice-cake", "原味米饼", "system", "safe", ["大米"], "即食", "常温", ["低气味", "干", "碳水"], "便于控制分量，适合随手垫胃。"),
  food("sys-white-congee", "白粥", "system", "safe", ["大米", "水"], "粥/煮", "温热", ["低气味", "软", "清淡", "碳水"], "清淡易入口，适合空腹后少量尝试。"),
  food("sys-millet-congee", "小米粥", "system", "safe", ["小米", "水"], "粥/煮", "温热", ["低气味", "软", "清淡", "碳水"], "温和清淡，适合少量多次。"),
  food("sys-oatmeal", "燕麦粥", "system", "safe", ["燕麦", "水"], "煮", "温热", ["低气味", "软", "谷物"], "可做得稀一点，避免太黏腻。"),
  food("sys-white-rice", "白米饭", "system", "safe", ["大米"], "蒸", "温热", ["低气味", "清淡", "碳水"], "可先吃两三口，避免空腹加重反胃。"),
  food("sys-rice-ball", "小饭团", "system", "safe", ["大米"], "捏制", "常温", ["低气味", "小份", "碳水"], "小份、好拿，适合不想面对正餐时。"),
  food("sys-steamed-bun", "馒头片", "system", "safe", ["面粉"], "蒸/烤", "常温", ["低气味", "干", "碳水"], "气味轻，便于控制分量。"),
  food("sys-plain-noodle", "清汤面", "system", "conditional", ["面条", "清汤"], "煮", "温热", ["汤面", "少油", "咸"], "建议少油、放凉一点，先吃两口面。"),
  food("sys-tomato-noodle", "番茄清汤面", "system", "conditional", ["面条", "番茄", "清汤"], "煮", "温热", ["酸", "咸", "少油"], "酸味可能更容易入口；少油，先小份。"),
  food("sys-rice-noodle", "清汤米粉/米线", "system", "conditional", ["米粉", "清汤"], "煮", "温热", ["汤面", "少油", "软"], "比油炒类更温和，注意汤底气味。"),
  food("sys-udon", "清汤乌冬", "system", "conditional", ["乌冬面", "清汤"], "煮", "温热", ["软", "咸", "少油"], "软滑易入口，汤底要清淡。"),
  food("sys-potato-mash", "土豆泥", "system", "safe", ["土豆"], "蒸/煮后压泥", "温热", ["软", "清淡", "碳水"], "可不加奶油或少加调味，避免油腻。"),
  food("sys-steamed-sweet-potato", "蒸红薯", "system", "safe", ["红薯"], "蒸", "温热", ["甜", "软", "碳水"], "甜味明显，先小口确认是否反酸。"),
  food("sys-corn", "玉米", "system", "safe", ["玉米"], "蒸/煮", "温热", ["甜", "谷物"], "气味相对轻，可少量尝试。"),

  food("sys-cold-apple", "冷苹果", "system", "safe", ["苹果"], "洗净即食", "冷/常温", ["酸甜", "水果", "低气味"], "冷食气味更低，酸甜感可能更容易接受。"),
  food("sys-banana", "香蕉", "system", "safe", ["香蕉"], "即食", "常温", ["甜", "软", "水果", "低气味"], "容易小口尝试，适合作为备选。"),
  food("sys-pear", "梨", "system", "safe", ["梨"], "洗净即食", "冷/常温", ["清甜", "多汁", "水果"], "多汁但甜度较高，先小份。"),
  food("sys-orange", "橙子", "system", "safe", ["橙子"], "去皮即食", "常温/冷", ["酸甜", "多汁", "水果"], "酸味可能帮助入口，也可能反酸，少量试。"),
  food("sys-grape", "葡萄", "system", "safe", ["葡萄"], "洗净即食", "冷/常温", ["甜", "多汁", "水果"], "必须洗净，甜味明显，少量尝试。"),
  food("sys-blueberry", "蓝莓", "system", "safe", ["蓝莓"], "洗净即食", "冷/常温", ["酸甜", "小颗粒", "水果"], "气味轻，方便少量吃。"),
  food("sys-kiwi", "猕猴桃", "system", "safe", ["猕猴桃"], "去皮即食", "冷/常温", ["酸", "水果"], "酸味明显，适合想吃酸时小份尝试。"),
  food("sys-peach", "桃子", "system", "safe", ["桃子"], "洗净即食", "常温/冷", ["甜", "软", "水果"], "必须洗净或去皮，先小份。"),
  food("sys-watermelon-cut", "预切西瓜/哈密瓜", "system", "conditional", ["西瓜或哈密瓜"], "预切即食", "冷", ["甜", "多汁", "水果"], "预切水果需冷藏并在保质期内食用，注意卫生。"),
  food("sys-applesauce", "苹果泥/果泥", "system", "safe", ["苹果或其他水果"], "熟制/即食", "常温/冷", ["软", "酸甜"], "软、气味轻，适合不想咀嚼时。"),

  food("sys-cucumber", "黄瓜", "system", "safe", ["黄瓜"], "洗净即食", "冷/常温", ["清爽", "低气味"], "必须洗净，冷食气味轻。"),
  food("sys-tomato", "番茄", "system", "safe", ["番茄"], "洗净即食/煮", "常温", ["酸", "清爽"], "酸味可能更容易入口，也可能反酸。"),
  food("sys-carrot", "蒸胡萝卜", "system", "safe", ["胡萝卜"], "蒸/煮", "温热", ["甜", "软", "蔬菜"], "熟软后更温和。"),
  food("sys-pumpkin", "蒸南瓜", "system", "safe", ["南瓜"], "蒸", "温热", ["甜", "软", "蔬菜"], "甜软，少量确认是否腻。"),
  food("sys-winter-melon-soup", "冬瓜清汤", "system", "conditional", ["冬瓜", "清汤"], "煮汤", "温热", ["清淡", "汤水"], "汤底要清淡、少油。"),
  food("sys-broccoli", "熟西兰花", "system", "conditional", ["西兰花"], "蒸/煮", "温热", ["蔬菜味", "熟食"], "必须熟透；气味可能触发，先少量。"),
  food("sys-spinach", "熟菠菜", "system", "conditional", ["菠菜"], "焯/炒熟", "温热", ["蔬菜味", "熟食"], "熟食更安全，少油。"),
  food("sys-lettuce-salad", "生菜沙拉", "system", "conditional", ["生菜", "番茄等"], "洗净生食", "冷/常温", ["清爽", "生冷"], "生食蔬菜必须彻底清洗；预包装沙拉需冷藏并看保质期。"),
  food("sys-cooked-mushroom", "熟蘑菇", "system", "conditional", ["蘑菇"], "炒/煮熟", "温热", ["菌菇味", "熟食"], "必须充分加热；气味可能触发。"),
  food("sys-enoki", "熟金针菇", "system", "conditional", ["金针菇"], "彻底煮熟", "温热", ["菌菇味", "熟食"], "必须彻底煮熟后食用。"),

  food("sys-steamed-egg", "全熟蒸蛋", "system", "conditional", ["鸡蛋", "水"], "蒸", "温热", ["蛋味", "软", "蛋白质"], "只在不排斥蛋味时尝试，必须全熟。"),
  food("sys-boiled-egg", "全熟水煮蛋", "system", "conditional", ["鸡蛋"], "煮至全熟", "温热/常温", ["蛋味", "蛋白质"], "必须全熟；蛋味可能触发。"),
  food("sys-chicken", "全熟鸡肉", "system", "conditional", ["鸡肉"], "蒸/煮/炖熟", "温热", ["肉味", "蛋白质", "熟食"], "必须无粉红和血水；少油、气味轻。"),
  food("sys-pork", "全熟瘦猪肉", "system", "conditional", ["瘦猪肉"], "煮/炖/炒熟", "温热", ["肉味", "蛋白质", "熟食"], "必须全熟，避免重油重味。"),
  food("sys-beef", "全熟牛肉", "system", "conditional", ["牛肉"], "炖/煮/煎熟", "温热", ["肉味", "蛋白质", "熟食"], "全熟更稳妥；肉味可能触发。"),
  food("sys-tofu", "熟豆腐", "system", "safe", ["豆腐"], "煮/蒸/炖", "温热", ["软", "豆制品", "蛋白质"], "温和软食，可少量补蛋白。"),
  food("sys-soymilk", "熟豆浆", "system", "conditional", ["大豆", "水"], "煮沸/包装即饮", "温热/常温", ["豆味", "饮品", "蛋白质"], "自制豆浆需彻底煮熟；豆味可能触发。"),
  food("sys-edamame", "熟毛豆", "system", "safe", ["毛豆"], "煮熟", "温热/常温", ["豆味", "蛋白质"], "必须煮熟，少量尝试。"),
  food("sys-nuts", "原味坚果", "system", "conditional", ["坚果"], "即食", "常温", ["坚果味", "高脂"], "无过敏和医生禁忌时可少量；高脂可能腻。"),

  food("sys-cooked-shrimp", "熟虾", "system", "conditional", ["虾"], "煮/蒸熟", "温热", ["海鲜味", "蛋白质"], "必须全熟；海鲜味可能触发。"),
  food("sys-cooked-crab", "熟蟹", "system", "conditional", ["蟹"], "蒸/煮熟", "温热", ["海鲜味", "蛋白质"], "必须全熟；注意过敏和新鲜度。"),
  food("sys-cooked-salmon", "熟三文鱼", "system", "conditional", ["三文鱼"], "煎/蒸/烤熟", "温热", ["鱼味", "蛋白质", "相对低汞"], "熟三文鱼通常是孕期较常见的海鱼选择；需全熟。"),
  food("sys-cooked-cod", "熟鳕鱼", "system", "conditional", ["鳕鱼"], "蒸/煮/烤熟", "温热", ["鱼味", "蛋白质", "相对低汞"], "鳕鱼通常属于相对低汞选择；需全熟。"),
  food("sys-cooked-tilapia", "熟罗非鱼", "system", "conditional", ["罗非鱼"], "蒸/煮/烤熟", "温热", ["鱼味", "蛋白质", "相对低汞"], "罗非鱼通常属于相对低汞选择；需全熟。"),
  food("sys-cooked-sardine", "熟沙丁鱼", "system", "conditional", ["沙丁鱼"], "熟制", "温热/常温", ["鱼味", "蛋白质", "相对低汞"], "沙丁鱼通常属于相对低汞选择；注意咸度和气味。"),
  food("sys-canned-light-tuna", "淡金枪鱼罐头", "system", "conditional", ["淡金枪鱼"], "罐装熟食", "常温", ["鱼味", "蛋白质", "需限量"], "淡金枪鱼罐头相对更适合，但仍需控制频率。"),
  food("sys-albacore-tuna", "白金枪鱼/长鳍金枪鱼", "system", "avoid", ["白金枪鱼", "长鳍金枪鱼"], "熟食/罐装", "常温", ["鱼味", "需限量"], "这类金枪鱼汞风险更高，默认低优先级并限制频率。"),

  food("sys-pasteurized-milk", "巴氏杀菌牛奶", "system", "conditional", ["巴氏杀菌牛奶"], "即饮/加热", "冷/温热", ["奶味", "饮品"], "确认是巴氏杀菌；奶味可能触发。"),
  food("sys-yogurt", "巴氏杀菌酸奶", "system", "safe", ["巴氏杀菌奶", "乳酸菌"], "即食", "冷", ["酸", "奶味", "软"], "冷、酸，可能更易入口；注意保质期。"),
  food("sys-hard-cheese", "硬质奶酪", "system", "conditional", ["奶酪"], "即食", "冷/常温", ["奶味", "咸"], "硬质奶酪通常风险较低；奶味可能触发。"),
  food("sys-cooked-soft-cheese", "加热至滚烫的软奶酪", "system", "conditional", ["软奶酪"], "彻底加热", "热", ["奶味", "熟食"], "软奶酪需加热至滚烫后再吃。"),
  food("sys-ice-cream", "巴氏杀菌冰淇淋", "system", "conditional", ["巴氏杀菌奶", "糖"], "冷冻即食", "冷", ["甜", "奶味", "冷"], "确认来源和冷链；甜腻或奶味可能触发。"),

  food("sys-water", "白水", "system", "safe", ["水"], "即饮", "常温/温热", ["无味", "饮品"], "少量多次喝，避免一次喝太多。"),
  food("sys-ice-water", "冰水/含冰饮", "system", "conditional", ["水", "冰"], "即饮", "冷", ["无味", "冷"], "有些人冷饮更能入口，有些人会胃不适，少量试。"),
  food("sys-lemon-water", "柠檬水", "system", "conditional", ["水", "柠檬"], "冲泡", "冷/常温", ["酸", "饮品"], "酸味可能帮助入口，也可能反酸。"),
  food("sys-oral-rehydration", "口服补液液", "system", "conditional", ["水", "电解质"], "冲调/即饮", "常温", ["咸甜", "饮品"], "呕吐多或饮水困难时可考虑，严重情况联系医生。"),
  food("sys-ginger-tea", "姜茶/姜糖", "system", "conditional", ["姜", "糖或水"], "冲泡/即食", "温热/常温", ["姜味", "甜/辣"], "姜可能缓解部分人的恶心，但草本/补充剂应先问医生。"),
  food("sys-caffeine-tea", "茶/咖啡", "system", "avoid", ["咖啡因"], "冲泡", "热/冷", ["咖啡因", "饮品"], "孕期咖啡因需限制，总量不超过医生建议。"),
  food("sys-energy-drink", "能量饮料", "system", "avoid", ["咖啡因", "糖"], "即饮", "冷/常温", ["咖啡因", "甜"], "咖啡因和添加成分较多，默认不推荐。"),
  food("sys-popsicle", "果汁冰棒", "system", "conditional", ["果汁", "水"], "冷冻", "冷", ["甜", "冷"], "可帮助少量补液，但注意糖分和卫生。"),
  food("sys-sour-candy", "酸味硬糖", "system", "conditional", ["糖", "酸味剂"], "即食", "常温", ["酸", "甜"], "可短时缓解口腔不适，但不能替代正餐和补水。"),

  food("sys-baozi-plain", "白馒头/小馒头", "system", "safe", ["面粉"], "蒸", "温热/常温", ["低气味", "碳水", "软"], "气味轻、分量好控制，适合垫胃。"),
  food("sys-vegetable-baozi", "素包子", "system", "conditional", ["面粉", "蔬菜"], "蒸", "温热", ["面食", "蔬菜味"], "馅料需新鲜熟透；气味因馅料而异。"),
  food("sys-meat-baozi", "肉包子", "system", "conditional", ["面粉", "肉馅"], "蒸", "温热", ["面食", "肉味"], "肉馅必须熟透，肉味可能触发。"),
  food("sys-wonton", "清汤馄饨", "system", "conditional", ["面皮", "肉馅或虾仁", "清汤"], "煮", "温热", ["汤水", "肉味", "软"], "馅料必须熟透，汤底少油。"),
  food("sys-dumpling-boiled", "水饺", "system", "conditional", ["面皮", "肉/菜馅"], "煮", "温热", ["面食", "馅料"], "馅料必须熟透；先少量确认气味。"),
  food("sys-dumpling-steamed", "蒸饺", "system", "conditional", ["面皮", "肉/菜馅"], "蒸", "温热", ["面食", "馅料"], "馅料必须熟透；比煎饺更少油。"),
  food("sys-pan-fried-dumpling", "煎饺/锅贴", "system", "avoid", ["面皮", "馅料", "油"], "煎", "热", ["油味", "面食"], "油味可能触发恶心，默认低优先级。"),
  food("sys-scallion-pancake", "葱油饼", "system", "avoid", ["面粉", "葱", "油"], "煎", "热", ["油味", "葱味"], "油味和葱味都可能触发。"),
  food("sys-plain-pancake", "薄饼/烙饼", "system", "conditional", ["面粉"], "烙", "温热", ["面食", "干"], "少油版本更稳妥。"),
  food("sys-rice-porridge-preserved-egg", "皮蛋瘦肉粥", "system", "conditional", ["大米", "瘦肉", "皮蛋"], "粥/煮", "温热", ["咸", "肉味", "软"], "肉需熟透；皮蛋味可能触发，先少量。"),
  food("sys-chicken-congee", "鸡肉粥", "system", "conditional", ["大米", "鸡肉"], "粥/煮", "温热", ["软", "肉味", "蛋白质"], "鸡肉必须熟透，少油。"),
  food("sys-vegetable-congee", "青菜粥", "system", "safe", ["大米", "青菜"], "粥/煮", "温热", ["清淡", "软", "蔬菜"], "清淡软食，适合少量多次。"),
  food("sys-red-bean-porridge", "红豆粥", "system", "safe", ["红豆", "大米"], "粥/煮", "温热", ["甜/清淡", "软", "豆类"], "可少糖或不加糖，避免太甜腻。"),
  food("sys-eight-treasure-porridge", "八宝粥", "system", "conditional", ["谷物", "豆类", "糖"], "粥/煮", "温热/常温", ["甜", "软", "谷物"], "市售版本可能偏甜，少量尝试。"),
  food("sys-fried-rice", "蛋炒饭/炒饭", "system", "avoid", ["米饭", "鸡蛋或肉菜", "油"], "炒", "热", ["油味", "饭"], "油烟和蛋味可能触发，默认低优先级。"),
  food("sys-tomato-egg-rice", "番茄鸡蛋盖饭", "system", "conditional", ["米饭", "番茄", "鸡蛋"], "炒/煮", "温热", ["酸", "蛋味", "饭"], "鸡蛋必须全熟；蛋味不适时避免。"),
  food("sys-chicken-rice", "鸡肉饭", "system", "conditional", ["米饭", "鸡肉"], "蒸/煮/焖", "温热", ["肉味", "饭", "蛋白质"], "鸡肉必须熟透，少油更稳。"),
  food("sys-braised-pork-rice", "卤肉饭/红烧肉饭", "system", "avoid", ["米饭", "猪肉", "酱油", "油"], "卤/炖", "热", ["肉味", "油脂", "咸"], "油脂和酱香较重，默认低优先级。"),
  food("sys-curry-rice", "咖喱饭", "system", "avoid", ["米饭", "咖喱", "肉/菜"], "炖", "热", ["香料味", "浓味"], "香料气味强，可能触发孕吐。"),
  food("sys-bibimbap", "拌饭", "system", "conditional", ["米饭", "蔬菜", "肉/蛋"], "拌", "温热/常温", ["混合味", "饭"], "注意蛋肉熟度，酱料少量。"),
  food("sys-noodle-scallion-oil", "葱油拌面", "system", "avoid", ["面条", "葱油"], "拌", "温热", ["油味", "葱味", "面"], "油味和葱味较强，默认低优先级。"),
  food("sys-sesame-noodle", "麻酱面", "system", "avoid", ["面条", "芝麻酱"], "拌", "常温", ["芝麻味", "油脂", "面"], "较黏腻、高脂，可能加重恶心。"),
  food("sys-cold-noodle", "凉面", "system", "conditional", ["面条", "酱汁"], "凉拌", "冷/常温", ["冷食", "酸/咸", "面"], "冷食可能更易入口，但酱料和卫生要注意。"),
  food("sys-beef-noodle", "牛肉面", "system", "conditional", ["面条", "牛肉", "汤"], "煮", "热", ["肉味", "汤面"], "牛肉必须熟透，汤底少油少香料。"),
  food("sys-rice-noodle-soup", "米粉汤", "system", "conditional", ["米粉", "汤"], "煮", "温热", ["软", "汤水"], "汤底清淡更适合。"),
  food("sys-river-rice-noodle", "河粉/粿条汤", "system", "conditional", ["河粉", "汤"], "煮", "温热", ["软", "汤水"], "选择清汤少油版本。"),
  food("sys-instant-noodle", "方便面", "system", "avoid", ["方便面", "调味包"], "泡/煮", "热", ["咸", "油味", "方便食品"], "盐和油较多，气味强，默认低优先级。"),
  food("sys-steamed-rice-roll", "肠粉", "system", "conditional", ["米浆", "鸡蛋/肉/虾"], "蒸", "温热", ["软", "米制品"], "馅料需熟透，酱汁少量。"),
  food("sys-steamed-bread-roll", "花卷", "system", "safe", ["面粉"], "蒸", "温热/常温", ["低气味", "面食", "碳水"], "清淡、好控制分量。"),
  food("sys-youtiao", "油条", "system", "avoid", ["面粉", "油"], "油炸", "热", ["油味", "炸物"], "油炸气味和高脂可能触发。"),
  food("sys-soy-milk-youtiao", "豆浆油条", "system", "avoid", ["豆浆", "油条"], "即食", "温热", ["豆味", "油味"], "油条高脂，豆浆需熟制；默认低优先级。"),
  food("sys-cereal", "早餐麦片", "system", "conditional", ["谷物", "糖"], "即食/冲泡", "常温/温热", ["谷物", "甜"], "注意糖分；可干吃或少量配奶。"),
  food("sys-steamed-custard-bun", "奶黄包", "system", "conditional", ["面粉", "奶黄馅"], "蒸", "温热", ["甜", "奶味", "面食"], "甜和奶味可能触发，先少量。"),
  food("sys-red-bean-bun", "豆沙包", "system", "conditional", ["面粉", "红豆沙"], "蒸", "温热", ["甜", "面食"], "偏甜，先少量。"),
  food("sys-sandwich-homemade", "自制熟食三明治", "system", "conditional", ["面包", "熟蛋/熟肉/蔬菜"], "现做", "常温", ["面包", "冷食"], "蛋肉必须熟，蔬菜洗净，现做更稳妥。"),
  food("sys-hamburger", "汉堡", "system", "conditional", ["面包", "肉饼", "蔬菜"], "煎/烤", "热", ["肉味", "油脂"], "肉饼必须全熟；油脂和酱料可能触发。"),
  food("sys-pizza", "披萨", "system", "avoid", ["面饼", "奶酪", "肉/菜"], "烤", "热", ["奶味", "油脂", "浓味"], "高脂和奶酪味可能触发，默认低优先级。"),
  food("sys-pasta-tomato", "番茄意面", "system", "conditional", ["意面", "番茄酱"], "煮/拌", "温热", ["酸", "面"], "酸味可能易入口，酱料少油。"),
  food("sys-pasta-cream", "奶油意面", "system", "avoid", ["意面", "奶油"], "煮/拌", "温热", ["奶味", "油脂"], "奶味和高脂可能触发。"),

  food("sys-steamed-fish-common", "清蒸鱼", "system", "conditional", ["鱼"], "蒸熟", "温热", ["鱼味", "蛋白质"], "选择相对低汞鱼并完全蒸熟；鱼味可能触发。"),
  food("sys-fish-soup", "鱼汤", "system", "conditional", ["鱼", "水"], "煮汤", "热", ["鱼味", "汤水"], "鱼需熟透；鱼腥味可能触发。"),
  food("sys-chicken-soup", "鸡汤", "system", "conditional", ["鸡肉", "水"], "炖", "热", ["肉味", "汤水"], "鸡肉必须熟透；油脂撇掉更稳。"),
  food("sys-pork-rib-soup", "排骨汤", "system", "avoid", ["排骨", "水"], "炖", "热", ["肉味", "油脂", "汤水"], "油脂较多，可能腻或触发恶心。"),
  food("sys-egg-drop-soup", "蛋花汤", "system", "conditional", ["鸡蛋", "水"], "煮", "热", ["蛋味", "汤水"], "鸡蛋必须完全凝固；蛋味可能触发。"),
  food("sys-tomato-egg-soup", "番茄蛋汤", "system", "conditional", ["番茄", "鸡蛋"], "煮", "热", ["酸", "蛋味", "汤水"], "鸡蛋需熟；酸味可能更易入口。"),
  food("sys-seaweed-egg-soup", "紫菜蛋花汤", "system", "conditional", ["紫菜", "鸡蛋"], "煮", "热", ["海味", "蛋味", "汤水"], "蛋需熟；海味可能触发。"),
  food("sys-miso-soup", "味噌汤", "system", "conditional", ["味噌", "豆腐", "海带"], "煮", "热", ["咸", "豆味", "汤水"], "注意咸度和海味。"),
  food("sys-hot-sour-soup", "酸辣汤", "system", "avoid", ["醋", "胡椒", "蛋/豆腐"], "煮", "热", ["酸", "辣", "汤水"], "辣味可能刺激胃，默认低优先级。"),
  food("sys-sweet-soup-tremella", "银耳羹", "system", "conditional", ["银耳", "糖"], "炖", "温热/冷", ["甜", "软"], "注意糖分，少量尝试。"),
  food("sys-green-bean-soup", "绿豆汤", "system", "conditional", ["绿豆", "水", "糖"], "煮", "冷/常温", ["甜", "豆类", "饮品"], "甜度可低一些；冷饮看个人耐受。"),

  food("sys-stir-fried-greens", "清炒青菜", "system", "conditional", ["青菜", "油"], "炒熟", "热", ["蔬菜味", "少油"], "少油、熟透更稳；油烟可能触发。"),
  food("sys-garlic-greens", "蒜蓉青菜", "system", "avoid", ["青菜", "蒜"], "炒熟", "热", ["蒜味", "蔬菜"], "蒜味较强，可能触发。"),
  food("sys-scrambled-egg-tomato", "番茄炒蛋", "system", "conditional", ["番茄", "鸡蛋"], "炒熟", "热", ["酸", "蛋味"], "鸡蛋必须全熟；少油更稳。"),
  food("sys-scrambled-egg", "炒鸡蛋", "system", "conditional", ["鸡蛋", "油"], "炒熟", "热", ["蛋味", "油味"], "蛋必须全熟；蛋味油味可能触发。"),
  food("sys-steamed-eggplant", "蒸茄子", "system", "conditional", ["茄子"], "蒸", "温热", ["软", "蔬菜"], "少油蒸制比油炒更稳。"),
  food("sys-braised-eggplant", "红烧茄子", "system", "avoid", ["茄子", "油", "酱油"], "红烧", "热", ["油味", "酱香"], "通常较油，默认低优先级。"),
  food("sys-mapo-tofu", "麻婆豆腐", "system", "avoid", ["豆腐", "辣椒", "肉末"], "炒/炖", "热", ["辣", "油味", "豆制品"], "辛辣和油味可能触发。"),
  food("sys-home-style-tofu", "家常豆腐", "system", "conditional", ["豆腐", "蔬菜"], "煎/炒/炖", "热", ["豆味", "蛋白质"], "少油版本更稳。"),
  food("sys-steamed-tofu", "清蒸豆腐", "system", "safe", ["豆腐"], "蒸", "温热", ["软", "豆味", "蛋白质"], "软、清淡，适合补蛋白。"),
  food("sys-cold-tofu", "凉拌豆腐", "system", "conditional", ["豆腐"], "凉拌", "冷/常温", ["豆味", "冷食"], "需确认豆腐新鲜、冷藏合规；冷食看个人耐受。"),
  food("sys-stir-fried-potato-shreds", "土豆丝", "system", "conditional", ["土豆", "油"], "炒熟", "热", ["酸/咸", "蔬菜"], "少油、熟透；酸辣版本可能刺激。"),
  food("sys-cabbage", "炒白菜/娃娃菜", "system", "conditional", ["白菜"], "炒/煮熟", "热", ["清淡", "蔬菜"], "熟软、少油更适合。"),
  food("sys-cauliflower", "熟花菜", "system", "conditional", ["花菜"], "炒/煮熟", "热", ["蔬菜味"], "必须熟透；气味可能触发。"),
  food("sys-lotus-root", "莲藕片", "system", "conditional", ["莲藕"], "炒/煮熟", "温热", ["脆", "蔬菜"], "熟食更稳，少油少辣。"),
  food("sys-seaweed-kelp", "海带/裙带菜", "system", "conditional", ["海带或裙带菜"], "煮/凉拌", "冷/热", ["海味", "蔬菜"], "海味可能触发；注意咸度。"),
  food("sys-pickles", "咸菜/泡菜", "system", "avoid", ["腌制蔬菜"], "腌制", "冷/常温", ["咸", "酸", "腌制"], "盐分高，腌制食品默认低优先级。"),
  food("sys-kimchi", "泡菜", "system", "avoid", ["发酵蔬菜"], "发酵/冷食", "冷", ["酸", "辣", "咸"], "辛辣和盐分较高，注意冷藏和卫生。"),

  food("sys-plain-biscuit", "原味饼干", "system", "safe", ["面粉", "糖"], "即食", "常温", ["干", "甜/淡", "碳水"], "适合少量垫胃，避免过甜。"),
  food("sys-saltine", "咸味梳打饼", "system", "safe", ["面粉", "盐"], "即食", "常温", ["干", "咸", "低气味"], "低气味、便携，适合少量多次。"),
  food("sys-bread-stick", "面包棒/苏打棒", "system", "safe", ["面粉"], "即食", "常温", ["干", "低气味"], "干爽小份，便于试探。"),
  food("sys-plain-cake", "原味蛋糕", "system", "conditional", ["面粉", "鸡蛋", "糖"], "烤", "常温", ["甜", "蛋味"], "甜和蛋味可能触发，先少量。"),
  food("sys-egg-tart", "蛋挞", "system", "avoid", ["鸡蛋", "奶", "酥皮"], "烤", "温热", ["蛋味", "奶味", "油脂"], "蛋奶味和油脂较重，默认低优先级。"),
  food("sys-chocolate", "巧克力", "system", "avoid", ["可可", "糖", "脂肪"], "即食", "常温", ["甜", "高脂"], "甜腻和高脂可能加重反酸或恶心。"),
  food("sys-plain-popcorn", "原味爆米花", "system", "conditional", ["玉米"], "爆制", "常温", ["干", "谷物"], "少油少糖版本更稳。"),
  food("sys-potato-chips", "薯片", "system", "avoid", ["土豆", "油", "盐"], "油炸/烘烤", "常温", ["咸", "油味"], "盐和油较多，默认低优先级。"),
  food("sys-jelly", "果冻", "system", "conditional", ["水", "糖", "胶体"], "即食", "冷/常温", ["甜", "软"], "可少量入口，但营养有限且注意糖分。"),
  food("sys-pudding", "布丁", "system", "conditional", ["奶", "蛋/胶体", "糖"], "熟制/冷藏", "冷", ["甜", "奶味", "软"], "需冷藏合规；奶味可能触发。"),
  food("sys-rice-pudding", "双皮奶/奶冻", "system", "avoid", ["奶", "糖"], "熟制冷藏", "冷", ["奶味", "甜"], "奶味和甜腻可能触发，注意冷藏。"),
  food("sys-tangyuan", "汤圆", "system", "conditional", ["糯米", "馅料"], "煮", "热", ["甜", "黏", "糯米"], "黏糯和甜馅可能腻，先少量。"),
  food("sys-zongzi", "粽子", "system", "avoid", ["糯米", "肉/豆沙"], "蒸/煮", "温热", ["糯米", "黏", "油脂/甜"], "糯米黏腻，肉粽油脂较高，默认低优先级。"),
  food("sys-mooncake", "月饼", "system", "avoid", ["面粉", "油", "糖", "馅料"], "烤", "常温", ["甜", "油脂"], "高糖高脂，容易腻。"),

  food("sys-cooked-ham", "充分加热的火腿/午餐肉", "system", "conditional", ["熟肉制品"], "加热至滚烫", "热", ["肉味", "加工肉"], "冷食熟肉需彻底加热至滚烫后更稳妥。"),
  food("sys-sausage", "香肠/腊肠", "system", "avoid", ["加工肉"], "煎/蒸熟", "热", ["肉味", "咸", "油脂"], "盐和油脂较高，必须熟透，默认低优先级。"),
  food("sys-bacon", "培根", "system", "avoid", ["加工肉"], "煎熟", "热", ["咸", "油脂", "烟熏"], "咸油重，必须熟透。"),
  food("sys-hot-dog", "热狗肠", "system", "conditional", ["加工肉"], "加热至滚烫", "热", ["肉味", "加工肉"], "需彻底加热至滚烫；加工肉默认低频。"),
  food("sys-duck", "全熟鸭肉", "system", "conditional", ["鸭肉"], "煮/烤/炖熟", "热", ["肉味", "油脂"], "必须全熟；脂肪和气味可能触发。"),
  food("sys-roast-duck", "烤鸭", "system", "avoid", ["鸭肉", "油脂"], "烤熟", "热", ["油脂", "肉味"], "油脂较重，默认低优先级。"),
  food("sys-lamb", "全熟羊肉", "system", "conditional", ["羊肉"], "煮/炖/烤熟", "热", ["羊肉味", "蛋白质"], "必须全熟；膻味可能触发。"),
  food("sys-lamb-hotpot", "涮羊肉/火锅肉片", "system", "conditional", ["羊肉片"], "涮熟", "热", ["肉味", "火锅"], "必须彻底涮熟；汤底少油少辣。"),

  food("sys-fried-food", "油炸食物", "system", "avoid", ["不定"], "油炸", "热", ["油味", "重油"], "油味和高脂常见触发恶心，今天不作为首选。"),
  food("sys-spicy-hotpot", "辛辣火锅/麻辣烫", "system", "avoid", ["辛辣汤底", "多种食材"], "煮", "热", ["辛辣", "油味", "气味强"], "辛辣、油和强气味容易触发恶心或反酸。"),
  food("sys-bbq", "烧烤", "system", "avoid", ["肉类或蔬菜"], "烤", "热", ["烟熏", "油味", "气味强"], "气味强且熟度不易判断，默认低优先级。"),
  food("sys-cream-cake", "奶油蛋糕", "system", "avoid", ["奶油", "糖", "面粉"], "冷藏即食", "冷", ["甜", "奶味", "油脂"], "甜腻和奶味可能触发恶心；注意冷藏。"),
  food("sys-strong-aroma", "葱姜蒜重味菜", "system", "avoid", ["葱", "姜", "蒜"], "炒/炖", "热", ["气味强", "辛香"], "强气味常见触发项，按个人反馈决定。"),
  food("sys-prepacked-sandwich", "预包装三明治/沙拉", "system", "conditional", ["面包或蔬菜", "肉/蛋/奶制品"], "冷藏即食", "冷", ["冷食", "即食"], "需冷藏并在保质期内食用；含肉蛋奶时更要谨慎。"),

  food("sys-raw-fish", "刺身/生鱼寿司", "system", "blocked", ["生鱼"], "生食", "冷", ["生食/半熟", "海鲜"], "孕期不推荐生食鱼类或生鱼寿司。"),
  food("sys-raw-shellfish", "生蚝/生贝/生腌海鲜", "system", "blocked", ["生贝类或生海鲜"], "生食/生腌", "冷", ["生食/半熟", "海鲜"], "孕期不推荐生贝类、生腌或未充分加热海鲜。"),
  food("sys-undercooked-meat", "生肉/半熟肉", "system", "blocked", ["肉类"], "生食/半熟", "不定", ["生食/半熟", "肉"], "孕期应避免生肉或未煮熟的肉。"),
  food("sys-liver", "肝脏/肝制品", "system", "blocked", ["动物肝脏"], "不定", "不定", ["高维A", "肉"], "孕期应避免肝脏和肝制品。"),
  food("sys-pate", "肉酱/肝酱/蔬菜酱", "system", "blocked", ["肉酱或蔬菜酱"], "冷藏即食", "冷", ["即食", "酱"], "孕期不建议食用各类冷藏酱类/ pâté。"),
  food("sys-game-meat", "野味/猎物肉", "system", "blocked", ["野味"], "不定", "不定", ["肉", "潜在铅风险"], "孕期应避免野味或猎物肉。"),
  food("sys-undercooked-egg", "半熟蛋/溏心蛋", "system", "blocked", ["鸡蛋"], "半熟", "温热", ["生食/半熟", "蛋"], "孕期应避免未充分加热的蛋类。"),
  food("sys-unpasteurized-dairy", "未巴氏杀菌奶制品", "system", "blocked", ["未巴氏杀菌奶"], "不定", "不定", ["奶制品"], "孕期需避免未巴氏杀菌奶制品。"),
  food("sys-mold-soft-cheese", "未彻底加热的软霉奶酪/蓝纹奶酪", "system", "blocked", ["软霉奶酪", "蓝纹奶酪"], "未彻底加热", "冷/常温", ["奶味", "即食"], "这类奶酪需彻底加热至滚烫；未加热不建议。"),
  food("sys-alcohol", "酒精饮品", "system", "blocked", ["酒精"], "不定", "不定", ["酒精"], "孕期不推荐酒精。"),
  food("sys-liquorice-tea", "甘草根茶", "system", "blocked", ["甘草根"], "冲泡", "热", ["草本", "饮品"], "孕期不建议饮用含甘草根的草本茶。"),
  food("sys-shark", "鲨鱼", "system", "blocked", ["鲨鱼"], "不定", "不定", ["海鲜", "大型海鱼", "汞风险"], "孕期应避免鲨鱼这类大型海鱼。"),
  food("sys-swordfish", "剑鱼", "system", "blocked", ["剑鱼"], "不定", "不定", ["海鲜", "大型海鱼", "汞风险"], "孕期应避免剑鱼。"),
  food("sys-marlin", "旗鱼/马林鱼", "system", "blocked", ["旗鱼", "马林鱼"], "不定", "不定", ["海鲜", "大型海鱼", "汞风险"], "孕期应避免旗鱼、马林鱼这类大型海鱼。"),
  food("sys-bigeye-tuna", "大眼金枪鱼", "system", "blocked", ["大眼金枪鱼"], "不定", "不定", ["海鲜", "大型海鱼", "汞风险"], "孕期应避免大眼金枪鱼。"),
  food("sys-tilefish", "方头鱼", "system", "blocked", ["方头鱼"], "不定", "不定", ["海鲜", "大型海鱼", "汞风险"], "孕期应避免方头鱼。"),
  food("sys-king-mackerel", "王鲭/鲭鱼王", "system", "blocked", ["王鲭", "鲭鱼王"], "不定", "不定", ["海鲜", "大型海鱼", "汞风险"], "孕期应避免王鲭、鲭鱼王。"),
  food("sys-orange-roughy", "橙鲷/橙棘鲷", "system", "blocked", ["橙鲷", "橙棘鲷"], "不定", "不定", ["海鲜", "大型海鱼", "汞风险"], "孕期应避免橙鲷、橙棘鲷。"),
  food("sys-raw-sprouts", "生芽菜", "system", "blocked", ["豆芽或其他芽菜"], "生食", "冷/常温", ["生食", "蔬菜"], "生芽菜细菌风险较高，孕期不建议生吃。")
];

function food(id, name, source, safety, ingredients, method, temperature, flavors, reason) {
  return { id, name, source, safety, ingredients, method, temperature, flavors, reason };
}

const state = loadState();
let activeAction = "ate";
let photoDataUrl = "";

function randomId(prefix) {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return `${prefix}-${window.crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

const els = {
  gestationTitle: qs("#gestationTitle"),
  openProfile: qs("#openProfile"),
  openStatus: qs("#openStatus"),
  openAddRecord: qs("#openAddRecord"),
  openFoodLibrary: qs("#openFoodLibrary"),
  currentStateText: qs("#currentStateText"),
  nauseaValue: qs("#nauseaValue"),
  hungerValue: qs("#hungerValue"),
  hydrationValue: qs("#hydrationValue"),
  alertPanel: qs("#alertPanel"),
  alertText: qs("#alertText"),
  tryNowList: qs("#tryNowList"),
  conditionalList: qs("#conditionalList"),
  avoidList: qs("#avoidList"),
  blockedTips: qs("#blockedTips"),
  historyList: qs("#historyList"),
  exportData: qs("#exportData"),
  clearLocalData: qs("#clearLocalData"),
  photoInput: qs("#photoInput"),
  photoPreview: qs("#photoPreview"),
  recordDialog: qs("#recordDialog"),
  statusDialog: qs("#statusDialog"),
  profileDialog: qs("#profileDialog"),
  foodLibraryDialog: qs("#foodLibraryDialog"),
  recordForm: qs("#recordForm"),
  statusForm: qs("#statusForm"),
  profileForm: qs("#profileForm"),
  foodForm: qs("#foodForm"),
  dialogTitle: qs("#dialogTitle"),
  foodSearch: qs("#foodSearch"),
  foodSelect: qs("#foodSelect"),
  foodSuggestions: qs("#foodSuggestions"),
  selectedFoodDetails: qs("#selectedFoodDetails"),
  addFoodFromRecord: qs("#addFoodFromRecord"),
  occurredAtInput: qs("#occurredAtInput"),
  portion: qs("#portion"),
  reaction: qs("#reaction"),
  cooldown: qs("#cooldown"),
  note: qs("#note"),
  safetyBox: qs("#safetyBox"),
  foodLibraryList: qs("#foodLibraryList"),
  foodEditorTitle: qs("#foodEditorTitle"),
  editingFoodId: qs("#editingFoodId"),
  libFoodName: qs("#libFoodName"),
  libIngredients: qs("#libIngredients"),
  libMethod: qs("#libMethod"),
  libTemperature: qs("#libTemperature"),
  libFlavors: qs("#libFlavors"),
  libSafety: qs("#libSafety"),
  libReason: qs("#libReason"),
  resetFoodEditor: qs("#resetFoodEditor"),
  nauseaInput: qs("#nauseaInput"),
  hungerInput: qs("#hungerInput"),
  hydrationInput: qs("#hydrationInput"),
  vomitCountInput: qs("#vomitCountInput"),
  hoursSinceFoodInput: qs("#hoursSinceFoodInput"),
  lmpInput: qs("#lmpInput"),
  manualWeekInput: qs("#manualWeekInput"),
  medicalNotesInput: qs("#medicalNotesInput")
};

function qs(selector) {
  return document.querySelector(selector);
}

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return JSON.parse(saved);
  return {
    profile: { lmp: "", manualWeek: "", medicalNotes: "" },
    status: { nausea: 5, hunger: 5, hydration: 3, vomitCount: 0, hoursSinceFood: 2, updatedAt: null },
    userFoods: [],
    records: []
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function allFoods() {
  return [...systemFoods, ...state.userFoods];
}

function findFood(id) {
  return allFoods().find(item => item.id === id);
}

function toLocalDateTimeValue(date = new Date()) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

function todayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function daysBetween(a, b) {
  return Math.floor((b - a) / 86400000);
}

function gestationText() {
  if (state.profile.manualWeek.trim()) return `孕 ${state.profile.manualWeek.trim()}`;
  if (!state.profile.lmp) return "孕周待设置";
  const lmp = new Date(`${state.profile.lmp}T00:00:00`);
  const days = Math.max(0, daysBetween(lmp, new Date()));
  return `孕 ${Math.floor(days / 7)} 周 ${days % 7} 天`;
}

function openRecord(action = "ate") {
  activeAction = action;
  els.dialogTitle.textContent = "添加记录";
  els.recordForm.reset();
  const mode = qs(`input[name="recordMode"][value="${action}"]`);
  if (mode) mode.checked = true;
  els.occurredAtInput.value = toLocalDateTimeValue();
  syncModeDefaults();
  els.foodSearch.value = "";
  els.foodSelect.value = "";
  renderFoodSuggestions();
  updateSelectedFoodDetails();
  openDialog(els.recordDialog);
  setTimeout(() => els.foodSearch.focus(), 80);
}

function syncModeDefaults() {
  const checkedMode = qs('input[name="recordMode"]:checked');
  activeAction = checkedMode ? checkedMode.value : "ate";
  const defaults = {
    ate: { reaction: "ok", cooldown: "0", title: "添加记录" },
    crave: { reaction: "wish", cooldown: "0", title: "想吃什么" },
    aversion: { reaction: "blocked", cooldown: "3", title: "避免什么" }
  }[activeAction];
  els.dialogTitle.textContent = defaults.title;
  els.reaction.value = defaults.reaction;
  els.cooldown.value = defaults.cooldown;
  els.portion.value = activeAction === "ate" ? "几口" : "没吃，只是想到/闻到";
  renderFoodSuggestions();
  updateSafetyBox();
}

function searchableText(item) {
  return [item.name, ...item.ingredients, item.method, item.temperature, ...item.flavors, item.reason].join(" ").toLowerCase();
}

function filteredFoods(query) {
  const text = query.trim().toLowerCase();
  const pool = allFoods().filter(item => item.safety !== "blocked" || activeAction !== "ate");
  if (!text) {
    return pool
      .filter(item => item.safety === "safe" || item.source === "user")
      .slice(0, 12);
  }
  return pool
    .map(item => {
      const haystack = searchableText(item);
      let score = 0;
      if (item.name.toLowerCase().includes(text)) score += 8;
      if (item.ingredients.some(part => part.toLowerCase().includes(text))) score += 4;
      if (item.flavors.some(part => part.toLowerCase().includes(text))) score += 3;
      if (haystack.includes(text)) score += 1;
      return { item, score };
    })
    .filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name, "zh-CN"))
    .slice(0, 16)
    .map(result => result.item);
}

function renderFoodSuggestions() {
  const foods = filteredFoods(els.foodSearch.value);
  els.foodSuggestions.innerHTML = "";
  if (!foods.length) {
    els.foodSuggestions.innerHTML = `<div class="suggestion-empty">食物库里还没有匹配项，可以先添加到食物库。</div>`;
    return;
  }
  foods.forEach(item => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = item.id === els.foodSelect.value ? "suggestion-item selected" : "suggestion-item";
    button.dataset.foodId = item.id;
    button.innerHTML = `
      <strong>${item.name}</strong>
      <span>${safetyLabel(item.safety)} · ${item.ingredients.slice(0, 3).join("、")} · ${item.flavors.slice(0, 3).join("、")}</span>
    `;
    els.foodSuggestions.appendChild(button);
  });
}

function selectFood(id) {
  const item = findFood(id);
  if (!item) return;
  els.foodSelect.value = item.id;
  els.foodSearch.value = item.name;
  renderFoodSuggestions();
  updateSelectedFoodDetails();
}

function safetyCheck(foodItem) {
  if (!foodItem) return { level: "blocked", message: "请先从食物库选择食物。" };
  if (foodItem.safety === "blocked") return { level: "blocked", message: foodItem.reason };
  if (foodItem.safety === "avoid") return { level: "caution", message: foodItem.reason };
  if (foodItem.safety === "conditional") return { level: "caution", message: foodItem.reason };
  return { level: "ok", message: "未发现硬性安全拦截；仍需确认食材新鲜、充分加热、符合医生医嘱。" };
}

function updateSelectedFoodDetails() {
  const item = findFood(els.foodSelect.value);
  if (!item) {
    els.selectedFoodDetails.innerHTML = "<p>请先选择食物。</p>";
    updateSafetyBox();
    return;
  }
  els.selectedFoodDetails.innerHTML = `
    <strong>${item.name}</strong>
    <p>食材：${item.ingredients.join("、")}</p>
    <p>做法：${item.method} · 冷热：${item.temperature}</p>
    <p>味道/气味/口感：${item.flavors.join("、")}</p>
  `;
  updateSafetyBox();
}

function updateSafetyBox() {
  const check = safetyCheck(findFood(els.foodSelect.value));
  els.safetyBox.className = `safety-box show ${check.level === "ok" ? "ok" : "warn"}`;
  els.safetyBox.textContent = check.level === "blocked" ? `安全闸门：不建议作为可尝试饮食。${check.message}` : `安全提醒：${check.message}`;
}

function scoreRecord(record) {
  const age = Math.max(0, daysBetween(new Date(record.occurredAt || record.createdAt), new Date()));
  const recency = Math.exp(-age / 5);
  const values = { soothing: 4, ok: 3, wish: 2, barely: 0.5, worse: -3, vomited: -5, blocked: -4 };
  return (values[record.reaction] || 0) * recency;
}

function foodScores() {
  const map = new Map();
  allFoods().forEach(item => {
    const base = item.safety === "safe" ? 1.6 : item.safety === "conditional" ? 0.7 : item.safety === "avoid" ? -1.8 : -99;
    map.set(item.id, { ...item, score: base, records: 0, latest: null, cooldownUntil: null, userTouched: false });
  });

  state.records.forEach(record => {
    const item = map.get(record.foodId);
    if (!item) return;
    item.score += scoreRecord(record);
    item.records += 1;
    item.latest = record;
    item.userTouched = true;
    if (record.cooldownDays > 0) {
      const until = new Date(record.createdAt);
      until.setDate(until.getDate() + record.cooldownDays);
      if (!item.cooldownUntil || until > item.cooldownUntil) item.cooldownUntil = until;
    }
  });

  return [...map.values()].map(item => {
    const recent = state.records.filter(record => record.foodId === item.id).slice(-5);
    const worsening = recent.length >= 3 && recent.slice(-2).every(record => ["barely", "worse", "vomited", "blocked"].includes(record.reaction));
    const repeated = recent.filter(record => daysBetween(new Date(record.createdAt), new Date()) <= 4).length >= 3;
    if (worsening) item.score -= 4;
    if (repeated) item.score -= 1.4;
    item.trend = worsening ? "最近耐受变差" : repeated ? "吃腻风险" : "稳定";
    return item;
  });
}

function reasonFor(item) {
  if (item.safety === "blocked") return `安全闸门：孕期不建议尝试。${item.reason}`;
  if (item.cooldownUntil && item.cooldownUntil > new Date()) return `已封存到 ${item.cooldownUntil.toLocaleDateString("zh-CN")}。${(item.latest && item.latest.note) || item.reason}`;
  if (!item.latest) return item.reason;
  const text = {
    soothing: "上次吃后舒服一点",
    ok: "上次能接受",
    wish: "你标记了想尝试",
    barely: "上次比较勉强",
    worse: "上次更恶心",
    vomited: "上次吃后吐了，会强烈降权",
    blocked: "你标记为想到/闻到就不行"
  }[item.latest.reaction];
  return `${text}，${item.trend}。${item.latest.note || item.reason}`;
}

function renderFoodItem(item, tone) {
  const div = document.createElement("div");
  div.className = `food-item ${tone}`;
  div.innerHTML = `
    <strong>${item.name}</strong>
    <p>${reasonFor(item)}</p>
    <div class="tag-row">${item.flavors.slice(0, 4).map(tag => `<span class="tag">${tag}</span>`).join("")}</div>
  `;
  div.addEventListener("click", () => openRecord("ate"));
  return div;
}

function renderLists() {
  const scores = foodScores();
  const avoid = scores
    .filter(item => (item.cooldownUntil && item.cooldownUntil > new Date()) || (item.userTouched && (item.safety === "blocked" || item.score <= -2)))
    .sort((a, b) => Number(b.userTouched) - Number(a.userTouched) || a.score - b.score)
    .slice(0, 6);
  const tryNow = scores
    .filter(item => item.safety === "safe" && item.score > 0 && !avoid.includes(item))
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);
  const conditional = scores
    .filter(item => item.safety === "conditional" || (item.score > -2 && item.score <= 1.6))
    .filter(item => !avoid.includes(item) && !tryNow.includes(item))
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  fillList(els.tryNowList, tryNow, "good", "还没有足够记录。可以从苏打饼干、白粥这类系统食物开始小口试。");
  fillList(els.conditionalList, conditional, "maybe", "暂无条件可试项。");
  fillList(els.avoidList, avoid, "avoid", "暂无明显需要避开的个人触发项。");
  renderBlockedTips();
}

function fillList(node, items, tone, emptyText) {
  node.innerHTML = "";
  if (!items.length) {
    node.innerHTML = `<div class="food-item ${tone}"><p>${emptyText}</p></div>`;
    return;
  }
  items.forEach(item => node.appendChild(renderFoodItem(item, tone)));
}

function renderBlockedTips() {
  els.blockedTips.innerHTML = "";
  systemFoods.filter(item => item.safety === "blocked").forEach(item => {
    const div = document.createElement("div");
    div.className = "tip-item";
    div.innerHTML = `<strong>${item.name}</strong><p>${item.reason}</p>`;
    els.blockedTips.appendChild(div);
  });
}

function renderFoodLibrary() {
  els.foodLibraryList.innerHTML = "";
  allFoods().forEach(item => {
    const row = document.createElement("div");
    row.className = `library-item ${item.source}`;
    row.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <p>${item.source === "system" ? "系统食物，只读" : "自定义食物"} · ${safetyLabel(item.safety)}</p>
        <p>${item.ingredients.join("、")} · ${item.method} · ${item.temperature} · ${item.flavors.join("、")}</p>
      </div>
      <div class="library-actions">
        ${item.source === "user" ? `<button type="button" data-edit="${item.id}">编辑</button><button type="button" data-delete="${item.id}">删除</button>` : ""}
      </div>
    `;
    els.foodLibraryList.appendChild(row);
  });
}

function safetyLabel(value) {
  return { safe: "通常安全", conditional: "条件可试", avoid: "容易触发", blocked: "孕期不建议" }[value] || value;
}

function resetFoodEditor() {
  els.foodEditorTitle.textContent = "添加自定义食物";
  els.editingFoodId.value = "";
  els.libFoodName.value = "";
  els.libIngredients.value = "";
  els.libMethod.value = "";
  els.libTemperature.value = "";
  els.libFlavors.value = "";
  els.libSafety.value = "conditional";
  els.libReason.value = "";
}

function editFood(id) {
  const item = state.userFoods.find(foodItem => foodItem.id === id);
  if (!item) return;
  els.foodEditorTitle.textContent = "编辑自定义食物";
  els.editingFoodId.value = item.id;
  els.libFoodName.value = item.name;
  els.libIngredients.value = item.ingredients.join("、");
  els.libMethod.value = item.method;
  els.libTemperature.value = item.temperature;
  els.libFlavors.value = item.flavors.join("、");
  els.libSafety.value = item.safety;
  els.libReason.value = item.reason;
}

function splitList(value) {
  return value.split(/[、,，]/).map(item => item.trim()).filter(Boolean);
}

function renderHistory() {
  els.historyList.innerHTML = "";
  const recent = [...state.records].reverse().slice(0, 8);
  if (!recent.length) {
    els.historyList.innerHTML = `<div class="history-item"><p>还没有记录。点“添加记录”开始。</p></div>`;
    return;
  }
  recent.forEach(record => {
    const item = findFood(record.foodId);
    const time = new Date(record.occurredAt || record.createdAt).toLocaleString("zh-CN", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" });
    const div = document.createElement("div");
    div.className = "history-item";
    div.innerHTML = `<strong>${(item && item.name) || "已删除食物"}</strong><p>${time} · ${modeLabel(record.action)} · ${record.portion} · ${reactionLabel(record.reaction)}${record.note ? ` · ${record.note}` : ""}</p>`;
    els.historyList.appendChild(div);
  });
}

function modeLabel(value) {
  return { ate: "记录饮食", crave: "想吃", aversion: "避免", photo: "拍照记录" }[value] || value;
}

function reactionLabel(value) {
  return { soothing: "舒服一点", ok: "能接受", barely: "勉强", worse: "更恶心", vomited: "吐了", blocked: "想到/闻到就不行", wish: "想尝试" }[value] || value;
}

function renderStatus() {
  els.gestationTitle.textContent = gestationText();
  const s = state.status;
  els.currentStateText.textContent = `恶心 ${s.nausea}/10，空腹 ${s.hunger}/10`;
  els.nauseaValue.textContent = s.nausea;
  els.hungerValue.textContent = s.hunger;
  els.hydrationValue.textContent = s.hydration;
  const alerts = [];
  if (s.vomitCount >= 3) alerts.push("今天呕吐次数偏多，请注意补水和观察尿量。");
  if (s.hydration >= 7) alerts.push("饮水困难较明显，如果持续无法留住水，请联系医生。");
  if (s.hoursSinceFood >= 4 && s.hunger >= 7) alerts.push("空腹时间较长，建议先尝试一口安全低气味碳水。");
  els.alertText.textContent = alerts.join(" ");
  els.alertPanel.hidden = alerts.length === 0;
}

function render() {
  renderStatus();
  renderLists();
  renderHistory();
  renderFoodLibrary();
  if (els.recordDialog.open) renderFoodSuggestions();
}

els.openAddRecord.addEventListener("click", () => openRecord("ate"));
els.openFoodLibrary.addEventListener("click", () => {
  renderFoodLibrary();
  resetFoodEditor();
  openDialog(els.foodLibraryDialog);
});

qsa('input[name="recordMode"]').forEach(input => input.addEventListener("change", syncModeDefaults));
els.foodSearch.addEventListener("input", () => {
  els.foodSelect.value = "";
  renderFoodSuggestions();
  updateSelectedFoodDetails();
});
els.foodSuggestions.addEventListener("click", event => {
  const button = event.target.closest("[data-food-id]");
  if (button) selectFood(button.dataset.foodId);
});
els.addFoodFromRecord.addEventListener("click", () => {
  closeDialog(els.recordDialog);
  renderFoodLibrary();
  resetFoodEditor();
  openDialog(els.foodLibraryDialog);
});

document.querySelectorAll("[data-close-dialog]").forEach(button => {
  button.addEventListener("click", () => {
    const dialog = qs(`#${button.dataset.closeDialog}`);
    if (dialog) closeDialog(dialog);
  });
});

els.recordForm.addEventListener("submit", event => {
  event.preventDefault();
  const item = findFood(els.foodSelect.value);
  if (!item) return;
  const safety = safetyCheck(item);
  state.records.push({
    id: randomId("record"),
    action: activeAction,
    foodId: item.id,
    foodSnapshot: item,
    portion: els.portion.value,
    reaction: els.reaction.value,
    cooldownDays: Number(els.cooldown.value),
    note: els.note.value.trim(),
    safetyLevel: safety.level,
    safetyMessage: safety.message,
    photo: photoDataUrl,
    occurredAt: els.occurredAtInput.value ? new Date(els.occurredAtInput.value).toISOString() : new Date().toISOString(),
    createdAt: new Date().toISOString()
  });
  photoDataUrl = "";
  els.photoPreview.hidden = true;
  saveState();
  closeDialog(els.recordDialog);
  render();
});

els.foodForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = els.libFoodName.value.trim();
  if (!name) return;
  const item = food(
    els.editingFoodId.value || randomId("user"),
    name,
    "user",
    els.libSafety.value,
    splitList(els.libIngredients.value),
    els.libMethod.value.trim() || "不确定",
    els.libTemperature.value.trim() || "不确定",
    splitList(els.libFlavors.value),
    els.libReason.value.trim() || "来自自定义食物库。"
  );
  const index = state.userFoods.findIndex(foodItem => foodItem.id === item.id);
  if (index >= 0) state.userFoods[index] = item;
  else state.userFoods.push(item);
  saveState();
  resetFoodEditor();
  render();
});

els.foodLibraryList.addEventListener("click", event => {
  const editId = event.target.dataset.edit;
  const deleteId = event.target.dataset.delete;
  if (editId) editFood(editId);
  if (deleteId && confirm("删除这个自定义食物吗？历史记录会保留当时的快照。")) {
    state.userFoods = state.userFoods.filter(item => item.id !== deleteId);
    saveState();
    render();
  }
});

els.resetFoodEditor.addEventListener("click", resetFoodEditor);

els.openStatus.addEventListener("click", () => {
  const s = state.status;
  els.nauseaInput.value = s.nausea;
  els.hungerInput.value = s.hunger;
  els.hydrationInput.value = s.hydration;
  els.vomitCountInput.value = s.vomitCount;
  els.hoursSinceFoodInput.value = s.hoursSinceFood;
  syncRangeOutputs();
  openDialog(els.statusDialog);
});

function syncRangeOutputs() {
  qs("#nauseaOut").value = els.nauseaInput.value;
  qs("#hungerOut").value = els.hungerInput.value;
  qs("#hydrationOut").value = els.hydrationInput.value;
}

[els.nauseaInput, els.hungerInput, els.hydrationInput].forEach(input => input.addEventListener("input", syncRangeOutputs));

els.statusForm.addEventListener("submit", event => {
  event.preventDefault();
  state.status = {
    nausea: Number(els.nauseaInput.value),
    hunger: Number(els.hungerInput.value),
    hydration: Number(els.hydrationInput.value),
    vomitCount: Number(els.vomitCountInput.value),
    hoursSinceFood: Number(els.hoursSinceFoodInput.value),
    updatedAt: new Date().toISOString()
  };
  saveState();
  closeDialog(els.statusDialog);
  render();
});

els.openProfile.addEventListener("click", () => {
  els.lmpInput.value = state.profile.lmp;
  els.manualWeekInput.value = state.profile.manualWeek;
  els.medicalNotesInput.value = state.profile.medicalNotes;
  openDialog(els.profileDialog);
});

els.profileForm.addEventListener("submit", event => {
  event.preventDefault();
  state.profile = {
    lmp: els.lmpInput.value,
    manualWeek: els.manualWeekInput.value.trim(),
    medicalNotes: els.medicalNotesInput.value.trim()
  };
  saveState();
  closeDialog(els.profileDialog);
  render();
});

els.photoInput.addEventListener("change", event => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    photoDataUrl = reader.result;
    els.photoPreview.src = photoDataUrl;
    els.photoPreview.hidden = false;
    openRecord("photo");
  };
  reader.readAsDataURL(file);
});

els.exportData.addEventListener("click", async () => {
  const text = JSON.stringify(state, null, 2);
  try {
    await navigator.clipboard.writeText(text);
    els.exportData.textContent = "已复制";
    setTimeout(() => (els.exportData.textContent = "导出"), 1400);
  } catch {
    const blob = new Blob([text], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `孕吐饮食记录-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }
});

els.clearLocalData.addEventListener("click", () => {
  if (!confirm("确定清空本机记录吗？这个操作不会影响已导出的备份。")) return;
  localStorage.removeItem(STORAGE_KEY);
  Object.assign(state, loadState());
  photoDataUrl = "";
  els.photoPreview.hidden = true;
  closeDialog(els.profileDialog);
  render();
});

function qsa(selector) {
  return [...document.querySelectorAll(selector)];
}

function openDialog(dialog) {
  if (!dialog) return;
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
    document.body.classList.add("modal-open");
  }
}

function closeDialog(dialog) {
  if (!dialog) return;
  if (typeof dialog.close === "function") {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
    document.body.classList.remove("modal-open");
  }
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

render();
