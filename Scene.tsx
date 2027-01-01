import React from "react";
export const objects = [
  ["Kata laluan", "Password"],
  ["Kad pengenalan", "ID card"],
  ["Alamat rumah", "Home address"],
  ["Pas pesawat", "Boarding pass"],
  ["Nombor telefon", "Phone number"],
  ["PIN bank", "Bank PIN"],
];
const slots = [
  [72, 62],
  [290, 65],
  [527, 74],
  [169, 202],
  [409, 195],
  [613, 208],
];
export function risks(id: number) {
  return [
    [0, 1, 2],
    [1, 4, 5],
    [3, 2, 4],
    [0, 3, 5],
    [1, 2, 5],
    [0, 4, 3],
  ][id % 6];
}
function Thing({ n, l }: { n: number; l: number }) {
  if (n === 6)
    return (
      <>
        <path
          fill="#79f1df"
          d="M-18 12Q-73 -20 -34 -22L-12 -8Q-32 -65 0 -38L9 -12Q43 -48 41 -20L19 13Z"
        />
        <path fill="#ff786b" d="M-29 4H29L21 36H-20Z" />
      </>
    );
  if (n === 7)
    return (
      <>
        <path fill="white" d="M18 -16Q60 -19 42 12L16 18" />
        <path fill="#ffcf55" d="M-33 -19H25V26Q20 36 -24 32Z" />
        <path fill="#ff786b" d="M-5 20Q-35 -6 -16 -7L-5 -2Q10 -18 14 0Z" />
      </>
    );
  if (n === 8)
    return (
      <>
        <rect x="-51" y="-26" width="102" height="65" rx="12" fill="#ff786b" />
        <path fill="#ffcf55" d="M-24 -26V-38H18V-26M-49 0H50" />
        <circle r="7" fill="white" />
      </>
    );
  return (
    <>
      <rect
        x="-52"
        y="-31"
        width="104"
        height="64"
        rx="5"
        fill={
          ["#ffec93", "#c6f2fb", "#f2c896", "white", "#102441", "#ffefbf"][n]
        }
      />
      {n === 1 ? (
        <>
          <circle cx="-31" cy="-5" r="9" fill="#ffbb61" />
          <path d="M-45 20Q-31 -12 -17 20Z" fill="#79f1df" />
        </>
      ) : n === 3 ? (
        <path d="M-39 12V24M-34 12V24M-26 12V24M-21 12V24M-14 12V24M-4 12V24M4 12V24M10 12V24M18 12V24" />
      ) : null}
      <g
        textAnchor="middle"
        stroke="none"
        fill={n === 4 ? "white" : "#0c1731"}
        fontSize="14"
      >
        <text x={n === 1 ? 14 : 0} y="-8">
          {
            [
              l ? "Password" : "Kata laluan",
              l ? "ID card" : "Kad ID",
              l ? "Address" : "Alamat",
              "✈ JHB–KUL",
              l ? "Phone" : "Telefon",
              "PIN",
            ][n]
          }
        </text>
        <text
          fontSize={n === 1 ? 11 : 14}
          x={n === 1 ? 14 : 0}
          y={n === 3 ? 6 : 15}
        >
          {
            ["Cat123", "XX-1234", "9 Jln A", "PNR: X4K", "01X-123456", "1234"][
              n
            ]
          }
        </text>
      </g>
    </>
  );
}
export default function Scene({
  id,
  l,
  found,
  hit,
  end,
}: {
  id: number;
  l: number;
  found: number[];
  hit: (i: number) => void;
  end: boolean;
}) {
  const s = id % 6,
    items = [...risks(id), 6, 7, 8],
    arr = [
      [0, 3, 4, 5, 1, 2],
      [4, 1, 5, 2, 3, 0],
      [5, 3, 0, 1, 2, 4],
      [1, 2, 3, 4, 0, 5],
      [2, 4, 1, 0, 3, 5],
      [3, 5, 2, 1, 0, 4],
    ][s];
  return (
    <svg className="scene" viewBox="0 0 690 260">
      <g
        fill={
          ["#ffd4a8", "#c4e7ec", "#89d9ed", "#ffe4a3", "#b4deda", "#ffdbac"][s]
        }
        stroke="#122544"
        strokeWidth="4"
        strokeLinejoin="round"
      >
        <rect width="690" height="260" stroke="none" />
        {s === 4 ? (
          <>
            <rect
              x="8"
              y="12"
              width="675"
              height="125"
              rx="14"
              fill="#548898"
            />
            {[24, 226, 445].map((x) => (
              <g key={x}>
                <rect
                  x={x}
                  y="24"
                  width="192"
                  height="96"
                  rx="8"
                  fill="#b7eafb"
                />
                <path
                  d={"M" + x + " 113l70 -44l25 26l46 -38l50 56Z"}
                  fill="#52b897"
                />
              </g>
            ))}
            <path
              d="M113 145V78Q113 53 145 53H175Q209 53 209 78V145ZM373 145V78Q373 53 405 53H435Q469 53 469 78V145Z"
              fill="#ff786b"
            />
          </>
        ) : s === 5 ? (
          <>
            <rect x="10" y="5" width="670" height="150" fill="#aa6237" />
            {Array.from({ length: 20 }, (_, i) => (
              <rect
                key={i}
                x={25 + i * 32}
                y={25 + ((i * 17) % 42)}
                width="29"
                height={119 - ((i * 17) % 42)}
                fill={["#79f1df", "#ffcf55", "#ff786b", "#fff"][i % 4]}
              />
            ))}
            <path d="M10 115H680" strokeWidth="12" stroke="#774028" />
          </>
        ) : s === 0 ? (
          <>
            <rect
              x="10"
              y="100"
              width="364"
              height="160"
              rx="25"
              fill="#b77c42"
            />
            <rect x="31" y="116" width="160" height="64" rx="24" fill="white" />
            <path fill="#79f1df" d="M0 162Q211 135 340 165V260H0Z" />
            <rect x="377" y="12" width="76" height="101" fill="white" />
            <path fill="#ff786b" d="M415 40L441 90H390Z" />
          </>
        ) : s === 1 ? (
          <>
            <rect x="360" y="7" width="310" height="144" fill="#22615c" />
            <text x="383" y="58" fontSize="26" stroke="none" fill="white">
              A + B
            </text>
            <path d="M182 151V38H335V151M242 151V42" fill="#fff" />
            <path
              d="M189 129L227 52M310 54L265 129"
              stroke="#79f1df"
              strokeWidth="15"
            />
          </>
        ) : s === 2 ? (
          <>
            <circle cx="191" cy="54" r="35" fill="#ffcf55" />
            <path d="M0 100Q130 79 279 110T690 91V230H0" fill="#36bfc2" />
            <path d="M0 146Q153 115 336 156T690 139V260H0" fill="#ffe2a2" />
            <path d="M359 164L399 43" strokeWidth="12" stroke="#82552e" />
            <path
              d="M399 43Q342 0 326 59L385 47Q341 42 354 94L399 48Q438 112 451 82L411 43Q490 69 465 31Q419 6 399 43"
              fill="#69c681"
            />
          </>
        ) : (
          <>
            <path
              d="M0 0H690V64Q627 111 575 64Q515 111 460 64Q398 111 345 64Q280 111 230 64Q160 111 115 64Q55 111 0 64Z"
              fill="#ff786b"
            />
            {[115, 345, 575].map((x) => (
              <path key={x} d={"M" + x + " 0v64q58 45 115 0V0"} fill="white" />
            ))}
            <rect x="110" y="98" width="442" height="68" fill="#4c7774" />
          </>
        )}
        {s !== 2 && (
          <>
            <path d="M0 145H690V260H0Z" fill="#eab273" />
            <path d="M0 178H690M0 232H690" stroke="#c68b52" />
          </>
        )}
        <path
          d="M8 103H151M225 104H354M461 114H595"
          strokeWidth="8"
          stroke="#885433"
        />
        {slots.map(([x, y], j) => {
          let n = items[arr[j]],
            ok = found.includes(n);
          return (
            <g
              key={j}
              transform={
                "translate(" +
                x +
                " " +
                y +
                ") rotate(" +
                (j % 2 ? 6 : -6) +
                ")"
              }
              role="button"
              tabIndex={end ? -1 : 0}
              aria-label={
                n < 6
                  ? objects[n][l]
                  : [
                      ["Pokok", "Plant"],
                      ["Cawan", "Mug"],
                      ["Beg", "Bag"],
                    ][n - 6][l]
              }
              onClick={() => hit(n)}
              onKeyDown={(e) => {
                if (["Enter", " "].includes(e.key)) {
                  e.preventDefault();
                  hit(n);
                }
              }}
            >
              <rect
                x="-60"
                y="-42"
                width="120"
                height="84"
                fill="transparent"
                stroke="none"
              />
              <Thing n={n} l={l} />
              {(ok || (end && n < 6)) && (
                <ellipse
                  className="found"
                  rx="64"
                  ry="46"
                  fill="none"
                  stroke={ok ? "#007455" : "#c22415"}
                  strokeWidth="7"
                />
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
}
