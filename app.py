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

# 9. sınıf 1. dönem soruları (kolay): [soru, şıklar, doğru indeks, kategori, açıklama]
QUESTIONS = [
 ("Kahramanlık olaylarını anlatan, önce ağızdan ağza aktarılan uzun anlatılara ne ad verilir?", ["Masal","Destan","Roman","Tiyatro"], 1, "Destan Dönemi", "Destanlar kahramanlık olaylarını anlatır. Önce sözlü olarak anlatılır, sonra yazıya geçirilir."),
 ("Oğuz Kağan Destanı hangi destan türüne örnektir?", ["Yapay destan","Roman","Doğal destan","Fabl"], 2, "Destan Dönemi", "Doğal destanlar halkın ortak hayal gücüyle kendiliğinden oluşur. Oğuz Kağan Destanı bu türün en güzel örneğidir."),
 ("Doğal destanları oluşturan kimdir?", ["Halk","Tek bir yazar","Yabancı devletler","Gazeteciler"], 0, "Destan Dönemi", "Doğal destanlar tek bir kişinin değil, halkın ortak ürünüdür."),
 ("Dede Korkut, hikâyelerde hangi kimliğiyle tanınır?", ["Asker","Tüccar","Ressam","Bilge ve anlatıcı"], 3, "Destan Dönemi", "Dede Korkut, Oğuz Türklerinin bilgesidir ve hikâyeleri anlatan kişidir."),
 ("Dede Korkut Hikâyeleri hangi konuları anlatır?", ["Oğuzların yaşamı ve kahramanlıkları","Uzay yolculukları","Deniz ticareti","Yemek tarifleri"], 0, "Destan Dönemi", "Dede Korkut Hikâyeleri, Oğuz boylarının kahramanlıklarını ve yaşayışını anlatır."),
 ("Yazının olmadığı dönemlerde edebiyat hangi yolla kuşaktan kuşağa aktarıldı?", ["Gazeteyle","Mektupla","Ağızdan ağıza söyleyerek","Televizyonla"], 2, "Destan Dönemi", "Yazı yokken ürünler anlatıcıdan dinleyiciye aktarıldı. Buna sözlü edebiyat denir."),
 ("Hangisi bir Türk destanıdır?", ["Harry Potter","Romeo ve Juliet","Oğuz Kağan Destanı","Küçük Prens"], 2, "Destan Dönemi", "Oğuz Kağan Destanı, Türklerin en ünlü doğal destanıdır. Diğerleri başka kültürlere ait eserlerdir."),
 ("Hangisi Türk destanlarında işlenen konulardan biri değildir?", ["Kahramanlık","Savaş ve göç","Aşk","Hisse senedi fiyatları"], 3, "Destan Dönemi", "Türk destanlarında kahramanlık, savaş, göç ve aşk gibi konular işlenir."),
 ("Türklerin bilinen ilk yazılı metinleri hangisidir?", ["Kutadgu Bilig","Orhun Yazıtları","Divan-ı Lügat-it Türk","Bir aşk romanı"], 1, "İlk Yazılı Metinler", "Orhun Yazıtları, 8. yüzyılda dikilen Türklerin ilk yazılı belgeleridir."),
 ("Orhun Yazıtları hangi Türk devleti zamanında dikilmiştir?", ["Göktürkler","Osmanlılar","Selçuklular","Karahanlılar"], 0, "İlk Yazılı Metinler", "Yazıtlar, Göktürk Devleti zamanında dikilmiştir."),
 ("Orhun Yazıtları hangi yazıyla yazılmıştır?", ["Latin alfabesiyle","Arap alfabesiyle","Göktürk harfleriyle","Osmanlı alfabesiyle"], 2, "İlk Yazılı Metinler", "Yazıtlar, Türklerin kendi geliştirdiği Göktürk harfleriyle yazılmıştır."),
 ("Orhun Yazıtları adını nereden alır?", ["Bulunduğu Orhun Irmağı'ndan","Yazan kişiden","Bir kitap adından","Bir şarkıdan"], 0, "İlk Yazılı Metinler", "Yazıtlar, bugünkü Moğolistan'daki Orhun Irmağı çevresinde bulunduğu için bu adı almıştır."),
 ("Orhun Yazıtları kimlerin adına dikilmiştir?", ["Fatih ve Yavuz","Osman Bey ve Orhan Bey","Kül Tigin ve Bilge Kağan","Mete Han ve Attila"], 2, "İlk Yazılı Metinler", "En ünlü yazıtlar, Kül Tigin ve Bilge Kağan adına dikilenlerdir."),
 ("'Kutadgu Bilig' ne anlama gelir?", ["Türk sözlüğü","Mutluluk veren bilgi","Kahramanlık öyküsü","Yol haritası"], 1, "İlk İslami Dönem", "Kutadgu: mutluluk, bilig: bilgi. Eserde mutluluk yolları ve devlet yönetimi anlatılır."),
 ("Kutadgu Bilig hangi konularda öğüt verir?", ["Denizcilik","Yemek tarifi","Devlet yönetimi ve mutluluk yolları","Spor rehberi"], 2, "İlk İslami Dönem", "Eser, devleti ve insanı iyi yönetmenin yollarını anlatır."),
 ("'Divan-ı Lügat-it Türk' nasıl bir eserdir?", ["Sözlük","Roman","Destan","Oyun kitabı"], 0, "İlk İslami Dönem", "Türkçenin zenginliğini göstermek amacıyla yazılmış ilk sözlüktür."),
 ("'Atabetü'l Hakayık' ne anlama gelir?", ["Gerçeklerin eşiği","Mutluluk bilgisi","Türk sözlüğü","Kahramanlık destanı"], 0, "İlk İslami Dönem", "Eser adını 'eşik' ve 'gerçekler' sözcüklerinden alır; okuyucuya öğüt verir."),
 ("Ahmet Yesevi hangi tür şiirleriyle tanınır?", ["Koşma","Mani","Roman","Hikmet"], 3, "İlk İslami Dönem", "Ahmet Yesevi'nin şiirlerine hikmet denir; bunlar Divan-ı Hikmet'te toplanmıştır."),
 ("Hangisi ilk Müslüman Türk devletleri dönemi eseridir?", ["Nutuk","Kutadgu Bilig","Çalıkuşu","Kürk Mantolu Madonna"], 1, "İlk İslami Dönem", "Kutadgu Bilig, Karahanlılar döneminde yazılmıştır. Diğerleri çok sonraki dönemlere aittir."),
 ("Kültürün kuşaktan kuşağa aktarılmasını sağlayan temel araç nedir?", ["Para","Dil","Yol","Elektrik"], 1, "Dil ve Kültür", "Dil, kültürün taşıyıcısıdır. Atasözleri, destanlar ve türküler hep dille taşınır."),
 ("Türkçe hangi dil ailesinin üyesidir?", ["Hint-Avrupa","Sami","Ural-Altay","Çin-Tibet"], 2, "Dil ve Kültür", "Türkçe, Ural-Altay dil ailesinin Altay koluna bağlıdır."),
 ("Edebî metinler biçim bakımından hangi iki gruba ayrılır?", ["Şiir ve düzyazı","Roman ve öykü","Gazete ve dergi","Kitap ve defter"], 0, "Dil ve Kültür", "Metinler biçimce şiir (nazım) ve düzyazı (nesir) olarak ikiye ayrılır."),
 ("Bir kişinin yaşam öyküsü başkası tarafından yazılmışsa bu metne ne denir?", ["Günlük","Anı","Biyografi","Şiir"], 2, "Metin Türleri", "Biyografi, başkasının yazdığı yaşam öyküsüdür."),
 ("Kişinin kendi yaşam öyküsünü kendisinin yazmasına ne denir?", ["Otobiyografi","Biyografi","Fabl","Makale"], 0, "Metin Türleri", "'Oto' öneki 'kendi' demektir: kendi yaşam öyküsünü kendin yazarsan otobiyografi olur."),
 ("Yazarın başından geçen olayları anlattığı metin türü hangisidir?", ["Biyografi","Roman","Anı (hatıra)","Destan"], 2, "Metin Türleri", "Anı, yazarın kendi yaşadıklarını anlattığı metindir; 'hatıra' da denir."),
 ("Günlük (günce) hangi özelliğiyle tanınır?", ["Uzun roman olması","Olayların o gün, tarih belirterek yazılması","Kurgusal kahramanlar","Sadece şiirden oluşması"], 1, "Metin Türleri", "Günlükte olaylar, o gün yaşanırken tarih belirtilerek yazılır."),
 ("Şiirin her satırına ne ad verilir?", ["Paragraf","Sayfa","Bölüm","Dize (mısra)"], 3, "Metin Türleri", "Şiirin satırlarına dize (mısra) denir."),
 ("Hangisi sözlü edebiyat ürünü değildir?", ["Tekerleme","Roman","Bilmece","Atasözü"], 1, "Metin Türleri", "Destan, atasözü, bilmece ve tekerleme sözlü edebiyat ürünleridir; roman yazılı edebiyatın ürünüdür."),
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
