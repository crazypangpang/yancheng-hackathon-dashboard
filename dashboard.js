const dashboardTemplate = "<!doctype html>\n<html lang=\"zh-CN\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>盐城黑客松 · 数据看板</title>\n<style>\n:root{font-family:-apple-system,BlinkMacSystemFont,\"PingFang SC\",\"Microsoft YaHei\",\"Noto Sans CJK SC\",sans-serif;color:#132d25;background:#edf3ed;font-synthesis:none}\n*{box-sizing:border-box}\nbody{margin:0}\nmain{max-width:1160px;margin:auto;padding:36px 36px 44px}\n.hero{isolation:isolate;position:relative;overflow:hidden;background:#0d3026;color:#fff;border-radius:26px;padding:34px 42px 44px;min-height:236px}\n.hero:after{content:\"\";z-index:-1;position:absolute;width:490px;height:490px;right:-110px;top:-118px;border-radius:50%;background:repeating-radial-gradient(circle,transparent 0 22px,#b8df9d30 23px 24px,transparent 25px 38px);mask-image:linear-gradient(90deg,transparent,#000 58%)}\n.eyebrow{display:flex;gap:12px;align-items:center;color:#d2f0ba;font-size:13px;font-weight:600;letter-spacing:.09em;margin:0 0 28px}\n.eyebrow:before{content:\"\";background:#bceb91;width:9px;height:9px;border-radius:50%}\nh1{font-size:clamp(34px,5vw,57px);line-height:1.13;letter-spacing:-.055em;margin:0 0 18px}\n.period{font-size:15px;color:#d5e7db;margin:0;font-variant-numeric:tabular-nums}\n.metrics{margin:16px 0 32px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}\n.metric,.panel{border:1px solid #d9e4da;background:#fff;border-radius:20px;min-width:0}\n.metric{margin:0;padding:20px 24px}\n.metric dt{color:#37594a;font-size:14px;font-weight:650}\n.metric dd{margin:6px 0}\n.metric .value{font-size:clamp(37px,5vw,53px);font-weight:760;letter-spacing:-.065em;line-height:1.05;font-variant-numeric:tabular-nums}\n.metric small{font-weight:550;font-size:15px;letter-spacing:0}\n.metric .hint{font-size:12px;color:#526a60;margin-bottom:0}\n.metric.accent{background:#ddf3cb;border-color:#cfe7bb}\nh2{font-size:23px;margin:0 0 13px;letter-spacing:-.025em}\n.panels{display:grid;grid-template-columns:1fr 1fr;gap:14px}\n.panel{padding:23px 24px}\nh3{font-size:18px;margin:0 0 4px}\n.subtitle{font-size:12px;color:#526a60;margin:0}\n.bars{padding:0;margin:23px 0 0;list-style:none;display:grid;gap:15px;font-variant-numeric:tabular-nums}\n.bars li{display:grid;grid-template-columns:3.2em minmax(12px, 1fr) minmax(3.6em, max-content);align-items:center;gap:9px;font-size:14px}\n.bars strong{text-align:right}\n.bars small{color:#526a60;font-weight:500;font-size:11px}\n.track{display:block;border-radius:4px;background:#edf2ed;height:13px;overflow:hidden}\n.track span{display:block;border-radius:4px;background:#317556;height:100%}\n.submission .track span{background:#76a24c}\n.invitation{margin-top:30px}\n.invitation .metrics{margin-bottom:14px}\n.invitation .track span{background:#2b776d}\nfooter{border-top:1px solid #cfddd1;margin-top:23px;padding:16px 1px 0;color:#405f51;font-size:12px;line-height:1.65}\nfooter h2{font-size:14px;margin:0 0 5px}\nfooter p{margin:0 0 4px}\n@media(max-width:600px){\n main{padding:14px 14px 26px}\n .hero{padding:23px 21px 27px;min-height:0}\n .eyebrow{margin-bottom:19px}\n .metrics{gap:6px;margin:10px 0 24px}\n .metric{padding:12px 8px;border-radius:12px}\n .metric dt{font-size:12px}\n .metric .value{font-size:30px}\n .metric small{font-size:10px}\n .metric .hint{font-size:10px}\n .panels{grid-template-columns:1fr;gap:10px}\n .panel{padding:17px 19px}\n}\n@page{size:A4 landscape;margin:11mm}\n@media print{\n *{-webkit-print-color-adjust:exact;print-color-adjust:exact}\n html{background:#fff}\n main{padding:0;max-width:none}\n .hero{min-height:0;padding:22px 30px 25px}\n .eyebrow{margin-bottom:13px}\n h1{font-size:43px;margin-bottom:12px}\n .metrics{margin:12px 0 19px}\n .metric{padding:14px 18px}\n .metric .value{font-size:41px}\n .panel{padding:15px 18px}\n .bars{margin-top:16px;gap:10px}\n footer{padding-top:10px;margin-top:16px}\n .hero,.metrics,.panel,footer{break-inside:avoid}\n}\n</style>\n</head>\n<body>\n<main>\n  <header class=\"hero\">\n    <p class=\"eyebrow\">报名与作品提交</p>\n    <h1>盐城黑客松数据看板</h1>\n    <p class=\"period\">{{PERIOD}} · {{UPDATE}}</p>\n  </header>\n  <section class=\"metrics\" aria-label=\"核心指标\">\n    <dl class=\"metric\">\n      <dt>报名人数</dt>\n      <dd class=\"value\">{{REG}} <small>人</small></dd>\n      <dd class=\"hint\">按报名用户去重</dd>\n    </dl>\n    <dl class=\"metric\">\n      <dt>{{SUB_TITLE}}</dt>\n      <dd class=\"value\">{{SUB}} <small>条</small></dd>\n      <dd class=\"hint\">{{SUB_NOTE}}</dd>\n    </dl>\n    <dl class=\"metric accent\">\n      <dt>快照提交率</dt>\n      <dd class=\"value\">{{RATE}}</dd>\n      <dd class=\"hint\">{{MATCH}} 位匹配作者 ÷ {{REG}} 位报名者</dd>\n    </dl>\n  </section>\n  <section aria-labelledby=\"daily\">\n    <h2 id=\"daily\">{{DAILY_TITLE}}</h2>\n    <div class=\"panels\">\n      <section class=\"panel\" aria-labelledby=\"reg\">\n        <h3 id=\"reg\">新增报名人数</h3>\n        <p class=\"subtitle\">图表刻度 0–{{REG_SCALE}} 人</p>\n        {{REG_CHART}}\n      </section>\n      <section class=\"panel\" aria-labelledby=\"sub\">\n        <h3 id=\"sub\">新增作品数</h3>\n        <p class=\"subtitle\">图表刻度 0–{{SUB_SCALE}} 件</p>\n        {{SUB_CHART}}\n      </section>\n    </div>\n  </section>\n  {{INVITATIONS}}\n  <footer>\n    <h2>数据口径</h2>\n    <p>来源为活动报名表与作品提交表。按活动记录日期汇总，报名和作品数量按日展示。</p>\n    <p>提交率按作者账号与报名账号匹配后去重计算。顶部指标覆盖页面所示的整个统计期间。</p>\n  </footer>\n</main>\n</body>\n</html>\n";
const seed = {
  rows: [
    {date:'2026-12-03', registrations:64, submissions:2},
    {date:'2026-12-04', registrations:39, submissions:2}
  ],
  matched:4,
  updatedAt:null
};

function counts(snapshot) {
  return snapshot.rows.reduce((totals, row) => ({
    registrations:totals.registrations + row.registrations,
    submissions:totals.submissions + row.submissions
  }), {registrations:0, submissions:0});
}

function isCount(value) {
  return Number.isSafeInteger(value) && value >= 0 && value <= 10000000;
}

function isDate(value) {
  return typeof value === 'string' && /^20[0-9]{2}-[0-9]{2}-[0-9]{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0,10) === value;
}

function validateInvitations(data, registrations) {
  if (!Array.isArray(data?.rows) || data.rows.length < 1 || data.rows.length > 366 ||
      !isCount(data.activeInviters) || !isCount(data.rewardPoints)) return null;
  const dates = new Set();
  const rows = [];
  let total = 0;
  for (const row of data.rows) {
    if (!row || !isDate(row.date) || dates.has(row.date) || !isCount(row.invitees)) return null;
    dates.add(row.date);
    rows.push({date:row.date, invitees:row.invitees});
    total += row.invitees;
  }
  if (data.activeInviters > total || total > registrations) return null;
  rows.sort((a,b) => a.date.localeCompare(b.date));
  return {rows, total, activeInviters:data.activeInviters, rewardPoints:data.rewardPoints};
}

function validated(data) {
  if (!Array.isArray(data?.rows) || data.rows.length < 1 || data.rows.length > 366 || !isCount(data.matched)) return null;
  const rows = [];
  const seen = new Set();
  for (const row of data.rows) {
    if (!row || !isDate(row.date) ||
        seen.has(row.date) || !isCount(row.registrations) || !isCount(row.submissions)) return null;
    seen.add(row.date);
    rows.push({date:row.date, registrations:row.registrations, submissions:row.submissions});
  }
  const snapshot = {rows:rows.sort((a,b) => a.date.localeCompare(b.date)), matched:data.matched};
  const totals = counts(snapshot);
  if (snapshot.matched > Math.min(totals.registrations, totals.submissions)) return null;
  if (data.invitations !== undefined) {
    snapshot.invitations = validateInvitations(data.invitations, totals.registrations);
    if (!snapshot.invitations) return null;
  }
  if (data.drafts !== undefined) {
    if (!isCount(data.drafts)) return null;
    snapshot.drafts = data.drafts;
  }
  return snapshot;
}

function localTime(value) {
  return new Intl.DateTimeFormat('zh-CN', {timeZone:'Asia/Shanghai', dateStyle:'medium', timeStyle:'short', hourCycle:'h23'}).format(new Date(value));
}

function chart(rows, field, unit, scale, kind) {
  return '<ul class="bars '+kind+'">' + rows.map(row =>
    '<li><time datetime="'+row.date+'">'+row.date.slice(5).replace('-', '.')+'</time>'+
    '<span class="track" aria-hidden="true"><span style="width:'+100*row[field]/scale+'%"></span></span>'+
    '<strong>'+row[field]+'<small> '+unit+'</small></strong></li>'
  ).join('') + '</ul>';
}

function invitationSection(data, registrations) {
  if (!data) return '';
  const recent = data.rows.slice(-14);
  const scale = Math.max(10, Math.ceil(Math.max(...recent.map(row=>row.invitees))/10)*10);
  const percentage = registrations ? (100*data.total/registrations).toFixed(1)+'%' : '—';
  return `<section class="invitation" aria-labelledby="invitation-title">
    <h2 id="invitation-title">邀请拉新</h2>
    <div class="metrics">
      <dl class="metric"><dt>受邀报名</dt><dd class="value">${data.total.toLocaleString('zh-CN')} <small>人</small></dd><dd class="hint">占累计报名 ${percentage}</dd></dl>
      <dl class="metric"><dt>有效邀请人</dt><dd class="value">${data.activeInviters.toLocaleString('zh-CN')} <small>人</small></dd><dd class="hint">至少带来 1 位受邀者</dd></dl>
      <dl class="metric"><dt>累计奖励积分</dt><dd class="value">${data.rewardPoints.toLocaleString('zh-CN')} <small>分</small></dd><dd class="hint">按邀请奖励记录汇总</dd></dl>
    </div>
    <section class="panel" aria-labelledby="invitation-daily">
      <h3 id="invitation-daily">${data.rows.length > 14 ? '最近 14 个统计日受邀新增' : '每日新增受邀人数'}</h3>
      <p class="subtitle">按受邀者加入日期汇总，图表刻度 0–${scale} 人</p>
      ${chart(recent,'invitees','人',scale,'invitees')}
    </section>
  </section>`;
}

function publicPage(data) {
  const totals = counts(data);
  const rows = data.rows.slice(-14);
  const regScale = Math.max(10, Math.ceil(Math.max(...rows.map(row=>row.registrations))/10)*10);
  const subScale = Math.max(4, ...rows.map(row=>row.submissions));
  const first = data.rows[0].date.replaceAll('-', '.');
  const last = data.rows.at(-1).date.replaceAll('-', '.');
  const values = {
    PERIOD:first === last ? first : first+' — '+last,
    REG:totals.registrations.toLocaleString('zh-CN'), SUB:(totals.submissions+(data.drafts ?? 0)).toLocaleString('zh-CN'),
    SUB_TITLE:data.drafts === undefined ? '已提交作品' : '作品记录总数',
    SUB_NOTE:data.drafts === undefined
      ? '按已提交记录逐行统计'
      : totals.submissions.toLocaleString('zh-CN')+' 条已提交 · '+data.drafts.toLocaleString('zh-CN')+' 条草稿',
    MATCH:data.matched.toLocaleString('zh-CN'),
    RATE:totals.registrations ? (100*data.matched/totals.registrations).toFixed(1)+'%' : '—',
    REG_SCALE:regScale, SUB_SCALE:subScale,
    REG_CHART:chart(rows,'registrations','人',regScale,'registration'),
    SUB_CHART:chart(rows,'submissions','件',subScale,'submission'),
    INVITATIONS:invitationSection(data.invitations, totals.registrations),
    DAILY_TITLE:data.rows.length > 14 ? '最近 14 个统计日报名与提交' : '每日报名与提交',
    UPDATE:data.updatedAt ? '最近发布 '+localTime(data.updatedAt)+'（北京时间）' : '初始快照 · 12 月 4 日导出'
  };
  return dashboardTemplate.replace(/\{\{([A-Z_]+)\}\}/g, (_, key) => values[key]);
}


(async () => {
  try {
    const response = await fetch('data.json', {cache:'no-store'});
    if (!response.ok) throw Error('Data unavailable');
    const payload = await response.json();
    const data = validated(payload);
    if (!data) throw Error('Invalid published data');
    if (typeof payload.updatedAt === 'string' && Number.isFinite(Date.parse(payload.updatedAt))) {
      data.updatedAt = payload.updatedAt;
    }
    const rendered = new DOMParser().parseFromString(publicPage(data), 'text/html');
    document.querySelector('main').replaceWith(rendered.querySelector('main'));
  } catch {
    document.querySelector('#sync-status').textContent = '最新数据暂时无法读取，当前显示页面内置快照。';
  }
})();
