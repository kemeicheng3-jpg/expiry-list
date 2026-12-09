const { categories, templates, recordCategory, leadDays, localDate, dayNumber, shift, delta, describe, priority, sorted, validRecord, sample, calendarFile, nextAnnualDate } = Expiry;

const shapes = {
  logo: '<rect x="3.5" y="5.5" width="17" height="15" rx="3"/><path d="M8 3.5v4m8-4v4M3.5 10.5h17m-12 5 2 2 4.5-4"/>',
  grid: '<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.2"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1.2"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1.2"/><rect x="14" y="14" width="6.5" height="6.5" rx="1.2"/>',
  calendar: '<rect x="3.5" y="5.5" width="17" height="15" rx="2"/><path d="M7.5 3.5v4m9-4v4m-13 3h17m-13 5h2m3 0h2"/>',
  bell: '<path d="M6 10a6 6 0 0 1 12 0c0 5 2 6 2 7H4c0-1 2-2 2-7m4 10h4"/>',
  id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.5"/><path d="M5.7 15c.2-2 5.4-2 5.6 0m2.7-5h3.5M14 14h3.5"/>',
  car: '<path d="m5 10 1.6-4h10.8l1.6 4M4 17v2m16-2v2M3 13c0-1.7 1.2-3 3-3h12c1.8 0 3 1.3 3 3v4H3zm3.5.5h2m7 0h2"/>',
  wallet: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M20.5 10.5h-5a2 2 0 1 0 0 4h5m-5-2h.1"/>',
  shield: '<path d="M12 3 4.5 6v5c0 4.1 2.5 7.6 7.5 10 5-2.4 7.5-5.9 7.5-10V6zM12 8.5v6m-3-3h6"/>',
  key: '<circle cx="8.4" cy="8.4" r="4.4"/><path d="m11.5 11.5 8 8m-4-4 2.5-2.5m.1 5.1 2.5-2.5"/>',
  "shield-check": '<path d="M12 3 4.5 6v5c0 4.1 2.5 7.6 7.5 10 5-2.4 7.5-5.9 7.5-10V6zM8.6 12l2.1 2.1 4.7-4.7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>',
  bolt: '<path d="m13 3-7 10h5l-1 8 8-11h-5l1-7z"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7.5v5l3 2"/>',
  alert: '<circle cx="12" cy="12" r="8"/><path d="M12 8v5m0 2.9h.01"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  "chevron-right": '<path d="m9 5 7 7-7 7"/>',
  "chevron-left": '<path d="m15 5-7 7 7 7"/>',
  "chevron-down": '<path d="m6 9 6 6 6-6"/>',
  check: '<path d="m5 12 4.5 4.5L19 7"/>',
  download: '<path d="M12 4v10m-4-4 4 4 4-4M4 15v4.5h16V15"/>',
  portrait: '<circle cx="12" cy="8.4" r="3.6"/><path d="M4.6 19.5c.6-4.8 3.8-6.5 7.4-6.5s6.8 1.7 7.4 6.5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 6.7c3.5 2.2 10.5 2.2 14 0m-14 10.6c3.5-2.2 10.5-2.2 14 0"/>',
  compass: '<circle cx="12" cy="12" r="8.8"/><path d="m15.6 8.4-1.8 5.4-5.4 1.8 1.8-5.4z"/>',
  ticket: '<path d="M4 6h16v3.2a2.8 2.8 0 0 0 0 5.6V18H4v-3.2a2.8 2.8 0 0 0 0-5.6zM14.5 8.5v1m0 2v1m0 2v1"/>',
  award: '<circle cx="12" cy="8.6" r="5.1"/><path d="m8.6 12.4-2 7.7 4.1-2.2 1.3 1.2 1.3-1.2 4.1 2.2-2-7.7M10.2 8.6l1.3 1.3 2.3-2.4"/>',
  chip: '<rect x="4" y="5.5" width="16" height="13" rx="2"/><path d="M4 10h5v-4.5m0 13v-4.5H4m16-4h-5v-4.5m0 13v-4.5h5m-11-4h6v4H9z"/>',
  stamp: '<rect x="3.3" y="3.5" width="17.4" height="17" rx="2"/><path d="M3.5 8h17m-13 4h3m-3 4h3m3.4-2.1 1.5 1.5 2.4-3.1"/>',
  house: '<path d="m3 11 9-7 9 7m-2 0v9H5v-9m5 9v-5h4v5"/>',
  inspection: '<path d="m4.5 10 1.8-4.1h9.8l1.9 4.1M4 16.5v2m2.6-5.1h2M4 16.5h7m-6.5-6.5h11M3.5 16.5v-3.2A3.3 3.3 0 0 1 7 10m6.6 5 2.6 2.6 4.4-4.8"/>',
  "car-cover": '<path d="M12 2.7 4.3 5.8v5.4c0 4 2.5 7.6 7.7 10.1 5.2-2.5 7.7-6.1 7.7-10.1V5.8z"/><path d="m8.3 11 1.1-2.4h5.2l1.1 2.4M8 14v-1.7c0-.7.5-1.3 1.3-1.3h5.4c.8 0 1.3.6 1.3 1.3V14zm1.5 0v1.5m5-1.5v1.5"/>',
  repayment: '<rect x="2.5" y="5" width="13" height="10" rx="2"/><path d="M2.5 8.5h13M5.6 12h2.7"/><rect x="12" y="12" width="9.5" height="8.5" rx="1.4"/><path d="M12 15.5h9.5m-6.5-5v2.8m3.5-2.8v2.8"/>',
  "card-expiry": '<rect x="2.5" y="5" width="15" height="11.5" rx="2"/><path d="M2.5 9h15M6 13h2.5"/><circle cx="17" cy="16" r="4.5"/><path d="M17 13.6v2.5l1.7 1.2"/>',
  lease: '<path d="M7 3h7l4 4v14H7zM14 3v5h4m-8.6 5.2 3-2.5 3.2 2.5m-.9-.5v4.2h-4.6v-4.2"/>',
  play: '<rect x="3.3" y="5.4" width="17.4" height="13.2" rx="3"/><path d="m10 9 5 3-5 3z"/>',
  hourglass: '<path d="M6 3.8h12M6 20.2h12M7.5 4c0 4.8.7 5.6 4.5 8-3.8 2.4-4.5 3.2-4.5 8m9-16c0 4.8-.7 5.6-4.5 8 3.8 2.4 4.5 3.2 4.5 8M8.3 17.1h7.4"/>',
  warranty: '<path d="M4 6.5h16v9.3H4zM2.5 18.8h19m-11.5-7 1.5 1.5 3-3"/>',
  pulse: '<path d="M12 20s-8.6-5-8.6-10.3a4.4 4.4 0 0 1 8.6-1.5 4.4 4.4 0 0 1 8.6 1.5C20.6 15 12 20 12 20Z"/><path d="M6.8 12.4h2.8l1.4-2.8 2.2 5 1.2-2.2h2.8"/>',
  syringe: '<path d="m14.2 4.1 5.7 5.7m-3.4-7.1 4.8 4.8m-4.5-.6-8.2 8.2-3.9 1.1 1.1-3.9L14 4.1M4.7 16.2 2.8 18m5.6-8.3 2.1 2.1m.7-4.9 2.1 2.1"/>',
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name] || ""}</svg>`;
const categoryIcon = key => `<span class="category-icon ${categories[key].color}">${icon(categories[key].icon)}</span>`;
const html = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const $ = selector => document.querySelector(selector);
const chineseWeekday = new Intl.DateTimeFormat("zh-CN", { weekday: "long", timeZone: "UTC" });
const localClock = new Intl.DateTimeFormat("zh-CN", { hourCycle: "h23", hour: "2-digit", minute: "2-digit", second: "2-digit" });
const storageKey = "daoqi-list-v1";
const preferencesKey = "daoqi-preferences-v1";
const draftKey = "daoqi-draft-v1";
const preferenceOptions = {
  reminders: ["站内到期提醒", "打开清单时提示已进入提醒期的事项。"],
  dark: ["深色模式", "将页面和弹窗切换为深色。"],
  draft: ["自动保存草稿", "新增事项填到一半，关闭后还能继续填写。"],
};
const credentialStyles = {
  identity: { title: "居民身份证", binding: "中华人民共和国", symbol: "portrait", match: /身份证/, lead: 90 },
  driving: { title: "机动车驾驶证", binding: "中华人民共和国", reading: "DRIVING LICENSE", symbol: "car", face: "portrait", match: /驾驶证|驾照/, lead: 90 },
  passport: { title: "护照", binding: "中华人民共和国", reading: "PASSPORT", symbol: "globe", match: /护照/, lead: "6m" },
  taiwan: { title: "入出境許可證", reading: "ENTRY & EXIT PERMIT", symbol: "compass", face: "portrait", match: /入台|入臺|赴台|赴臺/ },
  "taiwan-travel": { title: "往来台湾通行证", binding: "中华人民共和国", reading: "EXIT–ENTRY PERMIT", symbol: "compass", face: "portrait", match: /台湾通行证|往来台湾|往來臺灣/ },
  endorsement: { title: "港澳签注", reading: "TRAVEL ENDORSEMENT", symbol: "stamp", match: /港澳.*签注|签注.*港澳/ },
  residence: { title: "居住证签注", reading: "RESIDENCE PERMIT", symbol: "house", face: "portrait", match: /居住证/, dateLabel: "签注日期" },
  permit: { title: "往来港澳通行证", binding: "中华人民共和国", reading: "EXIT–ENTRY PERMIT", symbol: "ticket", face: "portrait", match: /港澳通行证|往来港澳|赴港澳/ },
  registration: { title: "执业注册证书", reading: "PROFESSIONAL REGISTRATION", symbol: "award", match: /执业|注册证/, dateLabel: "续期日期" },
  certificate: { title: "专业证书", reading: "PROFESSIONAL CERTIFICATE", symbol: "award", match: /证书|执业|资格证|资质|继续教育/, dateLabel: "提醒日期" },
  social: { title: "社会保障卡", binding: "中华人民共和国", symbol: "chip", match: /社保卡|社会保障卡/, dateLabel: "检查日期" },
  generic: { title: "个人证件", symbol: "id", dateLabel: "提醒日期" },
};
const artworkStyles = {
  documents: credentialStyles,
  vehicle: {
    inspection: { title: "机动车年检", symbol: "inspection", match: /年检|机动车检验/, dateLabel: "检验有效期至" },
    traffic: { title: "交强险", symbol: "car-cover", match: /交强险/, dateLabel: "续保日期" },
    motor: { title: "商业车险", symbol: "car", match: /车险|三者险|车损险/, dateLabel: "续保日期" },
  },
  finance: {
    repayment: { title: "信用卡还款日", symbol: "repayment", match: /还款/, dateLabel: "还款日期" },
    "card-expiry": { title: "信用卡卡片有效期", symbol: "card-expiry", match: /信用卡|银行卡/, dateLabel: "卡片有效期至" },
    lease: { title: "租房合同", symbol: "lease", match: /租房|租赁|房租/, dateLabel: "合同到期日" },
    insurance: { title: "商业保险续保", symbol: "shield-check", match: /保险|续保|医保|医疗险|重疾险|意外险|寿险|年金险/, dateLabel: "续保日期" },
    trial: { title: "免费试用", symbol: "hourglass", match: /试用|体验期/, dateLabel: "试用结束日" },
    membership: { title: "会员订阅", symbol: "play", match: /会员|订阅/, dateLabel: "续订日期" },
  },
  other: {
    warranty: { title: "电子产品保修", symbol: "warranty", match: /保修|质保/, dateLabel: "保修到期日" },
    exam: { title: "体检", symbol: "pulse", match: /体检/, dateLabel: "体检日期" },
    vaccine: { title: "疫苗", symbol: "syringe", match: /疫苗|接种/, dateLabel: "接种日期" },
  },
};

let today = localDate();
let records = loadRecords();
let view = "list";
let statusFilter = "all";
let categoryFilter = "all";
let calendarMonth = today.slice(0, 7);
let selectedDay = "";
let editingId = null;
let editorArtwork;
let leadWasEdited;
let ownsDraft = false;
let preferences = loadPreferences();
let pendingConfirmation = null;
let installEvent = null;
let toastTimer;

function readLocal(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function loadPreferences() {
  const saved = readLocal(preferencesKey);
  return Object.fromEntries(Object.keys(preferenceOptions).map(key => [key, saved?.[key] === true]));
}

function loadRecords() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === null) return sample(today);
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || parsed.some(record => !validRecord(record))) throw new Error("Invalid records");
    return parsed.map(record => ({ ...record, category: recordCategory(record) }));
  } catch {
    $("#storage-error").hidden = false;
    return [];
  }
}

function commit(next) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    $("#storage-error").hidden = false;
    return false;
  }
  $("#storage-error").hidden = true;
  records = next;
  render();
  return true;
}

function message(text) {
  const toast = $("#toast");
  clearTimeout(toastTimer);
  toast.textContent = text;
  toast.hidden = false;
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3600);
}

function showView(name) {
  const views = ["list", "manage", "calendar", "reminders"];
  if (!views.includes(name)) name = "list";
  const changed = view !== name;
  view = name;
  if (location.hash !== "#" + name) {
    const update = views.includes(location.hash.slice(1)) ? "pushState" : "replaceState";
    history[update](null, "", "#" + name);
  }
  render();
  if (changed) window.scrollTo(0, 0);
}

function render() {
  document.documentElement.classList.toggle("dark-mode", preferences.dark);
  renderLocalReminder();
  const headings = {
    list: ["到期提醒", "查看最近的到期事项和过期提醒。"],
    manage: ["事项管理", "搜索、筛选或新增到期事项。"],
    calendar: ["到期日历", "按月份查看每项到期日。"],
    reminders: ["提醒设置", "把到期提醒带到你的系统日历。"],
  };
  $("#heading").textContent = headings[view][0];
  $("#subheading").textContent = headings[view][1];
  document.querySelectorAll("[data-view]").forEach(button => {
    if (button.dataset.view === view) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  for (const name of Object.keys(headings)) $("#" + name + "-view").hidden = name !== view;
  $(".add-top").hidden = view !== "manage";
  $(".category-nav").hidden = view !== "manage";
  renderCategories();
  if (view === "list") {
    renderHomeItems();
    renderMetrics();
  }
  if (view === "manage") renderList();
  if (view === "calendar") renderCalendar();
  if (view === "reminders") renderSettings();
}

function countdownText(days) {
  return describe(days).replace(/\d+/, number => `<span class="countdown-number">${number}</span>`);
}

function reminderCardPriority(days) {
  return days === 0 ? "today" : priority(days);
}

function renderHomeItems() {
  const pending = sorted(records.filter(record => !record.done));
  const [featured, ...otherReminders] = pending;
  renderFeaturedReminder(featured);
  $("#home-items").innerHTML = otherReminders.length ? otherReminders.slice(0, 3).map(record => {
    const days = delta(record.date, today);
    return `<button type="button" class="reminder-tile" data-priority="${reminderCardPriority(days)}" data-action="details" data-id="${html(record.id)}">
      <span class="reminder-tile-status">${countdownText(days)}</span>
      <span class="reminder-tile-arrow">${icon("chevron-right")}</span>
      <strong>${html(record.name)}</strong>
      <span class="reminder-tile-emblem" aria-hidden="true">${icon(resolveArtwork(record).symbol)}</span>
      <span class="reminder-tile-date"><time datetime="${record.date}">${record.date.replaceAll("-", ".")}</time>${record.demo ? '<small>示例</small>' : ""}</span>
    </button>`;
  }).join("") : '<p class="reminder-empty">暂无其他待处理事项。</p>';
  const agenda = otherReminders.slice(3, 7);
  $("#home-agenda").hidden = agenda.length === 0;
  $("#home-agenda-list").innerHTML = agenda.map(recordRow).join("");
}

function renderFeaturedReminder(record) {
  const featured = $("#featured-reminder");
  const days = record ? delta(record.date, today) : null;
  const isLate = days !== null && days < 0;
  featured.dataset.priority = record ? reminderCardPriority(days) : "later";
  featured.setAttribute("aria-label", isLate ? "优先处理的逾期事项" : "下一项到期");
  if (!record) {
    featured.innerHTML = "<h2>暂无即将到期的事项</h2>";
    return;
  }
  const hasArtwork = resolveArtwork(record).key !== "generic" || record.category === "documents";
  featured.innerHTML = `
    <div class="featured-copy">
      <h2>${html(record.name)}</h2>
      <p class="featured-category">${categories[record.category].name}${record.demo ? " · 示例" : ""}</p>
      <p class="featured-countdown">${countdownText(days)}</p>
      <button type="button" class="featured-detail" data-action="details" data-id="${html(record.id)}">查看事项 ${icon("chevron-right")}</button>
    </div>
    <div class="featured-art">
      <p class="featured-date"><span>到期日期</span><time datetime="${record.date}">${record.date.replaceAll("-", ".")}</time></p>
      ${hasArtwork ? `<div class="featured-artwork" aria-hidden="true">${itemCard(record)}</div>` : ""}
    </div>`;
}

function renderMetrics() {
  const active = sorted(records.filter(record => !record.done)).map(record => ({
    record, days: delta(record.date, today),
  }));
  const soon = active.filter(({ days }) => days >= 0 && days <= 7);
  const laterThisMonth = active.filter(({ days }) => days > 7 && days <= 30);
  const stats = [
    ["late", "已过期", active.filter(({ days }) => days < 0)],
    ["soon", "7 天内到期", soon],
    ["month", "30 天内到期", [...laterThisMonth, ...soon]],
  ];
  $("#metrics").innerHTML = stats.map(([filter, label, matches]) => `
    <button type="button" class="metric" data-action="status" data-value="${filter}">
      <span class="metric-copy"><span>${label}</span><strong>${matches.length}<small> 项</small></strong></span>
      <span class="metric-arrow">${icon("chevron-right")}</span>
      <span class="metric-items">${matches.length
        ? matches.slice(0, 2).map(({ record }) => `
          <span>
            ${icon(resolveArtwork(record).symbol)}
            <span class="metric-item-copy">${html(record.name)}
              <time datetime="${record.date}">${record.date.replaceAll("-", ".")}</time>
            </span>
          </span>`).join("")
        : "暂无事项"}</span>
    </button>`).join("");
}

function renderCategories() {
  $("#category-nav").innerHTML = Object.entries(categories).map(([key, category]) => {
    const count = records.filter(record => record.category === key && !record.done).length;
    return `<button type="button" data-action="category" data-value="${key}" aria-pressed="${view === "manage" && categoryFilter === key}">${icon(category.icon)}<span>${category.name}</span><small>${count}</small></button>`;
  }).join("");
}

function renderList() {
  const tabs = [["all", "全部"], ["soon", "7 天内"], ["month", "30 天内"], ["late", "已过期"], ["done", "已处理"]];
  $("#filters").innerHTML = tabs.map(([key, label]) => `<button type="button" data-action="status" data-value="${key}" aria-pressed="${statusFilter === key}">${label}</button>`).join("");
  $("#category-filter").value = categoryFilter;
  $("#sample-notice").hidden = !records.some(record => record.demo);
  renderRecords();
}

function renderRecords() {
  const query = $("#search").value.trim().toLocaleLowerCase("zh-CN");
  const listed = sorted(records).filter(record => {
    const days = delta(record.date, today);
    if (categoryFilter !== "all" && categoryFilter !== record.category) return false;
    if (query && ![record.name, record.note, categories[record.category].name].some(value => value.toLocaleLowerCase("zh-CN").includes(query))) return false;
    switch (statusFilter) {
      case "soon": return !record.done && days >= 0 && days <= 7;
      case "month": return !record.done && days >= 0 && days <= 30;
      case "late": return !record.done && days < 0;
      case "done": return record.done;
      default: return !record.done;
    }
  });
  $("#list-title").textContent = categories[categoryFilter]?.heading ?? "事项清单";
  $("#total").textContent = `${listed.length} 项`;
  if (!listed.length) {
    if (categoryFilter !== "all" && statusFilter === "all" && !query) {
      const category = categories[categoryFilter];
      $("#records").innerHTML = `<div class="empty">${icon(category.icon)}<strong>暂无${category.name}事项</strong><button type="button" class="text-button" data-action="templates">选择模板</button></div>`;
      return;
    }
    const filtered = statusFilter !== "all" || categoryFilter !== "all" || query;
    $("#records").innerHTML = `<div class="empty">${icon("id")}<strong>${filtered ? "没有匹配的事项" : "清单是空的"}</strong><button type="button" class="text-button" data-action="${filtered ? "reset" : "add"}">${filtered ? "清除筛选" : "新增第一项"}</button></div>`;
    return;
  }
  $("#records").innerHTML = `<ul class="manage-items">${listed.map(manageCard).join("")}</ul>`;
}

function manageCard(record) {
  return `<li><button type="button" class="manage-item" data-action="details" data-id="${html(record.id)}">
    <span class="manage-item-art" aria-hidden="true">${itemCard(record)}</span>
    <span class="manage-item-copy">
      <strong>${html(record.name)}</strong>
      <span class="manage-item-meta">${categories[record.category].name}${record.repeat === "yearly" ? " · 每年重复" : ""}${record.demo ? " · 示例" : ""}</span>
    </span>
    <span class="manage-item-arrow" aria-hidden="true">${icon("chevron-right")}</span>
    <span class="manage-item-footer">
      <time datetime="${record.date}">${record.date.replaceAll("-", ".")}</time>
      ${statusBadge(record)}
    </span>
  </button></li>`;
}

function resolveArtwork(record) {
  const styles = artworkStyles[record.category];
  const preferred = record.artwork ?? record.credentialStyle;
  const key = Object.keys(styles).find(key => styles[key].match?.test(record.name)) ??
    (Object.hasOwn(styles, preferred) ? preferred : "generic");
  return { key, ...(styles[key] ?? { title: categories[record.category].heading, symbol: categories[record.category].icon, dateLabel: "提醒日期" }) };
}

function statusBadge(record) {
  const days = delta(record.date, today);
  const kind = record.done ? "done" : priority(days);
  return `<span class="record-status ${kind}"><span></span>${record.done ? "已处理" : describe(days)}</span>`;
}

function itemCard(record, template = false) {
  const style = resolveArtwork(record);
  const isDocument = record.category === "documents";
  const hasDate = Number.isFinite(dayNumber(record.date));
  const title = style.key === "generic" && record.name ? record.name : style.title;
  const subtitle = record.name && ![style.title, "身份证", "驾驶证", "社保卡", "港澳通行证", "入台证"].includes(record.name)
    && record.name !== title ? record.name : "";
  const templateLabel = style.lead === "6m" ? "提前 6 个月" : style.lead ? `提前 ${style.lead} 天` : "添加提醒";
  return `<span class="credential-card credential-${style.key}${isDocument ? "" : " activity-card"}">
    <span class="credential-heading">
      ${style.binding ? `<span class="credential-binding">${style.binding}</span>` : ""}
      <span class="credential-title">${html(title)}</span>
      ${style.reading ? `<span class="credential-reading" aria-hidden="true">${html(style.reading)}</span>` : ""}
      ${subtitle ? `<span class="credential-name">${html(subtitle)}</span>` : ""}
    </span>
    <span class="credential-emblem" aria-hidden="true">${icon(style.face ?? style.symbol)}</span>
    <span class="credential-mark" aria-hidden="true">${isDocument ? "证件提醒" : categories[record.category].name}</span>
    <span class="credential-date">
      ${template ? `<span class="credential-template-label">${templateLabel}</span>` : `<span>${style.dateLabel ?? "有效期至"}</span>
      ${hasDate ? `<time datetime="${record.date}">${record.date.replaceAll("-", ".")}</time>` : '<span class="credential-date-empty">待填写</span>'}`}
    </span>
    <span class="credential-tail">${hasDate ? statusBadge(record) : template ? icon("plus") : ""}
      ${record.demo ? '<span class="credential-demo">示例</span>' : ""}
    </span>
  </span>`;
}

function itemIcon(record) {
  const style = resolveArtwork(record);
  if (style.key === "generic") return categoryIcon(record.category);
  return `<span class="category-icon credential-icon credential-${style.key}">${icon(style.symbol)}</span>`;
}

function recordRow(record) {
  return `<li><button type="button" class="record" data-action="details" data-id="${html(record.id)}">
    <span class="record-main">${itemIcon(record)}<span class="record-name"><strong>${html(record.name)}</strong><small>${categories[record.category].name}${record.demo ? " · 示例" : ""}</small></span></span>
    <time datetime="${record.date}">${record.date.replaceAll("-", ".")}</time>
    ${statusBadge(record)}
    <span class="row-arrow">${icon("chevron-right")}</span>
  </button></li>`;
}

function renderCalendar(focusDay = false) {
  const start = calendarMonth + "-01";
  const firstWeekday = new Date(dayNumber(start) * 86_400_000).getUTCDay();
  const firstCell = shift(start, -((firstWeekday + 6) % 7));
  const events = sorted(records).filter(record => !record.done && record.date.startsWith(calendarMonth));
  const days = Array.from({ length: 42 }, (_, index) => {
    const date = shift(firstCell, index);
    const relevant = date.startsWith(calendarMonth);
    const count = events.filter(record => record.date === date).length;
    return `<button type="button" class="calendar-day" data-action="day" data-value="${date}" ${relevant ? "" : "disabled"} aria-label="${date}${count ? "，" + count + " 项到期" : ""}" aria-pressed="${selectedDay === date}" ${date === today ? 'aria-current="date"' : ""}>
      <span>${Number(date.slice(8))}</span>${count ? `<small>${count} 项</small>` : ""}
    </button>`;
  }).join("");
  const [year, month] = calendarMonth.split("-");
  const matching = selectedDay ? events.filter(record => record.date === selectedDay) : events;
  $("#calendar-view").innerHTML = `
    <div class="calendar-head"><h2>${year} 年 ${Number(month)} 月</h2><div>
      <label class="calendar-jump"><span class="sr-only">跳转到年月</span><input type="month" id="calendar-jump" min="1900-01" max="9999-12" value="${calendarMonth}"></label>
      <button type="button" class="icon-button" data-action="month" data-value="-1" aria-label="上个月" ${calendarMonth <= "1900-01" ? "disabled" : ""}>${icon("chevron-left")}</button>
      <button type="button" class="button secondary" data-action="today">今天</button>
      <button type="button" class="icon-button" data-action="month" data-value="1" aria-label="下个月" ${calendarMonth >= "9999-12" ? "disabled" : ""}>${icon("chevron-right")}</button>
    </div></div>
    <div class="calendar-grid"><div class="weekdays">${["一","二","三","四","五","六","日"].map(day => `<span>${day}</span>`).join("")}</div>
    <div class="calendar-days">${days}</div></div>
    <div class="calendar-events"><h3>${selectedDay ? selectedDay : "本月到期事项"}<span class="total">${matching.length} 项</span></h3>
    ${matching.length ? '<ul class="record-list">' + matching.map(recordRow).join("") + "</ul>" : '<p class="muted">这段时间没有待处理事项。</p>'}</div>`;
  if (focusDay) $("#calendar-view").querySelector(`[data-value="${selectedDay}"]`)?.focus();
}

function remindersDue() {
  return records.filter(record => {
    const days = delta(record.date, today);
    return !record.done && !record.demo && days >= 0 && days <= leadDays(record);
  });
}

function renderLocalReminder() {
  const banner = $("#local-reminders");
  const count = preferences.reminders && view !== "reminders" ? remindersDue().length : 0;
  banner.hidden = count === 0;
  banner.innerHTML = count ? `<span>${icon("bell")} <strong>${count} 项已进入提醒期</strong></span><button type="button" class="text-button" data-view="reminders">查看提醒</button>` : "";
}

function renderSettings() {
  const exportable = records.filter(record => !record.done && !record.demo).length;
  const reached = remindersDue();
  $("#reminders-view").innerHTML = `
    <div class="setting preference-group"><span class="quick-symbol">${icon("grid")}</span><div>
      <h2>快速设置</h2>
      ${Object.entries(preferenceOptions).map(([key, [label, description]]) => `
        <button type="button" class="preference-switch" role="switch" aria-label="${label}" aria-checked="${preferences[key]}"
          aria-describedby="preference-${key}" data-action="preference" data-value="${key}">
          <span class="switch-track" aria-hidden="true"></span>
          <span class="preference-copy"><strong>${label}</strong><small id="preference-${key}">${description}</small></span>
        </button>`).join("")}
    </div></div>
    <div class="setting"><span class="quick-symbol">${icon("download")}</span><div>
      <h2>导出日历提醒</h2><p>导出 ${exportable} 项待处理事项。日历事件设在到期日 09:00，并附上各事项的提前提醒。</p>
      <button type="button" class="button primary" data-action="export-all" ${exportable ? "" : "disabled"}>${icon("download")} 下载日历文件</button>
      <p class="setting-note">请在系统日历中导入 .ics 文件，并确认提醒已启用。改期后，请同步更新日历中的事件。</p>
      <p class="setting-note">按天提前的年度事项会随日历重复。按月提前的事项导出当前一期。</p>
    </div></div>
    <div class="setting"><span class="quick-symbol">${icon("bell")}</span><div>
      <h2>已进入提醒期<span class="total">${reached.length} 项</span></h2>
      ${reached.length ? '<ul class="record-list">' + sorted(reached).map(recordRow).join("") + "</ul>" : "<p>当前没有进入提前提醒期的事项。</p>"}
    </div></div>
    <div class="setting"><span class="quick-symbol">${icon("shield-check")}</span><div>
      <h2>设备与数据</h2><p>记录保存在此浏览器。清除站点数据会移除清单。</p>
      ${installEvent ? '<button type="button" class="button secondary" data-action="install">安装应用</button>' : '<p class="setting-note">支持安装的浏览器可在菜单中选择「安装应用」或「添加到主屏幕」。</p>'}
    </div></div>`;
}

function openDetails(record) {
  const lead = record.lead === "6m" ? "提前 6 个月" : record.lead ? `提前 ${record.lead} 天` : "当天提醒";
  $("#details-title").textContent = record.name;
  $("#details-card").innerHTML = itemCard(record);
  $("#details-facts").innerHTML = `
    <div><dt>分类</dt><dd>${categories[record.category].name}</dd></div>
    <div><dt>提醒时间</dt><dd>${lead}</dd></div>
    <div><dt>重复周期</dt><dd>${record.repeat === "yearly" ? "每年重复" : "不重复"}</dd></div>
    ${record.note ? `<div><dt>备注</dt><dd>${html(record.note)}</dd></div>` : ""}`;
  $("#details-edit").dataset.id = record.id;
  $("#details-complete").dataset.id = record.id;
  $("#details-complete").textContent = completionLabel(record);
  $("#details").showModal();
}

function completionLabel(record) {
  if (record.done) return "恢复待处理";
  return record.repeat === "yearly" ? "完成本次" : "标为已处理";
}

function openEditor({ record, template, category, date } = {}) {
  const dialog = $("#editor");
  const form = $("#item-form");
  editingId = record?.id ?? null;
  const candidate = !record && !template && preferences.draft ? readLocal(draftKey) : null;
  const draft = candidate && Object.hasOwn(categories, candidate.category) ? candidate : null;
  ownsDraft = Boolean(draft);
  form.reset();
  form.elements.name.value = record?.name ?? draft?.name ?? template ?? "";
  form.elements.category.value = record?.category ?? draft?.category ?? category ?? "documents";
  const style = resolveArtwork(record ?? draft ?? { name: template ?? "", category: form.elements.category.value });
  editorArtwork = style.key;
  leadWasEdited = Boolean(record || draft?.leadWasEdited);
  form.elements.date.value = record?.date ?? draft?.date ?? date ?? "";
  $("#editor-year").value = form.elements.date.value.slice(0, 4);
  form.elements.lead.value = record?.lead ?? draft?.lead ?? style.lead ?? 7;
  form.elements.repeat.value = record?.repeat ?? draft?.repeat ?? "";
  form.elements.note.value = record?.note ?? draft?.note ?? "";
  $("#editor-title").textContent = record ? "编辑事项" : "新增事项";
  $("#editor-templates").hidden = Boolean(record);
  $("#item-actions").hidden = !record;
  if (record) $("#complete-button").textContent = completionLabel(record);
  $("[data-action=export-one]").disabled = Boolean(record?.done || record?.demo);
  $("#form-error").hidden = true;
  renderItemPreview();
  dialog.showModal();
  (template ? form.elements.date : form.elements.name).focus();
}

function storeDraft(form) {
  if (editingId || !preferences.draft) return;
  const { name, category, date, lead, note, repeat } = Object.fromEntries(new FormData(form));
  try {
    localStorage.setItem(draftKey, JSON.stringify({ name, category, date, lead, note, repeat, artwork: editorArtwork, leadWasEdited }));
    ownsDraft = true;
  } catch {
    message("草稿未能保存。");
  }
}

function applyTemplateToEditor(name, category) {
  const form = $("#item-form");
  const style = resolveArtwork({ name, category });
  editorArtwork = style.key;
  form.elements.name.value = name;
  form.elements.category.value = category;
  if (!leadWasEdited) form.elements.lead.value = style.lead ?? 7;
  $("#form-error").hidden = true;
  storeDraft(form);
  renderItemPreview();
  form.elements.date.focus();
}

function editorDate(value) {
  const date = value.trim();
  return date.replace(/^(\d{4})(\d{2})(\d{2})$/, "$1-$2-$3");
}

function renderItemPreview() {
  const form = $("#item-form");
  const preview = $("#credential-preview");
  const original = records.find(record => record.id === editingId);
  preview.innerHTML = itemCard({
    name: form.elements.name.value.trim(),
    category: form.elements.category.value,
    date: editorDate(form.elements.date.value),
    artwork: editorArtwork,
    demo: original?.demo,
    done: original?.done,
  });
}

function confirmAction(title, text, callback) {
  $("#confirm-title").textContent = title;
  $("#confirm-detail").textContent = text;
  pendingConfirmation = callback;
  $("#confirmation").showModal();
  $("#confirmation .secondary").focus();
}

function download(items) {
  if (!items.some(record => !record.done && !record.demo)) return;
  const file = new Blob([calendarFile(items)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "到期清单.ics";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 15_000);
  message("日历文件已导出，请在日历应用中导入。");
}

function templateButton(name, category, mode = "card") {
  const attrs = `data-action="template" data-value="${html(name)}" data-category="${category}"`;
  if (mode !== "compact") {
    return `<button type="button" class="credential-button credential-template${mode === "featured" ? " quick-credential" : ""}" ${attrs} aria-label="添加${html(name)}提醒">${itemCard({ name, category }, true)}</button>`;
  }
  return `<button type="button" class="template" ${attrs}>${itemIcon({ name, category })}<span>${html(name)}</span>${icon("plus")}</button>`;
}

function showTemplateCategory(category) {
  $("#template-list").querySelectorAll("[data-template-category]").forEach(section => {
    section.hidden = category !== "all" && section.dataset.templateCategory !== category;
  });
  $("#template-filters").querySelectorAll("button").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.value === category));
  });
}

document.querySelectorAll("[data-icon]").forEach(node => { node.innerHTML = icon(node.dataset.icon); });
const categoryOptions = Object.entries(categories).map(([key, category]) => `<option value="${key}">${category.name}</option>`).join("");
$("#category-filter").innerHTML = '<option value="all">全部分类</option>' + categoryOptions;
$("#item-form").elements.category.innerHTML = categoryOptions;
$("#quick-templates").innerHTML = `
  ${templateButton("身份证", "documents", "featured")}
  <div class="quick-links">${[["信用卡有效期", "finance"], ["会员订阅", "finance"], ["电子产品保修", "other"]]
    .map(([name, category]) => templateButton(name, category, "compact")).join("")}</div>`;
$("#template-filters").innerHTML = [["all", "全部"], ...Object.entries(categories).map(([key, category]) => [key, category.name])]
  .map(([key, label]) => `<button type="button" data-action="template-filter" data-value="${key}" aria-pressed="false">${label}</button>`).join("");
$("#template-list").innerHTML = Object.entries(templates).map(([key, names]) =>
  `<section data-template-category="${key}"><h3>${categories[key].name}</h3><div>${names.map(name => templateButton(name, key)).join("")}</div></section>`).join("");

$("#search").addEventListener("input", renderRecords);
$("#calendar-view").addEventListener("change", event => {
  const input = event.target;
  if (input.id !== "calendar-jump" || !input.value || !input.validity.valid) return;
  calendarMonth = input.value;
  selectedDay = "";
  renderCalendar();
  $("#calendar-jump").focus({ preventScroll: true });
});
$("#category-filter").addEventListener("change", event => {
  categoryFilter = event.target.value;
  renderCategories();
  renderRecords();
});

$("#item-form").addEventListener("input", event => {
  const form = event.currentTarget;
  if (event.target.id === "editor-year") {
    $("#form-error").hidden = true;
    if (/^\d{4}$/.test(event.target.value)) applyEditorYear(form);
    return;
  }
  if (event.target.name === "date") {
    $("#editor-year").value = form.elements.date.value.slice(0, 4);
    $("#form-error").hidden = true;
  }
  if (event.target.name === "lead") leadWasEdited = true;
  if (!leadWasEdited && ["name", "category"].includes(event.target.name)) {
    const style = resolveArtwork({ name: form.elements.name.value, category: form.elements.category.value, artwork: editorArtwork });
    form.elements.lead.value = style.lead ?? 7;
  }
  if (["name", "date", "category"].includes(event.target.name)) renderItemPreview();
  storeDraft(form);
});

$("#item-form").elements.date.addEventListener("change", event => {
  const field = event.target;
  const date = editorDate(field.value);
  if (Number.isFinite(dayNumber(date))) field.value = date;
});

function applyEditorYear(form) {
  const field = form.elements.date;
  const currentDate = editorDate(field.value);
  const year = $("#editor-year").value.trim();
  const nextDate = year + currentDate.slice(4);
  const reason = !/^\d{4}$/.test(year) || year < "1900" ? "请输入 1900 至 9999 之间的四位年份。" :
    !Number.isFinite(dayNumber(currentDate)) ? "请先输入有效日期，再单独修改年份。" :
    !Number.isFinite(dayNumber(nextDate)) ? "这个年份没有该日期，请先调整月日。" : "";
  if (reason) {
    const error = $("#form-error");
    error.textContent = reason;
    error.hidden = false;
    return false;
  }
  field.value = nextDate;
  field.dispatchEvent(new Event("input", { bubbles: true }));
  return true;
}

$("#editor-year").addEventListener("keydown", event => {
  if (event.key !== "Enter" || event.isComposing) return;
  event.preventDefault();
  applyEditorYear(event.currentTarget.form);
});

$("#item-form").addEventListener("submit", event => {
  event.preventDefault();
  if ($("#editor-year").value !== event.target.elements.date.value.slice(0, 4) && !applyEditorYear(event.target)) return;
  const data = new FormData(event.target);
  const previous = records.find(item => item.id === editingId);
  const record = {
    id: editingId ?? (globalThis.crypto?.randomUUID?.() ?? Date.now() + "-" + Math.random().toString(36).slice(2)),
    name: data.get("name").trim(), category: data.get("category"), date: editorDate(data.get("date")),
    lead: data.get("lead") === "6m" ? "6m" : Number(data.get("lead")), note: data.get("note").trim(), done: previous?.done ?? false,
  };
  const error = $("#form-error");
  error.hidden = false;
  if (!validRecord(record)) {
    error.textContent = "请填写事项名称和有效日期，例如 20271209。";
    return;
  }
  record.artwork = resolveArtwork({ ...record, artwork: editorArtwork }).key;
  if (data.get("repeat") === "yearly") {
    record.repeat = "yearly";
    record.annualAnchor = previous?.date === record.date ? previous.annualAnchor ?? record.date : record.date;
  }
  const next = editingId ? records.map(item => item.id === editingId ? record : item) : [...records, record];
  if (!commit(next)) {
    error.textContent = "保存失败。请检查浏览器的站点存储权限后重试。";
    return;
  }
  if (!editingId && ownsDraft) {
    try { localStorage.removeItem(draftKey); } catch { /* The record itself has already been saved. */ }
  }
  $("#editor").close();
  message("事项已保存");
});

document.addEventListener("click", async event => {
  const button = event.target.closest("button");
  if (!button || button.disabled) return;
  if (button.dataset.view) {
    if (button.dataset.view === "manage") {
      categoryFilter = "all";
      statusFilter = "all";
      $("#search").value = "";
    }
    showView(button.dataset.view);
    document.querySelector(`[data-view="${view}"]`).focus();
    return;
  }
  const { action, value, id, category } = button.dataset;
  const current = records.find(record => record.id === (id ?? editingId));
  switch (action) {
    case "preference": {
      if (!Object.hasOwn(preferenceOptions, value)) break;
      const next = { ...preferences, [value]: !preferences[value] };
      try {
        localStorage.setItem(preferencesKey, JSON.stringify(next));
      } catch {
        message("设置未能保存。");
        break;
      }
      preferences = next;
      document.documentElement.classList.toggle("dark-mode", preferences.dark);
      button.setAttribute("aria-checked", String(next[value]));
      renderLocalReminder();
      break;
    }
    case "add":
      openEditor({ category: categoryFilter !== "all" ? categoryFilter : undefined });
      break;
    case "details":
      if (current) openDetails(current);
      break;
    case "edit":
      if (current) {
        $("#details").close();
        if (view === "list") {
          categoryFilter = "all";
          statusFilter = "all";
          $("#search").value = "";
          showView("manage");
        }
        openEditor({ record: current });
      }
      break;
    case "category":
      categoryFilter = categoryFilter === value && view === "manage" ? "all" : value;
      statusFilter = "all";
      showView("manage");
      $("#category-nav").querySelector(`[data-value="${value}"]`)?.focus();
      break;
    case "status": {
      statusFilter = value;
      if (view === "list") {
        categoryFilter = "all";
        $("#search").value = "";
        showView("manage");
      } else {
        renderList();
      }
      $("#filters").querySelector(`[data-value="${value}"]`)?.focus({ preventScroll: true });
      break;
    }
    case "reset": categoryFilter = "all"; statusFilter = "all"; $("#search").value = ""; render(); $("#search").focus(); break;
    case "templates":
      showTemplateCategory(value ?? categoryFilter);
      $("#templates").showModal();
      $("#templates").scrollTop = 0;
      break;
    case "template-filter": showTemplateCategory(value); break;
    case "template":
      if ($("#templates").open) $("#templates").close();
      if ($("#editor").open) applyTemplateToEditor(value, category);
      else openEditor({ template: value, category });
      break;
    case "close": button.closest("dialog").close(); break;
    case "clear-demo":
      confirmAction("移除示例事项？", "你自己创建或修改的事项会保留。", () => {
        if (!commit(records.filter(record => !record.demo))) return false;
        message("示例已移除");
        return true;
      });
      break;
    case "delete":
      if (current) confirmAction("删除这项记录？", current.name, () => {
        if (!commit(records.filter(record => record.id !== current.id))) return false;
        $("#editor").close();
        message("事项已删除");
        return true;
      });
      break;
    case "confirm": if (pendingConfirmation?.()) $("#confirmation").close(); else message("保存失败，请检查浏览器存储权限。"); break;
    case "complete": {
      if (!current) break;
      const date = current.repeat === "yearly" && !current.done ? nextAnnualDate(current, today) : null;
      const updated = date ? { ...current, date, annualAnchor: current.annualAnchor ?? current.date } : { ...current, done: !current.done };
      if (commit(records.map(record => record.id === current.id ? updated : record))) {
        $("#editor").close();
        $("#details").close();
        message(date ? `本次已完成。下次到期 ${date.replaceAll("-", ".")}` : current.done ? "已恢复待处理" : "已标为处理完成");
      }
      break;
    }
    case "export-one": if (current) download([current]); break;
    case "export-all": download(records); break;
    case "month": {
      const anchor = `${calendarMonth}-15`;
      calendarMonth = shift(anchor, Number(value) * 31).slice(0, 7);
      selectedDay = "";
      renderCalendar();
      $("#calendar-view").querySelector(`[data-action="month"][data-value="${value}"]:not([disabled])`)?.focus();
      break;
    }
    case "today": calendarMonth = today.slice(0, 7); selectedDay = today; renderCalendar(true); break;
    case "date-shortcut": {
      const field = $("#item-form").elements.date;
      field.value = shift(localDate(), Number(value));
      field.dispatchEvent(new Event("input", { bubbles: true }));
      break;
    }
    case "apply-year": applyEditorYear($("#item-form")); break;
    case "day": selectedDay = value; renderCalendar(true); break;
    case "install":
      if (installEvent) {
        await installEvent.prompt();
        installEvent = null;
        renderSettings();
      }
      break;
  }
});

$("#confirmation").addEventListener("close", () => { pendingConfirmation = null; });
window.addEventListener("hashchange", () => showView(location.hash.slice(1)));
window.addEventListener("storage", event => {
  if (event.key === preferencesKey || event.key === null) preferences = loadPreferences();
  if (event.key === storageKey || event.key === null) {
    records = loadRecords();
  }
  if (event.key === storageKey || event.key === preferencesKey || event.key === null) {
    render();
  }
});
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installEvent = event;
  if (view === "reminders") renderSettings();
});

function refreshClock() {
  const now = new Date();
  const clock = $("#live-clock");
  const dateLabel = $("#live-date");
  const time = localClock.format(now);
  clock.textContent = time;
  clock.dateTime = time;
  const date = localDate(now);
  if (!dateLabel.textContent || date !== today) {
    dateLabel.textContent = `${date.replaceAll("-", ".")} · ${chineseWeekday.format(new Date(dayNumber(date) * 86_400_000))}`;
  }
  if (date !== today) {
    today = date;
    render();
  }
}
document.addEventListener("visibilitychange", refreshClock);
refreshClock();
setInterval(refreshClock, 1000);
showView(location.hash.slice(1));

if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  navigator.serviceWorker.register("./sw.js").catch(() => { /* Online operation does not require offline caching. */ });
}
