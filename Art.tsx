import React from "react";
export const colors = ["#79F1DF", "#FF786B", "#E0F3EF", "#FFCF55"];
export function Icon({ n }: { n: number }) {
  return (
    <g
      stroke="#0c1731"
      strokeWidth="4.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {n === 0 ? (
        <>
          <path strokeWidth="16" d="M8 8L30 30" />
          <path stroke="#ff786b" strokeWidth="7" d="M8 8L30 30" />
          <circle cx="-7" cy="-7" r="25" fill="#ffcf55" />
          <circle cx="-7" cy="-7" r="16" fill="white" />
          <path d="M-16 -7Q-15 -14 -9 -15" stroke="#219891" />
        </>
      ) : n === 1 ? (
        <>
          <path fill="#ffcf55" d="M4 -34L-25 4H-5L-12 33L26 -10H6L17 -34Z" />
          <path d="M-27 -20L-34 -25M24 16L31 22" stroke="white" />
        </>
      ) : n === 2 ? (
        <>
          <path fill="#ff786b" d="M-31 -25Q-10 -16 10 -30L12 -5Q-2 34 -25 5Z" />
          <path
            d="M-24 -12L-18 -10M-13 -10L-7 -13M-18 3Q-13 -4 -7 2"
            fill="none"
          />
          <path fill="#ffcf55" d="M-6 -6Q14 2 34 -12L32 10Q19 47 -2 17Z" />
          <path d="M1 7L7 7M20 5L25 3M8 16Q15 22 21 14" fill="none" />
        </>
      ) : (
        <Gift />
      )}
    </g>
  );
}
export function Gift() {
  return (
    <>
      <path fill="#ff786b" d="M-23 -7H24V29H-23Z" />
      <path fill="#79f1df" d="M-6 -7H6V29H-6Z" />
      <g className="lid">
        <path
          fill="#79f1df"
          d="M0 -13C-36 -9 -22 -43 -7 -28L0 -15Q15 -44 22 -25Q25 -12 0 -13Z"
        />
        <rect x="-29" y="-13" width="58" height="15" rx="4" fill="#ff786b" />
        <path fill="#79f1df" d="M-6 -13H6V2H-6Z" />
      </g>
    </>
  );
}
export function Cat({ b }: { b: number }) {
  let fur = b ? "#fff" : "#ffb946",
    band = colors[b];
  return (
    <svg className="cat" viewBox="0 0 200 143" aria-hidden="true">
      <g
        stroke="#08142b"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill={fur}
      >
        <path d="M42 72L46 15Q49 7 58 15L85 35Q100 31 117 35L147 10Q154 7 156 17L161 71Q192 133 100 134Q10 132 42 72Z" />
        <path
          fill="#ff8976"
          strokeWidth="3"
          d="M55 29L73 46L53 54ZM146 26L147 53L128 44Z"
        />
        <path
          fill={band}
          d="M150 60Q179 29 193 46L181 59L196 68Q184 81 151 73Z"
        />
        <path fill={band} d="M38 58Q96 33 162 56L165 74Q103 53 35 77Z" />
        <path
          strokeWidth="3"
          fill="#ffcf55"
          d="M99 39L104 49L115 50L107 58L109 69L99 63L88 69L91 58L83 50L94 49Z"
        />
        <ellipse
          cx="100"
          cy="108"
          rx="40"
          ry="21"
          stroke="none"
          fill={b ? "#e0f3ef" : "#ffedc9"}
        />
        {[71, 129].map((x) => (
          <g key={x}>
            {b ? (
              <path d={"M" + (x - 9) + " 91q9 -15 18 0"} fill="none" />
            ) : (
              <>
                <ellipse cx={x} cy="87" rx="6" ry="9" fill="#0c1731" />
                <circle cx={x + 2} cy="83" r="3" fill="white" stroke="none" />
              </>
            )}
            <ellipse
              cx={x < 100 ? 56 : 144}
              cy="102"
              rx="9"
              ry="5"
              fill="#ff786b"
              stroke="none"
            />
          </g>
        ))}
        <path
          fill="#ff786b"
          strokeWidth="4"
          d="M84 101Q100 106 116 101Q100 136 84 101Z"
        />
        <path d="M97 92H103L100 95Z" />
        {[44, 155].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="124" rx="22" ry="15" />
            <path strokeWidth="3" d={"M" + (x - 5) + " 138v-8m10 8v-8"} />
          </g>
        ))}
      </g>
    </svg>
  );
}
export function Wheel({
  angle,
  win,
  labels,
}: {
  angle: number;
  win: number;
  labels: string[];
}) {
  return (
    <svg viewBox="-300 -300 600 600" className="wheel" aria-hidden="true">
      <circle r="294" stroke="#ffcf55" strokeWidth="7" fill="#102340" />
      <circle r="264" stroke="#ffcf55" strokeWidth="6" />
      <g transform={"rotate(" + angle + ")"}>
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} transform={"rotate(" + 45 * i + ")"}>
            <path
              d="M0 0L-100.3 -242.1A262 262 0 0 1 100.3 -242.1Z"
              fill={colors[i % 4]}
              stroke="#0c1731"
              strokeWidth="4"
              className={win === i ? "glow" : ""}
            />
            <g transform="translate(0 -147) scale(1.17)">
              <Icon n={i % 4} />
            </g>
            <text
              y="-205"
              textAnchor="middle"
              fill="#0c1731"
              fontFamily="Fredoka"
              fontSize={labels[i % 4].length > 10 ? 19 : 23}
            >
              {labels[i % 4]}
            </text>
          </g>
        ))}
      </g>
      {Array.from({ length: 40 }, (_, j) => (
        <circle
          key={j}
          transform={"rotate(" + 9 * j + ")"}
          cy="-279"
          r="8"
          fill="#fff7bc"
          className="bulb"
          style={{ animationDelay: j % 2 ? ".65s" : "0s" }}
        />
      ))}
      <circle r="59" fill="#ffcf55" stroke="#0c1731" strokeWidth="7" />
      <circle r="46" fill="#0c1731" />
      <path
        d="M0 -36L10 -12L36 -10L17 7L22 33L0 20L-22 33L-17 7L-36 -10L-10 -12Z"
        fill="#ffcf55"
      />
    </svg>
  );
}
