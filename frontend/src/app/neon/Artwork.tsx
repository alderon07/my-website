export function Logo() {
  return (
    <svg role="img" aria-label="naqi" viewBox="0 0 154 48">
      <g className="arcade" transform="translate(20 4)">
        <path
          className="syntax"
          fill="#ff77c4"
          d="M-8 7h5v5h-5v5h-5v4h5v5h5v5h-5v-5h-5v-5h-5v-4h5v-5h5z M111 3h5l-9 32h-5z M121 7h-5v5h5v5h5v4h-5v5h-5v5h5v-5h5v-5h5v-4h-5v-5h-5z"
        />
        <g
          fill="#59fff0"
          fillRule="evenodd"
          style={{
            filter:
              "drop-shadow(2px 3px #f340a3) drop-shadow(0 0 5px #37fbea44)",
          }}
        >
          <g className="glyph" style={{ "--n": 0 } as React.CSSProperties}>
            <path d="M0 28V8H5V4H20V8H25V28H17V11H8V28Z" />
            <path fill="#defffe" d="M5 4H20V6H5Z" />
          </g>
          <g className="glyph" style={{ "--n": 1 } as React.CSSProperties}>
            <path d="M30 4H50V8H55V28H34V24H29V16H34V12H47V10H30ZM37 18V22H47V18Z" />
            <path fill="#defffe" d="M30 4H50V6H30Z" />
          </g>
          <g className="glyph" style={{ "--n": 2 } as React.CSSProperties}>
            <path d="M64 4H84V36H76V28H64V24H59V8H64ZM67 11V21H76V11Z" />
            <path fill="#defffe" d="M64 4H84V6H64Z" />
          </g>
          <g className="glyph" style={{ "--n": 3 } as React.CSSProperties}>
            <path d="M90 12H98V28H90Z" />
            <path className="coin" fill="#ff94d7" d="M90 1H98V9H90Z" />
            <path fill="#defffe" d="M90 12H98V14H90Z" />
          </g>
        </g>
        <path className="caret" opacity="0" fill="#fff" d="M26 5h2v25h-2z" />
      </g>
    </svg>
  );
}
export function Camera() {
  return (
    <div className="cameraArt" aria-hidden="true">
      <div className="filmRoll">
        <div className="filmFrames"></div>
      </div>
      <svg viewBox="0 0 360 255">
        <g
          transform="translate(185 124) rotate(-9)"
          stroke="#171535"
          strokeWidth="6"
          strokeLinejoin="round"
        >
          <rect x="-90" y="-79" width="38" height="20" rx="6" fill="#ff74ac" />
          <path d="M-46 -59L-32 -87H32L46 -59" fill="#f3eaff" />
          <rect
            x="-110"
            y="-65"
            width="220"
            height="137"
            rx="18"
            fill="#9584d9"
          />
          <rect
            x="-110"
            y="-65"
            width="220"
            height="128"
            rx="16"
            fill="#f7f1ff"
          />
          <path d="M-110 -28H110V43H-110Z" fill="#393561" />
          <rect x="-97" y="-18" width="26" height="51" rx="7" fill="#171535" />
          <rect x="64" y="-55" width="31" height="16" rx="4" fill="#ffdb88" />
          <circle cx="-84" cy="-46" r="6" fill="#ff74ac" strokeWidth="3" />
          <g transform="translate(4 4)">
            <circle r="66" fill="#7263ac" />
            <circle r="57" fill="#171535" stroke="#c7bcff" strokeWidth="3" />
            <g className="aperture">
              <circle
                r="48"
                stroke="#52f6df"
                strokeWidth="4"
                strokeDasharray="2 5"
              />
              <circle r="38" fill="#463884" stroke="#ad94ff" strokeWidth="2" />
              <path
                d="M-38 0A38 38 0 0 0 38 0Q0 40 -38 0"
                fill="#ff74ac"
                stroke="none"
              />
              <g className="iris">
                <circle r="22" fill="#171535" />
                <ellipse
                  cx="-14"
                  cy="-16"
                  rx="12"
                  ry="8"
                  fill="#affff7"
                  stroke="none"
                />
              </g>
            </g>
          </g>
        </g>
        <path
          className="glint"
          d="M285 24Q286 46 306 47Q286 48 285 70Q284 48 264 47Q284 46 285 24"
          fill="white"
        />
      </svg>
    </div>
  );
}
export function ShelfArt() {
  return (
    <div className="shelfArt" aria-hidden="true">
      <svg viewBox="0 0 600 255" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(-6 91)">
          <rect width="31" height="85" fill="#63eddb" rx="3" />
          <path
            d="M4 2V83M1 10H30M1 73H30"
            stroke="#222043"
            strokeWidth="3"
            opacity=".5"
          />
          <path
            d="M15 23v28.333333333333332"
            stroke="#241b44"
            strokeWidth="6"
          />
          <circle cx="15" cy="60" r="5" fill="#241b44" />
        </g>
        <g transform="translate(28 68)">
          <rect width="31" height="108" fill="#f9aa80" rx="3" />
          <path
            d="M4 2V106M1 10H30M1 96H30"
            stroke="#222043"
            strokeWidth="3"
            opacity=".5"
          />
          <path d="M15 23v36" stroke="#241b44" strokeWidth="6" />
          <circle cx="15" cy="83" r="5" fill="#241b44" />
        </g>
        <g transform="translate(62 45)">
          <rect width="31" height="131" fill="#ac93fd" rx="3" />
          <path
            d="M4 2V129M1 10H30M1 119H30"
            stroke="#222043"
            strokeWidth="3"
            opacity=".5"
          />
          <path
            d="M15 23v43.666666666666664"
            stroke="#241b44"
            strokeWidth="6"
          />
          <circle cx="15" cy="106" r="5" fill="#241b44" />
        </g>
        <g transform="translate(96 79)">
          <rect width="31" height="97" fill="#fc79ab" rx="3" />
          <path
            d="M4 2V95M1 10H30M1 85H30"
            stroke="#222043"
            strokeWidth="3"
            opacity=".5"
          />
          <path
            d="M15 23v32.333333333333336"
            stroke="#241b44"
            strokeWidth="6"
          />
          <circle cx="15" cy="72" r="5" fill="#241b44" />
        </g>
        <g transform="translate(130 56)">
          <rect width="31" height="120" fill="#fce486" rx="3" />
          <path
            d="M4 2V118M1 10H30M1 108H30"
            stroke="#222043"
            strokeWidth="3"
            opacity=".5"
          />
          <path d="M15 23v40" stroke="#241b44" strokeWidth="6" />
          <circle cx="15" cy="95" r="5" fill="#241b44" />
        </g>
        <g transform="translate(164 90)">
          <rect width="31" height="86" fill="#63eddb" rx="3" />
          <path
            d="M4 2V84M1 10H30M1 74H30"
            stroke="#222043"
            strokeWidth="3"
            opacity=".5"
          />
          <path
            d="M15 23v28.666666666666668"
            stroke="#241b44"
            strokeWidth="6"
          />
          <circle cx="15" cy="61" r="5" fill="#241b44" />
        </g>
        <g transform="translate(198 67)">
          <rect width="31" height="109" fill="#f9aa80" rx="3" />
          <path
            d="M4 2V107M1 10H30M1 97H30"
            stroke="#222043"
            strokeWidth="3"
            opacity=".5"
          />
          <path
            d="M15 23v36.333333333333336"
            stroke="#241b44"
            strokeWidth="6"
          />
          <circle cx="15" cy="84" r="5" fill="#241b44" />
        </g>
        <g transform="translate(232 44)">
          <rect width="31" height="132" fill="#ac93fd" rx="3" />
          <path
            d="M4 2V130M1 10H30M1 120H30"
            stroke="#222043"
            strokeWidth="3"
            opacity=".5"
          />
          <path d="M15 23v44" stroke="#241b44" strokeWidth="6" />
          <circle cx="15" cy="107" r="5" fill="#241b44" />
        </g>
        <g transform="translate(266 78)">
          <rect width="31" height="98" fill="#fc79ab" rx="3" />
          <path
            d="M4 2V96M1 10H30M1 86H30"
            stroke="#222043"
            strokeWidth="3"
            opacity=".5"
          />
          <path
            d="M15 23v32.666666666666664"
            stroke="#241b44"
            strokeWidth="6"
          />
          <circle cx="15" cy="73" r="5" fill="#241b44" />
        </g>
        <g transform="translate(300 55)">
          <rect width="31" height="121" fill="#fce486" rx="3" />
          <path
            d="M4 2V119M1 10H30M1 109H30"
            stroke="#222043"
            strokeWidth="3"
            opacity=".5"
          />
          <path
            d="M15 23v40.333333333333336"
            stroke="#241b44"
            strokeWidth="6"
          />
          <circle cx="15" cy="96" r="5" fill="#241b44" />
        </g>
        <g transform="translate(334 89)">
          <rect width="31" height="87" fill="#63eddb" rx="3" />
          <path
            d="M4 2V85M1 10H30M1 75H30"
            stroke="#222043"
            strokeWidth="3"
            opacity=".5"
          />
          <path d="M15 23v29" stroke="#241b44" strokeWidth="6" />
          <circle cx="15" cy="62" r="5" fill="#241b44" />
        </g>
        <g transform="translate(368 66)">
          <rect width="31" height="110" fill="#f9aa80" rx="3" />
          <path
            d="M4 2V108M1 10H30M1 98H30"
            stroke="#222043"
            strokeWidth="3"
            opacity=".5"
          />
          <path
            d="M15 23v36.666666666666664"
            stroke="#241b44"
            strokeWidth="6"
          />
          <circle cx="15" cy="85" r="5" fill="#241b44" />
        </g>
        <g transform="translate(402 43)">
          <rect width="31" height="133" fill="#ac93fd" rx="3" />
          <path
            d="M4 2V131M1 10H30M1 121H30"
            stroke="#222043"
            strokeWidth="3"
            opacity=".5"
          />
          <path
            d="M15 23v44.333333333333336"
            stroke="#241b44"
            strokeWidth="6"
          />
          <circle cx="15" cy="108" r="5" fill="#241b44" />
        </g>
        <g transform="translate(436 77)">
          <rect width="31" height="99" fill="#fc79ab" rx="3" />
          <path
            d="M4 2V97M1 10H30M1 87H30"
            stroke="#222043"
            strokeWidth="3"
            opacity=".5"
          />
          <path d="M15 23v33" stroke="#241b44" strokeWidth="6" />
          <circle cx="15" cy="74" r="5" fill="#241b44" />
        </g>
        <g transform="translate(470 54)">
          <rect width="31" height="122" fill="#fce486" rx="3" />
          <path
            d="M4 2V120M1 10H30M1 110H30"
            stroke="#222043"
            strokeWidth="3"
            opacity=".5"
          />
          <path
            d="M15 23v40.666666666666664"
            stroke="#241b44"
            strokeWidth="6"
          />
          <circle cx="15" cy="97" r="5" fill="#241b44" />
        </g>
        <g transform="translate(504 88)">
          <rect width="31" height="88" fill="#63eddb" rx="3" />
          <path
            d="M4 2V86M1 10H30M1 76H30"
            stroke="#222043"
            strokeWidth="3"
            opacity=".5"
          />
          <path
            d="M15 23v29.333333333333332"
            stroke="#241b44"
            strokeWidth="6"
          />
          <circle cx="15" cy="63" r="5" fill="#241b44" />
        </g>
        <g transform="translate(538 65)">
          <rect width="31" height="111" fill="#f9aa80" rx="3" />
          <path
            d="M4 2V109M1 10H30M1 99H30"
            stroke="#222043"
            strokeWidth="3"
            opacity=".5"
          />
          <path d="M15 23v37" stroke="#241b44" strokeWidth="6" />
          <circle cx="15" cy="86" r="5" fill="#241b44" />
        </g>
        <g transform="translate(572 42)">
          <rect width="31" height="134" fill="#ac93fd" rx="3" />
          <path
            d="M4 2V132M1 10H30M1 122H30"
            stroke="#222043"
            strokeWidth="3"
            opacity=".5"
          />
          <path
            d="M15 23v44.666666666666664"
            stroke="#241b44"
            strokeWidth="6"
          />
          <circle cx="15" cy="109" r="5" fill="#241b44" />
        </g>
        <path fill="#0b0a22" d="M0 176H600V255H0z" />
        <path stroke="#65ebdc" strokeWidth="4" d="M0 178H600" />
        <g
          className="pad"
          transform="translate(325 133) rotate(-10)"
          stroke="#171535"
          strokeWidth="7"
          strokeLinejoin="round"
        >
          <path
            fill="#9383d5"
            d="M-94 65Q-122 59 -99 -30Q-89 -68 -50 -55H50Q89 -68 99 -30Q122 59 94 65L53 32H-53Z"
          />
          <path
            fill="#f5ecff"
            d="M-94 55Q-122 49 -99 -40Q-89 -78 -50 -65H50Q89 -78 99 -40Q122 49 94 55Q84 61 53 22H-53Q-84 61 -94 55Z"
          />
          <path d="M-83 -20H-37M-60 -43V3" strokeWidth="14" />
          <circle cx="48" cy="-13" r="11" fill="#48f3d7" />
          <circle cx="75" cy="-32" r="11" fill="#ff62ac" />
          <path d="M-16 2h12M4 2h12" />
        </g>
      </svg>
    </div>
  );
}
