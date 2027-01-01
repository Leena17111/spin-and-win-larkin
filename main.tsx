import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ShieldCheck,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize,
  Star,
  Check,
  X,
  Eye,
  EyeOff,
  Timer,
  RefreshCw,
  Trophy,
} from "lucide-react";
import "@fontsource/fredoka/latin-700.css";
import "@fontsource/nunito/latin-800.css";
import { quiz, acts } from "./data";
import { Wheel, Cat, Icon, colors } from "./Art";
import Scene, { objects, risks } from "./Scene";
import "./style.css";
if (location.protocol.startsWith("http") && "serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js").catch(() => {});
let context: AudioContext,
  enabled = true;
function tone(freq: number, duration = 0.12, delay = 0) {
  if (!enabled) return;
  try {
    context ??= new AudioContext();
    context.resume();
    const o = context.createOscillator(),
      g = context.createGain(),
      t = context.currentTime + delay;
    o.frequency.value = freq;
    o.type = "triangle";
    o.connect(g).connect(context.destination);
    g.gain.setValueAtTime(0.16, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + duration);
    o.start(t);
    o.stop(t + duration);
  } catch {}
}
function cheer() {
  [560, 810, 1130, 1630].forEach((f, i) => tone(f, 0.44, i * 0.096));
}
function random(n: number) {
  let r;
  do {
    r = crypto.getRandomValues(new Uint32Array(1))[0];
  } while (r >= 4294967296 - (4294967296 % n));
  return r % n;
}
function deck(n: number) {
  let a = Array.from({ length: n }, (_, i) => i);
  for (let j = n - 1; j > 0; j--) {
    const k = random(j + 1);
    [a[j], a[k]] = [a[k], a[j]];
  }
  return a;
}
function decks() {
  return [deck(6), deck(quiz.length), deck(acts.length)];
}
function Confetti() {
  return (
    <div className="confetti">
      {Array.from({ length: 78 }, (_, j) => (
        <i
          key={j}
          style={{
            left: ((j * 37) % 100) + "%",
            background: colors[j % 4],
            animationDelay: (-j % 7) * 0.47 + "s",
            animationDuration: 2.6 + (j % 5) * 0.45 + "s",
          }}
        />
      ))}
    </div>
  );
}
function App() {
  const [l, language] = useState(0),
    [sound, setSound] = useState(true),
    [turn, setTurn] = useState(0),
    [scores, score] = useState([0, 0]),
    [extra, bonus] = useState(false),
    [phase, setPhase] = useState("idle"),
    [angle, rotate] = useState(0),
    [index, land] = useState(-1),
    [id, select] = useState(0),
    [found, find] = useState<number[]>([]),
    [time, count] = useState(0),
    [reward, setReward] = useState(-1),
    [pulse, tick] = useState(0);
  const packs = useRef<number[][] | null>(null),
    start = useRef(0),
    end = useRef(0),
    locked = useRef(false);

  packs.current ??= decks();
  const t = (ms: string, en: string) => (l ? en : ms),
    team = t("Pasukan", "Team"),
    who = (j: number) => team + " " + (j ? "B" : "A"),
    active = turn % 2,
    cat = index % 4;
  const labels = [
    t("Cari!", "Spot It!"),
    t("Jawab Pantas!", "Quick Fire!"),
    t("Lakonkan!", "Act It Out!"),
    t("Nasib Baik!", "Lucky Spin!"),
  ];
  const rewards = [
    t("Dapat 2 mata!", "Gain 2 points!"),
    t("Dapat 1 mata!", "Gain 1 point!"),
    t("Kedua-dua pasukan dapat 1 mata!", "Both teams gain 1 point!"),
    t("Pusing sekali lagi!", "Spin again!"),
  ];
  const idle = phase === "idle",
    spinning = phase === "spin",
    finished = phase === "win",
    result = phase === "result",
    playing = phase === "play",
    tie = scores[0] === scores[1],
    winner = Number(scores[1] > scores[0]);
  useEffect(() => {
    document.documentElement.lang = l ? "en" : "ms";
    document.title = t("Pusing & Menang!", "Spin & Win!") + " • Team Eagles";
  }, [l]);
  function reset() {
    setTurn(0);
    score([0, 0]);
    bonus(false);
    rotate(0);
    land(-1);
    setPhase("idle");
    packs.current = decks();
    locked.current = false;
    find([]);
    tone(640);
  }
  function spin() {
    if (!idle || locked.current) return;
    locked.current = true;
    tone(430);
    land(random(8));
    setPhase("spin");
    find([]);
    setReward(-1);
    start.current = angle;
  }
  useEffect(() => {
    if (!spinning) return;
    const initial = start.current,
      distance =
        1800 + ((((360 - (initial % 360) - index * 45) % 360) + 360) % 360);
    let frame = 0,
      prev = Math.floor((initial + 22.5) / 45),
      begin = performance.now();
    function animate(now: number) {
      const p = Math.min(1, Math.max(0, (now - begin) / 4100)),
        a = initial + distance * (1 - (1 - p) ** 3),
        sector = Math.floor((a + 22.5) / 45);
      rotate(a);
      if (prev !== sector) {
        tick((v) => v + 1);
        tone(1240, 0.045);
        prev = sector;
      }
      if (p < 1) frame = requestAnimationFrame(animate);
      else {
        select(cat === 3 ? 0 : packs.current![cat].pop()!);
        setPhase("land");
        tone(720, 0.3);
        tone(1070, 0.4, 0.11);
      }
    }
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [spinning]);
  useEffect(() => {
    if (phase === "land") {
      let h = setTimeout(() => setPhase("intro"), 1050);
      return () => clearTimeout(h);
    }
  }, [phase]);
  function begin() {
    let seconds = cat === 1 ? 10 : 20;
    end.current = Date.now() + seconds * 1000;
    count(seconds);
    setPhase("play");
    tone(880);
  }
  function award(r: number) {
    if (!locked.current) return;
    locked.current = false;
    setReward(r);
    setPhase("result");
    score((old) =>
      old.map(
        (v, j) =>
          v +
          (r === 2
            ? 1
            : j === active && r === 0
              ? 2
              : j === active && r === 1
                ? 1
                : 0),
      ),
    );
    if (r >= 0) cheer();
    else tone(280, 0.4);
  }
  useEffect(() => {
    if (!playing) return;
    let last = cat === 1 ? 10 : 20;
    let timer = setInterval(() => {
      const s = Math.max(0, Math.ceil((end.current - Date.now()) / 1000));
      if (s === last) return;
      last = s;
      count(s);
      if (s <= 3) tone(s ? 700 : 350, 0.18);
      if (!s) {
        if (cat === 0) award(-1);
        else setPhase("judge");
      }
    }, 60);
    return () => clearInterval(timer);
  }, [playing]);
  function next() {
    if (reward === 3) bonus(true);
    else if (turn === 5) {
      setPhase("win");
      cheer();
      return;
    } else {
      setTurn(turn + 1);
      bonus(false);
    }
    setPhase("idle");
  }
  function hit(n: number) {
    if (!playing || Date.now() >= end.current || found.includes(n)) return;
    if (n >= 6) {
      tone(230);
      return;
    }
    tone(830);
    find([...found, n]);
    if (found.length === 2) award(1);
  }
  const button = (fn: () => void, label: string, icon?: React.ReactNode) => (
    <button className="big" onClick={fn}>
      {icon}
      {label}
    </button>
  );
  const judge = (
    <div className="judge">
      <button onClick={() => award(1)}>
        <Check />
        {cat === 1 ? t("Betul", "Correct") : t("Berjaya diteka", "Guessed")}
      </button>
      <button onClick={() => award(-1)}>
        <X />
        {cat === 1 ? t("Salah", "Incorrect") : t("Tidak diteka", "Not guessed")}
      </button>
    </div>
  );
  return (
    <>
      <header>
        <div className="brand">
          <ShieldCheck />
          Team Eagles
        </div>
        <h1>
          {t("Pusing", "Spin")} <em>&amp; {t("Menang!", "Win!")}</em>
        </h1>
        <nav>
          <div className="lang">
            {["BM", "EN"].map((v, j) => (
              <button
                key={v}
                aria-pressed={l === j}
                onClick={() => language(j)}
              >
                {v}
              </button>
            ))}
          </div>
          <button
            title={t("Bunyi", "Sound")}
            aria-pressed={sound}
            onClick={() => {
              enabled = !sound;
              setSound(!sound);
              tone(820);
            }}
          >
            {sound ? <Volume2 /> : <VolumeX />}
          </button>
          <button
            title={t("Skrin penuh", "Fullscreen")}
            onClick={() =>
              document.fullscreenElement
                ? document.exitFullscreen()
                : document.fullscreenEnabled
                  ? document.documentElement.requestFullscreen()
                  : alert(t("Gunakan menu pelayar.", "Use your browser menu."))
            }
          >
            <Maximize />
          </button>
          <button
            title={t("Mula semula", "Restart")}
            onClick={() => {
              if (
                finished ||
                confirm(t("Mulakan semula permainan?", "Restart this game?"))
              )
                reset();
            }}
          >
            <RotateCcw />
          </button>
        </nav>
      </header>
      <main>
        {!finished &&
          [0, 1].map((j) => (
            <section
              key={j}
              style={{ "--accent": colors[j] } as React.CSSProperties}
              className={"team side" + j + (j === active ? " active" : "")}
            >
              <Cat b={j} />
              <div className="board">
                <h2>{who(j)}</h2>
                <div key={scores[j]} className="score">
                  {scores[j]}
                </div>
                <small>{t("MATA", "POINTS")}</small>
                <div
                  className="rounds"
                  aria-label={t("Giliran digunakan", "Turns used")}
                >
                  {[0, 1, 2].map((n) => (
                    <Star
                      key={n}
                      fill={
                        turn > n * 2 + j ||
                        (turn === n * 2 + j && (extra || result))
                          ? colors[j]
                          : "none"
                      }
                    />
                  ))}
                </div>
              </div>
            </section>
          ))}
        {finished ? (
          <section className="final">
            <Confetti />
            <Trophy className="trophy" />
            <h2>
              {tie
                ? t("Juara bersama!", "Joint winners!")
                : who(winner) + t(" menang!", " wins!")}
            </h2>
            <div className="totals">
              {scores.map((s, j) => (
                <div key={j} style={{ color: colors[j] }}>
                  <Cat b={j} />
                  {who(j)} · {s}
                </div>
              ))}
            </div>
            {button(reset, t("Main Lagi", "Play Again"), <RefreshCw />)}
          </section>
        ) : (
          <div
            className="center"
            style={{ "--accent": colors[active] } as React.CSSProperties}
          >
            <div className="turn" aria-live="polite">
              <span />
              {extra
                ? t("Pusingan bonus", "Bonus spin")
                : t("Giliran", "Turn")}{" "}
              · {who(active)} <b>{Math.floor(turn / 2) + 1}/3</b>
            </div>
            {idle || spinning || phase === "land" ? (
              <>
                <div className="machine">
                  <Wheel
                    angle={angle}
                    win={phase === "land" ? index : -1}
                    labels={labels}
                  />
                  <svg className="pin" key={pulse} viewBox="0 0 60 78">
                    <path
                      d="M8 30A23 23 0 1 1 52 30L30 73Z"
                      fill="#ff786b"
                      stroke="#0c1731"
                      strokeWidth="6"
                    />
                    <circle
                      cx="30"
                      cy="24"
                      r="9"
                      fill="#ffcf55"
                      stroke="#0c1731"
                      strokeWidth="4"
                    />
                  </svg>
                </div>
                <button className="big spin" disabled={!idle} onClick={spin}>
                  {idle ? (
                    <>
                      <RefreshCw />
                      {t("PUSING!", "SPIN!")}
                    </>
                  ) : spinning ? (
                    t("Berpusing…", "Spinning…")
                  ) : (
                    labels[cat]
                  )}
                </button>
              </>
            ) : (
              <section
                className={"challenge c" + cat}
                style={{ "--color": colors[cat] } as React.CSSProperties}
              >
                <h2>
                  <svg viewBox="-40 -40 80 80">
                    <Icon n={cat} />
                  </svg>
                  {labels[cat]}
                </h2>
                {playing && (
                  <div className="timer">
                    <Timer />
                    {time}
                    <div>
                      <span
                        style={{ width: time * (cat === 1 ? 10 : 5) + "%" }}
                      />
                    </div>
                  </div>
                )}
                {cat === 0 && (
                  <>
                    {phase === "intro" ? (
                      <>
                        <p>
                          {t(
                            "Cari dan tekan 3 benda yang mendedahkan maklumat peribadi.",
                            "Find and tap 3 objects that expose private information.",
                          )}
                        </p>
                        {button(
                          begin,
                          t("Mula · 20 saat", "Start · 20 seconds"),
                        )}
                      </>
                    ) : (
                      <>
                        <Scene
                          id={id}
                          l={l}
                          found={found}
                          hit={hit}
                          end={result}
                        />
                        <div className="clues">
                          {found.length}/3 ·{" "}
                          {result
                            ? risks(id)
                                .map((n) => objects[n][l])
                                .join(" · ")
                            : t(
                                "Tekan benda berisiko",
                                "Tap the risky objects",
                              )}
                        </div>
                      </>
                    )}
                  </>
                )}
                {cat === 1 &&
                  !result &&
                  (phase === "intro" ? (
                    <>
                      <p>
                        {t(
                          "Jawab soalan dengan kuat dalam 10 saat.",
                          "Answer out loud in 10 seconds.",
                        )}
                      </p>
                      {button(begin, t("Lihat soalan", "Show question"))}
                    </>
                  ) : (
                    <>
                      <p>{quiz[id][l]}</p>
                      {phase === "judge" && (
                        <>
                          <div className="answer">
                            {t("Contoh jawapan", "Suggested answer")}
                            <br />
                            {quiz[id][2 + l]}
                          </div>
                          {judge}
                        </>
                      )}
                    </>
                  ))}
                {cat === 2 &&
                  !result &&
                  (phase === "intro" ? (
                    <>
                      <p>
                        {t(
                          "Rakan sepasukan, pandang tempat lain!",
                          "Teammates, look away!",
                        )}
                      </p>
                      {button(
                        () => setPhase("secret"),
                        t("Lihat aksi rahsia", "Reveal secret action"),
                        <Eye />,
                      )}
                    </>
                  ) : phase === "secret" ? (
                    <>
                      <p>{acts[id][l]}</p>
                      {button(
                        begin,
                        t(
                          "Sorok & mula · 20 saat",
                          "Hide & start · 20 seconds",
                        ),
                        <EyeOff />,
                      )}
                    </>
                  ) : (
                    <>
                      <p>
                        {playing
                          ? t(
                              "Lakonkan tanpa bersuara. Pasukan anda perlu teka!",
                              "Act without speaking. Teammates, guess!",
                            )
                          : acts[id][l]}
                      </p>
                      {judge}
                    </>
                  ))}
                {cat === 3 && !result && (
                  <>
                    <button
                      className="gift"
                      aria-label={t("Buka hadiah", "Open gift")}
                      onClick={() => award(random(extra ? 3 : 4))}
                    >
                      <svg viewBox="-40 -40 80 80">
                        <Icon n={3} />
                      </svg>
                    </button>
                    <p>
                      {t(
                        "Tekan hadiah untuk membukanya!",
                        "Tap the gift to open it!",
                      )}
                    </p>
                  </>
                )}
                {result && (
                  <div className="result" aria-live="polite">
                    {reward >= 0 && <Confetti />}
                    {cat === 3 && (
                      <svg
                        className="opened"
                        viewBox="-65 -88 130 130"
                        aria-hidden="true"
                      >
                        <Icon n={3} />
                        <path
                          d="M0 -36L6 -23L21 -22L10 -11L13 3L0 -4L-13 3L-10 -11L-21 -22L-6 -23Z"
                          fill="#ffcf55"
                          stroke="#0c1731"
                          strokeWidth="3"
                        />
                      </svg>
                    )}
                    <p>
                      {reward === -1
                        ? t("Cubaan yang baik! +0 mata", "Good try! +0 points")
                        : rewards[reward]}
                    </p>
                    {button(
                      next,
                      reward === 3
                        ? t("Pusingan bonus", "Bonus spin")
                        : turn === 5
                          ? t("Lihat pemenang", "Show winner")
                          : t("Giliran seterusnya", "Next turn"),
                    )}
                  </div>
                )}
              </section>
            )}
          </div>
        )}
      </main>
      <footer>
        UTM <span>★</span> Karnival BJB Larkin Kita 2027 <span>★</span> IT in
        Business
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
