/* 饮食推荐：按目标给三餐搭配、份量手势、外卖/食堂怎么选。
   依赖 index.html 的 $ / esc / state / currentProfile。 */

var DIET = {
  "减脂": {
    kcalNote:"每天比维持体重少 300 千卡左右（不用精确算，把油炸、饮料、夜宵停掉就差不多了）",
    proteinNote:"蛋白质 1.6 克/公斤体重",
    meals:[
      { t:"早餐", m:"1 个鸡蛋 + 1 杯无糖豆浆/牛奶 + 1 个拳头主食（玉米/燕麦/馒头）", note:"别只喝稀饭，上午会饿得很快" },
      { t:"午餐", m:"1 掌心瘦肉/鱼/豆腐 + 1 拳头米饭 + 2 拳头蔬菜", note:"先吃菜和肉，最后吃主食，饱得更久" },
      { t:"晚餐", m:"1 掌心鱼/虾/豆腐 + 半拳头主食 + 2 拳头蔬菜", note:"睡前 3 小时吃完，不吃夜宵" },
      { t:"加餐", m:"1 个苹果 或 1 杯无糖酸奶", note:"真饿了再吃，不饿不用加" }
    ],
    tips:[
      "饮料：可乐/奶茶换成白水、无糖茶、黑咖啡；一杯奶茶顶一顿饭的热量。",
      "食堂：菜过一下水去油；炸鸡把皮去掉；不喝汤底。",
      "外卖：选蒸、煮、炖、烤，避开“干锅/红烧/油炸/盖浇饭”。"
    ]
  },
  "增肌": {
    kcalNote:"每天比维持体重多 200–300 千卡（多吃一点，别硬撑到难受）",
    proteinNote:"蛋白质 1.8 克/公斤体重",
    meals:[
      { t:"早餐", m:"2 个鸡蛋 + 1 杯牛奶 + 1 个拳头主食（燕麦/包子/面包）", note:"能加 1 根香蕉更好" },
      { t:"午餐", m:"1 掌心半肉/鱼 + 1 拳头半米饭 + 1 拳头蔬菜", note:"主食多一点，肉要够，不然练了不长" },
      { t:"晚餐", m:"1 掌心肉/豆腐 + 1 拳头米饭 + 2 拳头蔬菜", note:"训练后那顿可以加一点主食" },
      { t:"加餐", m:"练后 30–60 分钟内：1 杯牛奶/酸奶 + 1 根香蕉 或 1 个鸡蛋", note:"练完这一口最值钱" }
    ],
    tips:[
      "每餐都要有一掌心蛋白质：鸡蛋、鸡胸、鱼、牛肉、豆腐、牛奶都行。",
      "主食别省：米饭、面、馒头、红薯，训练日吃够。",
      "外卖：加一份鸡腿/鸡蛋/豆腐，别只吃面或盖饭。"
    ]
  },
  "薄肌": {
    kcalNote:"吃到维持体重的量就行（别节食），少糖少油",
    proteinNote:"蛋白质 1.6–1.8 克/公斤体重",
    meals:[
      { t:"早餐", m:"1 个鸡蛋 + 1 杯牛奶/豆浆 + 1 个拳头主食", note:"早餐吃了，练的时候不容易头晕" },
      { t:"午餐", m:"1 掌心肉/鱼/豆制品 + 1 拳头米饭 + 2 拳头蔬菜", note:"一半盘子是菜" },
      { t:"晚餐", m:"1 掌心鱼/虾/豆腐 + 半到 1 拳头主食 + 2 拳头蔬菜", note:"晚饭别太晚，8 点前吃完" },
      { t:"加餐", m:"1 杯酸奶 或 1 个鸡蛋", note:"训练后补一下" }
    ],
    tips:[
      "每一餐都用同一个盘子：一半蔬菜、四分之一蛋白、四分之一主食。",
      "每天快走或慢跑 20–30 分钟（休息日也走），每坐 1 小时起来活动 2 分钟。",
      "饮料换成白水/无糖茶；零食换成水果、坚果一小把。",
      "食堂打菜：一荤两素，荤选不油炸的。"
    ]
  },
  "增强体能": {
    kcalNote:"吃到不饿不撑，训练日别空腹练",
    proteinNote:"蛋白质 1.4 克/公斤体重",
    meals:[
      { t:"早餐", m:"1 个鸡蛋 + 1 杯牛奶 + 1 个拳头主食（燕麦/全麦面包）", note:"碳水够，上午才有劲" },
      { t:"午餐", m:"1 掌心肉/鱼 + 1 拳头米饭 + 2 拳头蔬菜", note:"训练前那顿别吃太撑" },
      { t:"晚餐", m:"1 掌心蛋白 + 1 拳头主食 + 2 拳头蔬菜", note:"训练后那顿把主食吃够" },
      { t:"加餐", m:"训练前 1 小时：1 根香蕉 或 1 片面包", note:"给训练供能，不容易练到一半没劲" }
    ],
    tips:[
      "训练日碳水要吃够：米饭、面、燕麦、红薯。",
      "睡够 6.5 小时以上，恢复跟上才练得动。",
      "喝水：每公斤体重 35 毫升，70 公斤约 2450 毫升，分多次喝。"
    ]
  }
};

function dietHtml(){
  var p = state.profile || {};
  var goal = DIET[p.goal] ? p.goal : "薄肌";
  var d = DIET[goal];
  var latest = p.weight0 || "";
  var ws = (state.logs || []).filter(function(l){ return l.weight; }).sort(function(a,b){ return a.date.localeCompare(b.date); });
  if(ws.length) latest = ws[ws.length-1].weight;
  var w = parseFloat(latest || 0);
  var html = '';
  html += '<div class="card"><h2>每天的目标</h2><div class="diet-targets">';
  if(w > 0){
    var perKg = { "减脂":28, "增肌":35, "薄肌":31, "增强体能":33 }[goal] || 31;
    var cal = Math.round(w * perKg / 10) * 10;
    var proPerKg = { "减脂":1.6, "增肌":1.8, "薄肌":1.7, "增强体能":1.4 }[goal] || 1.6;
    var pro = Math.round(w * proPerKg);
    var water = Math.round(w * 35);
    html += '<div class="goal-row"><span class="muted">每日热量（估算）</span><strong>' + cal + ' 千卡</strong></div>'
      + '<div class="goal-row"><span class="muted">蛋白质</span><strong>' + pro + ' 克</strong></div>'
      + '<div class="goal-row"><span class="muted">喝水</span><strong>约 ' + water + ' 毫升</strong></div>';
  } else {
    html += '<div class="muted small">先在「计划」页填上体重，这里就能算出你的热量和蛋白质目标。</div>';
  }
  html += '</div><div class="muted small" style="margin-top:8px;">目标：' + esc(goal) + ' · ' + esc(d.kcalNote) + ' · ' + esc(d.proteinNote) + '</div></div>';

  html += '<div class="card"><h2>一日三餐怎么吃</h2>';
  d.meals.forEach(function(m){
    html += '<div class="meal"><div class="meal-head"><span class="meal-t">' + esc(m.t) + '</span></div>'
      + '<div class="meal-m">' + esc(m.m) + '</div>'
      + (m.note ? '<div class="muted small">' + esc(m.note) + '</div>' : '') + '</div>';
  });
  html += '<div class="muted small" style="margin-top:10px;">份量用手量：蛋白质 = 你的一个掌心；主食 = 一个拳头；蔬菜 = 两个拳头；油 = 一个拇指。</div></div>';

  html += '<div class="card"><h2>吃的时候注意这几点</h2><ul class="diet-tips">';
  d.tips.forEach(function(t){ html += '<li>' + esc(t) + '</li>'; });
  html += '</ul></div>';

  html += '<div class="card"><h2>拿不准就问 AI</h2><div class="muted small">在「问 AI」页问它：“食堂今天只有红烧肉和炒青菜，怎么吃？”它会按你的目标给你搭。</div></div>';
  return html;
}

function renderDiet(){
  var el = $("dietBox");
  if(!el) return;
  el.innerHTML = dietHtml();
}
