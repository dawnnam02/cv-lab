// 레이저 선 용어 장의 작은 그림 넷: 선 레이저, 선 두께, 퍼짐각, 휨
module.exports = {
  line: `<svg viewBox="0 0 300 230">
  <polygon points="150,40 40,175 260,175" fill="var(--beam)" opacity=".13"/>
  <line x1="150" y1="40" x2="40" y2="175" stroke="var(--beam)" stroke-width="1.5" opacity=".6"/>
  <line x1="150" y1="40" x2="260" y2="175" stroke="var(--beam)" stroke-width="1.5" opacity=".6"/>
  <rect x="128" y="8" width="44" height="32" rx="4" fill="var(--body)"/>
  <polygon points="10,175 290,175 270,200 30,200" fill="var(--part)"/>
  <line x1="40" y1="180" x2="260" y2="180" stroke="var(--beam)" stroke-width="5" stroke-linecap="round"/>
  <text x="182" y="30" font-size="17">레이저</text>
  <text x="150" y="224" font-size="17" text-anchor="middle" font-weight="700">표면에 그린 선 한 줄</text>
</svg>`,
  width: `<svg viewBox="0 0 300 230">
  <rect x="10" y="40" width="280" height="140" rx="6" fill="var(--bg)"/>
  <rect x="30" y="96" width="200" height="28" fill="var(--beam)" opacity=".85"/>
  <line x1="230" y1="96" x2="285" y2="96" stroke="var(--ink)" stroke-width="1.5"/>
  <line x1="230" y1="124" x2="285" y2="124" stroke="var(--ink)" stroke-width="1.5"/>
  <line x1="270" y1="80" x2="270" y2="96" stroke="var(--ink)" stroke-width="2"/>
  <polygon points="264,88 276,88 270,96" fill="var(--ink)"/>
  <line x1="270" y1="124" x2="270" y2="140" stroke="var(--ink)" stroke-width="2"/>
  <polygon points="264,132 276,132 270,124" fill="var(--ink)"/>
  <text x="262" y="166" font-size="17" text-anchor="middle" font-weight="700">두께</text>
  <text x="150" y="224" font-size="17" text-anchor="middle" font-weight="700">선을 확대해서 본 폭</text>
</svg>`,
  fan: `<svg viewBox="0 0 300 230">
  <polygon points="150,40 50,185 250,185" fill="var(--beam)" opacity=".13"/>
  <line x1="150" y1="40" x2="50" y2="185" stroke="var(--beam)" stroke-width="2"/>
  <line x1="150" y1="40" x2="250" y2="185" stroke="var(--beam)" stroke-width="2"/>
  <path d="M121.6 81.2 A50 50 0 0 0 178.4 81.2" fill="none" stroke="var(--bad)" stroke-width="3"/>
  <rect x="128" y="8" width="44" height="32" rx="4" fill="var(--body)"/>
  <line x1="50" y1="196" x2="250" y2="196" stroke="var(--ink)" stroke-width="1.5"/>
  <line x1="50" y1="189" x2="50" y2="203" stroke="var(--ink)" stroke-width="1.5"/>
  <line x1="250" y1="189" x2="250" y2="203" stroke="var(--ink)" stroke-width="1.5"/>
  <text x="150" y="122" font-size="18" text-anchor="middle" font-weight="700">퍼짐각</text>
  <text x="150" y="224" font-size="17" text-anchor="middle">각이 클수록 선이 길어짐</text>
</svg>`,
  bend: `<svg viewBox="0 0 300 230">
  <rect x="10" y="40" width="280" height="140" rx="6" fill="var(--bg)"/>
  <line x1="30" y1="130" x2="270" y2="130" stroke="var(--muted)" stroke-width="2" stroke-dasharray="7 6"/>
  <path d="M30 130 Q150 70 270 130" fill="none" stroke="var(--beam)" stroke-width="5" stroke-linecap="round"/>
  <line x1="150" y1="128" x2="150" y2="104" stroke="var(--bad)" stroke-width="2.5"/>
  <text x="150" y="88" font-size="17" text-anchor="middle" font-weight="700">휜 선</text>
  <text x="150" y="160" font-size="17" text-anchor="middle" class="m">곧은 선</text>
  <text x="150" y="224" font-size="17" text-anchor="middle">휜 만큼 높이가 틀어짐</text>
</svg>`,
};
