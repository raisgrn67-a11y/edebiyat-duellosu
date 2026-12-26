var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/data.js
var QUESTIONS = [["A\u015Fa\u011F\u0131dakilerden hangisi \u015Fiirde m\u0131sra sonundaki ses benzerli\u011Fidir?", ["Redif", "Kafiye", "Aliterasyon", "Te\u015Fhis"], 1, "\u015Eiir Bilgisi", "M\u0131sra sonundaki ses benzerli\u011Fine kafiye denir. Redif ise kafiyeden sonra tekrar eden ayn\u0131 ek/kelimedir."], ["'Aaba' d\xFCzeniyle kafiyelenen, 4 m\u0131sral\u0131k naz\u0131m birimi hangisidir?", ["Bent", "Beyit", "D\xF6rtl\xFCk", "\xDC\xE7l\xFCk"], 2, "\u015Eiir Bilgisi", "4 m\u0131sral\u0131k naz\u0131m birimi d\xF6rtl\xFCkt\xFCr. Mani ve ko\u015Fma gibi halk \u015Fiiri t\xFCrleri d\xF6rtl\xFCkle yaz\u0131l\u0131r."], ["\u0130ki m\u0131sradan olu\u015Fan naz\u0131m birimi hangisidir?", ["\xDC\xE7l\xFCk", "Beyit", "K\u0131t'a", "Rubai"], 1, "\u015Eiir Bilgisi", "Beyit iki m\u0131sradan olu\u015Fur; divan \u015Fiirinin temel naz\u0131m birimidir."], ["Hece \xF6l\xE7\xFCs\xFCnde bir m\u0131sran\u0131n \xF6l\xE7\xFCs\xFCn\xFC ne belirler?", ["Harf say\u0131s\u0131", "Hece say\u0131s\u0131", "Kelime say\u0131s\u0131", "Sat\u0131r uzunlu\u011Fu"], 1, "\u015Eiir Bilgisi", "Hece \xF6l\xE7\xFCs\xFCnde m\u0131sran\u0131n hece say\u0131s\u0131 \xF6l\xE7\xFCs\xFCn\xFC belirler (7'li, 8'li, 11'li kal\u0131plar gibi)."], ["'Topu h\u0131zl\u0131ca att\u0131.' c\xFCmlesinde durum zarf\u0131 hangisidir?", ["Topu", "h\u0131zl\u0131ca", "att\u0131", "hi\xE7biri"], 1, "C\xFCmlenin \xD6\u011Feleri", "'H\u0131zl\u0131ca' s\xF6zc\xFC\u011F\xFC fiilin nas\u0131l yap\u0131ld\u0131\u011F\u0131n\u0131 bildirir; durum zarf\u0131d\u0131r."], ["Hangisi s\xF6zc\xFCk t\xFCr\xFC bak\u0131m\u0131ndan di\u011Ferlerinden farkl\u0131d\u0131r?", ["g\xFCzellik", "h\u0131zl\u0131", "sab\u0131r", "umut"], 1, "S\xF6zc\xFCk T\xFCrleri", "'H\u0131zl\u0131' s\u0131fatt\u0131r; di\u011Ferleri isimdir."], ["Hangisi ki\u015Fisel anlat\u0131ml\u0131 bir metinde bulunmaz?", ["'Ben' dili", "G\xF6zlem", "Nesnel yarg\u0131 a\u011F\u0131rl\u0131\u011F\u0131", "Duygu"], 2, "Anlat\u0131m T\xFCrleri", "Ki\u015Fisel anlat\u0131mda \xF6znel yarg\u0131lar a\u011F\u0131r basar; nesnellik \xF6n planda olmaz."], ["Divan-\u0131 L\xFCgat-it T\xFCrk'\xFCn yazar\u0131 kimdir?", ["Ka\u015Fgarl\u0131 Mahmut", "Yusuf Has Hacip", "Ahmet Yesevi", "Edip Ahmet"], 0, "Edebiyat Tarihi", "Divan-\u0131 L\xFCgat-it T\xFCrk, Ka\u015Fgarl\u0131 Mahmut taraf\u0131ndan 1072-1074 y\u0131llar\u0131 aras\u0131nda yaz\u0131lm\u0131\u015Ft\u0131r."], ["Kutadgu Bilig'in yazar\u0131 kimdir?", ["Yusuf Has Hacip", "Ka\u015Fgarl\u0131 Mahmut", "Hoca Dehhani", "Sultan Veled"], 0, "Edebiyat Tarihi", "Kutadgu Bilig (1070) Yusuf Has Hacip'e aittir; ilk T\xFCrk-\u0130slam eserlerindendir."], ["Hangisi noktalama i\u015Faretlerinden biri de\u011Fildir?", ["Virg\xFCl", "Noktal\u0131 virg\xFCl", "T\u0131rnak", "B\xFCy\xFCk harf"], 3, "Noktalama", "'B\xFCy\xFCk harf' bir yaz\u0131m kural\u0131d\u0131r, noktalama i\u015Fareti de\u011Fildir. Virg\xFCl, noktal\u0131 virg\xFCl ve t\u0131rnak noktalama i\u015Faretleridir."], ["'Kitab\u0131 okudum.' c\xFCmlesinin \xF6znesi hangisidir?", ["Kitab\u0131", "Okudum", "Gizli \xF6zne (ben)", "Hi\xE7biri"], 2, "C\xFCmlenin \xD6\u011Feleri", "Y\xFCklem 'okudum' 1.tekil \u015Fah\u0131st\u0131r; \xF6zne gizli 'ben'dir."], ["Hangisi bir s\u0131fat tamlamas\u0131d\u0131r?", ["g\xFCzel ev", "evden eve", "g\xFCzellik", "ko\u015Fmak"], 0, "S\xF6zc\xFCk T\xFCrleri", "'G\xFCzel ev' s\u0131fat + isimden olu\u015Fan s\u0131fat tamlamas\u0131d\u0131r."], ["Mani t\xFCr\xFCn\xFCn kafiye d\xFCzeni nas\u0131ld\u0131r?", ["aaab", "abab", "aaba", "aaaa"], 2, "\u015Eiir Bilgisi", "Maninin kafiye d\xFCzeni 'aaba'd\u0131r (1,2,4. m\u0131sralar kafiyeli, 3. serbest)."], ["Hangisi s\xF6zl\xFC anlat\u0131m t\xFCr\xFCd\xFCr?", ["Roman", "Hik\xE2ye", "Sohbet", "Mektup"], 2, "Anlat\u0131m T\xFCrleri", "Sohbet konu\u015Fmaya dayal\u0131 s\xF6zl\xFC anlat\u0131m t\xFCr\xFCd\xFCr; roman/hik\xE2ye/mektup yaz\u0131l\u0131d\u0131r."], ["'\xC7ocuklar parkta oynuyor.' c\xFCmlesinde dolayl\u0131 t\xFCmle\xE7 hangisidir?", ["\xC7ocuklar", "parkta", "oynuyor", "\u2011"], 1, "C\xFCmlenin \xD6\u011Feleri", "'Parkta' s\xF6zc\xFC\u011F\xFC -ta ekiyle dolayl\u0131 t\xFCmle\xE7tir."], ["Hangisi ikileme de\u011Fildir?", ["ko\u015Fa ko\u015Fa", "g\xFCzel g\xFCzel", "ev ev", "h\u0131zl\u0131"], 3, "S\xF6zc\xFCk T\xFCrleri", "'H\u0131zl\u0131' tek s\xF6zc\xFCkt\xFCr, ikileme de\u011Fildir."], ["Atas\xF6zleri hangi anlat\u0131m gelene\u011Fine dayan\u0131r?", ["S\xF6zl\xFC", "Yaz\u0131l\u0131", "G\xF6rsel", "Dijital"], 0, "Edebiyat Tarihi", "Atas\xF6zleri ku\u015Faktan ku\u015Fa\u011Fa s\xF6zl\xFC aktar\u0131lan anonim halk \xFCr\xFCnleridir."], ["Hangisi bir ba\u011Fla\xE7t\u0131r?", ["ve", "ev", "g\xFCzel", "ko\u015F"], 0, "S\xF6zc\xFCk T\xFCrleri", "'Ve' ba\u011Fla\xE7t\u0131r; c\xFCmlelere anlam katar, \xF6\u011Feleri ba\u011Flar."], ["Hangisi bir zarf (belirte\xE7) de\u011Fildir?", ["h\u0131zl\u0131ca", "d\xFCn", "ev", "\xE7ok"], 2, "S\xF6zc\xFCk T\xFCrleri", "'Ev' bir isimdir; zarf de\u011Fildir. Di\u011Ferleri fiili niteleyen zarflard\u0131r."], ["Hangisi destan t\xFCr\xFCne \xF6rnektir?", ["Dede Korkut Hik\xE2yeleri", "Saz \u015Fiiri", "Masal", "Fabl"], 0, "Edebiyat Tarihi", "Dede Korkut Hik\xE2yeleri T\xFCrk destan gelene\u011Finin \xFCr\xFCnlerindendir."], ["Hangisi aruz \xF6l\xE7\xFCs\xFCyle ilgili de\u011Fildir?", ["F\xE2il\xE2t\xFCn kal\u0131b\u0131", "Divan \u015Fiirinde kullan\u0131l\u0131r", "K\u0131sa-uzun hece d\xFCzenine dayan\u0131r", "Hece say\u0131s\u0131na dayan\u0131r"], 3, "\u015Eiir Bilgisi", "Aruz hece say\u0131s\u0131na de\u011Fil, a\xE7\u0131k/kapal\u0131 (k\u0131sa/uzun) hece d\xFCzenine dayan\u0131r ve divan \u015Fiirinde kullan\u0131l\u0131r."], ["Hangisi \xFCnlem de\u011Fildir?", ["Hey!", "Ah!", "Of!", "Belki"], 3, "S\xF6zc\xFCk T\xFCrleri", "'Belki' zarft\u0131r; \xFCnlem heyecan/duygu bildirir."], ["Yaz\u0131l\u0131 anlat\u0131m t\xFCrlerinden biri hangisidir?", ["S\xF6ylev", "Konferans", "Deneme", "M\xFCnazara"], 2, "Anlat\u0131m T\xFCrleri", "Deneme yaz\u0131l\u0131 anlat\u0131m t\xFCr\xFCd\xFCr; s\xF6ylev/konferans/m\xFCnazara s\xF6zl\xFCd\xFCr."], ["'\u015Eair' s\xF6zc\xFC\u011F\xFCn\xFCn e\u015F anlaml\u0131s\u0131 hangisidir?", ["Ozan", "Yazar", "\u015Eark\u0131c\u0131", "\xD6\u011Fretmen"], 0, "S\xF6zc\xFCk T\xFCrleri", "\u015Eairin e\u015F anlaml\u0131lar\u0131ndan biri 'ozan'd\u0131r."], ["Hangisi tamlayan (ilgi) eklerindendir?", ["-(n)in", "-im", "-sin", "-lik"], 0, "S\xF6zc\xFCk T\xFCrleri", "'-(n)in' tamlayan (ilgi) hal ekidir; '-im' iyelik, '-lik' yap\u0131m ekidir."], ["Hangisi bir terimdir?", ["Kafiye", "G\xFCzel", "Ev", "H\u0131zl\u0131"], 0, "\u015Eiir Bilgisi", "Kafiye edebiyat terimidir; di\u011Ferleri terim de\u011Fildir."], ["'Okula giderken ya\u011Fmur ya\u011Fd\u0131.' c\xFCmlesinin y\xFCklemi hangisidir?", ["ya\u011Fmur", "ya\u011Fd\u0131", "giderken", "okula"], 1, "C\xFCmlenin \xD6\u011Feleri", "Y\xFCklem 'ya\u011Fd\u0131'd\u0131r; c\xFCmlenin yarg\u0131s\u0131d\u0131r."], ["Hangisi hik\xE2ye t\xFCr\xFCn\xFCn \xF6zelliklerinden de\u011Fildir?", ["Olay anlat\u0131l\u0131r", "Az say\u0131da kahraman", "\u015Eiirsel dil zorunlulu\u011Fu", "Ger\xE7ek/hayal\xEE olaylar"], 2, "Anlat\u0131m T\xFCrleri", "Hik\xE2ye d\xFCzyaz\u0131 anlat\u0131r; \u015Fiir dili zorunlu de\u011Fildir."]];
var CHARACTERS = [{ "id": "tilki", "emoji": "\u{1F98A}", "name": "Kurnaz Tilki", "color": "#ff8f3d" }, { "id": "baykus", "emoji": "\u{1F989}", "name": "Bilge Bayku\u015F", "color": "#8ec5ff" }, { "id": "ejder", "emoji": "\u{1F409}", "name": "Kalem Ejderi", "color": "#7be495" }, { "id": "aslan", "emoji": "\u{1F981}", "name": "Aslan Kral", "color": "#ffd97a" }, { "id": "panda", "emoji": "\u{1F43C}", "name": "Sakin Panda", "color": "#ffffff" }, { "id": "unicorn", "emoji": "\u{1F984}", "name": "I\u015F\u0131l Tekboynuz", "color": "#ff9ad5" }, { "id": "kurbaga", "emoji": "\u{1F438}", "name": "Z\u0131pz\u0131p Kurba\u011Fa", "color": "#b8e986" }, { "id": "robot", "emoji": "\u{1F916}", "name": "Bilgin Robot", "color": "#c0c8d8" }];
var MODES = { "1v1": { "max": 2, "teams": false, "label": "1v1 D\xFCello" }, "2v2": { "max": 4, "teams": true, "label": "2v2 Tak\u0131m Sava\u015F\u0131" }, "3v3": { "max": 6, "teams": true, "label": "3v3 Tak\u0131m Sava\u015F\u0131" }, "ffa": { "max": 12, "teams": false, "label": "Herkes Tek (FFA)" } };

// src/worker.js
var Q_TIME = 15;
var REVEAL = 4;
var PER_GAME = 10;
var now = /* @__PURE__ */ __name(() => Date.now() / 1e3, "now");
var json = /* @__PURE__ */ __name((obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json" } }), "json");
var err = /* @__PURE__ */ __name((msg, status) => json({ error: msg }, status), "err");
var cleanName = /* @__PURE__ */ __name((n) => (" " + String(n ?? "").split(/\s+/).join(" ")).trim().slice(0, 16) || "Oyuncu", "cleanName");
var charOf = /* @__PURE__ */ __name((id) => CHARACTERS.find((c) => c.id === id) || CHARACTERS[0], "charOf");
var shuffle = /* @__PURE__ */ __name((a) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}, "shuffle");
var newCode = /* @__PURE__ */ __name(() => Array.from({ length: 5 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join(""), "newCode");
var newPid = /* @__PURE__ */ __name(() => crypto.randomUUID().replace(/-/g, "").slice(0, 12), "newPid");
function pickTeam(room) {
  if (!MODES[room.mode]?.teams) return null;
  const a = room.players.filter((p) => p.team === "A").length;
  const b = room.players.filter((p) => p.team === "B").length;
  return a <= b ? "A" : "B";
}
__name(pickTeam, "pickTeam");
var byPid = /* @__PURE__ */ __name((room, pid) => room.players.find((p) => p.pid === pid), "byPid");
function tick(room) {
  if (room.state !== "playing") return false;
  const t = now();
  if (room.reveal_at === null) {
    const all = room.players.length > 0 && room.players.every((p) => p.answers[room.q] !== void 0);
    if (all || t > room.q_start + Q_TIME) room.reveal_at = t;
    else return false;
  }
  if (t - room.reveal_at > REVEAL) {
    room.q++;
    room.reveal_at = null;
    room.q_start = t;
    if (room.q >= room.questions.length) {
      room.state = "finished";
      room.finished_at = t;
      if (MODES[room.mode].teams) {
        const ta = room.players.filter((p) => p.team === "A").reduce((s, p) => s + p.score, 0);
        const tb = room.players.filter((p) => p.team === "B").reduce((s, p) => s + p.score, 0);
        room.winner = ta > tb ? "A" : tb > ta ? "B" : "tie";
      } else {
        const sc = [...room.players].sort((x, y) => y.score - x.score);
        room.winner = sc.length > 1 && sc[0].score > sc[1].score ? sc[0].pid : "tie";
      }
      return "finished";
    }
    return "next";
  }
  return "revealed";
}
__name(tick, "tick");
function publicState(room, me) {
  const players = room.players.map((p) => {
    const c = charOf(p.avatar);
    return {
      pid: p.pid,
      name: p.name,
      score: p.score,
      correct: Object.values(p.answers).filter((a) => a.correct).length,
      is_host: p.pid === room.host,
      avatar: c.emoji,
      char_name: c.name,
      color: c.color,
      team: p.team,
      answered: room.state === "playing" && p.answers[room.q] !== void 0
    };
  });
  const out = {
    state: room.state,
    code: room.code,
    players,
    mode: room.mode,
    mode_label: MODES[room.mode].label,
    max_players: MODES[room.mode].max,
    team_scores: MODES[room.mode].teams ? {
      A: room.players.filter((p) => p.team === "A").reduce((s, p) => s + p.score, 0),
      B: room.players.filter((p) => p.team === "B").reduce((s, p) => s + p.score, 0)
    } : null,
    you: me.pid,
    is_host: me.pid === room.host,
    time_limit: Q_TIME,
    rematch_votes: room.rematch.length
  };
  if (room.state === "playing") {
    const q = room.questions[room.q], revealed = room.reveal_at !== null;
    out.question = {
      index: room.q + 1,
      total: room.questions.length,
      text: q[0],
      options: q[1],
      cat: q[3],
      time_left: revealed ? 0 : Math.max(0, +(room.q_start + Q_TIME - now()).toFixed(1)),
      revealed
    };
    if (revealed) {
      out.correct_idx = q[2];
      out.explanation = q[4];
      out.results = room.players.map((p) => {
        const a = p.answers[room.q];
        return { pid: p.pid, name: p.name, choice: a ? a.choice : null, correct: a ? a.correct : false, points: a ? a.points : 0 };
      });
    }
  }
  if (room.state === "finished") out.winner = room.winner;
  return out;
}
__name(publicState, "publicState");
var RoomDO = class {
  static {
    __name(this, "RoomDO");
  }
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.room = null;
  }
  async load() {
    if (!this.room) this.room = await this.ctx.storage.get("room") || null;
  }
  async save() {
    if (this.room) await this.ctx.storage.put("room", this.room);
  }
  async alarm() {
    this.room = null;
    await this.ctx.storage.deleteAll();
  }
  async maybeFinishAlarm(prev) {
    if (prev !== "finished" && this.room.state === "finished")
      await this.ctx.storage.setAlarm(Date.now() + 18e5);
  }
  async fetch(req) {
    const url = new URL(req.url), path = url.pathname;
    await this.load();
    const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
    const room = this.room;
    const needRoom = /* @__PURE__ */ __name(() => room ? null : err("Oda bulunamad\u0131 veya oturumun d\xFC\u015Ft\xFC. Yeniden kat\u0131l.", 404), "needRoom");
    const needPlayer = /* @__PURE__ */ __name(() => {
      const m = room && byPid(room, body.pid || url.searchParams.get("pid"));
      return m || err("Oturum bulunamad\u0131.", 404);
    }, "needPlayer");
    if (path === "/init") {
      if (room) return err("exists", 409);
      const mode = MODES[body.mode] ? body.mode : "1v1";
      this.room = { code: body.code, host: body.pid, state: "lobby", mode, players: [], questions: [], q: 0, q_start: 0, reveal_at: null, rematch: [], winner: null };
      const p = { pid: body.pid, name: cleanName(body.name), score: 0, answers: {}, avatar: charOf(body.avatar).id, team: null };
      this.room.players.push(p);
      p.team = pickTeam(this.room);
      await this.save();
      return json({ code: body.code, pid: body.pid, name: p.name, mode });
    }
    if (path === "/join") {
      if (needRoom()) return needRoom();
      const maxp = MODES[room.mode].max;
      if (room.players.length >= maxp) return err(`Bu oda dolu (${maxp} oyuncu).`, 403);
      if (room.state !== "lobby") return err("Oyun \xE7oktan ba\u015Flad\u0131.", 403);
      const p = { pid: body.pid, name: cleanName(body.name), score: 0, answers: {}, avatar: charOf(body.avatar).id, team: null };
      room.players.push(p);
      p.team = pickTeam(room);
      await this.save();
      return json({ code: room.code, pid: p.pid, name: p.name, mode: room.mode });
    }
    const np = needRoom() ? needRoom() : !byPid(room, body.pid || url.searchParams.get("pid")) ? err("Oturum bulunamad\u0131.", 404) : null;
    if (np) return np;
    const me = byPid(room, body.pid || url.searchParams.get("pid"));
    const prev = tick(room);
    if (path === "/state") {
      if (prev) await this.save();
      await this.maybeFinishAlarm(prev);
      return json(publicState(room, me));
    }
    if (path === "/start") {
      if (me.pid !== room.host) return err("Oyunu sadece oda sahibi ba\u015Flatabilir.", 403);
      const mode = MODES[room.mode], n = room.players.length;
      if (mode.teams && n < mode.max) return err(`Tak\u0131m modu i\xE7in oda tam dolmal\u0131: ${n}/${mode.max} oyuncu var.`, 400);
      if (!mode.teams && n < 2) return err("En az 2 oyuncu gerekli.", 400);
      room.questions = shuffle([...QUESTIONS]).slice(0, Math.min(PER_GAME, QUESTIONS.length));
      for (const p of room.players) {
        p.score = 0;
        p.answers = {};
      }
      room.state = "playing";
      room.q = 0;
      room.q_start = now();
      room.reveal_at = null;
      room.rematch = [];
      room.winner = null;
      await this.save();
      return json(publicState(room, me));
    }
    if (path === "/answer") {
      if (room.state !== "playing" || room.reveal_at !== null) return err("Bu soru cevaplanamaz.", 400);
      if (me.answers[room.q] !== void 0) return err("Bu soruyu zaten cevaplad\u0131n.", 400);
      const choice = Number(body.choice);
      if (!Number.isInteger(choice) || choice < 0 || choice > 3) return err("Ge\xE7ersiz cevap.", 400);
      const q = room.questions[room.q], elapsed = Math.max(0, now() - room.q_start);
      const correct = choice === q[2];
      let points = 0;
      if (correct) {
        points = 100 + Math.floor(50 * Math.max(0, 1 - elapsed / Q_TIME));
        if (!room.players.some((p) => p.answers[room.q]?.correct)) points += 20;
      }
      me.answers[room.q] = { choice, correct, points };
      me.score += points;
      tick(room);
      await this.save();
      return json(publicState(room, me));
    }
    if (path === "/rematch") {
      if (room.state !== "finished") return err("Oyun bitmedi.", 400);
      if (!room.rematch.includes(me.pid)) room.rematch.push(me.pid);
      if (room.rematch.length >= room.players.length) {
        room.questions = shuffle([...QUESTIONS]).slice(0, Math.min(PER_GAME, QUESTIONS.length));
        for (const p of room.players) {
          p.score = 0;
          p.answers = {};
        }
        room.state = "playing";
        room.q = 0;
        room.q_start = now();
        room.reveal_at = null;
        room.rematch = [];
        room.winner = null;
      }
      await this.save();
      return json(publicState(room, me));
    }
    if (path === "/leave") {
      room.players = room.players.filter((p) => p.pid !== me.pid);
      if (room.players.length === 0) {
        this.room = null;
        await this.ctx.storage.deleteAll();
        return json({ ok: true });
      }
      if (room.host === me.pid) room.host = room.players[0].pid;
      if (room.state === "playing") room.state = "lobby";
      await this.save();
      return json({ ok: true });
    }
    return err("Bulunamad\u0131", 404);
  }
};
var worker_default = {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(req);
    if (url.pathname === "/api/meta") return json({ characters: CHARACTERS, modes: MODES });
    if (url.pathname === "/api/create") {
      const body2 = await req.json().catch(() => ({}));
      for (let i = 0; i < 6; i++) {
        const code2 = newCode(), pid = newPid();
        const stub2 = env.ROOMS.get(env.ROOMS.idFromName(code2));
        const r = await stub2.fetch("http://do/init", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code: code2, pid, name: body2.name, mode: body2.mode, avatar: body2.avatar })
        });
        if (r.status === 200) return r;
      }
      return err("Oda olu\u015Fturulamad\u0131, tekrar dene.", 500);
    }
    if (url.pathname === "/api/join") {
      const body2 = await req.json().catch(() => ({}));
      const code2 = String(body2.code || "").trim().toUpperCase();
      if (!code2) return err("Oda kodu gerekli.", 400);
      body2.pid = newPid();
      body2.code = code2;
      const stub2 = env.ROOMS.get(env.ROOMS.idFromName(code2));
      return stub2.fetch("http://do/join", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body2) });
    }
    let code;
    if (url.pathname === "/api/state") {
      code = url.searchParams.get("code") || "";
      const stub2 = env.ROOMS.get(env.ROOMS.idFromName(code));
      return stub2.fetch("http://do/state?pid=" + encodeURIComponent(url.searchParams.get("pid") || ""));
    }
    const body = await req.json().catch(() => ({}));
    code = String(body.code || "").trim().toUpperCase();
    const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
    return stub.fetch("http://do" + url.pathname.slice(4), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  }
};

// ../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// ../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    const body = JSON.stringify(error);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-0ZNMpm/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = worker_default;

// ../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-0ZNMpm/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  RoomDO,
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=worker.js.map
