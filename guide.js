/* 新手教学：动作图解 + 分步说明 + 常见错误 + 简化版。
   依赖 index.html 里的全局函数 esc / toast 与 GUIDE 数据。 */

var GUIDE_READ_KEY = "fitness_guide_read_v1";

/* 动作 → 实拍示范图 id（assets/guide-img/<id>_0.jpg / _1.jpg 两帧，来自公有领域 free-exercise-db）。
   没有对应实拍图的动作回退到 SVG 小人动画。 */
var GUIDE_IMG = {
  "标准俯卧撑": "Pushups",
  "跪姿俯卧撑": "Pushups",
  "俯卧撑": "Pushups",
  "上斜俯卧撑": "Incline_Push-Up",
  "靠墙俯卧撑": "Incline_Push-Up",
  "哑铃地板卧推": "Dumbbell_Floor_Press",
  "弹力带俯卧撑（弹力带绕背）": "Pushups",
  "徒手深蹲": "Bodyweight_Squat",
  "相扑深蹲": "Bodyweight_Squat",
  "椅子坐站": "Sit_Squats",
  "箭步蹲": "Bodyweight_Walking_Lunge",
  "保加利亚分腿蹲": "Split_Squat_with_Dumbbells",
  "臀桥": "Butt_Lift_Bridge",
  "单腿臀桥": "Single_Leg_Glute_Bridge",
  "负重臀桥（哑铃放髋部）": "Barbell_Glute_Bridge",
  "单腿负重臀桥（轻哑铃）": "Single_Leg_Glute_Bridge",
  "侧平板支撑": "Side_Bridge",
  "超人式": "Superman",
  "俯身超人式": "Superman",
  "桌下反向划船": "Inverted_Row",
  "单臂哑铃划船": "One-Arm_Dumbbell_Row",
  "反手引体向上（做不了就做 20 秒悬垂）": "Chin-Up",
  "反手引体向上（做不了就悬垂）": "Chin-Up",
  "弹力带深蹲（脚踩带子）": "Squats_-_With_Bands",
  "哑铃高脚杯深蹲": "Goblet_Squat",
  "哑铃深蹲": "Dumbbell_Squat",
  "哑铃相扑深蹲": "Plie_Dumbbell_Squat",
  "弹力带相扑深蹲": "Squats_-_With_Bands",
  "哑铃分腿蹲": "Split_Squat_with_Dumbbells",
  "弹力带分腿蹲": "Split_Squat_with_Dumbbells",
  "手持哑铃箭步蹲": "Dumbbell_Lunges",
  "弹力带箭步蹲": "Bodyweight_Walking_Lunge",
  "深蹲跳": "Freehand_Jump_Squat",
  "登山跑": "Mountain_Climbers",
  "死虫式": "Dead_Bug",
  "俄罗斯转体": "Russian_Twist",
  "负重俄罗斯转体": "Russian_Twist",
  "平板支撑": "Plank",
  "平板支撑交替摸肩": "Plank",
  "开合跳": "Star_Jump",
  "侧向滑步": "Carioca_Quick_Step",
  "椅子臂屈伸": "Bench_Dips",
  "哑铃过顶臂屈伸": "Seated_Triceps_Press",
  "弹力带下压": "Triceps_Pushdown",
  "哑铃肩上推举": "Dumbbell_Shoulder_Press",
  "弹力带推举": "Shoulder_Press_-_With_Bands"
};

function guideReadSet(){
  try{
    var a = JSON.parse(localStorage.getItem(GUIDE_READ_KEY) || "[]");
    return Array.isArray(a) ? a : [];
  }catch(e){ return []; }
}
function guideMarkRead(name){
  var a = guideReadSet();
  if(a.indexOf(name) >= 0) return;
  a.push(name);
  try{ localStorage.setItem(GUIDE_READ_KEY, JSON.stringify(a)); }catch(e){}
}

/* ---------- 动作小人动画（SMIL，WebView 原生支持） ---------- */
function animSvg(type){
  var dur = "2.2s";
  var common = '<rect x="14" y="106" width="172" height="4" rx="2" fill="#dbe3ee"/>';
  var svgOpen = '<svg class="exanim" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="动作示意">';
  var svgClose = '</svg>';
  var s;
  if(type === "pushup"){
    s = common
      + '<g><animateTransform attributeName="transform" type="translate" values="0 0;0 14;0 0" dur="' + dur + '" repeatCount="indefinite"/>'
      + '<circle cx="156" cy="58" r="11" fill="#1d6fe0"/>'
      + '<rect x="58" y="62" width="92" height="14" rx="7" fill="#1d6fe0"/>'
      + '<rect x="56" y="70" width="9" height="30" rx="4.5" fill="#5f9bf0"/>'
      + '<rect x="150" y="70" width="9" height="26" rx="4.5" fill="#5f9bf0"/></g>';
  } else if(type === "press"){
    s = common
      + '<g><circle cx="100" cy="40" r="11" fill="#1d6fe0"/><rect x="92" y="50" width="16" height="34" rx="8" fill="#1d6fe0"/>'
      + '<rect x="86" y="84" width="10" height="22" rx="5" fill="#5f9bf0"/><rect x="104" y="84" width="10" height="22" rx="5" fill="#5f9bf0"/></g>'
      + '<g><animateTransform attributeName="transform" type="translate" values="0 8;0 -12;0 8" dur="' + dur + '" repeatCount="indefinite"/>'
      + '<rect x="80" y="26" width="10" height="32" rx="5" fill="#93b8f0"/><rect x="110" y="26" width="10" height="32" rx="5" fill="#93b8f0"/>'
      + '<rect x="74" y="20" width="22" height="8" rx="4" fill="#5f9bf0"/><rect x="104" y="20" width="22" height="8" rx="4" fill="#5f9bf0"/></g>';
  } else if(type === "squat" || type === "sit_stand" || type === "jump"){
    s = common
      + '<g><path d="M100 70 L88 106 L88 106" stroke="#5f9bf0" stroke-width="9" fill="none" stroke-linecap="round">'
      + '<animate attributeName="d" values="M100 70 L88 106 L88 106;M100 90 L78 94 L88 106;M100 70 L88 106 L88 106" dur="' + dur + '" repeatCount="indefinite"/></path>'
      + '<path d="M100 70 L112 106 L112 106" stroke="#5f9bf0" stroke-width="9" fill="none" stroke-linecap="round">'
      + '<animate attributeName="d" values="M100 70 L112 106 L112 106;M100 90 L122 94 L112 106;M100 70 L112 106 L112 106" dur="' + dur + '" repeatCount="indefinite"/></path>'
      + '<g><animateTransform attributeName="transform" type="translate" values="0 0;0 20;0 0" dur="' + dur + '" repeatCount="indefinite"/>'
      + '<circle cx="100" cy="34" r="11" fill="#1d6fe0"/><rect x="92" y="44" width="16" height="28" rx="8" fill="#1d6fe0"/>'
      + '<rect x="56" y="50" width="34" height="8" rx="4" fill="#93b8f0"/><rect x="110" y="50" width="34" height="8" rx="4" fill="#93b8f0"/></g></g>';
  } else if(type === "wall_sit"){
    s = '<rect x="20" y="6" width="8" height="100" rx="4" fill="#9db4d0"/>' + common
      + '<g><circle cx="82" cy="44" r="11" fill="#1d6fe0"/><rect x="76" y="54" width="14" height="32" rx="7" fill="#1d6fe0"/>'
      + '<rect x="76" y="74" width="12" height="30" rx="6" fill="#5f9bf0"/></g>'
      + '<rect x="40" y="86" width="46" height="18" rx="8" fill="#93b8f0"><animate attributeName="height" values="18;14;18" dur="4s" repeatCount="indefinite"/></rect>';
  } else if(type === "lunge"){
    s = common
      + '<g><path d="M112 70 L112 106" stroke="#5f9bf0" stroke-width="9" stroke-linecap="round"><animate attributeName="d" values="M112 70 L112 106;M112 86 L114 106;M112 70 L112 106" dur="' + dur + '" repeatCount="indefinite"/></path>'
      + '<path d="M112 70 L78 106" stroke="#5f9bf0" stroke-width="9" stroke-linecap="round"><animate attributeName="d" values="M112 70 L78 106;M112 88 L74 106;M112 70 L78 106" dur="' + dur + '" repeatCount="indefinite"/></path>'
      + '<g><animateTransform attributeName="transform" type="translate" values="0 0;0 16;0 0" dur="' + dur + '" repeatCount="indefinite"/>'
      + '<circle cx="108" cy="34" r="11" fill="#1d6fe0"/><rect x="102" y="44" width="14" height="28" rx="7" fill="#1d6fe0"/></g></g>';
  } else if(type === "bridge"){
    s = common
      + '<circle cx="52" cy="80" r="11" fill="#1d6fe0"/>'
      + '<path d="M60 84 L92 84" stroke="#1d6fe0" stroke-width="14" stroke-linecap="round"/>'
      + '<path d="M92 84 L102 62 L118 100" fill="none" stroke="#5f9bf0" stroke-width="9" stroke-linecap="round">'
      + '<animate attributeName="d" values="M92 84 L96 94 L118 100;M92 84 L100 70 L120 100;M92 84 L96 94 L118 100" dur="' + dur + '" repeatCount="indefinite"/></path>';
  } else if(type === "side_leg"){
    s = common
      + '<circle cx="130" cy="62" r="11" fill="#1d6fe0"/>'
      + '<rect x="62" y="74" width="68" height="13" rx="6.5" fill="#1d6fe0"/>'
      + '<path d="M64 88 L38 88" stroke="#5f9bf0" stroke-width="10" stroke-linecap="round">'
      + '<animateTransform attributeName="transform" type="rotate" values="-10 64 88;24 64 88;-10 64 88" dur="' + dur + '" repeatCount="indefinite"/></path>';
  } else if(type === "superman"){
    s = common
      + '<g><animateTransform attributeName="transform" type="translate" values="0 12;0 -8;0 12" dur="' + dur + '" repeatCount="indefinite"/>'
      + '<circle cx="150" cy="70" r="11" fill="#1d6fe0"/>'
      + '<rect x="58" y="76" width="90" height="12" rx="6" fill="#1d6fe0"/>'
      + '<rect x="30" y="70" width="34" height="8" rx="4" fill="#93b8f0"/>'
      + '<rect x="162" y="74" width="26" height="8" rx="4" fill="#93b8f0"/></g>';
  } else if(type === "row"){
    s = common
      + '<rect x="58" y="24" width="84" height="8" rx="4" fill="#9db4d0"/>'
      + '<g><circle cx="58" cy="62" r="11" fill="#1d6fe0"/>'
      + '<path d="M66 66 L150 76" stroke="#1d6fe0" stroke-width="13" stroke-linecap="round"/>'
      + '<path d="M70 66 L62 34" stroke="#5f9bf0" stroke-width="8" stroke-linecap="round">'
      + '<animate attributeName="d" values="M70 66 L62 34;M70 58 L78 30;M70 66 L62 34" dur="' + dur + '" repeatCount="indefinite"/></path></g>';
  } else if(type === "pullup"){
    s = '<rect x="40" y="22" width="120" height="7" rx="3.5" fill="#9db4d0"/>' + common
      + '<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -18;0 0" dur="' + dur + '" repeatCount="indefinite"/>'
      + '<circle cx="100" cy="58" r="11" fill="#1d6fe0"/><rect x="93" y="68" width="14" height="34" rx="7" fill="#1d6fe0"/>'
      + '<path d="M100 42 L100 28" stroke="#5f9bf0" stroke-width="8" stroke-linecap="round"/><path d="M92 44 L92 28" stroke="#5f9bf0" stroke-width="8" stroke-linecap="round"/><path d="M108 44 L108 28" stroke="#5f9bf0" stroke-width="8" stroke-linecap="round"/>'
      + '<path d="M93 100 L93 106" stroke="#5f9bf0" stroke-width="8" stroke-linecap="round"/></g>';
  } else if(type === "plank"){
    s = common
      + '<g><circle cx="52" cy="66" r="11" fill="#1d6fe0"/><rect x="60" y="70" width="96" height="13" rx="6.5" fill="#1d6fe0"/>'
      + '<rect x="52" y="80" width="9" height="28" rx="4.5" fill="#5f9bf0"/><rect x="148" y="82" width="9" height="24" rx="4.5" fill="#5f9bf0"/></g>'
      + '<text x="100" y="114" text-anchor="middle" font-size="11" fill="#5f6b7a">保持时身体一条直线</text>';
  } else if(type === "deadbug"){
    s = common
      + '<circle cx="60" cy="82" r="10" fill="#1d6fe0"/>'
      + '<rect x="70" y="78" width="44" height="12" rx="6" fill="#1d6fe0"/>'
      + '<g><animateTransform attributeName="transform" type="rotate" values="-8 70 80;14 70 80;-8 70 80" dur="' + dur + '" repeatCount="indefinite"/>'
      + '<path d="M80 80 L80 42" stroke="#5f9bf0" stroke-width="8" stroke-linecap="round"/><path d="M92 80 L92 44" stroke="#93b8f0" stroke-width="8" stroke-linecap="round"/></g>'
      + '<path d="M114 80 L160 82" stroke="#5f9bf0" stroke-width="9" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="10 114 80;-14 114 80;10 114 80" dur="' + dur + '" repeatCount="indefinite"/></path>';
  } else if(type === "twist"){
    s = common
      + '<circle cx="100" cy="34" r="11" fill="#1d6fe0"/>'
      + '<rect x="90" y="44" width="20" height="34" rx="9" fill="#1d6fe0"/>'
      + '<path d="M94 78 L86 100 L112 100" fill="none" stroke="#5f9bf0" stroke-width="9" stroke-linecap="round"/>'
      + '<g><animateTransform attributeName="transform" type="rotate" values="-18 100 56;20 100 56;-18 100 56" dur="' + dur + '" repeatCount="indefinite"/>'
      + '<rect x="76" y="54" width="48" height="12" rx="6" fill="#93b8f0"/></g>';
  } else if(type === "jack"){
    s = common
      + '<g><circle cx="100" cy="34" r="11" fill="#1d6fe0"/><rect x="92" y="44" width="16" height="30" rx="8" fill="#1d6fe0"/></g>'
      + '<path d="M94 74 L86 104" stroke="#5f9bf0" stroke-width="9" stroke-linecap="round"><animate attributeName="d" values="M94 74 L86 104;M94 74 L64 100;M94 74 L86 104" dur="' + dur + '" repeatCount="indefinite"/></path>'
      + '<path d="M106 74 L114 104" stroke="#5f9bf0" stroke-width="9" stroke-linecap="round"><animate attributeName="d" values="M106 74 L114 104;M106 74 L136 100;M106 74 L114 104" dur="' + dur + '" repeatCount="indefinite"/></path>'
      + '<path d="M94 50 L62 20" stroke="#93b8f0" stroke-width="8" stroke-linecap="round"><animate attributeName="d" values="M94 50 L76 74;M94 50 L62 20;M94 50 L76 74" dur="' + dur + '" repeatCount="indefinite"/></path>'
      + '<path d="M106 50 L138 20" stroke="#93b8f0" stroke-width="8" stroke-linecap="round"><animate attributeName="d" values="M106 50 L124 74;M106 50 L138 20;M106 50 L124 74" dur="' + dur + '" repeatCount="indefinite"/></path>';
  } else if(type === "dip"){
    s = common
      + '<rect x="122" y="78" width="46" height="8" rx="4" fill="#9db4d0"/>'
      + '<g><animateTransform attributeName="transform" type="translate" values="0 0;0 14;0 0" dur="' + dur + '" repeatCount="indefinite"/>'
      + '<circle cx="96" cy="42" r="11" fill="#1d6fe0"/><rect x="89" y="52" width="14" height="34" rx="7" fill="#1d6fe0"/>'
      + '<rect x="80" y="82" width="44" height="10" rx="5" fill="#5f9bf0"/>'
      + '<rect x="118" y="56" width="8" height="24" rx="4" fill="#93b8f0"/></g>';
  } else if(type === "march" || type === "walk"){
    var mDur = type === "walk" ? "1.6s" : "1.2s";
    s = common
      + '<g><circle cx="100" cy="32" r="11" fill="#1d6fe0"/><rect x="92" y="42" width="16" height="32" rx="8" fill="#1d6fe0"/></g>'
      + '<path d="M94 72 L90 104" stroke="#5f9bf0" stroke-width="9" stroke-linecap="round"><animate attributeName="d" values="M94 72 L90 104;M94 72 L88 76;M94 72 L90 104" dur="' + mDur + '" repeatCount="indefinite"/></path>'
      + '<path d="M106 72 L110 104" stroke="#93b8f0" stroke-width="9" stroke-linecap="round"><animate attributeName="d" values="M106 72 L110 104;M106 72 L112 76;M106 72 L110 104" dur="' + mDur + '" repeatCount="indefinite"/></path>';
  } else if(type === "calf"){
    s = common
      + '<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -9;0 0" dur="' + dur + '" repeatCount="indefinite"/>'
      + '<circle cx="100" cy="32" r="11" fill="#1d6fe0"/><rect x="92" y="42" width="16" height="32" rx="8" fill="#1d6fe0"/>'
      + '<path d="M96 74 L96 104" stroke="#5f9bf0" stroke-width="9" stroke-linecap="round"/>'
      + '<path d="M104 74 L104 104" stroke="#93b8f0" stroke-width="9" stroke-linecap="round"/></g>';
  } else if(type === "kegel"){
    s = common
      + '<circle cx="100" cy="36" r="11" fill="#1d6fe0"/><rect x="92" y="46" width="16" height="30" rx="8" fill="#1d6fe0"/>'
      + '<path d="M96 76 L96 100 L124 100" fill="none" stroke="#5f9bf0" stroke-width="9" stroke-linecap="round"/>'
      + '<circle cx="100" cy="72" r="10" fill="none" stroke="#93b8f0" stroke-width="3"><animate attributeName="r" values="8;20;8" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0.2;1" dur="2.4s" repeatCount="indefinite"/></circle>';
  } else {
    s = common + '<circle cx="100" cy="40" r="12" fill="#1d6fe0"/><rect x="90" y="52" width="20" height="40" rx="10" fill="#1d6fe0"/>';
  }
  return svgOpen + s + svgClose;
}

/* ---------- 弹出教学页 ---------- */
function guideHtml(name, dose){
  var g = GUIDE[name];
  if(!g){
    return '<div class="sheet-head"><h2>' + esc(name) + '</h2><button type="button" class="sheet-close" onclick="closeGuide()">关闭</button></div>'
      + '<div class="muted">这个动作暂时没有图解，可以直接在「问 AI」页问它怎么做。</div>';
  }
  var html = '';
  html += '<div class="sheet-head"><h2>' + esc(name) + '</h2><button type="button" class="sheet-close" onclick="closeGuide()">关闭</button></div>';
  html += '<div class="guide-dose"><span class="tag acc">' + esc(g.group) + '</span>' + (dose ? '<span class="muted small">' + esc(dose) + '</span>' : '') + '</div>';
  var cap = esc(ANIM_LABELS[g.anim] || '动作示意');
  var imgId = GUIDE_IMG[name];
  var imgSrc0 = imgId && typeof GUIDE_IMG_DATA !== "undefined" ? GUIDE_IMG_DATA[imgId + "_0"] : "";
  var imgSrc1 = imgId && typeof GUIDE_IMG_DATA !== "undefined" ? GUIDE_IMG_DATA[imgId + "_1"] : "";
  if(imgId && imgSrc0 && imgSrc1){
    html += '<div class="anim-wrap"><div class="anim-pair">'
      + '<img class="exanim anim-a" src="' + imgSrc0 + '" alt="' + esc(name) + ' 起始姿势">'
      + '<img class="exanim anim-b" src="' + imgSrc1 + '" alt="' + esc(name) + ' 发力姿势">'
      + '</div><div class="anim-cap">' + cap + ' · 从左图做到右图，两帧循环</div></div>';
  } else {
    html += '<div class="anim-wrap">' + animSvg(g.anim) + '<div class="anim-cap">' + cap + '</div></div>';
  }
  html += '<div class="guide-h">怎么做（一步一步来）</div><ol class="steps">';
  g.steps.forEach(function(st){ html += '<li>' + esc(st) + '</li>'; });
  html += '</ol>';
  if(g.mistakes && g.mistakes.length){
    html += '<div class="guide-h">容易做错的地方</div><ul class="mistakes">';
    g.mistakes.forEach(function(m){ html += '<li>' + esc(m) + '</li>'; });
    html += '</ul>';
  }
  if(g.easier) html += '<div class="easier"><strong>做不了怎么办：</strong>' + esc(g.easier) + '</div>';
  html += '<div class="muted small" style="margin-top:10px;">盯着动图看两遍，再对着镜子或手机镜头做一次，动作比次数更重要。</div>';
  return html;
}

function openGuide(name, dose){
  guideMarkRead(name);
  var m = $("guideModal");
  $("guideSheet").innerHTML = guideHtml(name, dose || "");
  m.classList.remove("hidden");
  m.scrollTop = 0;
}
function closeGuide(){
  $("guideModal").classList.add("hidden");
}

/* 给页面里所有 [data-guide] 元素绑点击（事件委托，避免重渲染后丢绑定） */
document.addEventListener("click", function(e){
  var t = e.target;
  while(t && t !== document){
    if(t.getAttribute && t.getAttribute("data-guide")){
      e.preventDefault();
      openGuide(t.getAttribute("data-guide"), t.getAttribute("data-dose") || "");
      return;
    }
    t = t.parentNode;
  }
});

/* 新手三步提示（今日页顶部） */
function beginnerStepsHtml(){
  var week = weekPlan();
  var i = dowIdx(new Date());
  var day = week[i];
  if(day.rest){
    return '<div class="guide-h">今天的安排</div><div class="muted small">今天休息：散步 20 分钟，或者照「计划」里的休息日说明拉拉伸。不用做力量训练。</div>';
  }
  return '<div class="guide-h">第一次练？照这 3 步来</div>'
    + '<ol class="steps" style="margin-bottom:4px;">'
    + '<li>先热身 3 分钟：原地踏步、甩甩手、转几圈肩膀，身体热起来就行。</li>'
    + '<li>按下面顺序做动作：每个动作做完全部组数，再做下一个；每组之间休息 60–90 秒，组数不用多做。</li>'
    + '<li>点动作名字可以看动图加一步步做法；做完打勾记录，最后拉伸 1 分钟。</li></ol>';
}
