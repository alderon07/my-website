import { ShelfArt } from "../neon/Artwork";

function illustration(category: string) {
  switch (category) {
    case "Movies":
      return (
        <g transform="rotate(-8 200 145)">
          <rect
            x="89"
            y="114"
            width="222"
            height="137"
            rx="14"
            fill="#231936"
          />
          <path
            stroke="#ffd17d"
            d="M111 170H289M111 207H289M171 170V234M238 170V234"
          />
          <path stroke="#fff5db" strokeWidth="30" d="M88 126H312" />
          <path strokeDasharray="22 22" strokeWidth="30" d="M88 126H312" />
          <g className="clap">
            <path stroke="#fff5db" strokeWidth="30" d="M88 96H312" />
            <path strokeDasharray="22 22" strokeWidth="30" d="M88 96H312" />
          </g>
          <circle cx="100" cy="112" r="10" fill="#ff6e86" />
        </g>
      );
    case "TV":
      return (
        <g>
          <path d="M143 38L200 95L251 38M132 228L116 258M262 228L278 258" />
          <rect x="62" y="78" width="276" height="164" rx="24" fill="#ffc776" />
          <rect x="79" y="94" width="193" height="132" rx="24" fill="#141730" />
          {["#62ffe3", "#fa7fb9", "#fbde73", "#a396ff", "#74baee"].map(
            (fill, i) => (
              <rect
                key={fill}
                x={94 + i * 33}
                y="110"
                width="33"
                height="100"
                stroke="none"
                fill={fill}
              />
            ),
          )}
          <path className="scan" d="M95 112H258" stroke="white" opacity=".7" />
          <circle cx="304" cy="126" r="14" fill="#f97da4" />
          <circle cx="304" cy="170" r="14" fill="#7befe7" />
          <path d="M292 207H316" />
        </g>
      );
    case "Books":
      return (
        <g>
          <path fill="#e56186" d="M54 90H346V243H54Z" />
          {[0, 1].map((i) => (
            <g key={i} transform={i ? "translate(400 0) scale(-1 1)" : ""}>
              <path
                fill="#ffedc0"
                d="M200 235Q140 203 68 221V71Q149 50 200 88Z"
              />
              {[0, 1, 2, 3].map((j) => (
                <path
                  key={j}
                  strokeWidth="4"
                  transform={"translate(0 " + j * 23 + ")"}
                  d="M89 103Q130 94 177 111"
                />
              ))}
            </g>
          ))}
          <path
            className="bookmark"
            fill="#ff709d"
            d="M254 67H286V161L270 147L254 161Z"
          />
        </g>
      );
    case "Anime":
      return (
        <g stroke="none">
          <circle cx="219" cy="130" r="86" fill="#ffd489" />
          <path
            fill="#865499"
            d="M0 200L145 86L266 200L350 138L400 180V300H0Z"
          />
          <path
            fill="#fff2dd"
            d="M90 129L145 86L198 136L156 118L137 136L123 119Z"
          />
          <path fill="#332450" d="M0 178Q150 263 400 162V300H0Z" />
          <path
            fill="#191630"
            d="M84 104H316L300 121H100ZM104 139H296V150H104ZM125 116H145L138 266H116ZM255 116H275L284 266H262ZM194 114H206V142H194Z"
          />
          {Array.from({ length: 18 }, (_, i) => (
            <ellipse
              className="petal"
              key={i}
              style={{ animationDelay: -i * 0.47 + "s" }}
              cx={(i * 107) % 400}
              cy="0"
              rx="6"
              ry="3"
              fill="#ffb5dc"
            />
          ))}
        </g>
      );
    default:
      return (
        <g fill="#fff">
          <path d="M36 40H157L118 260H36ZM169 40H364V141H151ZM149 153H364V260H130Z" />
          <path
            d="M38 75L123 126L39 103M72 258L104 182L99 258M177 206L360 163L360 184M223 232L357 215L357 230"
            fill="#17152d"
          />
          <path
            className="blinkEye"
            d="M183 93Q241 28 330 79Q272 153 183 93Z"
          />
          <circle cx="254" cy="86" r="29" fill="#252035" />
          <circle cx="266" cy="77" r="8" stroke="none" />
          <path
            className="impact"
            fill="#ff78b1"
            d="M62 133L94 144L122 92L127 137L192 120L157 165L193 193L141 188L107 227L109 189L49 204L87 171Z"
          />
        </g>
      );
  }
}
export default function Scene({ category }: { category: string }) {
  if (category === "Games") return <ShelfArt />;
  return (
    <svg
      preserveAspectRatio={category === "Anime" ? "xMidYMid slice" : "xMidYMid meet"}
      aria-hidden="true"
      className={"in " + category}
      viewBox="0 0 400 300"
      width="100%"
      height="100%"
      stroke="#17152d"
      fill="none"
      strokeWidth="7"
      strokeLinejoin="round"
    >
      {illustration(category)}
    </svg>
  );
}
