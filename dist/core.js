const Expiry = (() => {
  const dayMs = 86_400_000;
  const categories = {
    documents: { name: "证件", icon: "id", color: "sage", heading: "证件夹" },
    vehicle: { name: "车辆", icon: "car", color: "blue", heading: "车辆提醒" },
    finance: { name: "钱与权益", icon: "wallet", color: "ochre", heading: "钱与权益" },
    other: { name: "其他", icon: "grid", color: "violet", heading: "其他提醒" },
  };
  const templates = {
    documents: ["身份证", "驾驶证", "护照", "港澳通行证", "港澳签注", "居住证签注", "执业注册证书"],
    vehicle: ["机动车年检", "交强险", "商业车险"],
    finance: ["信用卡还款日", "信用卡卡片有效期", "租房合同", "商业保险续保", "会员订阅", "免费试用"],
    other: ["电子产品保修", "体检", "疫苗"],
  };
  const leads = [0, 1, 3, 7, 14, 30, 60, 90, 180, "6m"];

  function recordCategory(record) {
    if (record.category === "accounts") return "other";
    if (record.category === "protection") {
      return /保险|续保|医保|医疗险|重疾险|意外险|寿险|年金险/.test(record.name) ? "finance" : "other";
    }
    return record.category;
  }

  function localDate(now = new Date()) {
    return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((part, index) =>
      String(part).padStart(index === 0 ? 4 : 2, "0")).join("-");
  }

  function dayNumber(iso) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return NaN;
    const timestamp = Date.parse(iso + "T00:00:00Z");
    if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== iso) return NaN;
    return timestamp / dayMs;
  }

  function shift(iso, days) {
    return new Date((dayNumber(iso) + days) * dayMs).toISOString().slice(0, 10);
  }

  function delta(date, today = localDate()) {
    return dayNumber(date) - dayNumber(today);
  }

  function leadDays(record) {
    if (record.lead !== "6m") return record.lead;
    const reminder = new Date(dayNumber(record.date) * dayMs);
    const day = reminder.getUTCDate();
    reminder.setUTCDate(1);
    reminder.setUTCMonth(reminder.getUTCMonth() - 6);
    const lastDay = new Date(Date.UTC(reminder.getUTCFullYear(), reminder.getUTCMonth() + 1, 0)).getUTCDate();
    reminder.setUTCDate(Math.min(day, lastDay));
    return dayNumber(record.date) - reminder.getTime() / dayMs;
  }

  function describe(days) {
    if (days < 0) return `已过期 ${-days} 天`;
    if (days === 0) return "今天到期";
    return `${days} 天后到期`;
  }

  function anniversary(anchor, year) {
    const [, month, day] = anchor.split("-").map(Number);
    const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
    return [year, month, Math.min(day, lastDay)].map(part => String(part).padStart(2, "0")).join("-");
  }

  function nextAnnualDate(record, today = localDate()) {
    const anchor = record.annualAnchor ?? record.date;
    let year = Math.max(Number(record.date.slice(0, 4)) + 1, Number(today.slice(0, 4)));
    if (year > 9999) return null;
    const due = anniversary(anchor, year);
    if (due > today) return due;
    year += 1;
    return year <= 9999 ? anniversary(anchor, year) : null;
  }

  function priority(days) {
    if (days < 0) return "late";
    if (days <= 7) return "soon";
    if (days <= 30) return "month";
    return "later";
  }

  function sorted(records) {
    return records.slice().sort((first, second) =>
      Number(first.done) - Number(second.done) ||
      first.date.localeCompare(second.date) || first.name.localeCompare(second.name, "zh-CN"));
  }

  function validRecord(record) {
    return record && typeof record.id === "string" && typeof record.name === "string" &&
      record.name.trim() && Object.hasOwn(categories, recordCategory(record)) &&
      record.date >= "1900-01-01" && Number.isFinite(dayNumber(record.date)) &&
      leads.includes(record.lead) && typeof record.note === "string" && typeof record.done === "boolean" &&
      (record.repeat === undefined || record.repeat === "yearly") &&
      (record.annualAnchor === undefined || Number.isFinite(dayNumber(record.annualAnchor)));
  }

  function sample(today) {
    return [
      ["年度体检预约", "other", -2, 7, "重新预约体检"],
      ["信用卡卡片有效期", "finance", 3, 7, "留意换卡后的自动扣费"],
      ["机动车年检", "vehicle", 6, 7, "核对车辆检验有效期"],
      ["视频会员续费", "finance", 12, 3, "续费前确认是否继续使用"],
      ["护照", "documents", 24, "6m", "出行前确认目的地的证件要求"],
      ["电子产品保修", "other", 47, 14, "查看购买凭证和保修条款"],
    ].map(([name, category, offset, lead, note], index) => ({
      id: "demo-" + index, name, category, date: shift(today, offset), lead, note, done: false, demo: true,
    }));
  }

  function escapeCalendar(value) {
    return value.replaceAll("\\", "\\\\").replace(/\r\n|\r|\n/g, "\\n")
      .replaceAll(",", "\\,").replaceAll(";", "\\;");
  }

  function fold(line) {
    const encoder = new TextEncoder();
    let output = "";
    let length = 0;
    for (const character of line) {
      const bytes = encoder.encode(character).length;
      if (length + bytes > 75) {
        output += "\r\n ";
        length = 1;
      }
      output += character;
      length += bytes;
    }
    return output;
  }

  function calendarFile(records, now = new Date()) {
    const stamp = now.toISOString().replace(/[-:]|\.\d{3}/g, "");
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Daoqi List//Reminders//ZH", "CALSCALE:GREGORIAN"];
    for (const record of sorted(records).filter(record => !record.done && !record.demo)) {
      const date = record.date.replaceAll("-", "");
      const days = leadDays(record);
      const recurrence = record.repeat === "yearly" && record.lead !== "6m"
        ? [(record.annualAnchor ?? record.date).endsWith("-02-29") ? "RRULE:FREQ=YEARLY;BYMONTH=2;BYMONTHDAY=-1" : "RRULE:FREQ=YEARLY"]
        : [];
      lines.push(
        "BEGIN:VEVENT", `UID:${escapeCalendar(record.id)}@daoqi-list`, `DTSTAMP:${stamp}`,
        `DTSTART:${date}T090000`, `DTEND:${date}T091500`, `SUMMARY:${escapeCalendar(`${record.name}到期`)}`,
        `DESCRIPTION:${escapeCalendar(record.note)}`, "TRANSP:TRANSPARENT", ...recurrence,
        "BEGIN:VALARM", "ACTION:DISPLAY", `TRIGGER:${days ? `-P${days}D` : "PT0M"}`,
        `DESCRIPTION:${escapeCalendar(record.name + "到期提醒")}`, "END:VALARM", "END:VEVENT",
      );
    }
    return lines.concat("END:VCALENDAR").map(fold).join("\r\n") + "\r\n";
  }

  return { categories, templates, recordCategory, leadDays, localDate, dayNumber, shift, delta, describe, priority, sorted, validRecord, sample, calendarFile, nextAnnualDate };
})();

if (typeof module !== "undefined") module.exports = Expiry;
