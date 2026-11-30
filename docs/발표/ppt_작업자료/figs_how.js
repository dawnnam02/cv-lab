// 선 레이저가 표면에 선을 그리는 구조(옆에서 본 그림)
module.exports = {
  how: `<svg viewBox="0 0 560 560">
  <rect x="220" y="10" width="80" height="50" rx="6" fill="var(--body)"/>
  <polygon points="260,60 232,108 288,108" fill="var(--beam)" opacity=".3"/>
  <ellipse cx="260" cy="114" rx="44" ry="9" fill="var(--part)" stroke="var(--accent)" stroke-width="1.5"/>
  <polygon points="240,122 280,122 267,190 253,190" fill="var(--beam)" opacity=".4"/>
  <rect x="222" y="190" width="76" height="24" rx="12" fill="var(--part)" stroke="var(--accent)" stroke-width="1.5"/>
  <polygon points="260,214 60,468 460,468" fill="var(--beam)" opacity=".14"/>
  <line x1="260" y1="214" x2="60" y2="468" stroke="var(--beam)" stroke-width="2"/>
  <line x1="260" y1="214" x2="460" y2="468" stroke="var(--beam)" stroke-width="2"/>
  <path d="M223.2 261.2 A60 60 0 0 0 296.8 261.2" fill="none" stroke="var(--bad)" stroke-width="3"/>
  <polygon points="20,464 500,464 470,512 50,512" fill="var(--bg)" stroke="var(--line)" stroke-width="1.5"/>
  <line x1="60" y1="472" x2="460" y2="472" stroke="var(--beam)" stroke-width="6" stroke-linecap="round"/>
  <text x="316" y="42" font-size="20">레이저 다이오드</text>
  <text x="316" y="120" font-size="20">초점 렌즈</text>
  <text x="316" y="208" font-size="20">원통형 렌즈</text>
  <text x="260" y="306" font-size="20" text-anchor="middle" font-weight="700">퍼짐각</text>
  <text x="260" y="546" font-size="20" text-anchor="middle" font-weight="700">표면에 선 한 줄</text>
</svg>`,
};
