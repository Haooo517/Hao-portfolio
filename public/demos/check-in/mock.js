// 展示版的假後端：攔下前後台送出的請求，用瀏覽器裡的假資料回應，不連任何伺服器。
(() => {
  const API = "https://demo.invalid/exec";
  const KEY = "check-in-demo-v1";
  const DAYS = [["2026/9/1", "第一天報到"], ["2026/9/2", "第二天報到"], ["2026/9/3", "第三天報到"]];
  const TYPES = ["報到狀態", "遲到", "離營狀態", "回營狀態", "午餐", "晚餐"];
  const TODAY = 1; // 展示時「正在進行」的是第二天
  const DEPTS = [
    ["A1", "資訊工程學系", "資工", "Computer Science", "CSIE"],
    ["A1", "數學系", "數學", "Mathematics", "MATH"],
    ["A2", "物理學系", "物理", "Physics", "PHY"],
    ["B1", "英語學系", "英語", "English", "ENG"],
    ["B1", "歷史學系", "歷史", "History", "HIS"],
    ["C1", "美術學系", "美術", "Fine Arts", "ART"],
    ["C2", "音樂學系", "音樂", "Music", "MUS"],
    ["D1", "體育學系", "體育", "Physical Education", "PE"],
  ];
  const COURSES = [
    ["A", "方塊世界入門", "Intro to Block Worlds", "林老師"], ["B", "手沖咖啡", "Pour-over Coffee", "陳老師"],
    ["C", "桌遊設計", "Board Game Design", "黃老師"], ["D", "街頭攝影", "Street Photography", "吳老師"],
    ["E", "即興劇場", "Improv Theatre", "周老師"],
    ["F", "城市散步", "City Walks", "許老師"], ["G", "聲音採集", "Field Recording", "鄭老師"], ["H", "植物染", "Natural Dyeing", "蔡老師"],
    ["I", "獨立出版", "Zine Making", "楊老師"], ["J", "英文脫口秀", "Stand-up in English", "Ms. Lee"],
  ].map(([code, name, nameEn, teacher]) => ({ code, name, nameEn, teacher, teacherEn: teacher, desc: `${name}的示範課程，內容是編的。`, descEn: `${nameEn}, a made-up course.`, capacity: 20 }));
  const ELECTIVES = [
    ["K1", "夜間觀星", "Stargazing", "羅老師", "2026/9/2 19:00", "2026/9/2 21:00", "頂樓平台", 30],
    ["K2", "手作吉他弦鑰", "Craft Workshop", "宋老師", "2026/9/2 19:30", "2026/9/2 21:00", "工藝教室", 16],
    ["K3", "校園夜跑", "Night Run", "謝老師", "2026/9/3 18:00", "2026/9/3 19:00", "操場", 40],
    ["K4", "黑膠聆聽會", "Vinyl Listening", "范老師", "2026/9/3 18:30", "2026/9/3 20:00", "視聽室", 24],
  ].map(([code, name, nameEn, teacher, start, end, location, capacity]) => ({ code, name, nameEn, teacher, start, end, location, capacity }));
  const CLASH = [["K1", "K2"], ["K3", "K4"]]; // 時間重疊的兩兩一組
  const FAMILY = "林陳黃張李王吳劉蔡楊許鄭";
  const GIVEN = ["小橘", "方塊", "草地", "火把", "木板", "紅石", "鐵鎬", "南瓜", "史萊", "鑽石", "羊毛", "礦車", "海晶", "螢石", "蜂蜜", "竹子"];
  const HEADERS = ["學系", "班/組別", "學號", "姓名", ...DAYS.flatMap(([d, n]) => TYPES.map((t) => `${d} ${n} ${t}`)), "課程"];
  const COL = (day, type) => 4 + day * 6 + type;
  const msg = (zh, en) => ({ zh, en });
  const CLOSED = { status: "error", message: msg("展示版沒有開放這個功能", "Not available in the demo") };

  const seed = () => {
    let s = 20260901;
    const r = () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
    const pick = (a) => a[Math.floor(r() * a.length)];
    const rows = (n, make) => Array.from({ length: n }, (_, i) => make(i + 1));
    const freshman = rows(96, (i) => {
      const row = [DEPTS[(i - 1) % DEPTS.length][1], "", `D${String(i).padStart(3, "0")}`, FAMILY[Math.floor(r() * FAMILY.length)] + pick(GIVEN)];
      const meal = r() < 0.18 ? "素" : "葷";
      DAYS.forEach(([d], k) => {
        const leave = r() < 0.04;
        const came = k < TODAY ? r() < 0.95 : k === TODAY && i > 12 && r() < 0.6;
        const late = came && r() < 0.12;
        const at = new Date(`${d} 0${late ? 9 : 8}:${String(10 + Math.floor(r() * 45))}:${String(10 + Math.floor(r() * 49))}`);
        const eat = k <= TODAY ? (r() < 0.06 ? "不吃" : meal) : "";
        row.push(leave ? "請假" : came ? at.toISOString() : "", came && !leave && late ? "是" : "", "", "", leave ? "" : eat, leave ? "" : eat);
      });
      row.push(i > 12 && r() < 0.8 ? pick(COURSES).code : "");
      return row;
    });
    const crew = (n, p, groups) => rows(n, (i) => [groups[i % groups.length], "", `${p}${String(i).padStart(3, "0")}`, FAMILY[Math.floor(r() * FAMILY.length)] + pick(GIVEN),
      ...DAYS.flatMap(([d], k) => [k <= TODAY && r() < 0.9 ? new Date(`${d} 07:${String(10 + Math.floor(r() * 45))}:00`).toISOString() : "", "", "", "", "", ""]), ""]);
    return {
      freshman,
      counselor: crew(16, "C", DEPTS.map((d) => d[1])),
      staff: crew(12, "S", ["場地組", "器材組", "餐食組"]),
      leader: crew(8, "L", ["活動組", "課程組"]),
      notes: {}, prefs: {},
    };
  };

  let db;
  const load = () => { try { db = JSON.parse(localStorage.getItem(KEY)); } catch {} if (!db?.freshman) db = seed(); };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch {} };
  const find = (id) => db.freshman.find((s) => s[2].toUpperCase() === String(id || "").trim().toUpperCase());

  const metadata = (sheet) => {
    const rows = db[sheet];
    if (sheet === "staff" || sheet === "leader")
      return [...new Set(rows.map((r) => r[0]))].map((g) => ({ fullName: g, shortName: g, deptShort: g, squad: "", group: "", cls: "", key: `${g}\0\0`, count: rows.filter((r) => r[0] === g).length }));
    return DEPTS.map(([squad, full, short, en, enShort]) => ({
      fullName: full, shortName: short, deptShort: short, squad, group: "", cls: "", key: `${full}\0\0`,
      enName: `Department of ${en}`, enShort, deptEnName: `Department of ${en}`, deptEnShort: enShort, count: rows.filter((r) => r[0] === full).length,
    }));
  };

  const stats = (sheet) => {
    const byDept = {}, byDate = {}, courseByDept = {}, courseList = [];
    const cell = () => ({ checkin: { total: 0, present: 0, late: 0, absent: 0, excused: 0 }, lunch: { meat: 0, veg: 0, none: 0, empty: 0 }, dinner: { meat: 0, veg: 0, none: 0, empty: 0 } });
    const meal = (v) => (v === "葷" ? "meat" : v === "素" ? "veg" : v === "不吃" ? "none" : "empty");
    db[sheet].forEach((s) => {
      const key = `${s[0]}\0\0`;
      const dept = (byDept[key] ??= {});
      DAYS.forEach(([d], k) => {
        const v = s[COL(k, 0)];
        const kind = v === "請假" ? "excused" : !v ? "absent" : s[COL(k, 1)] ? "late" : "present";
        for (const box of [(dept[d] ??= cell()), (byDate[d] ??= cell())]) {
          box.checkin.total++; box.checkin[kind]++;
          box.lunch[meal(s[COL(k, 4)])]++; box.dinner[meal(s[COL(k, 5)])]++;
        }
      });
      if (sheet === "freshman") {
        const c = s[HEADERS.length - 1] || "未選";
        for (const box of [(dept.course ??= {}), (byDate.course ??= {})]) box[c] = (box[c] || 0) + 1;
        const row = (courseByDept[c] ??= {}); // 課程 → 學系
        row[key] = (row[key] || 0) + 1;
        courseList.push({ id: s[2], name: s[3], dept: s[0], cls: "", group: "", scope: "", unit: s[0], prefs: db.prefs[s[2]] || "", course: c === "未選" ? "" : c });
      }
    });
    return { byDate, byDept, courseByDept, courseList, courseCodes: [...COURSES.map((c) => c.code), "未選"] };
  };

  const activities = () => DAYS.map(([d, name], i) => ({ name, code: "0000", row: i + 2, start: `${d} 08:00:00`, end: `${d} 12:00:00`, targets: ["freshman"] }));

  const post = (b) => {
    // 新生端
    if (!b.action) {
      const s = find(b.studentId);
      if (!s) return b.lookup ? { status: "error" } : { status: "error", message: msg("查無此學號，展示版請輸入 D001 到 D096", "ID not found. Try D001 to D096") };
      if (b.lookup) return { status: "ok", name: s[3], needAllergy: false };
      const at = COL(TODAY, 0);
      if (s[at] && s[at] !== "請假") return { status: "already", name: s[3], message: msg("你今天已經簽到過了", "You have already checked in today") };
      s[at] = new Date().toISOString();
      if (b.mealLunch) s[COL(TODAY, 4)] = b.mealLunch;
      return { status: "success", name: s[3], message: msg("歡迎！", "Welcome!") };
    }
    switch (b.action) {
      case "validateToken": return { valid: true };
      case "courseLookup": { const s = find(b.studentId); return s ? { status: "ok", name: s[3], hasSubmitted: !!db.prefs[s[2]] || !!s[HEADERS.length - 1], previousPrefs: "", isBilingual: false } : { status: "error" }; }
      case "submitPreferences": { const s = find(b.studentId); if (s) { db.prefs[s[2]] = b.preferences || "-"; s[HEADERS.length - 1] = String(b.preferences || "A").match(/[A-J]/)?.[0] || "A"; } return { status: "success" }; }
      // 管理端
      case "login": return { status: "success", role: "管理員", identity: "展示帳號" };
      case "getDashboardData": {
        const sheet = db[b.targetSheet] ? b.targetSheet : "freshman";
        const st = /stats/i.test(b.activeTab);
        return {
          status: "success", headers: HEADERS, metadata: metadata(sheet), statsMode: st, stats: st ? stats(sheet) : {},
          students: st ? [] : db[sheet], studentRows: st ? [] : db[sheet].map((_, i) => i + 2),
          columnInfo: {}, courseConfig: COURSES, deptGroupShort: {}, deptGroupEn: {}, scopeEn: {},
        };
      }
      case "getLeaveNotes": return { status: "success", notes: db.notes[b.studentId] || {} };
      case "setLeave": {
        const s = find(b.studentId), c = HEADERS.indexOf(b.dateHeader);
        if (!s || c < 0) return CLOSED;
        s[c] = b.leave ? "請假" : "";
        (db.notes[s[2]] ??= {})[b.dateHeader] = b.leave ? b.reason : "";
        return { status: "success" };
      }
      case "setMeal": case "setDepartReturn": {
        const s = find(b.studentId), c = HEADERS.indexOf(b.dateHeader);
        if (!s || c < 0) return CLOSED;
        s[c] = b.action === "setMeal" ? b.value : b.set ? b.timestamp : "";
        return { status: "success" };
      }
      case "setMealBulk": {
        let cells = 0; const who = new Set();
        db.freshman.forEach((s) => DAYS.forEach((_, k) => [4, 5].forEach((t) => { if (!s[COL(k, t)] && s[COL(k, 0)] !== "請假") { s[COL(k, t)] = b.value; cells++; who.add(s[2]); } })));
        return { status: "success", students: who.size, cells };
      }
      case "updateCells": b.updates.forEach((u) => { const s = db[b.targetSheet]?.[u.row - 2]; if (s) s[u.col] = u.value; }); return { status: "success" };
      case "appendRow": if (db[b.targetSheet].some((s) => s[2] === b.values[2])) return { status: "duplicate_id" }; db[b.targetSheet].push(b.values); return { status: "success" };
      case "getActivityConfig": return { status: "success", activities: activities() };
      case "getRotatingToken": return { status: "success", token: Math.random().toString(36).slice(2, 10), secondsLeft: 30, windowSec: 30, eventName: DAYS[TODAY][1], accessCode: "0000", code: "0000" };
      case "runCourseMatching": {
        const sd = b.seed ?? Math.floor(Math.random() * 1e6); let x = sd + 1, n = 0; const preview = [];
        db.freshman.forEach((s) => {
          x = (x * 1103515245 + 12345) & 0x7fffffff;
          const c = db.prefs[s[2]]?.match(/[A-J]/)?.[0] || COURSES[x % COURSES.length].code; n++;
          preview.push({ id: s[2], name: s[3], dept: s[0], course: c, assigned: c });
          if (!b.dryRun) s[HEADERS.length - 1] = c;
        });
        return { status: "success", matched: n, totalCandidates: n, unmatched: [], seed: sd, preview, squadFilled: [], randomFilled: [], guaranteed: 0, backupSheet: "main_backup" };
      }
      case "getElectiveSignups": {
        const by = Object.fromEntries(ELECTIVES.map((e) => [e.code, e]));
        const students = db.freshman.flatMap((s, i) => {
          const codes = ELECTIVES.filter((_, k) => (i * 7 + k * 5) % 11 < 2).map((e) => e.code);
          if (!codes.length) return [];
          const conflicts = CLASH.filter(([x, y]) => codes.includes(x) && codes.includes(y)).map(([x, y]) => ({ a: by[x], b: by[y] }));
          return [{ id: s[2], name: s[3], dept: s[0], codes, conflicts, conflictCount: conflicts.length }];
        });
        const byCourse = {};
        students.forEach((s) => s.codes.forEach((c) => (byCourse[c] = (byCourse[c] || 0) + 1)));
        return {
          status: "success", electives: ELECTIVES, students, byCourse, signedUpStudents: students.length,
          totalSignups: students.reduce((n, s) => n + s.codes.length, 0), conflictStudents: students.filter((s) => s.conflictCount),
        };
      }
      default: return CLOSED;
    }
  };

  const real = window.fetch.bind(window);
  window.fetch = async (url, opt = {}) => {
    if (!String(url).startsWith(API)) return real(url, opt);
    load();
    const u = new URL(url);
    let out;
    if (u.searchParams.get("action") === "getStatus")
      out = u.searchParams.get("type") === "course"
        ? { status: "open", eventName: "課程志願序", courseConfig: COURSES }
        : { status: "open", eventName: DAYS[TODAY][1], endTime: "", mealLunchEnabled: true, mealDinnerEnabled: false, requiresCode: false };
    else out = post(JSON.parse(opt.body || "{}"));
    save();
    await new Promise((r) => setTimeout(r, 180));
    return new Response(JSON.stringify(out), { headers: { "content-type": "application/json" } });
  };

  // 管理端直接以展示帳號進入，並開啟自動刷新
  if (/\/admin(\/|$)/.test(location.pathname) || document.currentScript?.dataset.admin) {
    try {
      if (!sessionStorage.getItem("ci-demo")) {
        localStorage.setItem("attendance_admin_session", JSON.stringify({ id: "demo", role: "管理員", identity: "展示帳號", lang: "zh" }));
        sessionStorage.setItem("ci-demo", "1");
      }
    } catch {}
  }
  window.resetCheckInDemo = () => { localStorage.removeItem(KEY); location.reload(); };
})();
