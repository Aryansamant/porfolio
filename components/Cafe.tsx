"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { panels } from "./Panels";
import { projects } from "@/lib/data";

const C = { wall: "#f4f1ea", tile: "#e1dbcf", wood: "#8b5e3c", dark: "#5b3f2e", char: "#2b3d31", cream: "#fbfaf6", sky: "#b9d0a8", skin: "#b97a55", hair: "#1d1512", steel: "#e9e6df", cork: "#c9a27a", mocca: "#8b5e3c", inuit: "#5b3f2e" };

const spots = [
  { k: "menu", label: "Menu board · skills" },
  { k: "p0", label: "Banner · ExGAN-MA" },
  { k: "p1", label: "Banner · AccessLens" },
  { k: "p2", label: "Banner · Flight delays" },
  { k: "about", label: "Barista · about me" },
  { k: "work", label: "Espresso machine · experience" },
  { k: "repos", label: "Pastry case · more repos" },
  { k: "shelf", label: "Bookshelf · education" },
  { k: "board", label: "Notice board · wins" },
  { k: "contact", label: "Tip jar · contact" },
];

function Hot({ k, label, open, tx, ty, children }: { k: string; label: string; open: (k: string) => void; tx: number; ty: number; children: ReactNode }) {
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open(k);
    }
  };
  return (
    <g className="hot" role="button" tabIndex={0} aria-label={label} onClick={() => open(k)} onKeyDown={onKey}>
      {children}
      <circle className="dot" cx={tx} cy={ty} r="9" />
      <g className="tag" transform={`translate(${tx},${ty - 22})`}>
        <rect x={-label.length * 5.2 - 12} y="-20" width={label.length * 10.4 + 24} height="32" rx="16" />
        <text y="2" textAnchor="middle">{label}</text>
      </g>
    </g>
  );
}

function Lamp({ x }: { x: number }) {
  return (
    <g>
      <line x1={x} y1="0" x2={x} y2="44" stroke={C.char} strokeWidth="3" />
      <path d={`M${x - 34} 44h68l18 34h-104z`} fill={C.char} />
      <circle cx={x} cy="82" r="10" fill="#ffe7ad" />
      <ellipse cx={x} cy="120" rx="110" ry="60" fill="url(#glow)" />
    </g>
  );
}

function Banner({ i, x, open }: { i: number; x: number; open: (k: string) => void }) {
  const p = projects[i];
  const bg = p.color === "char" ? C.char : p.color === "sky" ? C.sky : C.cream;
  const ink = p.color === "char" ? C.cream : C.char;
  return (
    <Hot k={`p${i}`} label={`${p.short}`} open={open} tx={x + 125} ty={570}>
      <line x1={x + 30} y1="538" x2={x + 30} y2="566" stroke={C.char} strokeWidth="2" />
      <line x1={x + 220} y1="538" x2={x + 220} y2="566" stroke={C.char} strokeWidth="2" />
      <rect className="hl" x={x} y="566" width="250" height="168" rx="6" fill={bg} />
      <text x={x + 20} y="600" className="chalk" fontSize="22" fill={ink}>{p.kicker}</text>
      <text x={x + 20} y="638" className="sign" fontSize="30" fill={ink}>{p.short}</text>
      <text x={x + 20} y="690" className="sign" fontSize="40" fill={p.color === "char" ? C.sky : ink}>{p.stat}</text>
      <text x={x + 20} y="716" fontSize="14" fill={ink} opacity=".85">{p.unit}</text>
    </Hot>
  );
}

function Scene({ open }: { open: (k: string) => void }) {
  return (
    <svg className="scene" viewBox="0 0 1200 760" role="group" aria-label="An illustrated café. Each object opens part of Aryan's portfolio.">
      <defs>
        <pattern id="tiles" width="60" height="30" patternUnits="userSpaceOnUse">
          <rect width="60" height="30" fill={C.wall} />
          <path d="M0 1H60M0 16H60M1 1V16M31 16V31" stroke={C.tile} strokeWidth="2" />
        </pattern>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#ffe7ad" stopOpacity=".45" />
          <stop offset="1" stopColor="#ffe7ad" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="760" fill="url(#tiles)" />
      <rect width="1200" height="14" fill={C.dark} />
      <Lamp x={190} />
      <Lamp x={1010} />

      {/* Notice board */}
      <Hot k="board" label="Notice board" open={open} tx={160} ty={140}>
        <rect className="hl" x="50" y="140" width="220" height="180" rx="6" fill={C.wood} />
        <rect x="62" y="152" width="196" height="156" fill={C.cork} />
        <g transform="rotate(-4 118 196)">
          <rect x="78" y="166" width="84" height="62" fill={C.cream} />
          <text x="120" y="194" textAnchor="middle" className="sign" fontSize="22" fill={C.char}>5th</text>
          <text x="120" y="216" textAnchor="middle" className="chalk" fontSize="17" fill={C.char}>hackathon</text>
        </g>
        <g transform="rotate(4 208 196)">
          <rect x="172" y="168" width="74" height="60" fill={C.sky} />
          <text x="209" y="194" textAnchor="middle" className="chalk" fontSize="18" fill={C.char}>Claude</text>
          <text x="209" y="214" textAnchor="middle" className="chalk" fontSize="18" fill={C.char}>certified</text>
        </g>
        <g transform="rotate(-1 160 270)">
          <rect x="84" y="242" width="152" height="52" fill="#fff8ea" />
          <text x="160" y="274" textAnchor="middle" className="chalk" fontSize="19" fill={C.char}>20+ placement drives</text>
        </g>
        <circle cx="120" cy="170" r="4" fill={C.inuit} />
        <circle cx="209" cy="172" r="4" fill={C.char} />
        <circle cx="160" cy="246" r="4" fill={C.inuit} />
      </Hot>

      {/* Menu board */}
      <Hot k="menu" label="Menu · my skills" open={open} tx={600} ty={40}>
        <rect className="hl" x="320" y="40" width="560" height="232" rx="10" fill={C.dark} />
        <rect x="334" y="52" width="532" height="208" rx="4" fill={C.char} />
        <text x="600" y="100" textAnchor="middle" className="chalk" fontSize="46" fill={C.cream}>Menu</text>
        {[
          ["Espresso", "SQL · Python"],
          ["ML latte", "PyTorch · XGBoost"],
          ["Cold brew", "Spark · Databricks"],
        ].map(([a, b], i) => (
          <g key={a}>
            <text x="360" y={140 + i * 34} className="chalk" fontSize="25" fill={C.cream}>{a}</text>
            <text x="590" y={140 + i * 34} textAnchor="end" className="chalk" fontSize="20" fill={C.sky}>{b}</text>
          </g>
        ))}
        {[
          ["Pour-over", "AWS · Docker"],
          ["Bakery", "React · Postgres"],
          ["Flights", "A/B · Tableau"],
        ].map(([a, b], i) => (
          <g key={a}>
            <text x="620" y={140 + i * 34} className="chalk" fontSize="25" fill={C.cream}>{a}</text>
            <text x="846" y={140 + i * 34} textAnchor="end" className="chalk" fontSize="20" fill={C.sky}>{b}</text>
          </g>
        ))}
        <text x="600" y="250" textAnchor="middle" className="chalk" fontSize="19" fill={C.cream} opacity=".7">tap for the full menu</text>
      </Hot>

      {/* Bookshelf */}
      <Hot k="shelf" label="Bookshelf · education" open={open} tx={1040} ty={150}>
        <rect className="hl" x="930" y="150" width="230" height="200" fill="transparent" />
        {[0, 1].map((r) => (
          <rect key={r} x="930" y={240 + r * 100} width="230" height="12" fill={C.dark} />
        ))}
        {[
          [948, 56, C.sky],
          [974, 66, C.cream],
          [1000, 50, C.char],
          [1026, 62, C.dark],
          [1052, 58, C.cream],
        ].map(([x, h, c]) => (
          <rect key={String(x)} x={Number(x)} y={240 - Number(h)} width="22" height={Number(h)} fill={String(c)} />
        ))}
        <text x="985" y="210" className="chalk" fontSize="14" fill={C.char} transform="rotate(-90 985 210)">UB</text>
        <path d="M1090 228l34 -14 34 14 -34 14z" fill={C.char} />
        <rect x="1108" y="230" width="32" height="10" fill={C.char} />
        {[0, 1, 2].map((j) => (
          <g key={j}>
            <rect x={950 + j * 64} y="292" width="44" height="48" rx="8" fill="#f5ecdf" opacity=".5" />
            <rect x={950 + j * 64} y="312" width="44" height="28" rx="6" fill={C.hair} opacity=".85" />
            <rect x={956 + j * 64} y="286" width="32" height="8" rx="2" fill={C.wood} />
          </g>
        ))}
      </Hot>

      {/* Back counter */}
      <rect x="0" y="470" width="1200" height="50" fill={C.dark} />

      {/* Espresso machine */}
      <Hot k="work" label="Espresso machine · experience" open={open} tx={250} ty={360}>
        <rect className="hl" x="140" y="380" width="220" height="140" rx="14" fill={C.steel} />
        <rect x="150" y="362" width="200" height="22" rx="6" fill={C.char} />
        <rect x="170" y="346" width="26" height="18" rx="3" fill={C.cream} />
        <rect x="204" y="346" width="26" height="18" rx="3" fill={C.sky} />
        <circle cx="250" cy="420" r="20" fill={C.cream} stroke={C.char} strokeWidth="4" />
        <line x1="250" y1="420" x2="262" y2="410" stroke={C.inuit} strokeWidth="3" />
        <rect x="170" y="452" width="50" height="16" rx="4" fill={C.char} />
        <rect x="280" y="452" width="50" height="16" rx="4" fill={C.char} />
        <rect x="181" y="486" width="28" height="30" rx="4" fill={C.cream} />
        <rect x="291" y="486" width="28" height="30" rx="4" fill={C.cream} />
        <path className="steam" d="M195 480q-8 -12 0 -22t0 -22" />
        <path className="steam s2" d="M305 480q8 -12 0 -22t0 -22" />
        <text x="250" y="512" textAnchor="middle" className="sign" fontSize="14" fill={C.char}>2 roles</text>
      </Hot>

      {/* Barista */}
      <Hot k="about" label="Barista · about me" open={open} tx={530} ty={300}>
        <rect className="hl" x="520" y="290" width="160" height="240" fill="transparent" />
        <path d="M528 530v-90q0-46 72-46t72 46v90z" fill={C.cream} />
        <path d="M554 430h92v100h-92z" fill={C.dark} />
        <path d="M554 430l-14 -30M646 430l14 -30" stroke={C.dark} strokeWidth="6" />
        <rect x="612" y="446" width="30" height="14" rx="3" fill={C.sky} />
        <text x="600" y="490" textAnchor="middle" className="sign" fontSize="22" fill={C.cream}>A</text>
        <rect x="588" y="372" width="24" height="28" fill={C.skin} />
        <circle cx="600" cy="342" r="48" fill={C.skin} />
        <path d="M551 338q-2-64 52-62q52 2 46 58q-10-30-44-30q-34 6-54 34z" fill={C.hair} />
        <circle cx="583" cy="348" r="4.5" fill={C.hair} />
        <circle cx="617" cy="348" r="4.5" fill={C.hair} />
        <path d="M584 366q16 14 32 0" stroke={C.hair} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M672 446q34 20 30 54" stroke={C.cream} strokeWidth="22" fill="none" strokeLinecap="round" />
        <rect x="686" y="464" width="36" height="46" rx="5" fill={C.cream} stroke={C.char} strokeWidth="2" />
        <rect x="686" y="478" width="36" height="14" fill={C.sky} />
        <path className="steam" d="M704 456q-8 -12 0 -22t0 -22" />
        <g transform="translate(690 318)">
          <path d="M0 0h222a16 16 0 0 1 16 16v28a16 16 0 0 1-16 16h-190l-24 18 6-18h-14a16 16 0 0 1-16-16v-28a16 16 0 0 1 16-16z" fill="#fff" />
          <text x="115" y="38" textAnchor="middle" className="chalk" fontSize="23" fill={C.char}>Hi, I&apos;m Aryan! Look around</text>
        </g>
      </Hot>

      {/* Counter */}
      <rect x="0" y="518" width="1200" height="22" fill="#ffffff" />
      <rect x="0" y="540" width="1200" height="220" fill={C.wood} />
      {Array.from({ length: 24 }, (_, i) => (
        <line key={i} x1={i * 50 + 25} y1="540" x2={i * 50 + 25} y2="760" stroke={C.dark} strokeWidth="2" opacity=".35" />
      ))}

      {/* To-go cup + tip jar on the counter */}
      <Hot k="contact" label="Tip jar · contact" open={open} tx={1080} ty={436}>
        <rect className="hl" x="1040" y="452" width="80" height="68" rx="12" fill="#ffffff" opacity=".55" />
        <rect x="1046" y="444" width="68" height="12" rx="4" fill={C.wood} />
        <circle cx="1066" cy="502" r="9" fill="#e8c46a" />
        <circle cx="1090" cy="508" r="9" fill="#e8c46a" />
        <rect x="1060" y="474" width="40" height="16" rx="3" fill={C.cream} />
        <text x="1080" y="487" textAnchor="middle" className="chalk" fontSize="15" fill={C.char}>say hi</text>
      </Hot>

      {/* Banners */}
      <Banner i={0} x={40} open={open} />
      <Banner i={1} x={310} open={open} />
      <Banner i={2} x={580} open={open} />

      {/* Pastry case */}
      <Hot k="repos" label="Pastry case · more repos" open={open} tx={1010} ty={570}>
        <rect className="hl" x="860" y="566" width="300" height="168" rx="10" fill={C.char} />
        <rect x="872" y="578" width="276" height="144" rx="6" fill="#3b4f42" />
        <rect x="872" y="648" width="276" height="6" fill={C.steel} />
        {[0, 1, 2, 3].map((j) => (
          <path key={`c${j}`} d={`M${892 + j * 64} 640q22-34 44 0q-22 8-44 0z`} fill="#d4a373" />
        ))}
        {[0, 1, 2, 3].map((j) => (
          <g key={`m${j}`}>
            <rect x={896 + j * 64} y="690" width="34" height="24" rx="3" fill={j % 2 ? C.sky : C.cream} />
            <ellipse cx={913 + j * 64} cy="688" rx="21" ry="13" fill={j % 2 ? C.dark : "#c8ad96"} />
          </g>
        ))}
        <text x="1010" y="602" textAnchor="middle" className="chalk" fontSize="20" fill={C.cream}>fresh from GitHub</text>
      </Hot>
    </svg>
  );
}

export default function Cafe() {
  const [key, setKey] = useState<string | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (key && !d.open) d.showModal();
    if (!key && d.open) d.close();
  }, [key]);

  const panel = key ? panels[key] : null;

  return (
    <div className="cafe">
      <div className="scene-wrap">
        <Scene open={setKey} />
      </div>
      <div className="chips" aria-label="Explore the café">
        {spots.map((s) => (
          <button key={s.k} onClick={() => setKey(s.k)}>
            {s.label}
          </button>
        ))}
      </div>
      <dialog
        ref={dlg}
        className="dlg"
        onClose={() => setKey(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setKey(null);
        }}
      >
        {panel && (
          <div className="dlg-in">
            <header>
              <h2>{panel.title}</h2>
              <button className="x" onClick={() => setKey(null)} aria-label="Close">
                ×
              </button>
            </header>
            <div className={key === "menu" ? "chalkboard" : ""}>{panel.body()}</div>
          </div>
        )}
      </dialog>
    </div>
  );
}
