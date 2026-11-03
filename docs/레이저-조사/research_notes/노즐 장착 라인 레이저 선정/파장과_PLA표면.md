# 파장과 PLA 표면: 라인 레이저 삼각측량에서 405·450·520·635/650 nm·NIR 비교

> 조건: Sovol SV08 노즐 장착, 모노크롬 글로벌 셔터 1280x800(3 µm), 8 mm 렌즈, 배율 0.19, 시야 20x12.6 mm, 시야각 30°, 피사계 심도 약 8 mm. T = 0.2 mm, 높이 오차 목표 약 20 µm.
>
> 출처 표시: **[전문]** 전체를 읽음 · **[부분]** 전문을 확보했고 관련 절만 읽음 · **[초록]** 초록만 · **[스니펫]** 검색 결과 조각만, 본문 미확인 · **[자료]** 원자료를 내려받아 직접 계산 · **[벤더]** 판매사 주장.
> 웹페이지 일부는 요약 도구를 거쳐 추출했다. 해당 항목은 끝의 출처 목록에 적었다. 내 계산과 추론은 Inferences에만 둔다.

## Q1. 표면 아래 산란 편향은 파장에 따라 얼마나 달라지는가

### Takeaway
- "짧은 파장이 덜 파고든다"는 방향은 대체로 맞지만, 인쇄 PLA 실측 소광계수 차이는 405 vs 635 nm에서 1.2~1.6배뿐이다. 벤더 문구가 주는 인상보다 훨씬 작다.
- 같은 PLA에서 파장을 바꿔 삼각측량 편향을 잰 논문은 찾지 못했다. 편향 크기는 재료·색·인쇄 구조·측정 원리에 더 크게 좌우된다.

### Cited Findings
**편향 크기 측정값**
- 붉은 라인 레이저(3Shape D800, 630~680 nm)의 왕복 길이(bidirectional) 오차: ABS 회색 약 0.03 mm, PEEK 베이지 0.045 mm, POM 파랑 약 0.05 mm, PPS 검정 약 0.01 mm. 논문은 침투 깊이를 왕복 오차의 절반으로 정의한다. — [Guerra et al. 2020, Meas. Sci. Technol.](https://orbit.dtu.dk/files/236210621/MST_2019_Guerra_14_08.pdf) [부분: 방법·결과·고찰 본문, 그림은 못 봄]
- 같은 논문의 파란 구조광(GOM ATOS): ABS 0.01~0.02 mm, PEEK 0.02 mm(SLS-2). 백색(RGB) 구조광은 0.2~0.65 mm, 무색 POM은 0.8 mm까지. 측정 원리 차이가 파장 차이보다 훨씬 크다. — 같은 출처
- 저자들은 파란 구조광이 나은 이유를 파란빛 "때문일 가능성"으로만 쓰고, 상용 장비의 미지 후처리가 원인일 수 있다고 명시했다. 파란 POM 결과는 붉은 레이저와 백색 구조광에만 있고 파란 구조광에는 없다. PLA는 시험하지 않았다. — 같은 출처
- 405 nm 5 mW 정적 시험, 타원 맞춤 잔차 평균: PLA 빨강 8.42, PLA 초록 반투명 7.11, PLA 진갈색 반투명 4.43, ABS 빨강 8.65, ABS 초록 11.20, ABS 회색 6.15, ABS 흰색 반투명 13.86 µm(평균 8.55). 잔차이지 기준 표면 대비 절대 편향이 아니다. 조리개로 밝기를 맞췄고 다른 파장 비교는 없다. — [Faes et al., arXiv:1612.02219](https://arxiv.org/pdf/1612.02219) [부분: 2~3절과 표 2]
- 저자들은 반투명 재료가 빛을 거의 돌려보내지 않고 대부분 굴절시켜, 복잡한 형상에서 내부 반사로 큰 오차가 날 것으로 예상한다. — 같은 출처
- UV 레이저 + 표면 아래 산란 보정 알고리즘에서도 전 재료 편향 50 µm 미만, 표준편차 ±6.3 µm. UV로도 편향이 0이 되지 않는다. — [Žbontar et al. 2013, Applied Optics](https://opg.optica.org/ao/abstract.cfm?uri=ao-52-12-2750) [초록]
- 오차는 면이 측정 방향에 수직이면 작고, 기울면 커졌다가 아주 눕는 각도에서 다시 줄며, 표면 거칠기의 영향을 받는다. 파장 언급은 초록에 없다. — [Lutzke et al. 2015, Opt. Eng.](https://doi.org/10.1117/1.OE.54.8.084111) [초록]

**인쇄 PLA·ABS 광학 물성**
- 인쇄 시트(0.3~0.5 mm) 400~1300 nm 소광계수 측정. 공개 원자료에서 뽑은 값(cm⁻¹). — [Amendola et al. 2021, PLOS ONE](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0253181) [전문], [원자료 Zenodo](https://zenodo.org/records/4736126) [자료]

| 시료 | 404 nm | 470 nm | 636 nm | 850 nm | 404/636 | 470/636 | 404/470 |
|---|---|---|---|---|---|---|---|
| PLA 흰색 FiloAlfa | 218 | 189 | 176 | 146 | 1.24 | 1.07 | 1.15 |
| PLA 흰색 MDKOEM 200°C | 197 | 182 | 150 | 102 | 1.31 | 1.21 | 1.08 |
| PLA 흰색 MDKOEM 210°C | 211 | 196 | 157 | 106 | 1.34 | 1.25 | 1.08 |
| PLA 연회색 3DActive | 270 | 244 | 231 | 210 | 1.17 | 1.06 | 1.11 |
| PLA 빨강 Tianse | 230 | 236 | 147 | 100 | 1.57 | 1.61 | 0.97 |
| PLA 검정 FiloAlfa | 203 | 121 | 137 | 76 | 1.48 | 0.88 | 1.68 |
| PLA 검정 3DiTALY | 223 | 204 | 170 | 139 | 1.31 | 1.20 | 1.09 |
| ABS 흰색 FiloAlfa | 347 | 276 | 262 | 247 | 1.32 | 1.05 | 1.26 |
| ABS 파랑 | 169 | 155 | 143 | 106 | 1.18 | 1.08 | 1.09 |

- 논문이 430~450 nm와 650~700 nm 구간을 신호 부족으로 신뢰 불가라고 밝혀, 450 nm 대신 470 nm 값을 썼다. — 같은 출처
- 소광계수는 흡수+산란 합이고 시준 투과로 쟀다. 다중 산란 후 표면으로 돌아오는 깊이 자체는 아니다. — 같은 출처(정의식)
- 같은 흰색 필라멘트가 205°C 인쇄에서만 약 73 cm⁻¹로 평평하고 다른 온도에서는 160~211 cm⁻¹이다. 저자들은 시트 구조 차이가 산란에 영향을 줬을 것으로 본다. 더 어두운 색이 항상 소광이 큰 것도 아니다. — 같은 출처
- 무첨가 PLA의 흡광도는 350~800 nm에서 항상 0.12 미만으로 투명하고, 굴절률은 300~1300 nm에서 1.499→1.440으로 줄어든다(문헌 인용). — 같은 출처
- 색이 포화되려면 보통 1 mm 넘는 두께가 필요하다. Neon Pink PLA는 1 mm까지 불투명하지 않았고 가장 큰 소광은 초록 영역이었다. — [Pranovich et al. 2021](https://zenodo.org/records/10453742) [전문, 그림 제외]

**벤더·2차 주장**
- 405 nm는 반투명·유기 재료에 덜 파고들어 산란 부피가 작다. 실리콘·PTFE·흰 플라스틱에서 수십 µm 깊이 오프셋. 한편 빨강이 금속·기술 플라스틱의 표준이라고도 쓴다. — [AT Sensors](https://www.at-sensors.com/measurement/laser-triangulation/laser-triangulation/) [벤더]
- 빨강은 투과·확산하고 405 nm는 "강도가 낮아" 훨씬 덜 파고든다. 측정 자료는 없다. "강도가 낮아 덜 파고든다"는 물리 설명으로 맞지 않는다(세기가 침투 깊이를 정하지 않는다). — [Micro-Epsilon 기고](https://www.newequipment.com/research-and-development/article/21128808/a-comparison-of-blue-and-red-laser-triangulation-sensors) [벤더]
- FDM 현장 감시 논문의 "파란 레이저 덕에 표면 아래 산란 오차를 줄였다"는 문장은 자체 비교가 아니라 Guerra 2020 인용이다(405 nm, 흰 PLA, 제조사 분해능 4 µm). — [Lafirenza et al. 2023, IJAMT](https://link.springer.com/article/10.1007/s00170-023-11864-6) [부분: 하드웨어 절]

### Inferences
- 404 vs 636 nm 소광 비는 표의 시료에서 1.17~1.57배, 470 vs 636 nm는 대개 1.05~1.25배다. 예외도 있어 FiloAlfa 검정은 470 nm가 636 nm보다 오히려 작다(0.88배). "파장이 짧으면 몇 배 덜 파고든다"를 뒷받침하지 않는다.
- 1/µ는 404 nm에서 약 37~49 µm, 636 nm에서 약 43~73 µm, 850 nm에서 약 48~132 µm다. 다중 산란 시 실제 깊이는 더 길 수 있어 "수십 µm" 규모가 자연스럽다. Guerra 환산값(ABS 약 15, PEEK 약 22, POM 약 25, PPS 약 5 µm)과 자릿수가 맞는다.
- 잠정 추정: 불투명 색상 PLA에서 빨강 대비 405~450 nm의 편향 절감폭은 5~12 µm 수준이다(근거 약함, 직접 측정 아님). 20 µm 목표에는 걸리고 T = 0.2 mm 판정에는 거의 걸리지 않는다.
- MDKOEM 불투명 시료(40~73 cm⁻¹, 검정이 거의 최저)는 색과 무관하게 좁은 띠에 몰려 있다. 시트 틈새나 장비 바닥값이 의심되어(압출 배율 0.9, 2층) 파장 비교에서 뺐다.
- 편향은 필라멘트별로 거의 일정한 오프셋이면 층간 차분이나 필라멘트별 영점으로 상당 부분 지울 수 있다. 지워지지 않는 것은 면 기울기, 얇은 층 아래 색, 인쇄 구조에 따른 변동이다.
- 무첨가·투명 PLA는 흡수가 거의 없어 어떤 가시광 파장으로도 해결되지 않는다. 알고리즘(첫 피크, 빔 형상)이나 적용 범위 제외로 다뤄야 한다.

### Gaps
- 같은 PLA·같은 장치에서 405/450/520/635 nm 삼각측량 편향을 직접 비교한 논문을 찾지 못했다. 이번 조사의 가장 큰 공백이다.
- 450 nm 라인 레이저로 고분자를 잰 측정 논문을 찾지 못했다. 파란색 문헌은 거의 405 nm다.
- 갓 인쇄된 뜨거운 PLA의 광학 물성 변화 자료는 찾지 못했다.
- "-27.3~-34.9 µm" 편향 수치가 검색 요약에 나왔으나 어느 논문인지, 파장이 무엇인지 확인하지 못했다. 사용하지 말 것.
- ABS·PETG 파장별 편향 측정은 찾지 못했다. PETG는 자가형광 언급(Q3)뿐이다.

## Q2. 필라멘트 색이 신호를 얼마나 바꾸는가, 어떤 파장이 어떤 색에서 실패하는가

### Takeaway
- 어느 파장이든 흰색 대비 약 5% 수준까지 떨어지는 색이 있다. 파란계는 빨강·주황·노랑·초록에서, 빨강은 파랑·청록·초록에서 신호를 잃는다. 만능 파장은 없다.
- 그래도 약 1 mW로 광량 여유는 충분해 보여, 신호 손실은 치명적이지 않고 노출 제어 문제다. 더 중요한 점은 어두워 보이는 파장일수록 표면에서 온 빛의 비율이 높다는 것이다.

### Cited Findings
- 색상별 PLA 반사 스펙트럼 표는 찾지 못했다(Gaps). 아래는 불투명 안료 칩의 대리값이다. PLA 측정값이 아니다. — [ColorChecker N Ohta 분광 자료, colour-science](https://github.com/colour-science/colour/blob/develop/colour/characterisation/datasets/colour_checkers/sds.py) [자료]

| 색(칩) | 405 nm | 450 nm | 520 nm | 635 nm |
|---|---|---|---|---|
| 흰색 | 0.54 | 0.89 | 0.89 | 0.89 |
| 노랑 | 0.05 | 0.06 | 0.48 | 0.77 |
| 주황 | 0.05 | 0.05 | 0.09 | 0.58 |
| 빨강 | 0.05 | 0.05 | 0.04 | 0.63 |
| 자홍 | 0.32 | 0.30 | 0.12 | 0.67 |
| 초록 | 0.06 | 0.07 | 0.32 | 0.08 |
| 청록 | 0.22 | 0.35 | 0.34 | 0.07 |
| 파랑 | 0.16 | 0.34 | 0.07 | 0.04 |
| 보라 | 0.19 | 0.14 | 0.06 | 0.14 |
| 회색(N5) | 0.19 | 0.21 | 0.20 | 0.20 |
| 검정 | 0.04 | 0.04 | 0.03 | 0.03 |

- 인쇄 시트 실측에서도 빨강 Tianse는 600 nm 아래에서 소광이 급증한다(636 nm 147 → 470 nm 236 cm⁻¹). 칩 곡선과 방향이 같다. — [Amendola 원자료](https://zenodo.org/records/4736126) [자료]
- 검정 PLA는 하나의 재료가 아니다. 제조사가 다른 두 검정의 스펙트럼이 완전히 달랐고, 3DiTALY는 전 구간 소광이 크며 FILOALFA는 828 nm에서 빛이 새 프로브 측정을 망쳤다. 염료 차이로 추정한다. — [Amendola et al. 2021](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0253181) [전문]
- FiloAlfa 검정은 원자료상 470 nm 부근에 투과 창(121 cm⁻¹)이 있고 404 nm 203, 560 nm 174, 850 nm 76 cm⁻¹이다. — [같은 원자료](https://zenodo.org/records/4736126) [자료]
- 검정 물체는 빛을 적게 반사해 카메라 성능이 중요해진다. 붉은 레이저에서 검정 PPS의 표면 아래 산란 효과가 가장 작았다. — [Guerra et al. 2020](https://orbit.dtu.dk/files/236210621/MST_2019_Guerra_14_08.pdf) [부분]
- 405 nm 10 mW Keyence 센서에서 검정 플라스틱은 입사각 -85~+50°에서 선이 검출되고 최대 강도 구간은 -25~-11°다(회색은 -80~0°). 투명 플라스틱은 -20~-16° 근처에서만 검출되고, 붉은 아크릴은 -21°와 -15°에서 점의 약 20%만 잡혔다. 평판 시료이며 인쇄물이 아니다. — [Heczko et al. 2021, Sensors](https://pmc.ncbi.nlm.nih.gov/articles/PMC8074765) [부분: 재료·결과 단락]
- 빨강이 저반사·무광 표면과 빠른 대상에 유리하다고 파란 레이저 판매사도 인정한다. 다만 빨강의 "높은 세기"를 이유로 들어, 파장이 아니라 제품 출력 차이일 수 있다. — [Micro-Epsilon 기고](https://www.newequipment.com/research-and-development/article/21128808/a-comparison-of-blue-and-red-laser-triangulation-sensors) [벤더]
- Bambu X1 마이크로 라이다는 파장 공개를 찾지 못했고, 교정 실패가 판·색에 따른다는 포럼 일화만 있다. 근거로 약하다. — [Bambu 포럼](https://forum.bambulab.com/t/flow-rate-automatic-calibration-does-not-work/30053) [스니펫]

### Inferences
- 대리값 기준 파장별 약점(반사 약 0.1 이하): 405·450 nm는 노랑·주황·빨강·초록, 405 nm는 여기에 파랑 약화. 520 nm는 주황·빨강·파랑·보라. 635 nm는 초록·청록·파랑(보라 약화). 검정은 전 파장 약 0.03~0.04.
- QE를 곱한 신호(흰색@520 nm = 1, QE는 Q6의 눈대중 값): 최약 색은 405 nm 빨강 0.040, 450 nm 빨강 0.049, 520 nm 빨강 0.050, 635 nm 파랑 0.039로 거의 같다. 흰색과 최약 색의 비는 405 nm 11배, 450 nm 18배, 520 nm 20배, 635 nm 22배다. 405 nm는 흰색이 내려와 노출 범위가 가장 좁다.
- 표면 프레넬 반사는 n≈1.47에서 약 3.6%다. 칩의 5% 안팎 반사는 대부분 표면 성분으로 볼 수 있어, 약해도 높이는 정직하다. 반대로 밝게 보이는 조합일수록 내부에서 돌아온 빛이 많다.
- Kubelka-Munk 상대 확산 깊이 1/√(K(K+2S)), S=1 고정, 대리 반사값 사용. 절대 편향이 아니라 경향 표시다.

| 색 | 405 nm | 450 nm | 520 nm | 635 nm |
|---|---|---|---|---|
| 흰색 | 1.5 | 8.2 | 8.3 | 8.7 |
| 노랑 | 0.11 | 0.11 | 1.2 | 3.7 |
| 주황 | 0.11 | 0.10 | 0.17 | 1.8 |
| 빨강 | 0.10 | 0.10 | 0.09 | 2.1 |
| 초록 | 0.12 | 0.14 | 0.72 | 0.17 |
| 파랑 | 0.32 | 0.75 | 0.13 | 0.08 |
| 회색 | 0.40 | 0.43 | 0.42 | 0.42 |

- 이 표가 말하는 바: 파장 자체보다 "그 색이 그 파장을 흡수하는가"가 깊이를 정한다. 빨강 레이저는 빨강·노랑·주황 PLA에서 450 nm보다 약 18~33배 깊게 파고드는 경향이고, 파랑 필라멘트에서는 오히려 얕다. 시판 필라멘트 다수가 흡수하는 쪽은 짧은 파장이므로 405~450 nm가 평균적으로 유리하다.
- 가장 큰 차이는 흰색이다. 405 nm가 TiO2 흡수 끝자락(Q3)에 걸려 450 nm보다 약 5배 얕게 나온다. 대리 칩 기반이고 실제 흰 PLA에서 이만큼 벌어질지는 불확실하다. 소광 실측 차이는 1.08~1.26배뿐이다.
- 광량 추산(가정: 1 mW, 20 mm x 0.1 mm 선, 램버트, 시야각 30°, 렌즈 0.9·필터 0.8, 열 하나 15.8 µm): f/8, 반사 5%, 2 ms에서 열당 450 nm 약 6,700 e⁻, 405 nm 약 4,700 e⁻다. 3~5픽셀로 나뉘어도 샷 잡음 SNR은 수십이다. 흰색은 f/8에서 0.5~0.7 ms면 포화 근처다(픽셀 포화 6,000 e⁻ 가정, 미확인). 저출력에서도 최약 색이 막히지는 않아 보인다.
- 라인 빔의 길이 방향 불균일이 커지면 끝단 여유는 줄어든다.

### Gaps
- 색상별 PLA의 400~700 nm 반사 곡선을 찾지 못했다. 표는 안료 칩 대리값이다. 실제 염료 PLA는 반투명해 칩보다 값이 다를 수 있다.
- 실크·금속·형광·glow PLA의 파장별 신호 자료는 찾지 못했다.
- 탄소계 검정과 염료계 검정 구분법, 시판 검정의 비율은 자료가 없다.

## Q3. 405 nm 형광, 카메라 QE, 유리 렌즈 투과는 문제인가

### Takeaway
- 흰색·무첨가 PLA와 일부 PETG는 자가형광이 강한 것으로 보고됐다. 다만 형광은 파장이 길어져 나오므로 좁은 대역 필터가 막는다. 넓은 필터에서만 실제 위험이다.
- QE 손실은 450 nm 대비 약 20~25%로 감당할 만하다. 렌즈는 값싼 M12의 405 nm 투과율 자료가 없어 실측이 필요하다.

### Cited Findings
- 시판 14종 시험에서 PLA·ABS는 색에 따라 350~650 nm에서, 흰색·무첨가 PLA는 350~600 nm에서 자가형광이 강했고, 유색 TPU·PETG는 약 710 nm까지 강했다. 검정 PLA·ABS가 최저였다. 적힌 파장 범위는 방출로 보이며 들뜸 파장은 명시되지 않았다. 405 nm 언급 없음. — [Jurischka, BTU Cottbus 초록](https://www.b-tu.de/ibid/archiv-events/biotech-days-2020/program/jurischka) [초록]
- 일부 플라스틱·코팅이 청자색 레이저에서 광대역 형광을 내 배경 잡음이 되므로 플라스틱에는 빨강·NIR을 권한다. 측정 자료는 없다. — [AT Sensors](https://www.at-sensors.com/measurement/laser-triangulation/) [벤더]
- 같은 회사의 다른 페이지는 405 nm가 유기·반투명 재료에 유리하다고 쓴다. 벤더 안에서도 권고가 엇갈린다. — [AT Sensors](https://www.at-sensors.com/measurement/laser-triangulation/laser-triangulation/) [벤더]
- 루틸 TiO2는 400 nm에서 흡수가 급변하고, 그 위 파장은 흡수가 약하며, 일부 시료는 끝자락 꼬리가 있다. — [Levinson, Berdahl, Akbari, LBNL 원고](https://coolcolors.lbl.gov/LBNL-Pigment-Database/assets/LBNL-commentary/white.pdf) [부분: 흰 안료 절, 초안 표기 문서]
- 인쇄 흰색 시료의 소광 상승이 실측에서 보인다: PLA 흰색 FiloAlfa 232(400 nm)→194(420 nm), ABS 흰색 FiloAlfa 347(404 nm)→283(420 nm) cm⁻¹. — [Amendola 원자료](https://zenodo.org/records/4736126) [자료]
- TiO2 입자를 PLA에 넣으면 UV 투과가 80%에서 40%로 줄었다(문헌 인용). 필라멘트 첨가제는 데이터시트에 잘 나오지 않는다. — [Amendola et al. 2021](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0253181) [전문]
- 특허 스니펫 2건: 증백제가 360~380 nm를 흡수해 청자색으로 재방출한다는 서술, 루틸 TiO2 ABS에 증백제를 넣으면 약 450 nm 반사가 늘고 약 425 nm 아래는 줄어든다는 서술. 원문이 이미지 PDF라 어느 특허의 문장인지 확인하지 못했다. — [US 6607794](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6607794), [US 6849325](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6849325) [스니펫]
- 형광·발광 필라멘트는 별도 부류다: Polymaker Panchroma Neon은 UV에서 발광, Protopasta 양자점 HTPLA는 365 nm 권장, eSun PLA-UV는 UV에 색이 변한다. — [Polymaker](https://www.3djake.ch/fr-CH/polymaker/panchroma-pla-neon-red), [Protopasta](https://www.3djake.com/protopasta/orange-quantum-dots-htpla), [eSun](https://www.esun3d.com/pla-uv-cc-product/) [스니펫, 판매 페이지]
- Edmund M12 렌즈 소개는 설계 범위를 400~700 nm로 적고, 650 nm IR 차단 필터형과 차단 없는 형을 함께 판다. — [Edmund Optics](https://www.edmundoptics.com/p/80mm-fl-ir-cut-filter-at-650nm-f25-micro-video-lens/21407/) [스니펫]

### Inferences
- 형광은 들뜸보다 긴 파장으로 나온다(스토크스 이동). 405 nm에 FWHM 10 nm, OD4 필터면 420 nm 이상 방출은 대부분 막힌다. 실질 피해는 탄성 신호 일부가 사라지는 것이고, 필터 뒤 편향은 작을 것으로 본다.
- 필터 없이 쓰거나 60 nm 폭의 BP450을 405 nm 레이저와 조합하면 형광이 통과한다. 형광은 부피에서 나오므로 편향 요인이 된다. 레이저마다 좁은 전용 필터를 쓸 것.
- 450 nm는 증백제 흡수대에서 더 멀어 형광 위험이 낮다. 다만 네온·양자점 계열은 450 nm도 흡수하므로 이 계열에서 405와 450의 차이는 작다.
- 405 nm에서 흰색 반사가 낮아지는 것은 손해이면서 이득이다. 신호는 줄고 깊이도 줄어, 광량 여유가 있는 이 프로젝트에서는 이득 쪽이 크다.
- UV 변색 필라멘트에는 405 nm가 색 변화를 일으킬 수 있다. 1 mW 선 스캔 수준에서 실제로 영향이 있는지는 모른다.

### Gaps
- PLA 필라멘트의 405 nm 들뜸 방출 스펙트럼을 찾지 못했다. 증백제 첨가 비율 자료도 없다. 실제 필터 통과 잔류 형광은 시험으로 확인해야 한다.
- 저가 M12 렌즈의 405 nm 투과율, IR 차단 필터의 단파장 쪽 차단 위치를 찾지 못했다. 405 nm 쪽을 함께 막는 제품이 있을 수 있어 구매 전 확인 항목이다.

## Q4. 스페클은 파장에 어떻게 의존하고, 같은 조리개에서 짧은 파장이 정말 유리한가

### Takeaway
- 유리하다. 다만 파장에 정비례할 뿐이어서 635→450 nm 이득은 1.41배, 450→405 nm는 1.11배다. 조리개 한 스톱과 같은 크기다.
- "2~3배"라는 벤더 수치는 파장만으로 설명되지 않는다. 조리개와 저간섭 광원이 파장보다 강한 수단이다.

### Cited Findings
- 근본 한계 식: δz = C·λ / (2π·sin u_obs·sin θ). C는 스페클 대비, u_obs는 관측 조리개, θ는 삼각측량 각. — [Arold et al., arXiv:1401.1946](https://arxiv.org/pdf/1401.1946) [부분: 3.3절], [Häusler & Willomitzer, arXiv:2112.05113](https://arxiv.org/pdf/2112.05113) [부분: 식 1~3 주변]. 두 논문 모두 Dorsch 1994를 근거로 든다.
- 예시: C=1, sin u=0.01, sin θ=0.2에서 정밀도 약 40 µm. 공간적으로 비간섭인 줄무늬 투영은 같은 조건에서 약 4배 좋아질 수 있다. — [Häusler & Willomitzer](https://arxiv.org/pdf/2112.05113) [부분]
- 원논문 결론: 한계는 파장·관측 조리개·스페클 대비의 함수이고, 설계 기준은 짧은 시간·공간 간섭, 큰 관측 조리개다. 근거리 응용에서 수 µm~10 µm 이상이며 스팟이 스페클보다 크면 스팟 크기와 무관하다. — [Dorsch, Häusler, Herrmann 1994, Applied Optics 33(7)](https://doi.org/10.1364/AO.33.001306), [FAU 서지](https://cris.fau.de/publications/110424204) [스니펫: 전문을 읽지 못함, 식은 위 후속 논문에서 확인]
- 큰 조리개는 스페클을 줄이지만 초점 심도를 줄인다. 레이저 대신 저간섭 백색 LED를 쓰면 부피 산란이 있을 때 시간 스페클 대비가 줄어 SNR이 약 10배 가까이 좋아졌다. — [Arold et al.](https://arxiv.org/pdf/1401.1946) [부분]
- 표면 아래 산란이 있을 때 레이저 스페클이 문제가 될 수 있으며, 대역폭이 넓은 레이저가 이를 줄였을 것이라고 추정한다. — [Guerra et al. 2020](https://orbit.dtu.dk/files/236210621/MST_2019_Guerra_14_08.pdf) [부분]
- 삼각측량 각이 크면 스페클 영향과 불확도가 줄었다는 시뮬레이션 연구가 있다. — [IEEE 9806610](https://ieeexplore.ieee.org/document/9806610/) [스니펫: 페이지 접근 실패]
- 파란 레이저 잡음이 빨강보다 "일반적으로 2~3배" 낮다(광택 표면 맥락). 시험 조건은 공개되지 않았다. — [Micro-Epsilon 기고](https://www.newequipment.com/research-and-development/article/21128808/a-comparison-of-blue-and-red-laser-triangulation-sensors) [벤더]
- 청자색 레이저의 간섭 길이가 짧아 스페클이 줄어든다. — [AT Sensors](https://www.at-sensors.com/measurement/laser-triangulation/) [벤더]
- 핸드헬드 스캐너 판매사의 교정판 비교에서 빨강의 스페클 잡음이 더 뚜렷했다(정성 비교). — [SCANOLOGY](https://www.3d-scantech.com/5-things-to-know-when-choosing-handheld-3d-scanners/) [스니펫, 벤더]

### Inferences
이 프로젝트 조건의 식 대입 결과(C=1, θ=30°, 작동 거리 약 50 mm, 단일 열 1σ, µm). 얇은 렌즈 근사다.

| f수 | 405 nm | 450 nm | 520 nm | 635 nm | 850 nm |
|---|---|---|---|---|---|
| 2.8 | 4.5 | 5.0 | 5.8 | 7.1 | 9.5 |
| 4 | 6.5 | 7.2 | 8.3 | 10.1 | 13.6 |
| 5.6 | 9.0 | 10.0 | 11.6 | 14.2 | 19.0 |
| 8 | 12.9 | 14.4 | 16.6 | 20.3 | 27.1 |
| 11 | 17.8 | 19.7 | 22.8 | 27.9 | 37.3 |

- 벤더의 "2~3배"는 405 vs 650 nm 파장비 1.6배를 넘는다. 나머지는 광택면 조건, 광원 간섭, 렌즈·처리 차이로 봐야 하며, 파장 효과로 받아들이면 안 된다.
- 피사계 심도 8 mm는 착란원 12 µm(4픽셀)에서 f/10 정도, 6 µm에서 f/20 정도에 해당한다. f/10이면 단일 열 한계가 450 nm 약 18 µm, 635 nm 약 25 µm로 목표와 비슷해진다.
- f/11→f/4는 2.75배 이득으로, 파장 변경의 최대 효과(405 vs 635 nm 1.57배)보다 크다. 노즐 장착이라 층 표면까지 거리가 거의 일정하다면 8 mm 심도 요구를 재검토할 가치가 있다. 이것이 파장보다 큰 수단이다.
- 평균 효과: f/10, 450 nm에서 물체면 스페클은 약 34 µm다. 폭 0.4 mm 비드면 독립 표본 약 12개라 비드 평균 한계는 450 nm 약 5~6 µm, 635 nm 약 8 µm다. 비드 단위 판정이라면 어느 파장이든 20 µm 안이고, 스캔 중 이동도 대비를 더 낮춘다.
- 부피 산란은 스페클 대비를 낮추되 편향을 키운다. 잡음과 편향이 서로 교환되므로 반투명 재료의 낮은 잡음을 정확함으로 읽으면 안 된다.
- 같은 파장이라면 단일 모드보다 스펙트럼 폭이 넓은 다중 모드 다이오드가 유리하다. 파장보다 먼저 확인할 사양이다.

### Gaps
- 독립적이고 정량적인 빨강·파랑 라인 스캐너 동일 조건 비교는 검색에서 나오지 않았다. 나온 자료는 대부분 벤더 글이다.
- Dorsch 1994 전문은 읽지 못했다. 식은 공저자 후속 논문에서 확인했다.
- FDM 표면의 실제 C 값, 파장별 스페클 실측은 찾지 못했다.
- 시판 저가 라인 모듈의 스펙트럼 폭 자료가 없다.

## Q5. 노즐·히터 발광, 실내등, 프린터 LED: 어느 파장이 가장 깨끗한가

### Takeaway
- 200~300°C 노즐의 열복사는 가시광과 850 nm 모두에서 무시할 수준이다. 뜨거운 강판에서 나온 "파란 레이저 이점"은 여기 해당하지 않는다.
- 백색 LED 피크가 450 nm에 겹치는 것은 사실이지만, 좁은 필터와 짧은 노출이면 실질 영향이 작다. 간섭은 파장 선택의 결정 요인이 아니다.

### Cited Findings
- 파란 레이저의 이 이점은 적열 금속(특허 문구상 700°C 이상)이 빨강 대역 빛을 내 검출기를 덮는 경우를 근거로 한다. — [Micro-Epsilon 기고](https://www.newequipment.com/research-and-development/article/21128808/a-comparison-of-blue-and-red-laser-triangulation-sensors) [벤더]
- 다른 벤더는 뜨거운 물체에 785 nm를 권해 적열 대응 권고조차 일치하지 않는다. — [AT Sensors](https://www.at-sensors.com/measurement/laser-triangulation/) [벤더]
- 일반 백색 LED는 450~470 nm 청색 칩에 YAG 형광체를 얹어, 남은 청색과 노란색을 섞는다. — [RPI NLPIP 자료 사본](https://www.docketalarm.com/cases/PTAB/IPR2018-01311/Haag-Streit_AG_v._Eidolon_Optical_LLC/04-11-2019-Patent_Owner/Exhibit-2017-httpswwwlrcrpieduprogramsnlpiplightinganswersledwhiteLightasp) [스니펫]
- 약 450 nm 넓은 피크, 485 nm 골, 650 nm까지 연속이라는 묘사가 있다. 포럼 글이다. — [포럼](https://makerv2.webteractive.co/forums/threads/white-led-spectrum.239989/latest) [스니펫]
- 주변광은 점군 잡음을 늘린다는 선행 연구가 정리되어 있다. — [Heczko et al. 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8074765) [부분]
- Klipper의 일반 조명 제어 예: SET_PIN으로 끄고 켠다. SV08 조명 핀 이름은 확인하지 못했다. — [QIDI 위키](https://wiki.qidi3d.com/en/Q2/how-to-control-LED-light) [스니펫]

### Inferences
- 플랑크 계산(흑체 가정, 실제는 더 낮음), 300°C 분광 복사휘도(W/m²/sr/nm): 450 nm 3.8e-18, 635 nm 7.8e-12, 850 nm 4.0e-8. 350°C에서도 850 nm 4.3e-7이다.
- 1 mW 선이 반사 3% 표면에서 내는 복사휘도 약 4.8 W/m²/sr와 비교하면, 10 nm 대역 열복사는 850 nm에서도 약 1e-7배다. 어느 파장이든 열 간섭은 없다.
- 실내 조명 추산: 500 lx 백색 LED 약 1.7 W/m². 450 nm 10 nm 대역에 5%가 들어가도 약 0.08 W/m²이고 선의 조도는 약 500 W/m²이다. 비율 약 6,000:1, 60 nm 필터로도 약 1,000:1이다.
- 깨끗한 순서는 405 nm > 635 nm ≈ 520 nm > 450 nm로 보이지만 차이는 실용상 작다. 직사광선만 막고, 스캔 중 조명 끄기를 넣으면 450 nm의 약점은 사라진다.
- 진짜 간섭은 파장 무관한 노즐·비드의 정반사와 선 자체의 2차 반사다.

### Gaps
- 형광등 수은선(404.7·435.8·546.1 nm)은 기억에 의존한 값이고 이번에 출처를 확보하지 못했다. 사실이면 형광등 아래에서 405 nm의 이점이 줄어든다.
- SV08 내장 LED의 실측 스펙트럼과 Klipper 제어 핀은 확인하지 못했다.

## Q6. 파장별 카메라 감도와 대역 필터 구입 가능성

### Takeaway
- OV9281급 센서는 405~635 nm 어디서든 쓸 수 있다. 차이는 수십 % 이내다.
- 405 nm 10 nm OD4 필터도 시판 표준품이 있어 구입 장벽은 없다. 빨강은 IR 차단 필터와 온도 드리프트가 함정이다.

### Cited Findings
- OV9281은 3 µm, 1280x800 모노크롬 글로벌 셔터이며 NIR 감도를 강조한다. 공개 브리프에서 QE 곡선은 확인하지 못했다. — [OmniVision 브리프](https://www.ovt.com/wp-content/uploads/2024/05/OV9281-PB-v1.4-WEB.pdf) [스니펫]
- 분광기 판매 자료에 QE 곡선(530 nm 67%)과 OV9281·IMX252 상대 응답 비교가 있다. QE 곡선 출처가 FLIR BFS-U3-32S4 문서여서 OV9281 자체 곡선이 아닐 수 있다. — [SpectroChip 브로슈어](https://cdn.shopify.com/s/files/1/0915/5205/5614/files/SpectroChip_-Pleroma_Spectrometer_20231004.0.1.pdf) [전문, 벤더, 그림을 눈으로 읽음]

| 파장 | QE 곡선(눈대중) | OV9281 상대 응답(눈대중) |
|---|---|---|
| 405 nm | 약 46% | 약 0.6 |
| 450 nm | 약 61% | 약 0.8 |
| 520 nm | 약 67% | 약 0.94 |
| 635 nm | 약 57% | 약 0.93 |
| 850 nm | 약 14% | 약 0.42 |

- 일부 OV9281 모듈은 650 nm IR 차단 필터를 내장해 가시광 전용으로 판매된다. — [Core Electronics 모듈 페이지](https://core-electronics.com.au/ov9281-monochrome-global-shutter-1mp-camera-module.html) [스니펫]

| 파장 | 확인한 필터 | 비고 |
|---|---|---|
| 405 nm | [Edmund 65-072](https://www.edmundoptics.com/p/405nm-cwl-125mm-dia-hard-coated-od-4-10nm-bandpass-filter/19731/): 12.5 mm, FWHM 10 nm, OD4, 최소 투과 85% [스니펫]; [Alluxa 405-10](https://datasheets.globalspec.com/ds/alluxa/7377/26e2ad04-bd86-4f97-9e95-a52898704281): 25 mm, 90% 초과, 견적 필요 [스니펫] | MidOpt BP405는 검색에서 나오지 않음 |
| 445·455 nm | [Edmund 445 nm](https://www.edmundoptics.com/p/445nm-cwl-125mm-dia-hard-coated-od-4-10nm-bandpass-filter/3863/), [455 nm](https://www.edmundoptics.com/p/455nm-cwl-125mm-dia-hard-coated-od-4-10nm-bandpass-filter/19737/): 10 nm, OD4 [스니펫] | 450 nm 다이오드는 사이에 끼어, 실측 파장을 보고 골라야 함 |
| 450 nm | [MidOpt BP450](https://downloads.machinevisiondirect.com/storage/MidOpt/BP450/BP450_Datasheet.pdf): FWHM 60 nm, 유효 425~470 nm, 약 90% [스니펫, 벤더]; [BN450 좁은 대역](https://www.vision-systems.com/directory/manufacturers/optics/filters/press-release/14196367/midwest-optical-systems-midopt-new-midopt-bp450-indigo-bandpass-filter-and-bn450-narrow-indigo-bandpass-filter) [스니펫] | BP450은 넓어 형광·LED가 더 통과 |
| 520~525 nm | [MidOpt BP525](https://downloads.machinevisiondirect.com/storage/MidOpt/BP525/BP525_Datasheet.pdf): 80 nm, 유효 500~555 nm, 1050~1100 nm에도 투과 [스니펫, 벤더] | M12용은 주문 제작 안내 |
| 635 nm | [MidOpt BP635](https://photonics.com/Buyers-Guide/Products/BP635-Light-Red-Bandpass-Filter/psp10309): 615~645 nm 광원용 [스니펫] | 표 확인 못함 |

- 온도 드리프트: GaN 약 0.05, 약 450 nm InGaN 약 0.06 nm/K. — [US 9318659](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9318659) [스니펫]
- 635 nm AlGaInP(고출력품) 0.25~0.3 nm/°C. 저출력품은 다를 수 있다. — [Arima 데이터시트](https://www.LaserDiodeSource.com/files/pdfs/laserdiodesource_com/product-178/635nm_500mW_c_mount_Arima_Lasers-1388883700.pdf) [스니펫]
- 635 nm 5 mW 부품의 케이스 온도 한계가 -10~+40°C 또는 +50°C이고, 650 nm 부품은 -20~+70°C 예가 있다. — [Lasermate 635 nm](https://lasermate.com/wp-content/uploads/2024/10/ld635a5c15_635nm_5mw_datasheet.pdf), [Arima 655 nm](https://www.lasercomponents.com/de/produkt/fileadmin/user_upload/home/Datasheets/arima/655nm/adl-65078tu-1.pdf) [스니펫]

### Inferences
- 405 nm QE는 450 nm의 약 75~78%다. Q2의 광량 여유 안에서 감당된다.
- 두 곡선은 850 nm에서 어긋난다(최대 대비 약 0.21 vs 0.42). OV9281의 NIR 강화 또는 축 정의 차이로 보이나 해소하지 못했다.
- 온도 30 K 상승 시 드리프트는 청색 약 1.5~1.8 nm, 635 nm 약 7.5~9 nm다. 10 nm 필터에서 빨강은 대역을 벗어날 수 있고, 가열 챔버·노즐 부근에서 635 nm 케이스 온도 한계에도 가깝다. 빨강의 실질 약점이다.
- 650 nm 레이저는 650 nm IR 차단 필터의 경사면에 걸린다. 빨강을 쓰면 차단 필터 없는 렌즈가 필수다.
- 시야 가장자리 입사각 약 11°에서 필터를 렌즈 앞에 두면 중심 파장이 약 2~3 nm 내려간다(n≈2 가정). 저가 다이오드 허용차까지 합치면 10 nm 필터가 빠듯할 수 있다. 다이오드 실측 후 필터를 정하거나 20~25 nm 폭을 검토한다.

### Gaps
- OV9281 공식 QE 곡선을 확보하지 못했다.
- 필터 가격을 확인하지 못했다. Thorlabs 페이지 접근 실패로 FB/FBH 계열도 미확인이다.
- 850 nm 필터와 650 nm 전용 필터는 조사하지 않았다. NIR은 다른 이유로 탈락시켰다.
- 저가 다이오드의 실제 중심 파장 허용차 자료가 없다.

## Q7. 이 프로젝트에 가장 좋은 파장은 무엇인가 (내 판단)

### Takeaway
- **최선 405 nm, 차선 450 nm, 3위 520 nm. 635/650 nm와 NIR은 비권장.**
- "405~450 nm 대역이 낫다"는 판단은 자신 있다. 405와 450 사이는 직접 증거가 없는 판단이고 확신도는 중간 정도다. 한 대만 산다면 405 nm, 여유가 되면 둘 다 사서 하루 시험으로 정한다.

### Cited Findings
- 고분자·FDM 현장 측정 선행 사례는 405 nm에 몰려 있다: Faes(PLA·ABS), [Lafirenza 2023](https://link.springer.com/article/10.1007/s00170-023-11864-6)(흰 PLA), [LLNL Keyence LJ-X8080](https://www.osti.gov/pages/servlets/purl/1870964)(실리콘, [부분]), [Heczko 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8074765)(Keyence LJ-X), [Keyence LJ-V7020KB](https://keyence.com/products/measure/laser-2d/lj-v/models/lj-v7020kb) [스니펫, 벤더].
- 벤더 업계 표기는 빨강 650~685 nm, 파랑 450 nm, 청자 405 nm이나 450 nm 고분자 측정 자료는 찾지 못했다. — [AT Sensors](https://www.at-sensors.com/measurement/laser-triangulation/laser-triangulation/) [벤더]
- 왕복·단방향 길이 비교로 침투 오프셋을 분리하는 계단 게이지 방법이 있어, 값싸게 그대로 재현할 수 있다. — [Guerra et al. 2020](https://orbit.dtu.dk/files/236210621/MST_2019_Guerra_14_08.pdf) [부분]

### Inferences
**블루프린트 주장 시험 결과**

| 주장 | 판정 |
|---|---|
| 405~450 nm가 플라스틱에 덜 침투 | 방향은 맞음. 소광 실측은 405 vs 635 nm 1.2~1.6배뿐. 색 일치 여부가 더 크게 좌우 |
| 405~450 nm가 스페클이 낮음 | 조리개가 같다면 맞음. 파장비 그대로 1.41~1.57배. 벤더의 2~3배는 파장만으로 설명 안 됨 |
| 파장이 편향을 해결 | 아님. UV에서도 편향이 남고, 무첨가·투명 PLA는 어떤 파장도 못 고침 |
| 450 nm가 405 nm와 같은 묶음 | 일부만 맞음. 흰색·일부 검정에서 갈릴 가능성이 있음 |

**파장별 비교**

| 항목 | 405 nm | 450 nm | 520 nm | 635/650 nm | 850 nm |
|---|---|---|---|---|---|
| 침투 편향 경향 | 가장 유리 | 유리, 흰색 불리 | 흰·노랑 불리 | 불리(난색 특히) | 최악, 염료 검정 투과 |
| 스페클 한계(450=1) | 0.90 | 1 | 1.16 | 1.41 | 1.89 |
| 최약 색 신호 | 난색·초록 낮음 | 난색·초록 낮음 | 난색·보라 낮음 | 파랑·청록 낮음 | 조사 안 함 |
| 흰색:최약 색 범위 | 11배 | 18배 | 20배 | 22배 | - |
| 센서 감도(450=1) | 약 0.77 | 1 | 약 1.1 | 약 0.9~1.2 | 약 0.2~0.5 |
| 형광 위험 | 큼, 좁은 필터로 차단 | 작음 | 작음 | 거의 없음 | 없음 |
| 조명 간섭 | 가장 적음 | LED 피크, 실용상 작음 | 중간 | 중간 | 적음 |
| 온도 안정성 | 좋음 | 좋음 | 좋을 것으로 추정(미확인) | 나쁨 | 조사 안 함 |
| 선행 사례 | 많음 | 고분자 사례 못 찾음 | 못 찾음 | 고분자 사례 있음(Guerra) | 삼각측량 사례 없음 |
| 렌즈 위험 | 설계 범위 끝, 실측 필요 | 낮음 | 낮음 | IR 차단 주의 | 차단 없는 렌즈 필요 |

**405 nm를 고른 이유**
- 광량 여유가 커서 QE 손실과 흰색 반사 감소를 치를 수 있다. 치르고 얻는 것은 지울 수 없는 쪽(편향·스페클)이다. 신호는 노출로 메워도 편향은 노출로 메워지지 않는다.
- 사용이 많고 편향이 가장 큰 흰 필라멘트에서 405 nm만 TiO2 끝자락을 탄다. 효과 크기는 1.1~5배 사이로 불확실하지만 방향은 일치한다.
- 검정 염료 한 건에서 450~470 nm 투과 창이 관측됐다(1건이라 약한 근거).
- 흰색:최약 색 범위가 가장 좁아 자동 노출이 쉽다.
- 측정 논문이 있어 결과를 비교할 기준이 있다. 450 nm는 비교 대상이 없다.

**450 nm가 차선인 이유**
- 다루기 쉽다. QE 높고, 렌즈 위험 낮고, 눈으로 정렬하기 쉽고, 형광이 덜하다. 405 nm 단점이 시험에서 드러나면 곧바로 옮길 후보다.
- 기존 잠정안이 틀린 것은 아니다. 405 vs 450 스페클 차이는 11%에 불과하고, 흰색 외 대부분 색에서 깊이도 비슷하다.

**다른 파장**
- 520 nm: 감도는 최고지만 흰·노랑·초록에서 깊고 스페클이 15% 더 크며 선행 자료가 없다. 고를 이유가 약하다.
- 635/650 nm: 파란·청록 필라멘트에서만 낫다. 난색과 흰색 침투, 스페클, 온도 드리프트, IR 차단 필터가 모두 불리하다. Guerra의 붉은 레이저 결과가 나쁘지 않아(15~25 µm) "못 쓴다"는 아니다. 파란색 사용이 지배적이면 재고한다.
- NIR: 염료 검정이 투과되고(FiloAlfa 828 nm) 소광이 가장 작으며 스페클도 가장 크다. 탈락.

**파장보다 먼저 챙길 것**
- 조리개: f/11→f/4는 2.75배로 파장 교체 최대 효과보다 크다. 8 mm 심도 요구를 재검토.
- 다중 모드(넓은 스펙트럼) 다이오드 확인.
- 필라멘트별 영점 또는 층간 차분: 일정 오프셋 대부분 제거.
- 자동 노출 또는 HDR: 흰색과 최약 색 범위 11~22배, 검정 포함 시 약 25배 이상.
- 무첨가·투명·실크 PLA는 파장으로 안 풀리니 범위에서 빼거나 별도 처리.

**판단을 뒤집을 증거**
- 405 vs 450 nm 계단 게이지 시험에서 흰색·무첨가·노랑의 침투 오프셋 차이가 5 µm 미만이면 450 nm로 간다(QE·취급 이득이 더 큼).
- 렌즈의 405 nm 투과가 450 nm 대비 절반 아래이거나, 선 폭이 뚜렷이 넓어지면 450 nm로 간다.
- 좁은 필터 뒤에도 흰 PLA 잔류 형광이 보이고 편향이 달라지면 450 nm로 간다.
- 실측 반사가 대리값보다 훨씬 낮아 1 mW·실제 스캔 속도에서 빨강·주황 PLA 점 누락이 생기면 파란계 전체를 재검토한다(520·635 nm 또는 출력 상향).
- 실사용 색이 파랑·청록 위주로 좁혀지면 635 nm도 후보가 된다.

**권장 시험(하루 규모)**
- 필라멘트: 흰색, 무첨가, 노랑, 빨강, 파랑, 초록, 검정 2종(가능하면 다른 제조사).
- 시료: 단방향·왕복 길이가 있는 계단 게이지 인쇄, 마이크로미터로 기준값.
- 조건: 405 nm와 450 nm(가능하면 635 nm 하나), 같은 조리개·같은 알고리즘.
- 지표: 왕복 오차/2(편향), 열 단위 잔차(잡음), 점 누락률, 노출 범위.
- 직접 비교 자료가 없으니 이 시험 하나가 위 표의 추정 대부분을 대체한다. 레이저 모듈과 필터의 가격은 따로 확인이 필요하다.

### Gaps
- 405와 450을 가르는 직접 측정이 없다. 판단은 대리값, 소광 자료, 물리 추론의 조합이다.
- 레이저 안전 등급, 405 nm 저출력 라인 모듈 공급은 이 노트 범위 밖이다. 405 nm는 눈에 잘 보이지 않아 정렬·안전 관리에 주의가 필요하다는 점만 적어 둔다.

### 출처별 읽은 범위

| 출처 | 읽은 범위 | 비고 |
|---|---|---|
| [Amendola 2021 PLOS ONE](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0253181) + [원자료](https://zenodo.org/records/4736126) | 전문, Fig. 3 확인, 엑셀 직접 처리 | 수치의 핵심 근거. 시준 투과, 인쇄 구조 영향 큼 |
| [Pranovich 2021](https://zenodo.org/records/10453742) | 전문(그림 제외) | Neon Pink 1종, 수치표 없음 |
| [Guerra 2020 MST](https://orbit.dtu.dk/files/236210621/MST_2019_Guerra_14_08.pdf) | 저자 원고. 방법 일부, 결과, 고찰 본문. 그림 못 봄 | PLA 없음, 장비 후처리 미지 |
| [Faes arXiv:1612.02219](https://arxiv.org/pdf/1612.02219) | 2~3절, 표 2 | 동료심사 여부 미확인, 편향 아닌 잔차 |
| [Lafirenza 2023](https://link.springer.com/article/10.1007/s00170-023-11864-6) | 하드웨어 절, 나머지 키워드 | 파장 비교 없음 |
| [Heczko 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8074765) | 전문 확보, 관련 단락 | 평판 시료, 405 nm 단일 |
| [LLNL 프로파일로메트리](https://www.osti.gov/pages/servlets/purl/1870964) | 키워드 부분 | 실리콘, 파장 정보만 사용 |
| [Arold arXiv:1401.1946](https://arxiv.org/pdf/1401.1946) | 3.3절 | 식 확인 |
| [Häusler & Willomitzer arXiv:2112.05113](https://arxiv.org/pdf/2112.05113) | 식 1~3 주변 | 식과 예시 확인 |
| [Dorsch 1994](https://doi.org/10.1364/AO.33.001306) | 스니펫만 | 전문 미독 |
| [Žbontar 2013](https://opg.optica.org/ao/abstract.cfm?uri=ao-52-12-2750) | 초록(요약 도구 경유) | UV 파장값 미확인 |
| [Lutzke 2015](https://doi.org/10.1117/1.OE.54.8.084111) | 초록(Crossref) | 파장 없음 |
| [Lutzke 2011](https://doi.org/10.1117/1.3582858) | 초록(Crossref) | 본문 수치 미확인, 위 내용에 수치 인용 안 함 |
| [Jurischka](https://www.b-tu.de/ibid/archiv-events/biotech-days-2020/program/jurischka) | 학회 초록(요약 도구 경유) | 들뜸 파장 불명 |
| [LBNL 안료 원고](https://coolcolors.lbl.gov/LBNL-Pigment-Database/assets/LBNL-commentary/white.pdf) | 흰 안료 절 | "초안" 표기 문서. 인용 전 출판본 확인 필요 |
| [ColorChecker 자료](https://github.com/colour-science/colour/blob/develop/colour/characterisation/datasets/colour_checkers/sds.py) | 수치 직접 사용 | PLA 아님, 대리값 |
| [SpectroChip 브로슈어](https://cdn.shopify.com/s/files/1/0915/5205/5614/files/SpectroChip_-Pleroma_Spectrometer_20231004.0.1.pdf) | 전체, 그림 눈으로 읽음 | 벤더, OV9281 곡선 여부 불확실 |
| [Micro-Epsilon 기고](https://www.newequipment.com/research-and-development/article/21128808/a-comparison-of-blue-and-red-laser-triangulation-sensors) | 전체(요약 도구 경유) | 벤더, 시험 조건 없음 |
| [AT Sensors 두 페이지](https://www.at-sensors.com/measurement/laser-triangulation/) | 전체(요약 도구 경유) | 벤더, 서로 엇갈림 |
| 필터·렌즈·데이터시트·특허·포럼·판매 페이지 | 스니펫 | 구매 전 원문 확인 필요 |
| [Pranovich 2024 Sensors](https://doi.org/10.3390/s24217025) | 훑음 | Vero 광경화 재료라 사용 안 함 |
| [Breier 2015](https://www.lfb.rwth-aachen.de/bibtexupload/pdf/BRE15a.pdf) | 도입부 | PCB 대상, 사용 안 함 |
