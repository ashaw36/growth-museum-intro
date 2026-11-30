import type {CSSProperties, FC, ReactNode} from "react";
import {AbsoluteFill, Easing, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {DURATION, HAND, SANS, SERIF, clamp, cream, gold, ink, navy, navyDeep, paper, red, span} from "./theme";

const CAPTIONS: {start: number; end: number; text: string}[] = [
  {start: 0, end: 145, text: "我通常不会把照片只堆进一个相册"},
  {start: 145, end: 255, text: "而是让它们沿着一条路慢慢展开"},
  {start: 255, end: 375, text: "走进年轮，一个人的成长博物馆"},
  {start: 375, end: 480, text: "例如把一生分成可以停留的展厅"},
  {start: 480, end: 575, text: "先经过序厅里那束还没命名的光"},
  {start: 575, end: 700, text: "初见、出发、远方，然后扎根"},
  {start: 700, end: 820, text: "每一面墙都留着照片的位置"},
  {start: 820, end: 960, text: "随手保存，和被好好安放，并不相同"},
  {start: 960, end: 1080, text: "在记得住的那些年里"},
  {start: 1080, end: DURATION, text: "一座博物馆会让它们站出来"},
];

const TABS = [
  {label: "初见", bg: "#e7f2df", fg: "#2f6a45", mark: "光"},
  {label: "出发", bg: "#fff1d6", fg: "#a15a12", mark: "路"},
  {label: "远方", bg: "#fde2dc", fg: "#a33b32", mark: "夜"},
  {label: "扎根", bg: "#dce8f8", fg: "#2d4f86", mark: "家"},
  {label: "热爱", bg: "#efe0f6", fg: "#6d3d86", mark: "热"},
];

const SHOTS = [
  {title: "初见", year: "1998", tag: "暖光", kind: "sun" as const},
  {title: "出发", year: "2005", tag: "课室", kind: "pack" as const},
  {title: "远方", year: "2014", tag: "星夜", kind: "moon" as const},
  {title: "扎根", year: "2021", tag: "木色", kind: "tree" as const},
];

const PAPERS = [
  {x: -700, y: 40, r: -16, d: 0},
  {x: -560, y: -150, r: 12, d: 4},
  {x: -480, y: 190, r: -8, d: 8},
  {x: 620, y: 150, r: 16, d: 2},
  {x: 700, y: -40, r: -14, d: 6},
  {x: 500, y: 210, r: 7, d: 10},
  {x: -240, y: 240, r: -20, d: 5},
  {x: 180, y: -210, r: 11, d: 9},
  {x: -760, y: 170, r: 18, d: 12},
  {x: 760, y: 40, r: -10, d: 7},
  {x: -360, y: -200, r: 14, d: 14},
  {x: 340, y: -190, r: -16, d: 11},
  {x: 40, y: 250, r: 6, d: 3},
  {x: -620, y: 210, r: -6, d: 13},
];

const shadow: CSSProperties = {
  boxShadow: "10px 22px 28px rgba(48, 22, 8, 0.28)",
};

const popIn = (frame: number, fps: number, start: number) => {
  if (frame < start) return 0;
  return spring({
    frame: frame - start,
    fps,
    config: {damping: 13, mass: 0.55, stiffness: 140},
  });
};

const Center: FC<{
  x?: number;
  y?: number;
  scale?: number;
  opacity?: number;
  rotate?: number;
  z?: number;
  children: ReactNode;
}> = ({x = 0, y = 0, scale = 1, opacity = 1, rotate = 0, z = 1, children}) => (
  <div
    style={{
      position: "absolute",
      left: 960 + x,
      top: 470 + y,
      zIndex: z,
      opacity,
      transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${scale})`,
    }}
  >
    {children}
  </div>
);

const Wood: FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: "#3b2414",
      backgroundImage: `
        radial-gradient(ellipse at 50% 46%, rgba(214, 158, 92, 0.38), rgba(58, 36, 20, 0) 42%),
        repeating-linear-gradient(180deg, rgba(255,236,210,0.045) 0 2px, rgba(0,0,0,0.05) 2px 34px),
        linear-gradient(180deg, #2a170d 0%, #6a4122 46%, #3d2616 100%)
      `,
    }}
  >
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 50% 45%, transparent 40%, rgba(18, 8, 3, 0.55) 100%)",
      }}
    />
  </AbsoluteFill>
);

const Caption: FC<{frame: number}> = ({frame}) => {
  const active = CAPTIONS.map((item) => {
    const fadeIn = item.start === 0 ? 1 : span(frame, [item.start, item.start + 10], [0, 1]);
    const fadeOut = item.end >= DURATION ? 1 : span(frame, [item.end - 10, item.end], [1, 0]);
    return {text: item.text, opacity: Math.min(fadeIn, fadeOut)};
  }).filter((item) => item.opacity > 0.01);

  return (
    <div style={{position: "absolute", left: 0, right: 0, bottom: 58, zIndex: 20}}>
      {active.map((item) => (
        <div key={item.text} style={{display: "flex", justifyContent: "center", opacity: item.opacity, marginTop: -8}}>
          <div
            style={{
              background: "#f6f3ec",
              color: "#2b241c",
              fontFamily: SANS,
              fontWeight: 700,
              fontSize: 42,
              lineHeight: 1.25,
              letterSpacing: 1,
              padding: "14px 36px",
              borderRadius: 16,
              boxShadow: "0 12px 24px rgba(0,0,0,0.28)",
            }}
          >
            {item.text}
          </div>
        </div>
      ))}
    </div>
  );
};

const Bubble: FC<{color: string; icon: string; delay: number; frame: number; fps: number; style?: CSSProperties}> = ({
  color,
  icon,
  delay,
  frame,
  fps,
  style,
}) => {
  const appear = popIn(frame, fps, delay);
  const bob = Math.sin((frame + delay) / 14) * 5;
  return (
    <div
      style={{
        width: 86,
        height: 74,
        borderRadius: 28,
        background: color,
        border: "3px solid #2a2118",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: SANS,
        fontSize: 28,
        fontWeight: 700,
        transform: `translateY(${bob}px) scale(${appear})`,
        boxShadow: "4px 8px 0 rgba(40,20,8,0.18)",
        ...style,
      }}
    >
      {icon}
    </div>
  );
};

const Gate: FC<{frame: number}> = ({frame}) => {
  const fly = span(frame, [92, 150], [0, 1]);
  const eased = Easing.in(Easing.cubic)(fly);
  const cardX = span(eased, [0, 1], [470, 250]);
  const cardY = span(eased, [0, 1], [250, 48]);
  const cardScale = span(eased, [0, 1], [1, 0.15]);
  const cardOpacity = span(eased, [0, 0.72, 1], [1, 1, 0]);

  return (
    <div style={{position: "relative", width: 760, height: 460}}>
      <div
        style={{
          position: "absolute",
          left: 130,
          top: 40,
          width: 430,
          height: 280,
          background: "linear-gradient(180deg, #f4f0e7, #ddd6c8)",
          border: "4px solid #2a241c",
          borderRadius: 8,
          ...shadow,
        }}
      >
        <div style={{margin: "18px auto 0", width: 250, height: 16, borderRadius: 8, background: "#2a241c"}} />
        <div style={{textAlign: "center", marginTop: 8, fontFamily: SANS, fontSize: 13, letterSpacing: 3, color: "#6d6458"}}>
          YEARS IN
        </div>
        <div style={{textAlign: "center", marginTop: 18, fontFamily: SANS, fontWeight: 900, fontSize: 84, letterSpacing: 10, color: ink}}>
          年轮
        </div>
        <div style={{textAlign: "center", marginTop: -6, fontFamily: SANS, letterSpacing: 3, fontSize: 18, color: "#5c564c"}}>
          GROWTH MUSEUM
        </div>
        <div style={{position: "absolute", right: -16, top: 78, width: 16, height: 28, borderRadius: 4, background: "#e2b33a", border: "2px solid #2a241c"}} />
        <div style={{position: "absolute", right: -16, top: 118, width: 16, height: 28, borderRadius: 4, background: "#d4533a", border: "2px solid #2a241c"}} />
      </div>
      <div
        style={{
          position: "absolute",
          left: cardX,
          top: cardY,
          width: 250,
          height: 150,
          background: "#fffaf1",
          border: "2px solid #d8d0c2",
          borderBottom: "8px solid #e2c15a",
          borderRadius: 4,
          opacity: cardOpacity,
          transform: `rotate(-8deg) scale(${cardScale})`,
          boxShadow: "6px 12px 16px rgba(40,20,8,0.2)",
          padding: "16px 18px",
          fontFamily: HAND,
          color: "#3a3126",
        }}
      >
        <div style={{fontFamily: SANS, fontSize: 13, color: "#8a8174"}}>一句还没写完的日子</div>
        <div style={{marginTop: 18, fontSize: 28, lineHeight: 1.35}}>六段时光，一条动线</div>
      </div>
    </div>
  );
};

const Dialogue: FC<{frame: number; fps: number}> = ({frame, fps}) => (
  <div style={{position: "relative", width: 1100, height: 520}}>
    <div style={{position: "absolute", left: 40, top: 70}}>
      <Bubble color="#7d4ea3" icon="光" delay={175} frame={frame} fps={fps} />
    </div>
    <div style={{position: "absolute", left: 18, top: 160}}>
      <Bubble color="#d64545" icon="路" delay={190} frame={frame} fps={fps} />
    </div>
    <div style={{position: "absolute", left: 48, top: 250}}>
      <Bubble color="#2f9e6b" icon="年" delay={205} frame={frame} fps={fps} />
    </div>
    <div style={{position: "absolute", right: 70, top: 90}}>
      <Bubble color="#3c7dd9" icon="画" delay={198} frame={frame} fps={fps} />
    </div>
    <div style={{position: "absolute", right: 28, top: 190}}>
      <Bubble color="#e2a325" icon="树" delay={214} frame={frame} fps={fps} />
    </div>
    <div
      style={{
        position: "absolute",
        left: 210,
        top: 70,
        width: 640,
        height: 300,
        background: cream,
        border: "10px solid #1d4464",
        borderRadius: 4,
        ...shadow,
      }}
    >
      <div style={{position: "absolute", left: 24, right: 24, top: 146, height: 8, background: "#1d4464"}} />
    </div>
    <NameCard label="你" edge="#e2c15a" style={{left: 40, top: 390, rotate: "-6deg"}} />
    <NameCard label="年轮" edge="#7ea2c9" mark="✦" style={{right: 20, top: 390, rotate: "5deg"}} />
  </div>
);

const NameCard: FC<{label: string; edge: string; mark?: string; style?: CSSProperties}> = ({label, edge, mark, style}) => (
  <div
    style={{
      position: "absolute",
      width: 170,
      height: 96,
      background: "#fffaf1",
      border: "2px solid #e4dccb",
      borderBottom: `8px solid ${edge}`,
      borderRadius: 3,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      fontFamily: HAND,
      fontSize: 36,
      color: ink,
      boxShadow: "4px 10px 12px rgba(40,20,8,0.18)",
      ...style,
    }}
  >
    {mark ? <span style={{color: "#3c7dd9", fontSize: 22}}>{mark}</span> : null}
    {label}
  </div>
);

const TabRow: FC<{frame: number; checked: number}> = ({frame, checked}) => (
  <div style={{display: "flex", gap: 12, justifyContent: "center"}}>
    {TABS.map((tab, index) => {
      const show = popIn(frame, 30, 390 + index * 8);
      const tick = span(checked, [index * 0.12, index * 0.12 + 0.4], [0, 1]);
      return (
        <div
          key={tab.label}
          style={{
            minWidth: 132,
            height: 54,
            padding: "0 12px",
            background: tab.bg,
            color: tab.fg,
            border: "2px solid #2a2118",
            borderRadius: 4,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: 22,
            transform: `translateY(${(1 - show) * 24}px) scale(${0.9 + show * 0.1})`,
            opacity: show,
            boxShadow: "3px 6px 0 rgba(40,20,8,0.12)",
            position: "relative",
          }}
        >
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: 4,
              border: `2px solid ${tab.fg}`,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
            }}
          >
            {tab.mark}
          </span>
          {tab.label}
          <span
            style={{
              position: "absolute",
              right: -8,
              top: -10,
              width: 22,
              height: 22,
              borderRadius: 11,
              background: red,
              color: "#fff",
              fontSize: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: tick,
              transform: `scale(${tick})`,
            }}
          >
            ✓
          </span>
        </div>
      );
    })}
  </div>
);

const Motif: FC<{kind: (typeof SHOTS)[number]["kind"]; draw: number}> = ({kind, draw}) => {
  const common: CSSProperties = {opacity: draw, transform: `scale(${0.85 + draw * 0.15})`};
  if (kind === "sun") {
    return (
      <div style={{...common, width: 70, height: 70, borderRadius: 35, background: "#f2b84d", boxShadow: "0 0 0 8px rgba(242,184,77,0.35)"}} />
    );
  }
  if (kind === "pack") {
    return (
      <div style={{...common, width: 62, height: 70, position: "relative"}}>
        <div style={{position: "absolute", left: 16, top: 0, width: 30, height: 16, border: "4px solid #2f4f43", borderBottom: "none", borderRadius: "12px 12px 0 0"}} />
        <div style={{position: "absolute", left: 4, top: 14, width: 54, height: 50, background: "#6f947f", border: "3px solid #24382e", borderRadius: 8}} />
      </div>
    );
  }
  if (kind === "moon") {
    return (
      <div style={{...common, width: 86, height: 70, position: "relative"}}>
        <div style={{position: "absolute", left: 8, top: 4, width: 36, height: 36, borderRadius: 18, background: "#f4e2b0"}} />
        <div style={{position: "absolute", left: 18, bottom: 6, width: 58, height: 16, background: "#d7e2f0", borderRadius: 8}} />
      </div>
    );
  }
  return (
    <div style={{...common, width: 70, height: 74, position: "relative"}}>
      <div style={{position: "absolute", left: 12, top: 0, width: 46, height: 46, borderRadius: 23, background: "#6ea15a"}} />
      <div style={{position: "absolute", left: 30, top: 36, width: 8, height: 28, background: "#8a5a32"}} />
    </div>
  );
};

const Filmstrip: FC<{frame: number}> = ({frame}) => {
  const unfold = span(frame, [530, 650], [0, 1]);
  return (
    <div style={{display: "flex", gap: 10}}>
      {SHOTS.map((shot, index) => {
        const local = span(unfold, [index * 0.18, index * 0.18 + 0.32], [0, 1]);
        const draw = span(frame, [650 + index * 18, 700 + index * 18], [0, 1]);
        const tag = span(frame, [730 + index * 12, 770 + index * 12], [0, 1]);
        const night = shot.kind === "moon";
        return (
          <div key={shot.year} style={{width: 168, opacity: local, transform: `translateY(${(1 - local) * 30}px)`}}>
            <div
              style={{
                alignSelf: "flex-start",
                display: "inline-block",
                marginBottom: 6,
                background: "#1e4b73",
                color: "#fff",
                fontFamily: SANS,
                fontSize: 14,
                fontWeight: 700,
                padding: "3px 8px",
                borderRadius: 3,
                opacity: tag,
              }}
            >
              {shot.tag}
            </div>
            <div style={{background: "#f7f4ee", border: "3px solid #f4f1ea", boxShadow: "0 8px 14px rgba(20,10,4,0.25)"}}>
              <div style={{height: 12, background: "#111", display: "flex", justifyContent: "space-around", alignItems: "center"}}>
                {Array.from({length: 6}).map((_, hole) => (
                  <span key={hole} style={{width: 8, height: 6, background: "#f7f4ee"}} />
                ))}
              </div>
              <div style={{display: "flex", justifyContent: "space-between", padding: "4px 8px", background: night ? "#16324f" : "#f7f4ee", color: night ? "#fff" : ink, fontFamily: SANS, fontSize: 13, fontWeight: 700}}>
                <span>{shot.title}</span>
                <span style={{color: "#e4533a"}}>{shot.year}</span>
              </div>
              <div style={{height: 92, margin: 6, background: night ? "linear-gradient(#1b3d66, #0e2238)" : "#fbf7f0", display: "flex", alignItems: "center", justifyContent: "center"}}>
                <Motif kind={shot.kind} draw={draw} />
              </div>
              <div style={{height: 10, background: "#111", display: "flex", justifyContent: "space-around", alignItems: "center"}}>
                {Array.from({length: 6}).map((_, hole) => (
                  <span key={hole} style={{width: 8, height: 5, background: "#f7f4ee"}} />
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Backdrop: FC<{stand: number}> = ({stand}) => (
  <div style={{width: 840, height: 320, perspective: 1100}}>
    <div
      style={{
        height: "100%",
        transformOrigin: "bottom center",
        transform: `rotateX(${(1 - stand) * 78}deg)`,
        border: "8px solid #1a3e5c",
        background: "linear-gradient(#1c3e5c 0%, #3e7594 58%, #d8c4a2 58%, #c6b08d 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{position: "absolute", left: 330, top: 28, width: 86, height: 86, borderRadius: 43, background: "#f3edd8", boxShadow: "0 0 0 10px rgba(243,237,216,0.18)"}} />
      <div style={{position: "absolute", width: 3, height: 3, borderRadius: 2, background: "#fff", left: 80, top: 40, boxShadow: "40px 20px #fff, 120px 50px #fff, 200px 16px #fff, 520px 36px #fff, 600px 70px #fff"}} />
      <div style={{position: "absolute", left: -20, top: 150, width: 520, height: 70, borderRadius: "50%", background: "#2d5870"}} />
      <div style={{position: "absolute", left: 280, top: 138, width: 420, height: 60, borderRadius: "50%", background: "#3c6d78"}} />
      {["#f4e2c4", "#d7e6da", "#c9d7ee", "#f0d0bc"].map((color, index) => (
        <div key={color} style={{position: "absolute", left: 70 + index * 58, top: 168, width: 42, height: 36, background: color, borderRadius: "4px 4px 0 0"}}>
          <div style={{width: 10, height: 12, margin: "14px auto 0", background: "rgba(40,30,20,0.35)"}} />
        </div>
      ))}
      <div style={{position: "absolute", right: 70, top: 70, width: 90, height: 150}}>
        <div style={{position: "absolute", left: 8, top: 0, width: 74, height: 74, borderRadius: 37, background: "#6ea15a"}} />
        <div style={{position: "absolute", left: 38, top: 62, width: 14, height: 70, background: "#8a5a32"}} />
        <div
          style={{
            position: "absolute",
            left: -120,
            top: 18,
            width: 0,
            height: 0,
            borderTop: "10px solid transparent",
            borderBottom: "10px solid transparent",
            borderRight: "130px solid rgba(255, 214, 140, 0.55)",
          }}
        />
      </div>
      <div style={{position: "absolute", left: 80, right: 80, bottom: 18, height: 4, background: gold}} />
    </div>
  </div>
);

const Visitor: FC = () => (
  <div style={{width: 74, height: 128, position: "relative"}}>
    <div style={{position: "absolute", left: 18, top: 0, width: 36, height: 36, borderRadius: 18, background: "#f3d2b3", border: "3px solid #2a2118"}} />
    <div style={{position: "absolute", left: 16, top: 2, width: 40, height: 16, borderRadius: "16px 16px 4px 4px", background: "#2a2118"}} />
    <div style={{position: "absolute", left: 10, top: 36, width: 52, height: 52, background: "#f7f1e6", border: "3px solid #2a2118", borderRadius: 8}} />
    <div style={{position: "absolute", left: 20, top: 86, width: 12, height: 32, background: "#3d4e68", borderRadius: 2}} />
    <div style={{position: "absolute", left: 40, top: 86, width: 12, height: 32, background: "#3d4e68", borderRadius: 2}} />
  </div>
);

const OpenBook: FC<{frame: number; open: number}> = ({frame, open}) => {
  const stand = span(frame, [450, 520], [0, 1]) * open;
  const wash = span(frame, [760, 820], [0, 0.55]);
  return (
    <div style={{width: 980, height: 640, position: "relative", opacity: open}}>
      <div style={{position: "absolute", left: 70, top: 0}}>
        <Backdrop stand={stand} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 312,
          width: 840,
          height: 210,
          background: cream,
          border: "8px solid #1a3e5c",
          boxShadow: "0 24px 30px rgba(40,18,6,0.25)",
        }}
      >
        <div style={{position: "absolute", left: 390, top: 20, bottom: 20, width: 8, background: "#d9d0c2"}} />
        <div style={{position: "absolute", left: 70, right: 70, bottom: 28, height: 5, background: gold, opacity: 0.85}} />
      </div>
      <div style={{position: "absolute", left: 110, top: 250, opacity: stand}}>
        <Filmstrip frame={frame} />
      </div>
      <div style={{position: "absolute", right: 78, top: 300, opacity: span(frame, [620, 680], [0, 1])}}>
        <Visitor />
      </div>
      <div
        style={{
          position: "absolute",
          left: 250,
          top: 180,
          width: 480,
          height: 180,
          background: "radial-gradient(ellipse at 50% 0%, rgba(255,214,150,0.85), transparent 70%)",
          opacity: wash,
          pointerEvents: "none",
        }}
      />
      <div style={{position: "absolute", left: 40, right: 40, top: 548}}>
        <TabRow frame={frame} checked={span(frame, [1090, 1140], [0, 1])} />
      </div>
    </div>
  );
};

const Cover: FC<{opacity: number}> = ({opacity}) => (
  <div style={{width: 860, height: 500, opacity, position: "relative"}}>
    <div
      style={{
        position: "absolute",
        left: 40,
        top: 10,
        width: 780,
        height: 430,
        background: `linear-gradient(180deg, #1d4a6e, ${navy})`,
        border: `12px solid ${navyDeep}`,
        borderRadius: 8,
        boxShadow: "0 28px 40px rgba(40,18,6,0.32)",
      }}
    >
      <div style={{position: "absolute", inset: 22, border: `2px solid ${gold}`}} />
      <div style={{position: "absolute", inset: 30, border: "1px solid rgba(212,181,106,0.7)"}} />
      <div style={{position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#f6ecd4", fontFamily: SERIF}}>
        <div style={{fontSize: 92, letterSpacing: 18, fontWeight: 700}}>年轮</div>
        <div style={{marginTop: 8, fontFamily: SANS, fontSize: 26, letterSpacing: 4}}>一个人的成长博物馆</div>
        <div style={{marginTop: 16, color: gold, letterSpacing: 10, fontSize: 18}}>✦ ✦ ✦</div>
      </div>
    </div>
    <div style={{position: "absolute", left: 70, right: 70, bottom: 8, display: "flex", justifyContent: "space-between"}}>
      {["#7dbe72", "#e2b33a", "#e07a62", "#6ea0d6", "#b48ad4"].map((color) => (
        <div key={color} style={{width: 92, height: 22, background: color, borderRadius: "0 0 4px 4px", border: "2px solid #2a2118", borderTop: "none"}} />
      ))}
    </div>
  </div>
);

const Album: FC<{frame: number}> = ({frame}) => {
  const tumble = span(frame, [1000, 1080], [0, -18]);
  return (
    <div style={{width: 380, transform: `rotate(${tumble}deg)`}}>
      <div
        style={{
          width: 320,
          height: 230,
          background: "linear-gradient(180deg, #f7f3ea, #e4ddd0)",
          border: "4px solid #2a241c",
          borderRadius: 6,
          ...shadow,
          position: "relative",
        }}
      >
        <div style={{margin: "16px auto 0", width: 180, height: 12, background: "#2a241c", borderRadius: 6}} />
        <div style={{textAlign: "center", marginTop: 22, fontFamily: SANS, fontWeight: 900, fontSize: 64, letterSpacing: 6}}>相册</div>
        <div style={{textAlign: "center", letterSpacing: 3, color: "#6d6458", fontFamily: SANS}}>JUST A PILE</div>
        <div style={{position: "absolute", right: 18, bottom: 16, width: 54, height: 54, borderRadius: 27, border: "6px solid #e24b3a"}}>
          <div style={{position: "absolute", left: 22, top: -2, width: 6, height: 50, background: "#e24b3a", transform: "rotate(40deg)"}} />
        </div>
      </div>
      <div
        style={{
          marginTop: 16,
          width: 180,
          background: "#fffaf1",
          border: "2px solid #e6dece",
          borderBottom: "7px solid #e07a62",
          padding: "8px 12px",
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 22,
          color: ink,
        }}
      >
        随便堆放
      </div>
    </div>
  );
};

const NotEqual: FC = () => (
  <svg width="150" height="130" viewBox="0 0 150 130">
    <g stroke="#fff" strokeWidth="20" strokeLinecap="round">
      <path d="M18 42 H132" />
      <path d="M18 88 H132" />
      <path d="M86 18 L62 112" />
    </g>
    <g stroke={red} strokeWidth="10" strokeLinecap="round">
      <path d="M18 42 H132" />
      <path d="M18 88 H132" />
      <path d="M86 18 L62 112" />
    </g>
  </svg>
);

const Scattered: FC<{frame: number}> = ({frame}) => (
  <>
    {PAPERS.map((item, index) => {
      const p = span(frame, [990 + item.d, 1065 + item.d], [0, 1]);
      const x = span(p, [0, 1], [-520, item.x]);
      const y = span(p, [0, 1], [30, item.y]);
      return (
        <Center key={index} x={x} y={y} rotate={span(p, [0, 1], [0, item.r])} opacity={span(p, [0, 0.15], [0, 1])} scale={0.9}>
          <div
            style={{
              width: 150,
              height: 100,
              background: "linear-gradient(#fbf8f2, #ece4d6)",
              border: "2px solid #e4dccb",
              boxShadow: "4px 8px 10px rgba(40,20,8,0.16)",
            }}
          >
            <div style={{margin: 10, height: 8, background: "#e7e0d4"}} />
            <div style={{margin: "6px 10px", height: 8, width: "70%", background: "#e7e0d4"}} />
            <div style={{margin: 10, height: 36, background: "#f4f0e8", border: "1px solid #e7e0d4"}} />
          </div>
        </Center>
      );
    })}
  </>
);

export const MuseumIntro: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const gateOpacity = span(frame, [148, 168], [1, 0]);
  const dialogueOpacity = span(frame, [162, 188, 292, 318], [0, 1, 1, 0]);
  const bookOpacity = span(frame, [312, 340], [0, 1]);
  const open = (() => {
    if (frame < 388) return 0;
    if (frame < 408) return span(frame, [388, 408], [0, 1]);
    if (frame < 1008) return 1;
    if (frame < 1030) return span(frame, [1008, 1030], [1, 0]);
    if (frame < 1092) return 0;
    return span(frame, [1092, 1116], [0, 1]);
  })();
  const shift = span(frame, [840, 960, 1085, 1146], [0, 250, 250, 40]);
  const bookScale = span(frame, [840, 960, 1085, 1146], [1, 0.74, 0.74, 0.9]);
  const albumOpacity = span(frame, [850, 920, 1020, 1095], [0, 1, 1, 0]);
  const neq = span(frame, [850, 890, 1008, 1048], [0, 1, 1, 0]);

  return (
    <AbsoluteFill style={{fontFamily: SANS, background: "#2a170d"}}>
      <Wood />
      <Center y={-10} z={2} opacity={gateOpacity} scale={span(frame, [0, 40], [0.96, 1])}>
        <Gate frame={frame} />
      </Center>
      <Center y={10} z={3} opacity={dialogueOpacity}>
        <Dialogue frame={frame} fps={fps} />
      </Center>
      <Center x={shift} z={6} scale={bookScale} opacity={bookOpacity}>
        <div style={{position: "relative", width: 980, height: 640}}>
          <div style={{position: "absolute", left: 60, top: 70, opacity: 1 - open}}>
            <Cover opacity={1} />
          </div>
          <div style={{position: "absolute", left: 0, top: 0}}>
            <OpenBook frame={frame} open={open} />
          </div>
        </div>
      </Center>
      <Center x={-560} y={20} z={4} opacity={albumOpacity} scale={span(albumOpacity, [0, 1], [0.92, 1])}>
        <Album frame={frame} />
      </Center>
      <Center x={-300} y={0} z={7} opacity={neq} scale={span(neq, [0, 1], [0.6, 1])}>
        <NotEqual />
      </Center>
      <Scattered frame={frame} />
      <Caption frame={frame} />
    </AbsoluteFill>
  );
};
