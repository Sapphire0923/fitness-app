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

/* ---------- 外卖助手 ---------- */
var TAKEOUT = {
  "薄肌": {
    train:"今天有训练：主食吃够一拳头，练完那顿加个鸡蛋或牛奶。",
    rest:"今天休息：主食减半，多一份青菜，蛋白质别少。",
    picks:[
      { n:"黄焖鸡米饭", h:"鸡腿去皮，加一份青菜或豆腐，米饭吃一半到一拳头，汤汁别拌饭" },
      { n:"麻辣烫", h:"清汤或番茄汤底，多选绿叶菜、豆腐、鸡蛋、瘦肉片；丸子蟹棒油条少点，麻酱少放" },
      { n:"沙县小吃", h:"鸡腿饭 + 卤蛋 + 烫青菜，鸡皮去掉，米饭吃一半" },
      { n:"兰州牛肉拉面", h:"牛肉面 + 卤蛋 + 一份小菜，汤少喝" },
      { n:"轻食沙拉", h:"选鸡胸或牛肉，主食选糙米/红薯，酱汁选油醋汁并只放一半" },
      { n:"饺子", h:"猪肉白菜或韭菜鸡蛋 12–15 个 + 一份烫青菜，别配甜饮料" },
      { n:"烤肉拌饭", h:"选瘦肉，酱少放，米饭减半，加一份青菜" },
      { n:"汉堡快餐", h:"板烧鸡腿堡 + 玉米杯 + 无糖饮料，别点炸鸡和薯条" }
    ],
    avoid:["炸鸡、薯条等油炸食品","糖醋、蜜汁、红烧、干锅、麻辣香锅（油和糖都重）","丸子、蟹棒、午餐肉等加工肉","奶茶、甜品、含糖饮料"]
  },
  "减脂": {
    train:"今天有训练：练完那顿可以留一拳头主食，别省掉蛋白质。",
    rest:"今天休息：主食减半，先吃菜和肉再吃主食。",
    picks:[
      { n:"轻食沙拉", h:"鸡胸或牛肉双份蔬菜，油醋汁只放一半，主食选糙米/红薯" },
      { n:"麻辣烫", h:"清汤底，多点绿叶菜、豆腐、鸡蛋、瘦肉，不点面或只点半份，不加麻酱" },
      { n:"沙县小吃", h:"鸡腿饭去皮，米饭半份，加烫青菜和卤蛋" },
      { n:"兰州牛肉拉面", h:"面半份加青菜，牛肉片 + 卤蛋，少喝汤" },
      { n:"蒸饺 / 馄饨", h:"10–12 个 + 一份烫青菜，蘸醋别蘸辣油" },
      { n:"便利店组合", h:"关东煮（萝卜、豆腐、鸡蛋）+ 无糖酸奶或牛奶" }
    ],
    avoid:["炸鸡、汉堡、薯条","糖醋、红烧、干锅、麻辣香锅","奶茶、甜品、含糖饮料","夜宵烧烤"]
  },
  "增肌": {
    train:"今天有训练：主食吃够，练后 30–60 分钟补一份牛奶/酸奶 + 香蕉或鸡蛋。",
    rest:"今天休息：肉和主食都别省，每餐一掌心半蛋白。",
    picks:[
      { n:"黄焖鸡米饭", h:"加一份鸡肉或卤蛋，米饭一拳头半，加一份青菜" },
      { n:"鸡腿饭", h:"鸡腿 + 卤蛋 + 青菜，米饭一拳头半" },
      { n:"牛肉面", h:"面全部 + 卤蛋 + 牛肉，加一份青菜" },
      { n:"烤肉拌饭", h:"选瘦肉多给点，酱少放，正常米饭，加青菜" },
      { n:"轻食", h:"双份鸡胸或牛肉 + 糙米/红薯，别只吃菜" },
      { n:"饺子", h:"15 个 + 烫青菜 + 卤蛋" }
    ],
    avoid:["只吃面或只吃菜、蛋白质不够","油炸和含糖饮料占肚子","训练后什么都不吃"]
  },
  "增强体能": {
    train:"今天有训练：碳水要吃够，训练前那顿别空腹。",
    rest:"今天休息：正常吃，多一份蔬菜，少油炸。",
    picks:[
      { n:"番茄鸡蛋盖饭", h:"少油，饭一拳头，加一份青菜" },
      { n:"牛肉粉 / 面", h:"加青菜和卤蛋，汤少喝" },
      { n:"鸡腿饭", h:"鸡腿去皮 + 卤蛋 + 青菜" },
      { n:"饺子 / 馄饨", h:"12–15 个 + 青菜" },
      { n:"三明治 / 卷饼", h:"鸡肉或鸡蛋馅 + 牛奶" },
      { n:"黄焖鸡米饭", h:"去皮少汁 + 正常米饭 + 青菜" }
    ],
    avoid:["油炸重辣吃太撑","空腹训练","含糖饮料当水喝"]
  }
};

var TAKE_LOC_KEY = "fitness_loc_v1";
var takeoutStart = 0;
var locState = { busy:false, lat:null, lon:null, acc:null, ts:0, err:"" };
try {
  var _ls = JSON.parse(localStorage.getItem(TAKE_LOC_KEY) || "null");
  if(_ls && _ls.lat != null && _ls.lon != null && Date.now() - _ls.ts < 30*60*1000){
    locState = { busy:false, lat:_ls.lat, lon:_ls.lon, acc:_ls.acc || 0, ts:_ls.ts, err:"" };
  }
} catch(e){}

function wgs84ToGcj02(lat, lon){
  var a = 6378245.0, ee = 0.00669342162296594323;
  if(lon < 72.004 || lon > 137.8347 || lat < 0.8293 || lat > 55.8271) return [lat, lon];
  function tLat(x, y){
    var r = -100 + 2*x + 3*y + 0.2*y*y + 0.1*x*y + 0.2*Math.sqrt(Math.abs(x));
    r += (20*Math.sin(6*x*Math.PI) + 20*Math.sin(2*x*Math.PI)) * 2 / 3;
    r += (20*Math.sin(y*Math.PI) + 40*Math.sin(y/3*Math.PI)) * 2 / 3;
    r += (160*Math.sin(y/12*Math.PI) + 320*Math.sin(y*Math.PI/30)) * 2 / 3;
    return r;
  }
  function tLon(x, y){
    var r = 300 + x + 2*y + 0.1*x*x + 0.1*x*y + 0.1*Math.sqrt(Math.abs(x));
    r += (20*Math.sin(6*x*Math.PI) + 20*Math.sin(2*x*Math.PI)) * 2 / 3;
    r += (20*Math.sin(x*Math.PI) + 40*Math.sin(x/3*Math.PI)) * 2 / 3;
    r += (150*Math.sin(x/12*Math.PI) + 300*Math.sin(x/30*Math.PI)) * 2 / 3;
    return r;
  }
  var dLat = tLat(lon - 105, lat - 35);
  var dLon = tLon(lon - 105, lat - 35);
  var radLat = lat / 180 * Math.PI;
  var magic = Math.sin(radLat);
  magic = 1 - ee * magic * magic;
  var sqrtMagic = Math.sqrt(magic);
  dLat = (dLat * 180) / ((a * (1 - ee)) / (magic * sqrtMagic) * Math.PI);
  dLon = (dLon * 180) / (a / sqrtMagic * Math.cos(radLat) * Math.PI);
  return [lat + dLat, lon + dLon];
}

function locAreaHtml(){
  var h = '';
  if(locState.busy){
    h += '<div class="muted small">正在获取定位…第一次会弹权限，点「允许」。</div>';
  } else if(locState.lat != null){
    var tm = new Date(locState.ts);
    var hh = ("0" + tm.getHours()).slice(-2), mm = ("0" + tm.getMinutes()).slice(-2);
    h += '<div class="muted small">已定位（' + hh + ':' + mm + '），可以在高德地图里看附近餐饮：</div>';
    h += '<button type="button" class="ghost" style="margin-top:8px;" onclick="openNearbyFood()">在地图里看附近外卖</button>';
    h += '<div style="display:flex; gap:8px; margin-top:8px;">'
      + '<button type="button" class="small ghost" style="flex:1;" onclick="askLocation(true)">重新定位</button>'
      + '<button type="button" class="small ghost" style="flex:1;" onclick="openTakeoutApp(\'meituan\')">美团外卖</button>'
      + '<button type="button" class="small ghost" style="flex:1;" onclick="openTakeoutApp(\'eleme\')">饿了么</button></div>';
  } else {
    if(locState.err) h += '<div class="muted small" style="color:var(--bad);">' + esc(locState.err) + '</div>';
    h += '<button type="button" class="ghost" onclick="askLocation(true)">定位，找附近外卖</button>';
  }
  return h;
}

function takeoutHtml(){
  var p = state.profile || {};
  var goal = TAKEOUT[p.goal] ? p.goal : "薄肌";
  var t = TAKEOUT[goal];
  var latest = p.weight0 || "";
  var ws = (state.logs || []).filter(function(l){ return l.weight; }).sort(function(a,b){ return a.date.localeCompare(b.date); });
  if(ws.length) latest = ws[ws.length-1].weight;
  var w = parseFloat(latest || 0);
  var trainToday = false;
  try { var day = weekPlan()[dowIdx(new Date())]; trainToday = !day.rest; } catch(e){}
  var html = '<div class="card"><h2>外卖怎么点</h2>';
  if(w > 0){
    var perKg = { "减脂":28, "增肌":35, "薄肌":31, "增强体能":33 }[goal] || 31;
    var cal = Math.round(w * perKg / 10) * 10;
    var proPerKg = { "减脂":1.6, "增肌":1.8, "薄肌":1.7, "增强体能":1.4 }[goal] || 1.6;
    var pro = Math.round(w * proPerKg);
    html += '<div class="goal-row"><span class="muted">一顿外卖大概</span><strong>' + Math.round(cal*0.35/10)*10 + ' 千卡 · 蛋白质 ' + Math.round(pro*0.35) + ' 克</strong></div>';
    html += '<div class="muted small" style="margin:6px 0 8px;">每日约 ' + cal + ' 千卡 / 蛋白 ' + pro + ' 克，按目标「' + esc(goal) + '」算的。</div>';
  } else {
    html += '<div class="muted small" style="margin-bottom:8px;">先在「计划」页填体重，这里就能按你的目标算出每顿大概吃多少。</div>';
  }
  html += '<div class="rest-box" style="margin-bottom:10px;"><strong>' + (trainToday ? '今天有训练' : '今天休息') + '</strong><div class="muted small">' + esc(trainToday ? t.train : t.rest) + '</div></div>';
  var picks = t.picks;
  var start = takeoutStart % picks.length;
  html += '<div class="muted small" style="margin-bottom:4px;">推荐这么点：</div>';
  for(var i=0;i<Math.min(3, picks.length);i++){
    var pk = picks[(start + i) % picks.length];
    html += '<div class="takeout-pick"><div class="takeout-name">' + esc(pk.n) + '</div><div class="meal-m">' + esc(pk.h) + '</div></div>';
  }
  html += '<div class="muted small" style="margin-top:10px;">少点或换掉</div><ul class="diet-tips">';
  t.avoid.forEach(function(a){ html += '<li>' + esc(a) + '</li>'; });
  html += '</ul>';
  html += '<div id="locArea" style="margin-top:12px;">' + locAreaHtml() + '</div>';
  html += '<div class="takeout-btns"><button type="button" class="ghost" onclick="takeoutShuffle()">换一批搭配</button><button type="button" class="ghost" onclick="askAiTakeout()">让 AI 帮我挑</button></div>';
  html += '<div class="muted small" style="margin-top:8px;">定位只用来在地图里搜附近餐饮，不会上传到别的地方。美团/饿了么没有公开的附近外卖接口，App 里不能直接列出它们的商家。</div>';
  html += '</div>';
  return html;
}

function takeoutShuffle(){ takeoutStart += 3; renderDiet(); }

function askLocation(force){
  if(locState.busy) return;
  if(!force && locState.lat != null && Date.now() - locState.ts < 30*60*1000){ renderDiet(); return; }
  if(window.Android && typeof window.Android.requestLocation === "function"){
    locState.busy = true; locState.err = "";
    renderDiet();
    window.Android.requestLocation();
  } else {
    locState.err = "定位需要在 App 里用（电脑上预览不支持）";
    renderDiet();
  }
}

window.__locationCallback = function(r){
  locState.busy = false;
  if(r && r.ok && typeof r.lat === "number" && typeof r.lon === "number"){
    locState.lat = r.lat; locState.lon = r.lon; locState.acc = r.acc || 0; locState.ts = Date.now(); locState.err = "";
    try{ localStorage.setItem(TAKE_LOC_KEY, JSON.stringify({ lat:locState.lat, lon:locState.lon, acc:locState.acc, ts:locState.ts })); }catch(e){}
  } else {
    locState.err = (r && r.error) ? r.error : "定位失败";
  }
  renderDiet();
};

function openExternalUrl(url){
  if(window.Android && typeof window.Android.openExternal === "function") window.Android.openExternal(url);
  else window.open(url, "_blank");
}

function openNearbyFood(){
  if(locState.lat == null){ askLocation(true); return; }
  var g = wgs84ToGcj02(locState.lat, locState.lon);
  var url = "https://uri.amap.com/search?keyword=" + encodeURIComponent("美食")
    + "&center=" + g[1].toFixed(5) + "," + g[0].toFixed(5)
    + "&radius=2000&callnative=1&src=fitness";
  openExternalUrl(url);
}

function openTakeoutApp(w){
  var url = w === "meituan" ? "https://h5.waimai.meituan.com/waimai/mindex/home" : "https://h5.ele.me/";
  openExternalUrl(url);
}

function askAiTakeout(){
  var p = state.profile || {};
  var goal = p.goal || "薄肌";
  var latest = p.weight0 || "";
  var ws = (state.logs || []).filter(function(l){ return l.weight; }).sort(function(a,b){ return a.date.localeCompare(b.date); });
  if(ws.length) latest = ws[ws.length-1].weight;
  var todayText = "今天休息";
  try{ var day = weekPlan()[dowIdx(new Date())]; if(!day.rest) todayText = "今天练" + day.title; }catch(e){}
  go("ai");
  var input = $("aiInput");
  if(input){
    input.value = "我今晚要点外卖，附近有：______（把店名或菜品填在这里）。目标是" + goal + "，体重" + (latest || "未知") + "kg，" + todayText + "。帮我挑一份合适的，并告诉我下单时怎么备注（少油/少酱/饭减半/加青菜等）。";
    input.focus();
  }
}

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

  html += takeoutHtml();

  html += '<div class="card"><h2>拿不准就问 AI</h2><div class="muted small">在「问 AI」页问它：“食堂今天只有红烧肉和炒青菜，怎么吃？”它会按你的目标给你搭。</div></div>';
  return html;
}

function renderDiet(){
  var el = $("dietBox");
  if(!el) return;
  el.innerHTML = dietHtml();
}
