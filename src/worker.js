import { QUESTIONS, CHARACTERS, MODES } from "./data.js";

const Q_TIME = 15, REVEAL = 4, PER_GAME = 10;
const now = () => Date.now() / 1000;
const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json" } });
const err = (msg, status) => json({ error: msg }, status);
const cleanName = n => (" " + String(n ?? "").split(/\s+/).join(" ")).trim().slice(0, 16) || "Oyuncu";
const charOf = id => CHARACTERS.find(c => c.id === id) || CHARACTERS[0];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
const newCode = () => Array.from({ length: 5 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");
const newPid = () => crypto.randomUUID().replace(/-/g, "").slice(0, 12);

function pickTeam(room) {
  if (!MODES[room.mode]?.teams) return null;
  const a = room.players.filter(p => p.team === "A").length;
  const b = room.players.filter(p => p.team === "B").length;
  return a <= b ? "A" : "B";
}
const byPid = (room, pid) => room.players.find(p => p.pid === pid);

function tick(room) {
  if (room.state !== "playing") return false;
  const t = now();
  if (room.reveal_at === null) {
    const all = room.players.length > 0 && room.players.every(p => p.answers[room.q] !== undefined);
    if (all || t > room.q_start + Q_TIME) room.reveal_at = t;
    else return false;
  }
  if (t - room.reveal_at > REVEAL) {
    room.q++;
    room.reveal_at = null;
    room.q_start = t;
    if (room.q >= room.questions.length) {
      room.state = "finished"; room.finished_at = t;
      if (MODES[room.mode].teams) {
        const ta = room.players.filter(p => p.team === "A").reduce((s, p) => s + p.score, 0);
        const tb = room.players.filter(p => p.team === "B").reduce((s, p) => s + p.score, 0);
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

function publicState(room, me) {
  const players = room.players.map(p => {
    const c = charOf(p.avatar);
    return { pid: p.pid, name: p.name, score: p.score, correct: Object.values(p.answers).filter(a => a.correct).length,
      is_host: p.pid === room.host, avatar: c.emoji, char_name: c.name, color: c.color, team: p.team,
      answered: room.state === "playing" && p.answers[room.q] !== undefined };
  });
  const out = { state: room.state, code: room.code, players, mode: room.mode, mode_label: MODES[room.mode].label,
    max_players: MODES[room.mode].max,
    team_scores: MODES[room.mode].teams ? { A: room.players.filter(p => p.team === "A").reduce((s, p) => s + p.score, 0),
      B: room.players.filter(p => p.team === "B").reduce((s, p) => s + p.score, 0) } : null,
    you: me.pid, is_host: me.pid === room.host, time_limit: Q_TIME, rematch_votes: room.rematch.length };
  if (room.state === "playing") {
    const q = room.questions[room.q], revealed = room.reveal_at !== null;
    out.question = { index: room.q + 1, total: room.questions.length, text: q[0], options: q[1], cat: q[3],
      time_left: revealed ? 0 : Math.max(0, +(room.q_start + Q_TIME - now()).toFixed(1)), revealed };
    if (revealed) {
      out.correct_idx = q[2]; out.explanation = q[4];
      out.results = room.players.map(p => { const a = p.answers[room.q];
        return { pid: p.pid, name: p.name, choice: a ? a.choice : null, correct: a ? a.correct : false, points: a ? a.points : 0 }; });
    }
  }
  if (room.state === "finished") out.winner = room.winner;
  return out;
}

export class RoomDO {
  constructor(ctx, env) { this.ctx = ctx; this.env = env; this.room = null; }
  async load() { if (!this.room) this.room = (await this.ctx.storage.get("room")) || null; }
  async save() { if (this.room) await this.ctx.storage.put("room", this.room); }
  async alarm() { this.room = null; await this.ctx.storage.deleteAll(); }
  async maybeFinishAlarm(prev) {
    if (prev !== "finished" && this.room.state === "finished")
      await this.ctx.storage.setAlarm(Date.now() + 1800_000);
  }
  async fetch(req) {
    const url = new URL(req.url), path = url.pathname;
    await this.load();
    const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
    const room = this.room;
    const needRoom = () => room ? null : err("Oda bulunamadı veya oturumun düştü. Yeniden katıl.", 404);
    const needPlayer = () => { const m = room && byPid(room, body.pid || url.searchParams.get("pid")); return m || err("Oturum bulunamadı.", 404); };

    if (path === "/init") {
      if (room) return err("exists", 409);
      const mode = MODES[body.mode] ? body.mode : "1v1";
      this.room = { code: body.code, host: body.pid, state: "lobby", mode, players: [], questions: [], q: 0, q_start: 0, reveal_at: null, rematch: [], winner: null };
      const p = { pid: body.pid, name: cleanName(body.name), score: 0, answers: {}, avatar: charOf(body.avatar).id, team: null };
      this.room.players.push(p); p.team = pickTeam(this.room);
      await this.save();
      return json({ code: body.code, pid: body.pid, name: p.name, mode });
    }
    if (path === "/join") {
      if (needRoom()) return needRoom();
      const maxp = MODES[room.mode].max;
      if (room.players.length >= maxp) return err(`Bu oda dolu (${maxp} oyuncu).`, 403);
      if (room.state !== "lobby") return err("Oyun çoktan başladı.", 403);
      const p = { pid: body.pid, name: cleanName(body.name), score: 0, answers: {}, avatar: charOf(body.avatar).id, team: null };
      room.players.push(p); p.team = pickTeam(room);
      await this.save();
      return json({ code: room.code, pid: p.pid, name: p.name, mode: room.mode });
    }
    // kalan uçlar oyuncu ister
    const np = needRoom() ? needRoom() : (!byPid(room, body.pid || url.searchParams.get("pid")) ? err("Oturum bulunamadı.", 404) : null);
    if (np) return np;
    const me = byPid(room, body.pid || url.searchParams.get("pid"));
    const prev = tick(room);

    if (path === "/state") {
      if (prev) await this.save();
      await this.maybeFinishAlarm(prev);
      return json(publicState(room, me));
    }
    if (path === "/start") {
      if (me.pid !== room.host) return err("Oyunu sadece oda sahibi başlatabilir.", 403);
      const mode = MODES[room.mode], n = room.players.length;
      if (mode.teams && n < mode.max) return err(`Takım modu için oda tam dolmalı: ${n}/${mode.max} oyuncu var.`, 400);
      if (!mode.teams && n < 2) return err("En az 2 oyuncu gerekli.", 400);
      room.questions = shuffle([...QUESTIONS]).slice(0, Math.min(PER_GAME, QUESTIONS.length));
      for (const p of room.players) { p.score = 0; p.answers = {}; }
      room.state = "playing"; room.q = 0; room.q_start = now(); room.reveal_at = null; room.rematch = []; room.winner = null;
      await this.save();
      return json(publicState(room, me));
    }
    if (path === "/answer") {
      if (room.state !== "playing" || room.reveal_at !== null) return err("Bu soru cevaplanamaz.", 400);
      if (me.answers[room.q] !== undefined) return err("Bu soruyu zaten cevapladın.", 400);
      const choice = Number(body.choice);
      if (!Number.isInteger(choice) || choice < 0 || choice > 3) return err("Geçersiz cevap.", 400);
      const q = room.questions[room.q], elapsed = Math.max(0, now() - room.q_start);
      const correct = choice === q[2];
      let points = 0;
      if (correct) {
        points = 100 + Math.floor(50 * Math.max(0, 1 - elapsed / Q_TIME));
        if (!room.players.some(p => p.answers[room.q]?.correct)) points += 20;
      }
      me.answers[room.q] = { choice, correct, points }; me.score += points;
      tick(room); await this.save();
      return json(publicState(room, me));
    }
    if (path === "/rematch") {
      if (room.state !== "finished") return err("Oyun bitmedi.", 400);
      if (!room.rematch.includes(me.pid)) room.rematch.push(me.pid);
      if (room.rematch.length >= room.players.length) {
        room.questions = shuffle([...QUESTIONS]).slice(0, Math.min(PER_GAME, QUESTIONS.length));
        for (const p of room.players) { p.score = 0; p.answers = {}; }
        room.state = "playing"; room.q = 0; room.q_start = now(); room.reveal_at = null; room.rematch = []; room.winner = null;
      }
      await this.save();
      return json(publicState(room, me));
    }
    if (path === "/leave") {
      room.players = room.players.filter(p => p.pid !== me.pid);
      if (room.players.length === 0) { this.room = null; await this.ctx.storage.deleteAll(); return json({ ok: true }); }
      if (room.host === me.pid) room.host = room.players[0].pid;
      if (room.state === "playing") room.state = "lobby";
      await this.save();
      return json({ ok: true });
    }
    return err("Bulunamadı", 404);
  }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(req);
    if (url.pathname === "/api/meta") return json({ characters: CHARACTERS, modes: MODES });
    if (url.pathname === "/api/create") {
      const body = await req.json().catch(() => ({}));
      for (let i = 0; i < 6; i++) {
        const code = newCode(), pid = newPid();
        const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
        const r = await stub.fetch("http://do/init", { method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, pid, name: body.name, mode: body.mode, avatar: body.avatar }) });
        if (r.status === 200) return r;
      }
      return err("Oda oluşturulamadı, tekrar dene.", 500);
    }
    if (url.pathname === "/api/join") {
      const body = await req.json().catch(() => ({}));
      const code = String(body.code || "").trim().toUpperCase();
      if (!code) return err("Oda kodu gerekli.", 400);
      body.pid = newPid(); body.code = code;
      const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
      return stub.fetch("http://do/join", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    }
    // state / start / answer / rematch / leave
    let code;
    if (url.pathname === "/api/state") {
      code = url.searchParams.get("code") || "";
      const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
      return stub.fetch("http://do/state?pid=" + encodeURIComponent(url.searchParams.get("pid") || ""));
    }
    const body = await req.json().catch(() => ({}));
    code = String(body.code || "").trim().toUpperCase();
    const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
    return stub.fetch("http://do" + url.pathname.slice(4), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  }
};
