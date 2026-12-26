import os, random, string, time, uuid
from flask import Flask, request, jsonify, render_template

app = Flask(__name__)
Q_TIME = int(os.environ.get("EB_QTIME", "15"))
REVEAL = float(os.environ.get("EB_REVEAL", "4"))
PER_GAME = 10

CHARACTERS = [
 {"id": "tilki", "emoji": "🦊", "name": "Kurnaz Tilki", "color": "#ff8f3d"},
 {"id": "baykus", "emoji": "🦉", "name": "Bilge Baykuş", "color": "#8ec5ff"},
 {"id": "ejder", "emoji": "🐉", "name": "Kalem Ejderi", "color": "#7be495"},
 {"id": "aslan", "emoji": "🦁", "name": "Aslan Kral", "color": "#ffd97a"},
 {"id": "panda", "emoji": "🐼", "name": "Sakin Panda", "color": "#ffffff"},
 {"id": "unicorn", "emoji": "🦄", "name": "Işıl Tekboynuz", "color": "#ff9ad5"},
 {"id": "kurbaga", "emoji": "🐸", "name": "Zıpzıp Kurbağa", "color": "#b8e986"},
 {"id": "robot", "emoji": "🤖", "name": "Bilgin Robot", "color": "#c0c8d8"},
]
MODES = {
 "1v1": {"max": 2, "teams": False, "label": "1v1 Düello"},
 "2v2": {"max": 4, "teams": True, "label": "2v2 Takım Savaşı"},
 "3v3": {"max": 6, "teams": True, "label": "3v3 Takım Savaşı"},
 "ffa": {"max": 12, "teams": False, "label": "Herkes Tek (FFA)"},
}

def char_of(cid):
    return next((c for c in CHARACTERS if c["id"] == cid), CHARACTERS[0])

def pick_team(r):
    if not MODES.get(r.get("mode", "1v1"), {}).get("teams"):
        return None
    a = sum(1 for p in r["players"].values() if p.get("team") == "A")
    b = sum(1 for p in r["players"].values() if p.get("team") == "B")
    return "A" if a <= b else "B"

# 9. sınıf edebiyat soruları: [soru, şıklar, doğru indeks, kategori, kısa açıklama]
QUESTIONS = [
 ("Aşağıdakilerden hangisi şiirde mısra sonundaki ses benzerliğidir?", ["Redif","Kafiye","Aliterasyon","Teşhis"], 1, "Şiir Bilgisi", "Mısra sonundaki ses benzerliğine kafiye denir. Redif ise kafiyeden sonra tekrar eden aynı ek/kelimedir."),
 ("'Aaba' düzeniyle kafiyelenen, 4 mısralık nazım birimi hangisidir?", ["Bent","Beyit","Dörtlük","Üçlük"], 2, "Şiir Bilgisi", "4 mısralık nazım birimi dörtlüktür. Mani ve koşma gibi halk şiiri türleri dörtlükle yazılır."),
 ("İki mısradan oluşan nazım birimi hangisidir?", ["Üçlük","Beyit","Kıt'a","Rubai"], 1, "Şiir Bilgisi", "Beyit iki mısradan oluşur; divan şiirinin temel nazım birimidir."),
 ("Hece ölçüsünde bir mısranın ölçüsünü ne belirler?", ["Harf sayısı","Hece sayısı","Kelime sayısı","Satır uzunluğu"], 1, "Şiir Bilgisi", "Hece ölçüsünde mısranın hece sayısı ölçüsünü belirler (7'li, 8'li, 11'li kalıplar gibi)."),
 ("'Topu hızlıca attı.' cümlesinde durum zarfı hangisidir?", ["Topu","hızlıca","attı","hiçbiri"], 1, "Cümlenin Öğeleri", "'Hızlıca' sözcüğü fiilin nasıl yapıldığını bildirir; durum zarfıdır."),
 ("Hangisi sözcük türü bakımından diğerlerinden farklıdır?", ["güzellik","hızlı","sabır","umut"], 1, "Sözcük Türleri", "'Hızlı' sıfattır; diğerleri isimdir."),
 ("Hangisi kişisel anlatımlı bir metinde bulunmaz?", ["'Ben' dili","Gözlem","Nesnel yargı ağırlığı","Duygu"], 2, "Anlatım Türleri", "Kişisel anlatımda öznel yargılar ağır basar; nesnellik ön planda olmaz."),
 ("Divan-ı Lügat-it Türk'ün yazarı kimdir?", ["Kaşgarlı Mahmut","Yusuf Has Hacip","Ahmet Yesevi","Edip Ahmet"], 0, "Edebiyat Tarihi", "Divan-ı Lügat-it Türk, Kaşgarlı Mahmut tarafından 1072-1074 yılları arasında yazılmıştır."),
 ("Kutadgu Bilig'in yazarı kimdir?", ["Yusuf Has Hacip","Kaşgarlı Mahmut","Hoca Dehhani","Sultan Veled"], 0, "Edebiyat Tarihi", "Kutadgu Bilig (1070) Yusuf Has Hacip'e aittir; ilk Türk-İslam eserlerindendir."),
 ("Hangisi noktalama işaretlerinden biri değildir?", ["Virgül","Noktalı virgül","Tırnak","Büyük harf"], 3, "Noktalama", "'Büyük harf' bir yazım kuralıdır, noktalama işareti değildir. Virgül, noktalı virgül ve tırnak noktalama işaretleridir."),
 ("'Kitabı okudum.' cümlesinin öznesi hangisidir?", ["Kitabı","Okudum","Gizli özne (ben)","Hiçbiri"], 2, "Cümlenin Öğeleri", "Yüklem 'okudum' 1.tekil şahıstır; özne gizli 'ben'dir."),
 ("Hangisi bir sıfat tamlamasıdır?", ["güzel ev","evden eve","güzellik","koşmak"], 0, "Sözcük Türleri", "'Güzel ev' sıfat + isimden oluşan sıfat tamlamasıdır."),
 ("Mani türünün kafiye düzeni nasıldır?", ["aaab","abab","aaba","aaaa"], 2, "Şiir Bilgisi", "Maninin kafiye düzeni 'aaba'dır (1,2,4. mısralar kafiyeli, 3. serbest)."),
 ("Hangisi sözlü anlatım türüdür?", ["Roman","Hikâye","Sohbet","Mektup"], 2, "Anlatım Türleri", "Sohbet konuşmaya dayalı sözlü anlatım türüdür; roman/hikâye/mektup yazılıdır."),
 ("'Çocuklar parkta oynuyor.' cümlesinde dolaylı tümleç hangisidir?", ["Çocuklar","parkta","oynuyor","‑"], 1, "Cümlenin Öğeleri", "'Parkta' sözcüğü -ta ekiyle dolaylı tümleçtir."),
 ("Hangisi ikileme değildir?", ["koşa koşa","güzel güzel","ev ev","hızlı"], 3, "Sözcük Türleri", "'Hızlı' tek sözcüktür, ikileme değildir."),
 ("Atasözleri hangi anlatım geleneğine dayanır?", ["Sözlü","Yazılı","Görsel","Dijital"], 0, "Edebiyat Tarihi", "Atasözleri kuşaktan kuşağa sözlü aktarılan anonim halk ürünleridir."),
 ("Hangisi bir bağlaçtır?", ["ve","ev","güzel","koş"], 0, "Sözcük Türleri", "'Ve' bağlaçtır; cümlelere anlam katar, öğeleri bağlar."),
 ("Hangisi bir zarf (belirteç) değildir?", ["hızlıca","dün","ev","çok"], 2, "Sözcük Türleri", "'Ev' bir isimdir; zarf değildir. Diğerleri fiili niteleyen zarflardır."),
 ("Hangisi destan türüne örnektir?", ["Dede Korkut Hikâyeleri","Saz şiiri","Masal","Fabl"], 0, "Edebiyat Tarihi", "Dede Korkut Hikâyeleri Türk destan geleneğinin ürünlerindendir."),
 ("Hangisi aruz ölçüsüyle ilgili değildir?", ["Fâilâtün kalıbı","Divan şiirinde kullanılır","Kısa-uzun hece düzenine dayanır","Hece sayısına dayanır"], 3, "Şiir Bilgisi", "Aruz hece sayısına değil, açık/kapalı (kısa/uzun) hece düzenine dayanır ve divan şiirinde kullanılır."),
 ("Hangisi ünlem değildir?", ["Hey!","Ah!","Of!","Belki"], 3, "Sözcük Türleri", "'Belki' zarftır; ünlem heyecan/duygu bildirir."),
 ("Yazılı anlatım türlerinden biri hangisidir?", ["Söylev","Konferans","Deneme","Münazara"], 2, "Anlatım Türleri", "Deneme yazılı anlatım türüdür; söylev/konferans/münazara sözlüdür."),
 ("'Şair' sözcüğünün eş anlamlısı hangisidir?", ["Ozan","Yazar","Şarkıcı","Öğretmen"], 0, "Sözcük Türleri", "Şairin eş anlamlılarından biri 'ozan'dır."),
 ("Hangisi tamlayan (ilgi) eklerindendir?", ["-(n)in","-im","-sin","-lik"], 0, "Sözcük Türleri", "'-(n)in' tamlayan (ilgi) hal ekidir; '-im' iyelik, '-lik' yapım ekidir."),
 ("Hangisi bir terimdir?", ["Kafiye","Güzel","Ev","Hızlı"], 0, "Şiir Bilgisi", "Kafiye edebiyat terimidir; diğerleri terim değildir."),
 ("'Okula giderken yağmur yağdı.' cümlesinin yüklemi hangisidir?", ["yağmur","yağdı","giderken","okula"], 1, "Cümlenin Öğeleri", "Yüklem 'yağdı'dır; cümlenin yargısıdır."),
 ("Hangisi hikâye türünün özelliklerinden değildir?", ["Olay anlatılır","Az sayıda kahraman","Şiirsel dil zorunluluğu","Gerçek/hayalî olaylar"], 2, "Anlatım Türleri", "Hikâye düzyazı anlatır; şiir dili zorunlu değildir."),
]

rooms = {}

def new_code():
    while True:
        c = "".join(random.choices(string.ascii_uppercase + "23456789", k=5))
        if c not in rooms:
            return c

def clean_name(n):
    n = " ".join(str(n or "").split())[:16]
    return n or "Oyuncu"

def cleanup():
    now = time.time()
    for c in [c for c, r in rooms.items() if r["state"] == "finished" and now - r.get("finished_at", now) > 1800]:
        del rooms[c]

def tick(r):
    if r["state"] != "playing":
        return
    now = time.time()
    q = r["questions"][r["q"]]
    if r["reveal_at"] is None:
        both = all(p["answers"].get(r["q"]) is not None for p in r["players"].values())
        if both or now > r["q_start"] + Q_TIME:
            r["reveal_at"] = now
    if r["reveal_at"] is not None and now - r["reveal_at"] > REVEAL:
        r["q"] += 1
        if r["q"] >= len(r["questions"]):
            r["state"] = "finished"; r["finished_at"] = now
            if MODES.get(r.get("mode", "1v1"), {}).get("teams"):
                ta = sum(p["score"] for p in r["players"].values() if p.get("team") == "A")
                tb = sum(p["score"] for p in r["players"].values() if p.get("team") == "B")
                r["winner"] = "A" if ta > tb else ("B" if tb > ta else "tie")
            else:
                scores = sorted(r["players"].values(), key=lambda p: -p["score"])
                r["winner"] = scores[0]["pid"] if len(scores) > 1 and scores[0]["score"] > scores[1]["score"] else "tie"
        else:
            r["q_start"] = time.time(); r["reveal_at"] = None

def public_state(r, me):
    tick(r)
    now = time.time()
    players = []
    for p in r["players"].values():
        c = char_of(p.get("avatar"))
        players.append({"pid": p["pid"], "name": p["name"], "score": p["score"],
                        "correct": sum(1 for a in p["answers"].values() if a["correct"]),
                        "is_host": p["pid"] == r["host"], "avatar": c["emoji"], "char_name": c["name"],
                        "color": c["color"], "team": p.get("team"),
                        "answered": (r["state"] == "playing" and p["answers"].get(r["q"]) is not None)})
    mode_key = r.get("mode", "1v1")
    out = {"state": r["state"], "code": r["code"], "players": players, "mode": mode_key,
           "mode_label": MODES[mode_key]["label"], "max_players": MODES[mode_key]["max"],
           "team_scores": ({"A": sum(p["score"] for p in r["players"].values() if p.get("team") == "A"),
                            "B": sum(p["score"] for p in r["players"].values() if p.get("team") == "B")}
                           if MODES[mode_key]["teams"] else None),
           "you": me["pid"], "is_host": me["pid"] == r["host"],
           "time_limit": Q_TIME, "rematch_votes": len(r.get("rematch", set()))}
    if r["state"] == "playing":
        q = r["questions"][r["q"]]
        revealed = r["reveal_at"] is not None
        time_left = max(0.0, r["q_start"] + Q_TIME - now) if not revealed else 0.0
        out["question"] = {"index": r["q"] + 1, "total": len(r["questions"]), "text": q[0],
                           "options": q[1], "cat": q[3], "time_left": round(time_left, 1),
                           "revealed": revealed}
        if revealed:
            out["correct_idx"] = q[2]; out["explanation"] = q[4]
            out["results"] = [{"pid": p["pid"], "name": p["name"],
                               "choice": (p["answers"].get(r["q"]) or {}).get("choice"),
                               "correct": (p["answers"].get(r["q"]) or {}).get("correct", False),
                               "points": (p["answers"].get(r["q"]) or {}).get("points", 0)}
                              for p in r["players"].values()]
    if r["state"] == "finished":
        out["winner"] = r.get("winner")
    return out

def get_room_player():
    code = (request.args.get("code") or (request.json or {}).get("code") or "").strip().upper()
    pid = request.args.get("pid") or (request.json or {}).get("pid")
    r = rooms.get(code)
    if not r or pid not in r["players"]:
        return None, None, (jsonify({"error": "Oda bulunamadı veya oturumun düştü. Yeniden katıl."}), 404)
    return r, r["players"][pid], None

@app.get("/")
def index():
    return render_template("index.html")

@app.get("/api/meta")
def meta():
    return jsonify({"characters": CHARACTERS, "modes": MODES})

@app.post("/api/create")
def create():
    cleanup()
    d = request.json or {}
    name = clean_name(d.get("name"))
    mode = d.get("mode") if d.get("mode") in MODES else "1v1"
    code = new_code(); pid = uuid.uuid4().hex[:12]
    r = {"code": code, "host": pid, "state": "lobby", "mode": mode, "players": {},
         "questions": [], "q": 0, "q_start": 0, "reveal_at": None, "rematch": set()}
    r["players"][pid] = {"pid": pid, "name": name, "score": 0, "answers": {},
                         "avatar": char_of(d.get("avatar"))["id"], "team": None}
    r["players"][pid]["team"] = pick_team(r)
    rooms[code] = r
    return jsonify({"code": code, "pid": pid, "name": name, "mode": mode})

@app.post("/api/join")
def join():
    cleanup()
    d = request.json or {}
    code = str(d.get("code") or "").strip().upper()
    r = rooms.get(code)
    if not r: return jsonify({"error": "Oda bulunamadı. Kodu kontrol et."}), 404
    maxp = MODES[r.get("mode", "1v1")]["max"]
    if len(r["players"]) >= maxp: return jsonify({"error": f"Bu oda dolu ({maxp} oyuncu)."}), 403
    if r["state"] != "lobby": return jsonify({"error": "Oyun çoktan başladı."}), 403
    pid = uuid.uuid4().hex[:12]
    r["players"][pid] = {"pid": pid, "name": clean_name(d.get("name")), "score": 0, "answers": {},
                         "avatar": char_of(d.get("avatar"))["id"], "team": None}
    r["players"][pid]["team"] = pick_team(r)
    return jsonify({"code": code, "pid": pid, "name": r["players"][pid]["name"], "mode": r.get("mode", "1v1")})

@app.get("/api/state")
def state():
    r, me, err = get_room_player()
    if err: return err
    return jsonify(public_state(r, me))

@app.post("/api/start")
def start():
    r, me, err = get_room_player()
    if err: return err
    if me["pid"] != r["host"]: return jsonify({"error": "Oyunu sadece oda sahibi başlatabilir."}), 403
    mode = MODES[r.get("mode", "1v1")]; n = len(r["players"])
    if mode["teams"] and n < mode["max"]:
        return jsonify({"error": f"Takım modu için oda tam dolmalı: {n}/{mode['max']} oyuncu var."}), 400
    if not mode["teams"] and n < 2:
        return jsonify({"error": "En az 2 oyuncu gerekli."}), 400
    r["questions"] = random.sample(QUESTIONS, min(PER_GAME, len(QUESTIONS)))
    for p in r["players"].values(): p["score"] = 0; p["answers"] = {}
    r["state"] = "playing"; r["q"] = 0; r["q_start"] = time.time(); r["reveal_at"] = None; r["rematch"] = set()
    return jsonify(public_state(r, me))

@app.post("/api/answer")
def answer():
    r, me, err = get_room_player()
    if err: return err
    tick(r)
    if r["state"] != "playing" or r["reveal_at"] is not None:
        return jsonify({"error": "Bu soru cevaplanamaz."}), 400
    if me["answers"].get(r["q"]) is not None:
        return jsonify({"error": "Bu soruyu zaten cevapladın."}), 400
    try: choice = int((request.json or {}).get("choice"))
    except Exception: return jsonify({"error": "Geçersiz cevap."}), 400
    if not 0 <= choice <= 3: return jsonify({"error": "Geçersiz cevap."}), 400
    q = r["questions"][r["q"]]
    elapsed = max(0.0, time.time() - r["q_start"])
    correct = choice == q[2]
    points = 0
    if correct:
        points = 100 + int(50 * max(0.0, 1 - elapsed / Q_TIME))
        if not any(a.get("correct") for p in r["players"].values() for a in [p["answers"].get(r["q"])] if a):
            points += 20  # ilk doğru bonusu
    me["answers"][r["q"]] = {"choice": choice, "correct": correct, "points": points}
    me["score"] += points
    return jsonify(public_state(r, me))

@app.post("/api/rematch")
def rematch():
    r, me, err = get_room_player()
    if err: return err
    if r["state"] != "finished": return jsonify({"error": "Oyun bitmedi."}), 400
    r["rematch"].add(me["pid"])
    if len(r["rematch"]) >= len(r["players"]):
        r["questions"] = random.sample(QUESTIONS, min(PER_GAME, len(QUESTIONS)))
        for p in r["players"].values(): p["score"] = 0; p["answers"] = {}
        r["state"] = "playing"; r["q"] = 0; r["q_start"] = time.time(); r["reveal_at"] = None; r["rematch"] = set()
    return jsonify(public_state(r, me))

@app.post("/api/leave")
def leave():
    r, me, err = get_room_player()
    if err: return err
    del r["players"][me["pid"]]
    if not r["players"]: del rooms[r["code"]]
    else:
        if r["host"] == me["pid"]: r["host"] = next(iter(r["players"]))
        if r["state"] == "playing": r["state"] = "lobby"
    return jsonify({"ok": True})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "5077")), debug=False)
