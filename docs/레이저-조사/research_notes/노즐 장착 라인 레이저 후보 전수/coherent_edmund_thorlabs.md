# Coherent · Edmund Optics · Thorlabs 라인 레이저 후보 전수 조사

관측일은 전부 2026-11-04다. 표기 규칙은 아래와 같다.

- 카드 안의 값은 근거란 출처의 표기(제조사·판매처 사양)다.
- `[벤더주장]`은 성능 홍보 문구, `[계산]`은 내가 한 계산, `[추론]`은 내 판단이다.
- `조합, 실재 미확인`은 주문 코드 규칙으로 내가 만든 품번이다.
- 착지가는 원화 표시가 ×1.10~×1.188, 달러 표시가 ×1,400원 후 같은 배수다(프로젝트 계산, 견적 아님). Edmund Korea 표시가는 부가세 별도다.
- 예산은 레이저+필터 합계 53만~57만 원이다.

## 1. 제품군·파장별 사양

### Takeaway

세 회사 전체에서 "적합" 판정은 0건이다. 450·405 nm, 1 mW 이하, 17~33°, 60~80 mm 초점, 20 g 이하, 50 °C를 한 제품으로 모두 만족하는 품목이 없다. 예산 안에 드는 실제 라인 후보는 Edmund `#52-896`(635 nm 1.1 mW 30°, 착지 47만~51만 원)뿐이고, 머리 조합인 `#37-029`+`#37-094`(635 nm 1 mW 30°, 57만~62만 원)가 예산 상한에 걸린다. Thorlabs에는 라인 모듈이 없다.

### Cited Findings

#### 출처와 읽은 범위

| 표시 | 자료 | 읽은 범위 |
|---|---|---|
| S1 | [StingRay·BioRay 데이터시트 Rev.G 2021](https://www.coherent.com/content/dam/coherent/site/en/resources/datasheet/lasers/stingray-bioray-ds.pdf) | 데이터시트 전문 20쪽, 5·6쪽은 그림으로 확인 |
| S2 | [StingRay·BioRay Operator's Manual](https://www.coherent.com/resources/manuals/lasers/stingray-bioray-operators-manual.pdf) | 일부(206쪽 중 장착·배선·변조·고장진단·안전분류·구성표) |
| S3 | [StingRay Developer's Kit 데이터시트 2019](https://coherent.com/content/dam/coherent/site/en/resources/datasheet/lasers/stingray-dev-kit-ds.pdf) | 데이터시트 전문 2쪽 |
| S4 | [Coherent Mini 데이터시트 2017 Rev.B](https://edge.coherent.com/content/dam/coherent/site/en/resources/datasheet/lasers/COHR_Mini_DS_1017_3.pdf) | 데이터시트 전문 8쪽, 4쪽 그래프는 눈금으로 읽음 |
| S5 | [Mini 도면 1183258](https://coherent.com/content/dam/coherent/site/en/resources/drawing-packages/lasers/diode-laser-modules/Mini-Laser-Drawing.pdf) | 도면 전문 1쪽 |
| S6 | [VLM 데이터시트 2021](https://www.coherent.com/resources/datasheet/lasers/COHR_VLM_DS_0819_2.pdf) | 데이터시트 전문 6쪽 |
| S7 | [Coherent Powell 렌즈 데이터시트 2023](https://www.coherent.com/resources/datasheet/optics/powell-lenses-ds.pdf) | 데이터시트 전문 4쪽, 2쪽은 그림으로 확인 |
| S8 | [Lasiris SNF 데이터시트 2006, 제3자 사본](https://sensotek.ru/upload/iblock/d15/d155f5f1dcb9c3be95d1e58e49f9d867.pdf) | 데이터시트 전문 2쪽, 2쪽은 그림으로 확인 |
| S9 | [Coherent 기계 비전 페이지](https://www.coherent.com/lasers/machine-vision) | 제품 페이지 |
| S10 | [Coherent 다이오드 모듈 페이지](https://www.coherent.com/lasers/diode-modules) | 제품 페이지 |
| S11 | [Coherent ULN·VLM 페이지](https://www.coherent.com/lasers/diode-modules/ultra-low-noise) | 제품 페이지 |
| S12 | [Coherent StingRay 페이지](https://www.coherent.com/lasers/diode-modules/stingray-bioray) | 제품 페이지 |
| S13 | [Shop Coherent 검색 결과](https://coherentinc.force.com/Coherent/lasers/lasers-laser-systems/1286467) | 검색 스니펫만. 직접 열기는 404 |
| EO-S | [Edmund Korea StingRay·BioRay 가격표](https://www.edmundoptics.co.kr/f/PdfExport/14557) | 판매처 표 전문 12쪽 |
| EO-Z | [Edmund Korea ZX20 가격표](https://www.edmundoptics.co.kr/f/PdfExport/39828) | 판매처 표 전문 6쪽 |
| EO-V | [VLM2 라인 가격표](https://www.edmundoptics.co.kr/f/PdfExport/12364), [#52-896 페이지](https://www.edmundoptics.co.kr/p/11mw-635nm-30deg-vlmtrade2-laser-line-focusable/10648/) | 판매처 표 전문, 제품 페이지 |
| EO-M | [Micro VLM 등 가격표](https://www.edmundoptics.co.kr/f/PdfExport/39535), [#52-268 페이지](https://www.edmundoptics.co.kr/p/16mw-670nm-30deg-micro-vlm-laser-diode-line/10570/) | 판매처 표 전문, 제품 페이지 |
| EO-R | [적색·IR 정렬 다이오드 가격표](https://www.edmundoptics.co.kr/f/PdfExport/37424), [#37-029](https://www.edmundoptics.co.kr/p/1mw-635nm-alignment-laser-diode/37428/), [#37-094](https://www.edmundoptics.co.kr/p/635nm-30deg-single-line-projection-head/37425/) | 판매처 표 전문, 제품 페이지 |
| EO-B | [자색·청색 정렬 다이오드 가격표](https://www.edmundoptics.co.kr/f/PdfExport/37396), [#19-463](https://www.edmundoptics.co.kr/p/1mw-450nm-violet-and-blue-alignment-laser-diode-modules/46644/), [#37-092](https://www.edmundoptics.co.kr/p/30-deg-405nm-single-line-projection-head/37401/), [#19-467](https://www.edmundoptics.co.kr/p/1mw-635nm-red-and-ir-alignment-laser-diode-modules/46648/) | 판매처 표 전문, 제품 페이지 |
| EO-K | [#86-857](https://www.edmundoptics.co.kr/p/640nm-5mw-30deg-fan-angle-stingray-line-generator/29272/), [#86-878](https://www.edmundoptics.co.kr/p/coherent-laser-controller-with-cdrh-key-lockpower-supply/29303/), [#19-427](https://www.edmundoptics.co.kr/p/laser-zx20-450nm-60mw-30deg/46938/) | 제품 페이지 |
| EO-H | [#89-575](https://www.edmundoptics.co.kr/p/30-line-640nm-stingray-projection-head-5mw/32042/), [#89-588](https://www.edmundoptics.co.kr/p/30-Line-655nm-Stingray-Projection-Head-5mW-0fc2c3dc/32055), [#89-586](https://www.edmundoptics.co.kr/p/30-line-514nm-stingray-projection-head-7d32a150/32053/) | 제품 페이지 |
| EO-G | [Z-Laser Green 표](https://www.edmundoptics.co.kr/f/PdfExport/13767), [개발 키트 표](https://www.edmundoptics.co.kr/f/PdfExport/40185), [키트 페이지](https://www.edmundoptics.co.kr/f/machine-vision-laser-development-kit/40185/) | 판매처 표 전문, 가족 페이지 |
| EO-C | [Cameo 게이트 표](https://www.edmundoptics.co.kr/f/PdfExport/40184), [가족 페이지](https://www.edmundoptics.co.kr/f/compact-gated-industrial-laser-diode-module/40184/) | 판매처 표 전문, 가족 페이지 |
| EO-L | [Micro LDM](https://www.edmundoptics.co.kr/f/PdfExport/12890), [Miniature LDM](https://www.edmundoptics.co.kr/f/PdfExport/11376), [Compact LDM](https://www.edmundoptics.co.kr/f/PdfExport/11372), [Premier](https://www.edmundoptics.co.kr/f/PdfExport/12892), [Laboratory](https://www.edmundoptics.co.kr/f/PdfExport/11370), [USB](https://www.edmundoptics.co.kr/f/PdfExport/40042), [DPSS](https://www.edmundoptics.co.kr/f/PdfExport/37397) 가격표 | 판매처 표 전문 |
| EO-O | [Powell #43-475](https://www.edmundoptics.co.kr/f/PdfExport/12245), [투사 머리 #54-190](https://www.edmundoptics.co.kr/f/PdfExport/12372), [Acylinder](https://www.edmundoptics.co.kr/f/PdfExport/14810), [ZAT](https://www.edmundoptics.co.kr/f/PdfExport/39812) 가격표 | 판매처 표 전문 |
| EO-N | [기계 비전 레이저](https://www.edmundoptics.co.kr/c/machine-vision-lasers/1273/), [산업·포인팅](https://www.edmundoptics.co.kr/c/industrial-and-pointing-lasers/1271/), [계측](https://www.edmundoptics.co.kr/c/metrology-lasers/1275/), [생명과학](https://www.edmundoptics.co.kr/c/life-science-lasers/1274/), [빔 정형](https://www.edmundoptics.co.kr/c/laser-beam-shaping/1220/), [레이저 부속](https://www.edmundoptics.co.kr/c/laser-accessories/1276/) | 범주 페이지 |
| T1 | [LGL130](https://www.thorlabs.com/thorproduct.cfm?partnumber=LGL130), [LGL145](https://www.thorlabs.com/item/LGL145), [LGL160](https://www.thorlabs.com/thorproduct.cfm?partnumber=LGL160), [Powell 가족](https://www.thorlabs.com/powell-lenses) | 검색 스니펫만 |
| T2 | [PL0130 구 카탈로그](https://www.thorlabs.com/catalogpages/obsolete/2017/PL0130.pdf), [PL0175](https://www.thorlabs.de/catalogpages/obsolete/2017/PL0175.pdf) | 검색 스니펫만 |
| T3 | [CPS 가족](https://www.thorlabs.com/compact-laser-modules-with-phono-jack), [CPS635R](https://www.thorlabs.com/item/CPS635R), [CPS405](https://www.thorlabs.com/item/CPS405), [CPS635](https://www.thorlabs.com/item/CPS635), [CPS532-C2](https://www.thorlabs.com/item/CPS532-C2) | 검색 스니펫만 |
| T4 | [PL USB 가족](https://www.thorlabs.com/newgrouppage9.cfm?objectgroup_id=12994&pn=PL202), [PL202](https://www.thorlabs.com/thorproduct.cfm?partnumber=PL202), [PL201](https://www.thorlabs.com/thorproduct.cfm?partnumber=PL201), [PL252](https://www.thorlabs.com/thorproduct.cfm?partnumber=PL252) | 검색 스니펫만 |
| T5 | [LDM 가족](https://www.thorlabs.com/NewGroupPage9.cfm?ObjectGroup_ID=1219&pn=LDM635), [LDM405](https://www.thorlabs.com/item/LDM405) | 검색 스니펫만 |
| T6 | [FLG10FC-633](https://www.thorlabs.com/thorproduct.cfm?partnumber=FLG10FC-633), [가족 페이지](https://www.thorlabs.com/newgrouppage9.cfm?objectgroup_id=9344) | 검색 스니펫만 |
| T7 | [ED1-L4100](https://www.thorlabs.co.jp/item/ED1-L4100), [ED1-L4100-MD](https://www.thorlabs.co.jp/item/ED1-L4100-MD) | 검색 스니펫만 |
| T8 | [Thorlabs 유통사 페이지](https://www.thorlabs.com/distributors.cfm) | 본문 못 읽음(도구에 "Thorlabs" 한 단어만 옴), 스니펫 한 문장 |
| P1 | [Lasiris T-MFL 보도](https://www.photonics.com/Product.aspx?PRID=36111), [PowerLine 보도](https://www.electrooptics.com/press-releases/lasiris-powerline) | 검색 스니펫만 |
| P2 | [Coherent VISION 2011 보도](https://www.pressebox.com/pressrelease/coherent-deutschland-gmbh/COHERENT-at-the-VISION-2011-Product-Highlights/boxid/459874), [SNF 균일도 보도](https://www.machinedesign.com/archive/snf-laser-increased-line-uniformity-options) | 검색 스니펫만 |
| P3 | [StingRay µFocus 보도](https://www.imveurope.com/press-releases/stingray-ufocus-laser-line-generators) | 검색 스니펫만 |
| I1 | [DMC 블로그 2010](https://www.dmcinfo.com/blog/31927/line-laser-thickness-and-3d-inspection/) | 웹 글 요약 |
| I2 | [IceCube LOMlogger, arXiv 2507.08430](https://arxiv.org/pdf/2507.08430) | 논문 일부(광학 절) |

[S1]: https://www.coherent.com/content/dam/coherent/site/en/resources/datasheet/lasers/stingray-bioray-ds.pdf
[S2]: https://www.coherent.com/resources/manuals/lasers/stingray-bioray-operators-manual.pdf
[S3]: https://coherent.com/content/dam/coherent/site/en/resources/datasheet/lasers/stingray-dev-kit-ds.pdf
[S4]: https://edge.coherent.com/content/dam/coherent/site/en/resources/datasheet/lasers/COHR_Mini_DS_1017_3.pdf
[S5]: https://coherent.com/content/dam/coherent/site/en/resources/drawing-packages/lasers/diode-laser-modules/Mini-Laser-Drawing.pdf
[S6]: https://www.coherent.com/resources/datasheet/lasers/COHR_VLM_DS_0819_2.pdf
[S7]: https://www.coherent.com/resources/datasheet/optics/powell-lenses-ds.pdf
[S8]: https://sensotek.ru/upload/iblock/d15/d155f5f1dcb9c3be95d1e58e49f9d867.pdf
[S9]: https://www.coherent.com/lasers/machine-vision
[S10]: https://www.coherent.com/lasers/diode-modules
[S11]: https://www.coherent.com/lasers/diode-modules/ultra-low-noise
[S12]: https://www.coherent.com/lasers/diode-modules/stingray-bioray
[S13]: https://coherentinc.force.com/Coherent/lasers/lasers-laser-systems/1286467
[EO-S]: https://www.edmundoptics.co.kr/f/PdfExport/14557
[EO-Z]: https://www.edmundoptics.co.kr/f/PdfExport/39828
[EO-V]: https://www.edmundoptics.co.kr/p/11mw-635nm-30deg-vlmtrade2-laser-line-focusable/10648/
[EO-M]: https://www.edmundoptics.co.kr/p/16mw-670nm-30deg-micro-vlm-laser-diode-line/10570/
[EO-R1]: https://www.edmundoptics.co.kr/p/1mw-635nm-alignment-laser-diode/37428/
[EO-R2]: https://www.edmundoptics.co.kr/p/635nm-30deg-single-line-projection-head/37425/
[EO-B1]: https://www.edmundoptics.co.kr/p/1mw-450nm-violet-and-blue-alignment-laser-diode-modules/46644/
[EO-B2]: https://www.edmundoptics.co.kr/p/30-deg-405nm-single-line-projection-head/37401/
[EO-B3]: https://www.edmundoptics.co.kr/f/PdfExport/37396
[EO-K1]: https://www.edmundoptics.co.kr/p/640nm-5mw-30deg-fan-angle-stingray-line-generator/29272/
[EO-K2]: https://www.edmundoptics.co.kr/p/coherent-laser-controller-with-cdrh-key-lockpower-supply/29303/
[EO-K3]: https://www.edmundoptics.co.kr/p/laser-zx20-450nm-60mw-30deg/46938/
[EO-H1]: https://www.edmundoptics.co.kr/p/30-line-640nm-stingray-projection-head-5mw/32042/
[EO-H2]: https://www.edmundoptics.co.kr/p/30-Line-655nm-Stingray-Projection-Head-5mW-0fc2c3dc/32055
[EO-H3]: https://www.edmundoptics.co.kr/p/30-line-514nm-stingray-projection-head-7d32a150/32053/
[EO-G]: https://www.edmundoptics.co.kr/f/PdfExport/13767
[EO-G2]: https://www.edmundoptics.co.kr/f/machine-vision-laser-development-kit/40185/
[EO-C]: https://www.edmundoptics.co.kr/f/compact-gated-industrial-laser-diode-module/40184/
[EO-C2]: https://www.edmundoptics.co.kr/f/PdfExport/40184
[EO-Z2]: https://www.edmundoptics.co.kr/f/PdfExport/39828
[EO-O1]: https://www.edmundoptics.co.kr/f/PdfExport/12245
[EO-O2]: https://www.edmundoptics.co.kr/f/PdfExport/12372
[EO-O3]: https://www.edmundoptics.co.kr/f/PdfExport/14810
[EO-O4]: https://www.edmundoptics.co.kr/f/PdfExport/39812
[EO-L1]: https://www.edmundoptics.co.kr/f/PdfExport/12890
[EO-L2]: https://www.edmundoptics.co.kr/f/PdfExport/11376
[EO-L3]: https://www.edmundoptics.co.kr/f/PdfExport/37397
[EO-L4]: https://www.edmundoptics.co.kr/f/PdfExport/40042
[EO-M2]: https://www.edmundoptics.co.kr/f/PdfExport/39535
[EO-N1]: https://www.edmundoptics.co.kr/c/machine-vision-lasers/1273/
[EO-N2]: https://www.edmundoptics.co.kr/c/industrial-and-pointing-lasers/1271/
[EO-N3]: https://www.edmundoptics.co.kr/c/laser-beam-shaping/1220/
[T1]: https://www.thorlabs.com/thorproduct.cfm?partnumber=LGL130
[T2]: https://www.thorlabs.com/catalogpages/obsolete/2017/PL0130.pdf
[T3]: https://www.thorlabs.com/compact-laser-modules-with-phono-jack
[T4]: https://www.thorlabs.com/newgrouppage9.cfm?objectgroup_id=12994&pn=PL202
[T5]: https://www.thorlabs.com/NewGroupPage9.cfm?ObjectGroup_ID=1219&pn=LDM635
[T6]: https://www.thorlabs.com/thorproduct.cfm?partnumber=FLG10FC-633
[T7]: https://www.thorlabs.co.jp/item/ED1-L4100
[T8]: https://www.thorlabs.com/distributors.cfm
[P1]: https://www.photonics.com/Product.aspx?PRID=36111
[P2]: https://www.pressebox.com/pressrelease/coherent-deutschland-gmbh/COHERENT-at-the-VISION-2011-Product-Highlights/boxid/459874
[P3]: https://www.imveurope.com/press-releases/stingray-ufocus-laser-line-generators
[I1]: https://www.dmcinfo.com/blog/31927/line-laser-thickness-and-3d-inspection/
[I2]: https://arxiv.org/pdf/2507.08430

#### 카탈로그 전수 결과

- Coherent 현재 페이지의 라인 제품은 StingRay, StingRay Developer's Kit, VLM의 LG3뿐이다. Lasiris·SNF·TMFL·PowerLine·Mini·PTM은 다이오드 모듈 페이지에 없다 — [S9], [S10], [S11].
- Lasiris 상표는 Coherent 현행 페이지에 나오지 않는다. 옛 SNF 자료는 StockerYale 명의다 — [S8], [S9].
- "PTM"과 "Compact"라는 Lasiris 품목은 찾지 못했다. 두 번 검색했고, 나온 Lasiris 품목은 SNF, T-MFL, PowerLine이다 — [P1]. Magnum II는 검색 요약에 이름만 나왔고 원문 링크를 특정하지 못했다.
- Edmund Korea 기계 비전 레이저 범주는 Machine Vision Laser Development Kit, StingRay·BioRay, ZX20, Z-Laser Green 네 가족이다 — [EO-N1].
- Edmund 산업·포인팅 범주는 16가족이고, 라인 언급은 VLM2, Miniature LDM, ZAT, Micro VLM(Coherent VLM 가족 안)이다 — [EO-N2], [EO-M2].
- Edmund 계측·생명과학 범주에는 라인 가족이 없다 — [EO-N](https://www.edmundoptics.co.kr/c/metrology-lasers/1275/), [생명과학](https://www.edmundoptics.co.kr/c/life-science-lasers/1274/).
- Edmund 빔 정형 범주의 라인 부품은 Powell, Acylinder, 원통 렌즈, 투사 머리다. Powell과 투사 머리는 재고정리 표시다 — [EO-N3].
- Thorlabs에서 레이저와 라인 광학이 한 몸인 모듈은 찾지 못했다. 라인 관련 품목은 FLG10FC-633, LGL 렌즈, ED1-L4100이다 — [T1], [T6], [T7].
- 가격 재확인 결과 `#86-857` 1,109,300원, `#86-878` 754,000원, `#19-427` 1,951,000원으로 처음 받은 값과 같다 — [EO-K1], [EO-K2], [EO-K3].

#### 후보 카드: Coherent (주문 구성·직판)

**C-01 StingRay 405·450 nm 라인** (파장과 출력만 다른 구성을 묶음)
- 제조사 / 제품명: Coherent / StingRay L01
- 품번·실재: 코드 규칙 `STR-450-10-T-FL-L01-30-S-XX`, 조합, 실재 미확인. `1319513`은 이전 조사의 스니펫 표기이며 이번에 직접 확인 못 함.
- 파장 / 출력: 405 nm 20·35·50·100 mW, 450 nm 10·20·35·50 mW. 450 nm 공차 ±10 nm, 405 nm ±5 nm — [S1] 6쪽.
- 등급·근거: 품목별 미상. 라벨 예시만 Class 2·3R·3B — [S1] 20쪽. 분류 한계는 CDRH II 1 mW, IIIa 5 mW, IIIb 500 mW(7 mm 조리개, 200 mm), IEC 2 1 mW, 3R 5 mW, 3B 500 mW(70 mm) — [S2] 표 I-1.
- 광학 방식 / 팬각·정의: Powell 계열 flat-top. 1·5·10·15·30·45·60·75°. 20°는 520~785 nm 전용이라 불가. 팬각은 80% 강도 지점 사이 — [S1] 9~11쪽.
- 초점 / 거리별 선폭: 사용자 조절. 공장 기본 500 mm, 주문 시 50~2,000 mm. 선폭 수치는 없음 — [S1] 12쪽. S(빠른 축, 얕은 DOF)와 E(느린 축, 깊은 DOF) 선택 — [S2] 표 II-7.
- 균일도 / 직선도 / 포인팅 / 출력 안정성: 강도 하한 >75%(30° 이하), >60%(45·60°), >50%(75°), 함유 출력 ≥95% / <0.1% / <10 µrad/°C / 8시간 ±3 °C에서 <2% — [S1] 2·10·11쪽. 공장 최적화는 500 mm 기준.
- 크기·무게 / 전압·전류: Ø19.05×95 mm, <70 g. 분리 드라이버형은 머리 Ø19.1×53.1 mm, 드라이버 Ø19.1×68 mm(무게 미상) / 6~24 V DC(400~525 nm), 최대 200 mA, <5 W — [S1] 2·4·5쪽.
- 변조·대역·단선: CW, A·RA 500 kHz, T·RT 100 kHz, FT·RFT 2 MHz. T는 0~1 V 꺼짐, 4~5 V 켜짐, 입력 5 kΩ — [S1] 7·8쪽. A·T에서 제어선이 없으면 출력 없음 또는 낮음 — [S2] 고장진단. RA·RT 단선 상태 미상.
- 동작 온도 / 커넥터: 10~40 °C(450 nm) — [S1] 2쪽. 405 nm는 -10~50 °C. 플라잉 리드, Hirose 12핀, 3.5 mm 플러그, BNC / 리드 250~2,500 mm — [S1] 13쪽.
- 가격 / 경로 / 납기: 달러 $1,530이 450 nm 50 mW 45° 스니펫에 보이나 여러 품목이 섞인 페이지라 매칭 불확실 — [S13]. 환산 시 235만~254만 원 [계산]. 한국은 Coherent 직접(서울 지사 보도 있음, [Photonics](https://photonics.com/Articles/Coherent_Opens_Office_in_Seoul/a25590) 스니펫). 맞춤은 몇 주 — [S12]. 최소 수량 미상.
- 근거: S1 전문, S2 일부, S12 제품 페이지, S13 스니펫.
- 판정: 부적합. 450 nm가 40 °C 한계이고 10 mW부터이며, 70 g·95 mm에 가격도 초과.

**C-02 StingRay 639·655 nm 1·5 mW 라인** (세 회사 표준 표에서 유일한 1 mW StingRay)
- 제조사 / 제품명: Coherent / StingRay L01
- 품번·실재: `1285005` STR-639-5-CW-FL-L01-20-S-XX-8은 실재(데이터시트 표). 1 mW는 `STR-639-1-T-FL-L01-30-S-XX`, `STR-655-1-T-FL-L01-30-S-XX`, 조합, 실재 미확인.
- 파장 / 출력: 639 nm(635~648) 1·5·10 mW, 655 nm(650~665) 1·5 mW. 1 mW 설정 상한 0.95 mW, 5 mW는 4.75 mW — [S1] 6쪽, [S2] I.2.1.
- 등급·근거: 1 mW는 CDRH II 한계 안 [추론]. 품목 라벨 미상. 실제 값은 출하 QC 보고서에 적힌다 — [S2].
- 광학 방식 / 팬각·정의: flat-top. 1~75° 전부, 20° 포함. 80% 지점 기준 — [S1] 9~11쪽.
- 초점 / 거리별 선폭: 50~2,000 mm 주문 설정, 사용자 재조정. 선폭 수치 없음. 2.2 mm 입력 가정 시 70 mm에서 26~40 µm [계산, 입력 빔 미상].
- 균일도 / 직선도 / 포인팅 / 출력 안정성: C-01과 같음.
- 크기·무게 / 전압·전류: C-01과 같음. 전압 5~24 V, 12 V 권장 — [S1] 2쪽.
- 변조·대역·단선: C-01과 같음. `1285005`는 CW 고정이고 5초 지연 없음 — [S1] 15쪽. 기본 구성은 켜짐 5초 지연이므로 전원 스위칭으로 끄고 켜면 늦다 — [S1] 14쪽.
- 동작 온도 / 커넥터: -10~50 °C / C-01과 같음 — [S1].
- 가격 / 경로 / 납기: 미상. Coherent 직접. 맞춤은 몇 주 — [S12]. 최소 수량 미상.
- 근거: S1 전문, S2 일부, S12 제품 페이지.
- 판정: 조건부. 광학·전기는 최상이나 가격 미상(Edmund 동급 5 mW 표시가 103만 원 이상), 70 g·95 mm. 예산 초과가 거의 확실한 절충안.

**C-03 StingRay 640·660·685 nm 10 mW 이상 라인** (`1255565`, `1288507` 등 묶음)
- 제조사 / 제품명: Coherent / StingRay L01
- 품번·실재: `1255565` STR-660-10-A-FL-L01-20-E-XX, `1288507` STR-660-35-CW-HR-L01-20-S-XX-8, `1280027` STR-660-100-T-HR-L01-30-E-TX-5, `1258287` 660 10 mW 60° 등 실재(표) — [S1] 15·16쪽.
- 파장 / 출력: 660 nm 10~180 mW, 640 nm 20·35·100 mW, 685 nm 20·35·50 mW — [S1] 6쪽.
- 등급·근거: 품목별 미상. 10 mW 20° 적색은 옛 SNF 표에서 IIIa — [S8]. 추정 참고일 뿐.
- 광학 / 팬각: C-02와 같음.
- 초점 / 선폭: C-02와 같음. `1255565`는 E(깊은 DOF)로 500 mm 사전 초점.
- 균일도 등: C-01과 같음.
- 크기·무게 / 전압·전류: C-02와 같음. 20 mW 초과는 방열 마운트 필수, V블록 금지 — [S2] 4.2.1.
- 변조·대역·단선: C-01과 같음. A 구성은 VMOD 연결 필수, 5 V 입력이 100% — [S2] 6.3.
- 동작 온도 / 커넥터: -10~50 °C / 표기대로 — [S1].
- 가격 / 경로 / 납기: 미상 / Coherent 직접 / 몇 주.
- 근거: S1 전문, S2 일부.
- 판정: 부적합. 등급·무게·예산 모두 초과.

**C-04 StingRay 520·525 nm 라인**
- 제조사 / 제품명: Coherent / StingRay L01
- 품번·실재: `1286584` STR-520-20-CW-FL-L01-75-S-XX-3(CDRH Class II로 표기, 실재). 30°는 `STR-520-5-T-FL-L01-30-S-XX`, 조합, 실재 미확인.
- 파장 / 출력: 520 nm(510~530) 5~50 mW, 525 nm 5~75 mW — [S1] 6쪽.
- 등급·근거: 20 mW 75°가 CDRH II로 표기됨. 등급이 팬각에 달렸다는 증거 — [S1] 15쪽.
- 광학 / 팬각: flat-top. 20° 가능(520~785 nm). 80% 기준.
- 초점 / 선폭: C-02와 같음. 선폭 수치 없음.
- 균일도 등: C-01과 같음.
- 크기·무게 / 전압·전류: C-01과 같음(최소 6 V).
- 변조·대역·단선: C-01과 같음.
- 동작 온도 / 커넥터: 10~40 °C — [S1] 2쪽 / C-01과 같음.
- 가격 / 경로 / 납기: 미상. Edmund 동급은 E-07 / Coherent 직접 / 몇 주.
- 근거: S1 전문.
- 판정: 부적합. 40 °C 한계, 예산·무게 초과.

**C-05 StingRay µFocus(µFL)**
- 제조사 / 제품명: Coherent / StingRay µFL L01-30·45·60
- 품번·실재: 코드에 Su·Eu 표기. 개별 품번 미상 — [S2] 표 II-7.
- 파장 / 출력: 520~785 nm만. 450 nm 불가 — [S1] 10쪽.
- 등급·근거: 미상.
- 광학 / 팬각: flat-top, 30·45·60° — [S1].
- 초점 / 선폭: `[벤더주장]` 표준보다 40% 좁고 최소 20 µm — [P3] 스니펫. 거리별 수치 없음.
- 균일도 등: C-01과 같음. `[벤더주장]` 균일도 ±5%는 데이터시트 하한 >75%와 정의가 달라 맞대 볼 수 없다 — [P3], [S1].
- 크기·무게 / 전압·전류: 표준보다 큰 입력 빔 2배형 D01 언급, 라인형 치수 미상.
- 변조·대역·단선: C-01과 같음.
- 동작 온도 / 커넥터: C-01·C-03과 같음.
- 가격 / 경로 / 납기: 미상.
- 근거: S1 전문, P3 스니펫.
- 판정: 부적합. 목표 60~80 µm보다 좁은 쪽 제품이고, 저출력 표기를 못 찾았다.

**C-06 StingRay Developer's Kit**
- 제조사 / 제품명: Coherent / StingRay Developer's Kit
- 품번·실재: `1263022` 실재(표) — [S3].
- 파장 / 출력: 660 nm 100 mW, 520 nm 50 mW — [S3].
- 등급·근거: Class IIIB IEC 60825-1 라벨 — [S3] 2쪽.
- 광학 / 팬각: 머리 8개. 30°(적·녹, S·E), 60°(적, S·E), 45°(적, E), 5°(적, E) — [S3].
- 초점 / 선폭: 조절식, 수치 없음.
- 균일도 등: 미상 / 미상 / 미상 / 미상.
- 크기·무게 / 전압·전류: StingRay 표준과 같음, 키트 전체 미상.
- 변조·대역·단선: 미상. 리모트 포함.
- 동작 온도 / 커넥터: 미상 / USB, 리모트.
- 가격 / 경로 / 납기: 미상 / Coherent 직접 / 미상.
- 근거: S3 전문.
- 판정: 부적합. 3B, 평가용 키트.

**C-07 BioRay**
- 제조사 / 제품명: Coherent / BioRay
- 품번·실재: `1264213`(405), `1264214`(450), `1270002`(488), `1264216`(520), `1264218`(640) 실재 — [S1] 15쪽. Edmund `#89-373`~`#89-377`.
- 파장 / 출력: 405 50, 450 50, 488 20, 520 50, 640 40 mW — [S1].
- 등급·근거: 미상.
- 광학 / 팬각: 타원 점빔, 약 1×3 mm. 라인 아님 — [S1].
- 초점 / 선폭: 사용자 조절 / 해당 없음.
- 균일도 등: 해당 없음 / 해당 없음 / <10 µrad/°C / <2%.
- 크기·무게 / 전압·전류: 마운트 포함 100×40 mm대 / 5~24 V.
- 변조·대역·단선: A 기본, 5 V 입력 필요 — [S1] 7쪽.
- 동작 온도 / 커넥터: C-01과 같음 / Hirose 1 m.
- 가격 / 경로 / 납기: 405 4,567,500원, 450 4,118,000원, 488 7,380,500원, 520 3,008,800원(품절), 640 1,812,500원 — [EO-S] / Edmund Korea / 미상.
- 근거: S1 전문, EO-S 표 전문.
- 판정: 부적합. 라인 아님.

**C-08 Coherent Mini**
- 제조사 / 제품명: Coherent / Mini 640, Mini 660 (Mini 685·785는 범위 밖)
- 품번·실재: 코드 예 `MINI-503L-1.5-635S-20-SD`. 후보는 `MINI-701L-660-1-30`, 조합, 실재 미확인. Edmund에서는 Mini 품목이 단종 표시 ([3 mW 635 nm](https://www.edmundoptics.eu/p/3mw-635nm-mini-structured-light-laser-diode/12761/) 스니펫).
- 파장 / 출력: 640 nm 1·5·10 mW, 660 nm 1·5·10·20·35 mW — [S4] 2쪽.
- 등급·근거: 미상. 옛 SNF 표에서 1 mW 적색은 전 팬각 II — [S8].
- 광학 / 팬각: 특허 균일 라인 광학. 1·5·10·20·30·45·60·75°, 80% 지점 기준 — [S4].
- 초점 / 선폭: 사용자 초점. 70 mm에서 501L 약 35 µm, 701L 약 85 µm, DOF 약 5 mm와 15 mm(그래프 눈금 읽기, typical, 파장 미표기) — [S4] 4쪽 [계산: 눈금 읽기].
- 균일도 / 직선도 / 포인팅 / 출력 안정성: 하한 >50% / ≤0.10% / 빔 각 <3 mrad, 온도 항목 미상 / 미상 — [S4].
- 크기·무게 / 전압·전류: Ø10 mm, 전장 41.3~55.9 mm(도면 치수선 3개, 대응 구성 미표기) / 5 V(분리 드라이버 6 V), <200 mA — [S4], [S5]. 무게 미상.
- 변조·대역·단선: CW 기본. 변조는 분리 드라이버 전용, T·RT DC~10 kHz, S·RS 선형 1~4 V. 단선 상태 미상 — [S4] 2쪽.
- 동작 온도 / 커넥터: 10~50 °C / 모노 잭 또는 플라잉 리드, 1.7 m — [S4], [S5].
- 가격 / 경로 / 납기: 미상 / Coherent 직접 문의 / 미상. 현행 판매 여부 미확인.
- 근거: S4 전문, S5 전문.
- 판정: 조건부. 기하·초점 조건은 세 회사에서 가장 잘 맞는데, 현행 페이지에 없고 가격을 모른다.

**C-09 VLM LG3 시리즈** (직판 코드, Edmund 판은 E-05)
- 제조사 / 제품명: Coherent / LG3-30D, LG3.3-40D, LG3.3-60D, LG3-60D, LG3-85D
- 품번·실재: `0221-155-00`, `0222-037-00`, `0222-603-00`, `0221-154-00`, `0221-153-00` 실재(표) — [S6] 4쪽.
- 파장 / 출력: 670 nm 2.5 mW 30°, 635 nm 1.5 mW 40°, 635 nm 0.8 mW 60°, 670 nm 3.5 mW 60°, 670 nm 3.8 mW 85° — [S6].
- 등급·근거: 전부 CDRH II — [S6]. IEC 미상.
- 광학 / 팬각: 라인 생성기, 방식 미상. 정의 미상.
- 초점 / 선폭: 초점 조절 미상. 선폭 표기 1 mm — [S6]. 거리 조건 미표기.
- 균일도 / 직선도 / 포인팅 / 출력 안정성: 미상 / 미상 / 정렬 <4.3 mrad(AlignLock) / 폐루프 구동 — [S6] 1쪽.
- 크기·무게 / 전압·전류: Ø9.52×23.2 mm, 무게 미상 / 3~6 V, 3.3 V 권장. 전류 미상 — [S6].
- 변조·대역·단선: CW만 — [S6]. 끄고 켜기는 전원 스위칭.
- 동작 온도 / 커넥터: 미상(Edmund 판 -10~40 °C) / 리드 914 mm, LG3.3-60D는 AMP 87175-6 — [S6].
- 가격 / 경로 / 납기: 미상 / [Shop Coherent ULN·VLM](https://coherentinc.my.site.com/Coherent/lasers/lasers-laser-systems/uln-vlm)(본문 못 읽음) / 미상.
- 근거: S6 전문, S11 제품 페이지.
- 판정: 조건부. 무게와 크기는 최적이고 Class II인데, 선폭 1 mm가 그대로면 탈락. 초점 조절 여부 확인이 먼저다.

**C-10 Lasiris SNF** (구형)
- 제조사 / 제품명: StockerYale 명의, 뒤에 Coherent / Lasiris SNF
- 품번·실재: 코드 예 `SNF-503L(1.5°)-660-35-20`. `SNF-701L-660-1-30`, 조합, 실재 미확인.
- 파장 / 출력: 표준 660 nm 1~100 mW — [S8]. 다른 자료는 375~830 nm 최대 200 mW — [P2] 스니펫.
- 등급·근거: 적색 추정표. 1 mW 전 팬각 II, 5 mW는 10° 이상 II, 10 mW는 45° 이상 II — [S8] 2쪽. 표에 "결과는 다를 수 있음" 단서.
- 광학 / 팬각: 균일 라인. 5·10·15·20·30·45·60·75°, 정의 미상 — [S8]. 균일도 옵션 ±25·20·15% — [P2] 스니펫.
- 초점 / 선폭: 사용자 초점. 그래프는 Mini와 같은 형태 — [S8].
- 균일도 / 직선도 / 포인팅 / 출력 안정성: 위 옵션 / 미상 / 조준 <3 mrad / 미상.
- 크기·무게 / 전압·전류: Ø19.05×69.34 mm, 단일 라인 +12.7 mm, 무게 미상 / 5~6 V, 옵션 9·12·24 V — [S8].
- 변조·대역·단선: 옵션 S, 10 kHz, 0 V 켜짐, 5 V 꺼짐(반전 가능), 입력 >1 kΩ. 단선 미상 — [S8].
- 동작 온도 / 커넥터: -10~48 °C(브래킷 사용) / 3.5 mm 폰 잭 — [S8].
- 가격 / 경로 / 납기: 미상. 현행 Coherent 페이지에 없음 — [S10].
- 근거: S8 전문(제3자 사본, 2006).
- 판정: 부적합. 현행 판매 근거 없음. 중고 시장은 이 조사 범위 밖.

**C-11 Lasiris T-MFL · PowerLine · Magnum II** (구형, 묶음)
- 제조사 / 제품명: StockerYale, 뒤에 Coherent
- 품번·실재: 품번 미상. 현행 페이지에 없음 — [S10].
- 파장 / 출력: PowerLine 670 nm 500 mW, 810 nm 최대 2 W — [PowerLine 보도](https://www.electrooptics.com/press-releases/lasiris-powerline) 스니펫. T-MFL·Magnum II 미상.
- 등급·근거: 미상.
- 광학 / 팬각: T-MFL은 텔레센트릭, 라인 길이 최대 60 mm — [P1] 스니펫 [벤더주장].
- 초점 / 선폭: T-MFL 최소 9.0 µm(1/e²) [벤더주장].
- 균일도 등: 미상 / 미상 / 미상 / 미상.
- 크기·무게 / 전압·전류: 미상 / 미상.
- 변조·대역·단선: 미상.
- 동작 온도 / 커넥터: PowerLine은 열전 냉각 / 미상.
- 가격 / 경로 / 납기: 미상.
- 근거: P1 스니펫만.
- 판정: 부적합. 고출력 또는 극세 선 제품이고 현행 판매 근거 없음.

**C-12 Coherent Powell 렌즈 단품** (레이저 아님, 부품)
- 제조사 / 제품명: Coherent / Powell Lenses
- 품번·실재: 표 실재 — [S7] 2쪽. 400~500 nm용 30°는 `1280681`(1.3 mm), `1285896`(1.5 mm), `1280690`(2.2 mm). 20°는 `1280680`, `1280689`, `1323293`(2.5 mm). 500~850 nm용 30°는 `1230119`(1.0 mm), `1223390`(1.3 mm), `1223389`(1.5 mm), `1299056`(1.8 mm), `1223392`(2.2 mm), `1223391`(2.5 mm).
- 파장 / 출력: AR 400~500 nm, 500~850 nm / 해당 없음.
- 등급·근거: 해당 없음.
- 광학 / 팬각: Powell. 전각, 80% 출력 지점 사이 — [S7] 3쪽.
- 초점 / 선폭: 렌즈 자체는 초점 없음.
- 균일도 / 직선도: 1~30° ≤15%, 45·60° ≤25%, 75° ≤33%, (Imax−Imin)/(Imax+Imin) / 치수 수치 미상. `[벤더주장]` 팬 전체 100% 보증 — [S7].
- 크기·무게 / 전압·전류: 수치 미상 / 해당 없음.
- 변조: 해당 없음.
- 동작 온도 / 커넥터: 미상.
- 가격 / 경로 / 납기: 미상 / Coherent 직접 / 미상.
- 근거: S7 전문.
- 판정: 조건부. 점빔 모듈과 조합하는 부품 후보. 입력 빔 지름을 맞춰야 한다.

#### 후보 카드: Edmund Optics (edmundoptics.co.kr)

**E-01 VLM2 라인 `#52-896`**
- 제조사 / 제품명: 판매 페이지에 제조사 미표기, VLM 상표로 Coherent 계열 [추론] / 1.1 mW 635 nm 30° VLM2 Laser Line Focusable
- 품번·실재: `#52-896` 실재(가격표·페이지).
- 파장 / 출력: 635 nm / 1.1 mW ±4% — [EO-V].
- 등급·근거: CDRH IIIa — [EO-V]. IEC 미상. 1 mW를 넘어 Class 2 조건을 살짝 벗어난다.
- 광학 / 팬각: 방식 미상, 비회전 광학 / 30°, 정의 미상.
- 초점 / 거리별 선폭: 내장 초점, 잠금 링. 모듈 면에서 시준 너머까지 — [EO-V]. "Beam Width 1.00 mm"의 측정 조건 미표기. D=1 mm, M²=1~1.5 가정 시 70 mm에서 57~85 µm [계산].
- 균일도 / 직선도 / 포인팅 / 출력 안정성: 미상 / 미상 / 미상 / 미상.
- 크기·무게 / 전압·전류: Ø14.7×46.2 mm(0.58×1.82 in) / 28 g / 5~10 V DC, 50 mA 통상, 70 mA 최대 — [EO-V].
- 변조·대역·단선: 변조 입력 없음 [추론: 2선, 표기 없음]. 전원 스위칭으로만 제어, 응답 시간 미상. 전원선이 끊기면 꺼짐.
- 동작 온도 / 커넥터: -10~40 °C / 24인치 리드, 녹색 LED, 역극성 보호 — [EO-V].
- 가격 / 경로 / 납기: 429,200원 부가세 별도, 착지 472,120~509,890원 [계산] / Edmund Korea / 재고 1개(세계 재고), 납기 미상, 1개 구입 가능. 전원 `#33-771`(가격 미상).
- 근거: EO-V 표 전문, 제품 페이지.
- 판정: 조건부. 예산 안 유일한 초점 조절 라인. 40 °C 한계, 28 g, IIIa, 적색, 변조 없음이 조건. 필터에 남는 돈은 2만~10만 원 [계산].

**E-02 `#37-029` + `#37-094` 635 nm 1 mW + 30° 머리** (`#37-030` 5 mW, `#37-031` 10 mW는 출력만 다름)
- 제조사 / 제품명: 미표기 / 1mW 635nm Alignment Laser Diode + 635nm 30° Single Line Projection Head
- 품번·실재: 둘 다 실재. 호환은 조합, 실제 결합 미확인. 머리 페이지에 호환 문구가 없고, 같은 계열 450 nm 페이지에 교체 머리 호환 문구가 있다 — [EO-R1], [EO-R2], [EO-B1].
- 파장 / 출력: 635 nm ±5 / 1 mW — [EO-R1].
- 등급·근거: 본체 CDRH IIIa — [EO-R1]. 머리 장착 후 등급 미상.
- 광학 / 팬각: 머리 방식 미상(Powell·원통·DOE 불명) / 30°(제품명), 정의 미상.
- 초점 / 거리별 선폭: 조절식, 최소 거리 미상. 선폭 미상. 빔 3×1 mm이므로 70 mm에서 57~85 µm(1 mm 축) 또는 19~28 µm(3 mm 축) [계산, 팬 방향 미상].
- 균일도 / 직선도 / 포인팅 / 출력 안정성: 미상 / 미상 / 미상 / 미상.
- 크기·무게 / 전압·전류: Ø12×36 mm + 머리 약 4 mm(405 nm 머리 기준) — [EO-B2]. 무게 미상 / 5 V, 전류 미상.
- 변조·대역·단선: TTL 0~10 kHz. 논리 수준·단선 상태 미상 — [EO-R1].
- 동작 온도 / 커넥터: -10~50 °C / 미상.
- 가격 / 경로 / 납기: 300,200 + 217,500 = 517,700원, 착지 569,470~615,028원 [계산]. 전원 `#33-770` 가격 미상. Edmund Korea. 본체 13개, 머리 1개(세계 재고).
- 근거: 제품 페이지 2개, EO-R 표 전문.
- 판정: 조건부. 50 °C와 TTL을 만족하는 유일한 저가 조합. 레이저만으로 예산 상한이라 필터 몫이 없다. 머리 광학 품질은 공개 자료가 없다.

**E-03 `#37-023` + `#37-092` 405 nm 1 mW + 30° 머리** (`#37-024` 5 mW, `#37-025` 10 mW, `#19-461` 25 mW, `#19-462` 100 mW는 출력만 다름)
- 제조사 / 제품명: 미표기 / 405 nm 정렬 다이오드 + 30°, 405nm Single Line Projection Head
- 품번·실재: 둘 다 실재. 조합, 결합 미확인. 머리는 같은 가족 표기 — [EO-B2].
- 파장 / 출력: 405 nm ±5 / 1 mW — [EO-B3].
- 등급·근거: 미상. 같은 가족 450 nm 1 mW가 IIIa — [EO-B1].
- 광학 / 팬각: 방식 미상 / 30°, Ø12×4 mm — [EO-B2].
- 초점 / 선폭: 외부 초점 조절, 최소 거리 미상. 선폭 미상. 3.5 mm 빔 가정 시 이론값은 훨씬 좁다 [추론].
- 균일도 등: 미상 / 미상 / 미상 / 미상.
- 크기·무게 / 전압·전류: Ø12×36 mm, 무게 미상 / 5 V(추정, 같은 가족), 전류 미상.
- 변조·대역·단선: TTL 0~10 kHz, 논리 수준·단선 미상 — [EO-B3].
- 동작 온도 / 커넥터: 미상(가족 450 nm 품목은 -10~50 °C) / 미상.
- 가격 / 경로 / 납기: 443,700 + 217,500 = 661,200원, 착지 727,320~785,506원 [계산] / Edmund Korea / 본체 20+, 머리 1개.
- 근거: EO-B 표 전문, #37-092 제품 페이지.
- 판정: 조건부(예산 초과 표시). 선호 파장에 1 mW로 갈 수 있는 유일한 경로. 예산 28~48% 초과 [계산]. 405 nm 카메라 감도는 다른 조사 범위다.

**E-04 `#19-463` 450 nm 1 mW 정렬 다이오드** (`#19-464` 5 mW, `#19-465` 10 mW, `#19-466` 25 mW, `#19-467` 100 mW는 출력만 다름)
- 제조사 / 제품명: 미표기 / 1mW, 450nm Blue Alignment Laser Diode Module
- 품번·실재: 본체 실재. 450 nm 전용 머리는 못 찾음. `#37-092` 405 nm 머리와의 조합은 조합, 실재 미확인.
- 파장 / 출력: 450 nm ±5 / 1 mW — [EO-B1].
- 등급·근거: CDRH IIIa — [EO-B1]. 100 mW판은 IIIb — [#19-467](https://www.edmundoptics.co.kr/p/1mw-635nm-red-and-ir-alignment-laser-diode-modules/46648/).
- 광학 / 팬각: 본체는 점빔, 3.5 mm 통상, <1 mrad. 교체 머리 호환 표기만 있음 — [EO-B1].
- 초점 / 선폭: 외부 초점 조절, 수치 없음.
- 균일도 등: 미상 / 미상 / 미상 / 미상.
- 크기·무게 / 전압·전류: Ø12×36 mm, 무게 미상 / 5 V, 전류 미상.
- 변조·대역·단선: TTL 0~10 kHz, 수준·단선 미상.
- 동작 온도 / 커넥터: -10~50 °C / 미상.
- 가격 / 경로 / 납기: 384,300원, 착지 422,730~456,548원 [계산]. 405 nm 머리 더하면 601,800원, 착지 661,980~714,938원 [계산]. Edmund Korea. 재고 2개.
- 근거: 제품 페이지, EO-B 표 전문.
- 판정: 조건부. 파장·온도·1 mW·TTL이 맞지만 450 nm 라인 머리가 빠져 있다. 머리 없이는 라인이 아니다.

**E-05 Micro VLM 라인 `#52-268`, `#52-267`, `#52-266`** (팬각·출력만 다름)
- 제조사 / 제품명: Coherent / Micro VLM Laser Diode 0221-155-00 등
- 품번·실재: 실재. `#52-268`은 `0221-155-00` — [EO-M].
- 파장 / 출력: 670 nm ±10 / `#52-268` 1.6 mW 30°, `#52-267` 3.5 mW 60°, `#52-266` 4 mW 85° — [EO-M2]. Coherent 표는 `0221-155-00`을 2.5 mW로 적어 어긋난다 — [S6].
- 등급·근거: CDRH II(`#52-268`) — [EO-M].
- 광학 / 팬각: 방식 미상 / 30·60·85°, 정의 미상.
- 초점 / 거리별 선폭: 초점 표기 없음. Line Width 1.00 mm, 라인 직교 방향 발산 <1 mrad, 빔 3 mm. 이 값이면 70 mm에서 약 1 mm [추론].
- 균일도 / 직선도 / 포인팅 / 출력 안정성: 미상 / 미상 / 15 arcmin / 미상.
- 크기·무게 / 전압·전류: Ø9.5×22.6 mm, 무게 미상 / 3~6 V DC, 70 mA — [EO-M].
- 변조·대역·단선: CW [추론]. 단선 시 꺼짐.
- 동작 온도 / 커넥터: -10~40 °C / 36인치 리드 — [EO-M].
- 가격 / 경로 / 납기: 각 317,600원, 착지 349,360~377,309원 [계산]. Edmund Korea. 셋 다 품절/문의요망.
- 근거: 제품 페이지, EO-M 표 전문.
- 판정: 부적합. 품절, 670 nm, 선폭 1 mm. 초점 조절이 확인되면 재검토.

**E-06 StingRay 640·655 nm 5 mW 라인** (`#86-857`~`#86-859` 640 nm, `#86-863`~`#86-865` 655 nm, 30·45·60°)
- 제조사 / 제품명: Coherent / StingRay Line Generator (`#86-857`은 Model 1231499)
- 품번·실재: 실재 — [EO-S], [EO-K1].
- 파장 / 출력: 640 nm ±6, 655 nm / 5 mW. 데이터시트 표에는 640 nm 5 mW가 없고 639 nm에 있어 어긋난다 — [S1] 6쪽.
- 등급·근거: CDRH II — [EO-K1]. IEC 미상.
- 광학 / 팬각: flat-top / 30·45·60°, 80% 지점 기준 — [S1].
- 초점 / 선폭: 사용자 조절, 데이터시트상 50 mm까지 — [S1] 12쪽. Edmund 품목의 공장 초점 미표기. 선폭 수치 없음.
- 균일도 / 직선도 / 포인팅 / 출력 안정성: C-01과 같음. 포인팅 <10 µrad/°C — [EO-K1].
- 크기·무게 / 전압·전류: Ø19×97.8 mm, <70 g / 5~24 V DC — [EO-K1], [S1].
- 변조·대역·단선: 아날로그 최대 500 kHz 표기 — [EO-K1]. 단선 시 출력 없음 또는 낮음 — [S2]. 3.3 V 핀은 약 66% 출력 [계산: 선형 제어 가정].
- 동작 온도 / 커넥터: -10~+50 °C / Hirose HR-10P-12S — [EO-K1]. 데이터시트 표기는 R10A-10P-12SC(73)로 다르다 — [S1] 13쪽.
- 가격 / 경로 / 납기: 640 nm 1,109,300원(재고 1·2·1). 655 nm 30·45° 1,029,500원(품절), 60° 1,102,000원(재고 1) — [EO-S]. `#86-857` 착지 1,220,230~1,317,848원 [계산]. `#86-878` 더하면 2,049,630~2,213,600원 [계산].
- 근거: EO-S 표 전문, 제품 페이지, S1 전문.
- 판정: 조건부(예산 초과 표시). 광학·온도·전압은 맞지만 예산 2배 이상, 70 g·98 mm.

**E-07 StingRay 520 nm 5 mW 라인** (`#86-851`~`#86-853`)
- 제조사 / 제품명: Coherent / StingRay Line Generator
- 품번·실재: 실재 — [EO-S].
- 파장 / 출력: 520 nm / 5 mW.
- 등급·근거: 미상. `#86-857`과 같은 출력·팬각이면 CDRH II 가능 [추론].
- 광학 / 팬각: flat-top / 30·45·60°.
- 초점 / 선폭: E-06과 같음.
- 균일도 등: C-01과 같음.
- 크기·무게 / 전압·전류: E-06과 같음, 최소 6 V — [S1].
- 변조·대역·단선: E-06과 같음.
- 동작 온도 / 커넥터: 10~40 °C — [S1]. Hirose.
- 가격 / 경로 / 납기: 각 1,783,500원, 30°·60° 품절, 45° 재고 1 — [EO-S]. 착지 1,961,850~2,118,798원 [계산].
- 근거: EO-S 표 전문, S1 전문.
- 판정: 부적합. 40 °C 한계, 예산 3배 이상.

**E-08 StingRay 35 mW 이상 라인** (`#86-854`~`#86-856`, `#86-860`~`#86-862`, `#86-866`~`#86-871`, `#33-287`, `#86-872`~`#86-877`)
- 제조사 / 제품명: Coherent / StingRay Line Generator
- 품번·실재: 실재 — [EO-S].
- 파장 / 출력: 520 nm 35, 640 nm 35, 660 nm 35·50·100, 785 nm 35·50 mW.
- 등급·근거: `#86-860` CDRH IIIb — [EO 페이지](https://www.edmundoptics.co.kr/p/640nm-35mw-30deg-fan-angle-stingray-line-generator/29278).
- 광학 / 팬각: flat-top / 30·45·60°.
- 초점 / 선폭: E-06과 같음.
- 균일도 등: C-01과 같음.
- 크기·무게 / 전압·전류: E-06과 같음.
- 변조·대역·단선: E-06과 같음. 감광은 3부 참고.
- 동작 온도 / 커넥터: 660·785 nm는 -10~50 °C, 520 nm 10~40 °C / Hirose.
- 가격 / 경로 / 납기: 1,152,800~2,240,300원. `#86-866`(660 nm 35 mW 30°) 1,152,800원, 재고 3. `#33-287` 1,879,200원 품절 — [EO-S].
- 근거: EO-S 표 전문.
- 판정: 부적합. 3B, 예산 초과, 방열 마운트 필요(20 mW 초과).

**E-09 StingRay 본체 + 머리 분리 구매** (`#86-849`+`#89-575`, `#86-850`+`#89-588`, `#86-848`+`#89-586`)
- 제조사 / 제품명: Coherent / StingRay Diode Module + Projection Head
- 품번·실재: 머리 `#89-575`(1265421), `#89-588`(1277530), `#89-586`(1277520) 실재. 호환 모델 표기 있음 — [EO-H1], [EO-H2], [EO-H3].
- 파장 / 출력: 640 nm 5 mW, 655 nm 5 mW, 514~520 nm 5 mW.
- 등급·근거: 미상.
- 광학 / 팬각: 1 Line, flat-top 계열 / 30°. `#89-588`, `#89-586`은 Extended Focus.
- 초점 / 선폭: 수치 없음.
- 균일도 등: 미상 / 미상 / 미상 / 미상. 본체는 C-01과 같음.
- 크기·무게 / 전압·전류: E-06과 비슷, 머리 미상.
- 변조·대역·단선: E-06과 같음.
- 동작 온도 / 커넥터: E-06·E-07과 같음.
- 가격 / 경로 / 납기: 651,100+559,700 = 1,210,800원, 646,700+564,100 = 1,210,800원, 1,392,000+564,100 = 1,956,100원 — [EO-S], [EO-H1], [EO-H2], [EO-H3]. 착지 1,331,880~2,323,847원 [계산].
- 근거: 제품 페이지 3개, EO-S 표 전문.
- 판정: 부적합. 일체형보다 비싸다.

**E-10 ZX20 405·450 nm** (`#19-424`~`#19-428`)
- 제조사 / 제품명: Z-Laser / ZX20
- 품번·실재: 실재 — [EO-Z].
- 파장 / 출력: 405 nm 30 mW 30° Fine Line(`#19-424`), 160 mW 20°(`#19-425`), 450 nm 20 mW 45°(`#19-426`), 60 mW 30°(`#19-427`), 60 mW 60°(`#19-428`).
- 등급·근거: `#19-427` IEC 3B, CDRH IIIb — [EO-K3]. 나머지 미상.
- 광학 / 팬각: Homogeneous Line / 표기대로, 정의 미상.
- 초점 / 선폭: 100 mm에서 시준까지 — [EO-K3]. 60~80 mm는 범위 밖. 선폭 없음.
- 균일도 / 직선도 / 포인팅 / 출력 안정성: 미상 / 미상 / <10 µrad/°C, 조준 <0.8 mrad / ±3% — [EO-K3].
- 크기·무게 / 전압·전류: Ø20×97 mm, 90 g / 9~30 V DC, 전류 미상 — [EO-K3]. 24 V 직결 가능.
- 변조·대역·단선: 400 kHz, 방식·단선 미상.
- 동작 온도 / 커넥터: -10~+50 °C / M12 5핀 — [EO-K3]. 전원 `#24-361`, 케이블 `#64-836` 가격 미상.
- 가격 / 경로 / 납기: 2,061,900원 품절, 2,720,900원 품절, 1,859,600원 품절, 1,951,000원 재고 1, 1,951,000원 재고 2 — [EO-Z]. `#19-427` 착지 2,146,100~2,317,788원 [계산].
- 근거: EO-Z 표 전문, 제품 페이지.
- 판정: 부적합. 최소 초점 100 mm, 90 g, 3B, 예산 4배.

**E-11 ZX20 520·640·660 nm** (`#19-429`~`#19-437`)
- 제조사 / 제품명: Z-Laser / ZX20
- 품번·실재: 실재 — [EO-Z].
- 파장 / 출력: 520 nm 20 mW 45°, 640 nm 5 mW 45°(`#19-430`), 640 nm 30 mW 45° Fine, 30 mW 75°, 660 nm 25 mW 45°, 100 mW 30·45·60·90°.
- 등급·근거: 미상.
- 광학 / 팬각: E-10과 같음.
- 초점 / 선폭: E-10과 같음.
- 균일도 등: E-10과 같음.
- 크기·무게 / 전압·전류: E-10과 같음.
- 변조·대역·단선: E-10과 같음.
- 동작 온도 / 커넥터: E-10과 같음.
- 가격 / 경로 / 납기: `#19-430` 1,213,700원 재고 4, 착지 1,335,070~1,441,876원 [계산]. 나머지 1,637,800~2,075,000원 — [EO-Z].
- 근거: EO-Z 표 전문.
- 판정: 부적합. 최소 초점 100 mm, 90 g, 예산 초과.

**E-12 Z-Laser Green 532 nm** (`#63-874`~`#63-877`, `#64-826`~`#64-829`)
- 제조사 / 제품명: Z-Laser / Green Focusable Diode Modules
- 품번·실재: 실재 — [EO-G].
- 파장 / 출력: 532 nm 1·5·20·40 mW.
- 등급·근거: 미상.
- 광학 / 팬각: Gaussian, Uniform Line 옵션 / 30·90°.
- 초점 / 선폭: 200 mm부터 시준까지. 선폭 없음.
- 균일도 / 직선도 / 포인팅 / 출력 안정성: 미상 / 미상 / 미상 / ±5%.
- 크기·무게 / 전압·전류: Ø20×136 mm, 87 g / 5~30 V DC.
- 변조·대역·단선: 미상.
- 동작 온도 / 커넥터: 0~+35 °C / M12 4핀.
- 가격 / 경로 / 납기: `#63-874`(1 mW 30°) 1,044,000원 품절/문의, 착지 1,148,400~1,240,272원 [계산]. `#64-829`(40 mW 30°) 1,544,300원 재고 2.
- 근거: EO-G 표 전문.
- 판정: 부적합. 최소 초점 200 mm, 35 °C 한계.

**E-13 Machine Vision Laser Development Kit `#72-690`**
- 제조사 / 제품명: 미표기 / Machine Vision Laser Dev Kit
- 품번·실재: 실재 — [EO-G2].
- 파장 / 출력: 660 nm / 35 mW.
- 등급·근거: 미상.
- 광학 / 팬각: 머리 6개, 종류 미상.
- 초점 / 선폭: 수동 초점 키, 최대 5.5 m. 선폭 없음.
- 균일도 등: 미상 / 미상 / 미상 / 미상.
- 크기·무게 / 전압·전류: 미상 / 110·240 V 전원 포함.
- 변조·대역·단선: 미상.
- 동작 온도 / 커넥터: 미상.
- 가격 / 경로 / 납기: 2,320,000원, 재고 2, 착지 2,552,000~2,756,160원 [계산].
- 근거: 가족 페이지, 표 전문.
- 판정: 부적합. 평가용 키트, 35 mW.

**E-14 Compact Gated(Cameo) `#72-684`~`#72-689`** (635·650·670 nm, 출력만 다름)
- 제조사 / 제품명: 미표기(페이지의 Cameo 호칭) / Compact Gated Industrial Laser Diode Module
- 품번·실재: 실재 — [EO-C2].
- 파장 / 출력: 635 nm 0.8·2.8 mW, 650 nm 0.8·2.8 mW, 670 nm 0.8·2.8 mW.
- 등급·근거: 미상.
- 광학 / 팬각: 점빔. C2형 2 mm 조리개 고정 렌즈(`#72-684`, `#72-686`), S형 5×1.5 mm(`#72-685`, `#72-687`), A형(`#72-688`, `#72-689`). 라인 옵션 없음 — [EO-C].
- 초점 / 선폭: 25 mm부터 무한대. 선폭 없음.
- 균일도 / 직선도 / 포인팅 / 출력 안정성: 해당 없음 / 해당 없음 / 미상 / ±1.5%.
- 크기·무게 / 전압·전류: 14×14×24 mm, M12×1 나사, 15 g / 4.5 V, 전류 미상.
- 변조·대역·단선: TTL 최대 100 kHz, 수준·단선 미상 — [EO-C].
- 동작 온도 / 커넥터: -10~55 °C / JST 4핀.
- 가격 / 경로 / 납기: `#72-684` 159,500원 재고 3, `#72-685` 169,700원 재고 20+, 착지 175,450~189,486원 [계산]. Edmund Korea.
- 근거: EO-C 표 전문, 가족 페이지.
- 판정: 조건부. 크기·15 g·55 °C·TTL이 가장 좋은 몸체. Coherent 2.2 mm Powell(`1223392`) 같은 렌즈와 조합해야 라인이 되고, 그 호환·가격은 미상(조합, 실재 미확인).

**E-15 점빔 모듈 묶음** (Micro LDM, Miniature LDM, Compact LDM, Premier, Laboratory, USB, DPSS, Coherent VLM 점빔)
- 제조사 / 제품명: 미표기 또는 Coherent / 각 가족
- 품번·실재: 실재 — [EO-L1], [EO-L2], [EO-L3], [EO-L4], [EO-M2]. 대표는 Micro LDM `#57-100`(655 nm 0.9 mW), `#57-098`(635 nm 0.9 mW), Miniature LDM `#53-232`(635 nm 0.9 mW).
- 파장 / 출력: 품목별로 다양(405~1,064 nm), 0.6~100 mW. USB 450 nm는 10·20·50 mW만(`#26-933`~`#26-935`).
- 등급·근거: USB 전 가족 IIIB — [EO-L4]. 나머지 미상.
- 광학 / 팬각: 점빔. Miniature LDM만 라인 부속 언급, 품번 없음 — [가족 페이지](https://www.edmundoptics.co.kr/f/miniature-ldm-focusable-laser-diode-modules/11376/).
- 초점 / 선폭: Micro LDM 50 mm~∞, 최근접 <40 µm. Miniature 35 mm~∞. Compact·Laboratory 20 mm~∞.
- 균일도 등: 해당 없음.
- 크기·무게 / 전압·전류: Micro LDM Ø7×27.4 mm, 3 g. Miniature 37 mm, 9.5 g. Compact 22 g. 전압 미상~5 V.
- 변조·대역·단선: Premier DC~300 kHz. USB 0.1~50 kHz. 나머지 없음 또는 미상.
- 동작 온도 / 커넥터: Micro LDM -10~+45 °C. USB 10~35 °C. DPSS 23~27 °C / 리드.
- 가격 / 경로 / 납기: `#57-100` 229,100원 재고 1, `#57-098` 229,100원 품절, `#53-232` 274,100원 재고 11.
- 근거: 판매처 표 전문.
- 판정: 부적합. 단독으로 라인이 안 된다. Micro LDM은 3 g이라 조합 몸체로만 의미가 있다.

**E-16 라인 광학 단품** (`#43-475`, `#54-190`, Acylinder `#86-030` 등)
- 제조사 / 제품명: Edmund 판매 / Powell Lens, Projection Head Multi-Line, Acylinder Lens
- 품번·실재: 실재 — [EO-O1], [EO-O2], [EO-O3].
- 파장 / 출력: Powell은 VIS-NIR 450~900 nm 코팅, N-SF6 / 해당 없음.
- 등급·근거: 해당 없음.
- 광학 / 팬각: `#43-475` Powell 60°, Ø8.9 mm. `#54-190` 3선. Acylinder EFL 10~25 mm.
- 초점 / 선폭: 해당 없음.
- 균일도 등: 미상.
- 크기·무게 / 전압·전류: Ø8.9 mm 등 / 해당 없음.
- 변조: 해당 없음.
- 동작 온도 / 커넥터: 미상.
- 가격 / 경로 / 납기: `#43-475` 271,100원 재고 1(재고정리), `#54-190` 362,400원 재고 11(재고정리), `#86-030` 988,900원 재고 20+.
- 근거: 판매처 표 전문.
- 판정: 부적합. 30° Powell은 Edmund Korea에서 빠졌고 60°만 남았다. 70 mm에서 80.8 mm 라인이라 시야 안 광량 25% [계산].

**E-17 Z-Laser ZAT `#19-540-RCD-05P`**
- 제조사 / 제품명: Z-Laser / ZAT
- 품번·실재: 재인증품 실재 — [EO-O4].
- 파장 / 출력: 635 nm / 5 mW.
- 등급·근거: 미상.
- 광학 / 팬각: Crosshair / 60°.
- 초점 / 선폭: 고정 초점. 수치 없음.
- 균일도 등: 미상 / 미상 / 미상 / 미상.
- 크기·무게 / 전압·전류: 미상 / 배터리.
- 변조·대역·단선: 없음 또는 미상.
- 동작 온도 / 커넥터: 미상.
- 가격 / 경로 / 납기: 389,600원 재고 1.
- 근거: 판매처 표 전문.
- 판정: 부적합. 십자선, 배터리식.

#### 후보 카드: Thorlabs

Thorlabs 페이지는 가져오기 도구에 "Thorlabs" 한 단어만 돌아왔다. 아래 카드는 전부 검색 스니펫 수준이고, 값은 페이지에서 직접 확인하지 못했다. 원화 가격은 어디서도 보지 못했다.

**T-01 PL205 · PL201 · PL202 USB 모듈 + LGL 렌즈**
- 제조사 / 제품명: Thorlabs / Compact Laser Module with USB Connector
- 품번·실재: PL205(405 nm), PL201(520 nm), PL202(635 nm) 실재(스니펫). LGL130 조합은 조합, 실재 미확인. 450 nm 없음 — [T4].
- 파장 / 출력: 405·520·635 nm / 0.9 mW 통상.
- 등급·근거: Class 2, 1 mW 미만이라 인터록 없음 — [T4] 스니펫.
- 광학 / 팬각: 점빔, 둥근 Ø3 mm(5 cm에서). 라인 아님.
- 초점 / 선폭: 미상.
- 균일도 등: 해당 없음 / 해당 없음 / 미상 / 정전력 구동, 온도 안정화 없음.
- 크기·무게 / 전압·전류: Ø11×60.2 mm, 무게 미상 / USB 전원.
- 변조·대역·단선: USB는 전원뿐, 제어 불가 — [T4] 스니펫. 끄고 켜기는 전원 스위칭.
- 동작 온도 / 커넥터: 미상 / USB, 케이블 1,600 mm.
- 가격 / 경로 / 납기: PL205 $246.67. LGL130 $223.18. 합 $469.85, 착지 723,569~781,455원 [계산]. 한국 경로 미상.
- 근거: T4·T1 스니펫.
- 판정: 부적합. Ø3 mm 빔이 0.8 mm 입력 렌즈와 안 맞고, 예산 초과.

**T-02 CPS450 · CPS405 · CPS635 · CPS532 + LGL 렌즈**
- 제조사 / 제품명: Thorlabs / Compact Laser Modules with Phono Jack
- 품번·실재: 실재(스니펫) — [T3]. LGL 조합은 조합, 실재 미확인.
- 파장 / 출력: 450·405·635·532 nm / 4.5 mW.
- 등급·근거: Class 3R — [T3] 스니펫.
- 광학 / 팬각: 타원 시준 빔. 라인 아님.
- 초점 / 선폭: 고정 시준 / 미상.
- 균일도 등: 해당 없음 / 해당 없음 / 미상 / 온도 안정화 없음.
- 크기·무게 / 전압·전류: Ø11 mm, 길이 미상, 무게 미상 / 5 V DC, 전류 미상.
- 변조·대역·단선: 미상.
- 동작 온도 / 커넥터: 미상 / 폰 잭.
- 가격 / 경로 / 납기: CPS450 $275.81, 착지 424,747~458,727원 [계산]. LGL130 포함 $498.99, 착지 768,445~829,920원 [계산]. "Available today" 스니펫.
- 근거: T3·T1 스니펫.
- 판정: 부적합. 3R, 타원 빔 불일치, 예산 초과.

**T-03 CPS635R · CPS532-C2**
- 제조사 / 제품명: Thorlabs / Compact Laser Modules
- 품번·실재: 실재(스니펫) — [T3].
- 파장 / 출력: 635 nm 1.2 mW, 532 nm 0.9 mW.
- 등급·근거: CPS635R 3R, CPS532-C2 Class 2 — [T3] 스니펫.
- 광학 / 팬각: 둥근 빔, CPS635R 약 Ø2.9 mm. 라인 아님.
- 초점 / 선폭: 미상.
- 균일도 등: 해당 없음.
- 크기·무게 / 전압·전류: Ø11 mm, CPS532-C2는 ×72.8 mm / 5 V. CPS532 계열은 방열 마운트 권장.
- 변조·대역·단선: 미상.
- 동작 온도 / 커넥터: 미상 / 폰 잭.
- 가격 / 경로 / 납기: 미상.
- 근거: T3 스니펫.
- 판정: 부적합. 라인 아님, 빔 지름 불일치.

**T-04 LDM 시리즈**
- 제조사 / 제품명: Thorlabs / Compact Laser Diode Modules with Shutter
- 품번·실재: LDM405, LDM635, LDM670, LDM785, LDM850, LDM1550 — [T5] 스니펫.
- 파장 / 출력: 위와 같음 / 4.0 mW(405·635 nm).
- 등급·근거: 3R — [T5] 스니펫.
- 광학 / 팬각: 3.0×5.0 mm 타원. 라인 아님.
- 초점 / 선폭: 미상.
- 균일도 등: 해당 없음.
- 크기·무게 / 전압·전류: 미상.
- 변조·대역·단선: 변조 자료 없음. 셔터, 키 스위치, 인터록.
- 동작 온도 / 커넥터: 미상.
- 가격 / 경로 / 납기: 미상.
- 근거: T5 스니펫.
- 판정: 부적합. 라인 아님, 벤치 구성.

**T-05 LGL130 · LGL145 · LGL160 · LGL175 Powell 렌즈** (팬각만 다름. PL0130·PL0160·PL0175는 단종)
- 제조사 / 제품명: Thorlabs / Powell Lens
- 품번·실재: 실재(스니펫) — [T1]. PL0130 2017-11-27, PL0175 2017-12-20 단종 — [T2] 스니펫.
- 파장 / 출력: 633 nm 설계, AR 400~700 nm / 해당 없음.
- 등급·근거: 해당 없음.
- 광학 / 팬각: Powell, N-SF6 / 30·45·60·75°, 정의 미상.
- 초점 / 선폭: 렌즈 자체 초점 없음.
- 균일도 / 직선도: 중앙 80%에서 변화 <30%(633 nm, 입력 Ø0.8 mm 가우시안) / 미상 — [T1] 스니펫.
- 크기·무게 / 전압·전류: 미상 / 해당 없음.
- 변조: 해당 없음.
- 동작 온도 / 커넥터: 미상.
- 가격 / 경로 / 납기: $223.18, 착지 343,697~371,193원 [계산]. LGL145는 지역 창고 품절 시 3~4주 이동 스니펫. 한국 경로 미상.
- 근거: T1·T2 스니펫.
- 판정: 조건부 부품. Ø0.8 mm 입력을 만들 작은 시준 레이저가 필요한데, 세 회사에서 맞는 몸체를 못 찾았다.

**T-06 FLG10FC-633**
- 제조사 / 제품명: Thorlabs / Line Generation Package
- 품번·실재: 실재(스니펫) — [T6].
- 파장 / 출력: 633 nm, FC/PC 단일 모드 입력 / 광원 별도(S1FC635, KLS635 권장).
- 등급·근거: 광원 따라 다름, 미상.
- 광학 / 팬각: 원통 렌즈 LJ1918L1-A, f=5.8 mm / 99% 출력 23°, 1/e² 15.2°, 가우시안 — [T6] 스니펫.
- 초점 / 거리별 선폭: 라인 폭 방향 발산 0.04°. 폭 방향은 시준이라 약 1.1 mm [계산: MFD 4.3 µm, f=5.8 mm]. 집속 없음.
- 균일도 등: 가우시안, 수치 미상 / 미상 / 미상 / 미상.
- 크기·무게 / 전압·전류: 미상 / 해당 없음.
- 변조: 광원 따라 다름.
- 동작 온도 / 커넥터: 미상 / FC/PC.
- 가격 / 경로 / 납기: $172.36 또는 $188.12(페이지마다 다름, 오래된 스니펫 경고 있음), 착지 265,434~312,881원 [계산], 광원 제외.
- 근거: T6 스니펫.
- 판정: 부적합. 선폭 약 1 mm, 광원이 별도, 광섬유를 툴헤드까지 끌어야 한다.

**T-07 ED1-L4100(-MD) · PBG90120A**
- 제조사 / 제품명: Thorlabs 판매 / Polymer Engineered Diffuser
- 품번·실재: 실재(스니펫). ED1-L4100은 레거시, PBG90120A가 후속이라는 Thorlabs 답변 — [T7].
- 파장 / 출력: 해당 없음.
- 등급·근거: 해당 없음.
- 광학 / 팬각: 확산판 / 100° 평탄, 50%에서 105°, 짧은 축 0.4° FWHM.
- 초점 / 선폭: 70 mm에서 짧은 축 약 0.49 mm [계산]. 측정 자료 없음.
- 균일도 등: 미상.
- 크기·무게 / 전압·전류: Ø1인치 / 해당 없음.
- 변조: 해당 없음.
- 동작 온도 / 커넥터: 미상.
- 가격 / 경로 / 납기: 미상(지역별 차이 있어 스니펫 값 미사용).
- 근거: T7 스니펫.
- 판정: 부적합. 100°는 범위 밖이고 선이 두껍다.

### Inferences

- [추론] 예산 안의 두 후보는 모두 적색이다. 450·405 nm 1 mW 라인은 카탈로그에 일체형이 없다.
- [추론] 저가 후보의 선 품질은 공개 자료로 판단할 수 없다. 사양에 균일도·직선도·포인팅이 없다. 구입 전 평가 항목으로 남겨야 한다.
- [계산] `<10 µrad/°C`인 StingRay·ZX20도 20 °C 변하면 200 µrad, 70 mm에서 14 µm 이동한다. 카메라 30°면 높이로 약 24 µm다. 목표 20 µm에 걸리므로 기준면 보정 없이는 위험하다.
- [계산] StingRay 직선도 <0.1%는 30° 37.5 mm 라인에서 최대 37.5 µm다. 고정 형상이라 보정 대상이다.
- [계산] 시야 20 mm를 1,280픽셀로 나누면 15.6 µm/픽셀이다. 60~80 µm 선은 1/e² 폭 기준 약 4~5픽셀이다.

### Gaps

- Thorlabs 페이지 본문, 원화 가격, 한국 유통사: 못 읽었다. 스니펫은 "현지 언어·통화 지원 협력사가 있다"는 문장뿐이고 한국 항목은 확인 못 했다 — [T8].
- Coherent 직판 가격: Shop Coherent 페이지가 404이거나 본문이 비어 있었다. 품번별 가격은 미상이다.
- Edmund `PdfExport`는 부속 품목을 빼고 나온다. 자색·청색 가족은 13개 표기에 표는 10행이다. 450 nm 머리가 나머지 3개에 있는지 확인 못 했다. `#37-092` 페이지 가족 표기와 `#37-09x` 번호 흐름만 봤다.
- `#52-896`, `#37-094`, `#37-092`의 광학 방식, 선폭, 균일도: 공개 자료 없음.
- Edmund 표의 "재고"는 세계 재고이고 납기는 페이지에 없다.
- 미국 Edmund 사이트(.com)는 도구에서 403이라 Korea·타 지역 페이지와 스니펫으로 대체했다.

## 2. 기하 조건을 만족하는 품목과 총비용

### Takeaway

표준 팬각 중 가장 잘 맞는 것은 30°다. 예산 안에서 30°와 근거리 초점을 함께 만족하는 품목은 `#52-896`이고, 조합으로는 `#37-029`+`#37-094`다. StingRay·Mini는 기하가 맞아도 가격이 예산의 2배 이상이거나 미상이다.

### Cited Findings

- StingRay는 팬각을 80% 강도 지점 사이로 정의하고, 초점을 50 mm까지 주문 설정할 수 있다 — [S1] 11·12쪽.
- 다만 라인 최적화는 500 mm 작동 거리 기준이다 — [S1] 11쪽. Mini도 같은 문구다 — [S4] 3쪽.
- ZX20 최소 초점은 100 mm다 — [EO-K3]. Z-Laser Green은 200 mm다 — [EO-G].
- `#86-878`은 CDRH IIIb 시스템에 필요하다고 Edmund가 적었고, 키 잠금과 전원을 포함한다 — [EO-K1], [EO-K2]. IIIa는 `#62-941`을 적었다 — [EO-K1]. 가족 공통 사양은 한국 전원을 `#86-878`로 적는다 — [EO-S].
- 데이터시트상 StingRay는 5~24 V 직접 전원이고, 컨트롤러는 Hirose 품목의 통합 부속이다 — [S1] 2·16쪽.
- 브레이크아웃 케이블 `1229640`이 Hirose를 플라잉 리드로 바꾼다 — [S1] 20쪽.

#### 라인 길이와 시야 안 광량 [계산]

L = 2·d·tan(θ/2). 시야 20 mm 기준.

| 팬각 | 50 mm | 60 mm | 70 mm | 80 mm | 100 mm | 70 mm에서 시야 안 비율 | 25 mm 도달 거리 |
|---|---|---|---|---|---|---|---|
| 20° | 17.6 | 21.2 | 24.7 | 28.2 | 35.3 | 81% | 70.9 mm |
| 23° | 20.3 | 24.4 | 28.5 | 32.6 | 40.7 | 70% | 61.4 mm |
| 30° | 26.8 | 32.2 | 37.5 | 42.9 | 53.6 | 53% | 46.7 mm |
| 40° | 36.4 | 43.7 | 51.0 | 58.2 | 72.8 | 39% | 34.3 mm |
| 45° | 41.4 | 49.7 | 58.0 | 66.3 | 82.8 | 34% | 30.2 mm |
| 60° | 57.7 | 69.3 | 80.8 | 92.4 | 115.5 | 25% | 21.7 mm |

#### 총비용 [계산] (전원·필터 제외, 표시가 부가세 별도)

| 구성 | 표시가 | 착지 ×1.10 | 착지 ×1.188 | 예산 대비 |
|---|---|---|---|---|
| `#52-268` (품절) | 317,600원 | 349,360 | 377,309 | 안, 구입 불가 |
| `#52-896` | 429,200원 | 472,120 | 509,890 | 안, 필터 몫 2만~10만 원 |
| `#37-029`+`#37-094` | 517,700원 | 569,470 | 615,028 | 상한 근접, 필터 몫 없음 |
| `#19-463`+`#37-092` (머리 파장 불일치) | 601,800원 | 661,980 | 714,938 | 16~35% 초과 |
| `#37-023`+`#37-092` | 661,200원 | 727,320 | 785,506 | 28~48% 초과 |
| PL205+LGL130 | $469.85 | 723,569 | 781,455 | 27~47% 초과 |
| CPS450+LGL130 | $498.99 | 768,445 | 829,920 | 35~57% 초과 |
| `#86-863` (품절) | 1,029,500원 | 1,132,450 | 1,223,046 | 2배 이상 |
| `#86-857` | 1,109,300원 | 1,220,230 | 1,317,848 | 2배 이상 |
| `#86-849`+`#89-575` | 1,210,800원 | 1,331,880 | 1,438,430 | 2배 이상 |
| `#86-857`+`#86-878` | 1,863,300원 | 2,049,630 | 2,213,600 | 약 4배 |
| `#19-427` | 1,951,000원 | 2,146,100 | 2,317,788 | 약 4배 |

예산 대비 %는 57만 원 대비 ×1.10 값과 53만 원 대비 ×1.188 값으로 낸 범위다.

### Inferences

- [추론] 20°는 70.9 mm 아래에서 25 mm를 못 채우지만 시야 20 mm는 56.7 mm부터 채운다. 요구를 시야 기준으로 읽으면 20°도 후보다. 표준 재고에는 없다(`1285005`, `1255565`, `1288507`, Mini는 주문).
- [추론] 40° LG3.3-40D는 기하상 넘치지만 탈락까지는 아니다. 1.5 mW가 넓게 퍼져 시야 안 광량은 0.59 mW다 [계산].
- [추론] 500 mm 최적화 문구 때문에 50~100 mm에서 균일도 보증이 유지되는지는 확실하지 않다. 단거리 구성의 Line Data 보고서(유료 옵션 표기 없음, [S1] 14쪽)로 확인할 수 있다.
- [추론] Edmund 표기와 달리 `#86-857`은 컨트롤러 없이 쓸 수 있어 보인다. `#86-878`은 CDRH 시스템 인증용이고 `#86-857`은 CDRH II다. 벤더 확인 전까지는 합계 두 가지를 다 적는다.

### Gaps

- 전원 `#33-770`, `#33-771`, `#62-941`, `#24-361`, 케이블 `#64-836`, 브래킷의 원화 가격: 해당 페이지에 없었다.
- 프린터에서 직접 받을 5 V·12 V로 대체 가능하면 전원 비용은 0이 될 수 있으나 레귤레이터 비용은 조사 범위 밖이다.
- 필터 가격은 다른 조사 범위다. 635 nm 대역통과 필터는 여기서 찾지 않았다.

## 3. 저출력 품목, 감광, 등급 유지

### Takeaway

1 mW 안팎 라인 품목은 StingRay 639·655 nm 1 mW(주문), Mini 640·660 1 mW(구형), LG3.3-60D 0.8 mW와 `#52-896` 1.1 mW(소형), Z-Laser Green `#63-874` 1 mW(품절, 최소 초점 200 mm)다. 고출력품은 기술적으로 낮출 수 있지만 범위는 공칭의 10%까지이고, 등급 라벨을 낮춘다는 문구는 어디에도 없다. 그래서 고출력 구입은 "라벨은 그대로인 절충안"으로 적어야 한다.

### Cited Findings

- StingRay 1 mW는 639·655 nm에만 있다. 450 nm는 10 mW, 405 nm는 20 mW, 520·525 nm는 5 mW부터다 — [S1] 6쪽(그림 확인).
- 1 mW 품목 상한 0.95 mW, 5 mW 품목 상한 4.75 mW — [S2] I.2.1.
- CW·디지털 구성의 설정 출력은 공칭과 공칭의 10% 사이여야 한다 — [S2] 고장진단. RS-232 조정은 RS-232 옵션 품목만 된다 — [S1] 8·12쪽.
- 통신 구성은 공장 고정이고 현장에서 켤 수 없으며, 바꾸려면 반납 후 새 품번을 받는다 — [S2] II.2.6.
- 아날로그 구성은 VMOD 전압으로 출력을 정하고 RS-232 조정은 안 된다. 0.5 V 미만 꺼짐, 5 V 100%, 그 사이 선형 — [S1] 7쪽.
- 디지털은 0~1 V 꺼짐, 4~5 V 100% — [S1] 8쪽. 상승·하강은 데이터시트에 <1 µs(통상 500 ns), 매뉴얼에 <1 msec로 달리 적혀 있다 — [S1] 7쪽, [S2] 6.3.3.
- 레이저 등급과 출력 측정값은 출하 QC 보고서에 품목별로 적히고, 그 품목에 맞는 라벨이 붙는다. 라벨을 떼면 보증이 무효다 — [S2] 4.2.1, I.2.
- QC 보고서의 레이저 출력은 L01 머리 없이 잰 값이다 — [S2] I.2.1.
- 등급은 팬각에 달려 있다. 520 nm 20 mW 75°가 CDRH II — [S1] 15쪽. 640 nm 5 mW 30°가 CDRH II — [EO-K1]. 640 nm 35 mW 30°는 IIIb — [EO 페이지](https://www.edmundoptics.co.kr/p/640nm-35mw-30deg-fan-angle-stingray-line-generator/29278).
- 옛 SNF 표는 "결과는 다를 수 있으니 문의"라는 단서와 함께 적색 등급을 적었다. 1 mW 전부 II, 5 mW 10° 이상 II, 10 mW 45° 이상 II, 20~35 mW 대부분 IIIA — [S8] 2쪽.
- SNF에는 출력 조절 옵션 P(나사 가변저항), S(외부 신호)가 있었다 — [S8] 2쪽.
- ZX20 450 nm 60 mW는 IEC 3B, CDRH IIIb다 — [EO-K3]. 감광 자료는 못 봤다.
- 전원 투입 5초 지연이 기본값이고, `-8` 접미 품목은 지연이 없다 — [S1] 14·15쪽.
- 3.3 V 핀 관련: 입력 임피던스 5 kΩ, 최대 5 V — [S1] 2쪽.

#### 7 mm 조리개 통과 비율 [계산]

균일 라인 가정. CDRH 200 mm는 매뉴얼의 조리개·거리, IEC 70 mm는 겉보기 초점에서 잰다고 적혀 있어 렌즈 위치로 단순화했다 — [S2] 그림 I-1.

| 팬각 | CDRH 200 mm 통과 | 1 mW 한계 출력 | IEC 70 mm 통과 | 1 mW 한계 출력 |
|---|---|---|---|---|
| 20° | 9.9% | 10.1 mW | 28.4% | 3.5 mW |
| 30° | 6.5% | 15.3 mW | 18.7% | 5.4 mW |
| 45° | 4.2% | 23.7 mW | 12.1% | 8.3 mW |
| 60° | 3.0% | 33.0 mW | 8.7% | 11.5 mW |
| 75° | 2.3% | 43.8 mW | 6.5% | 15.3 mW |

### Inferences

- [추론] 위 계산은 낙관적이다. 옛 SNF 표는 10 mW 30°를 IIIa로 적었고, Edmund는 35 mW 30°를 IIIb로 적었는데 계산은 각각 II, IIIa 쪽이다. 실제 등급은 벤더 라벨로만 판단한다.
- [추론] 450 nm 10 mW 30° StingRay는 Class 2 라벨을 기대하기 어렵다. 1 mW까지 낮춰도(공칭 10%가 하한) 라벨은 주문 품목 그대로일 가능성이 높다.
- [추론] 50·60 mW 품목은 공칭 10%가 5~6 mW라 StingRay 방식으로는 1 mW까지 못 간다. ND 필터나 조리개를 앞에 달면 광학적으로는 되지만 라벨과 안전 판단은 그대로다.
- [추론] 소프트웨어나 전압으로 낮춘 출력은 설정이 풀리면 되돌아간다. 법적 등급을 낮춘다고 볼 근거를 못 찾았다. 학내 레이저 안전 담당자 판단이 필요하다.
- [계산] 아날로그 구성에 3.3 V 핀을 연결하면 약 66%가 된다. 5 mW가 약 3.3 mW다. 디지털 T·FT는 4 V 이상이 필요해 3.3 V 핀에 레벨 변환이 필요하다. 프린터 보드 핀 전압은 별도 확인 대상이다.
- [추론] 디지털·아날로그 정방향이 단선 시 꺼지므로 안전하다. 역방향(RT·RA)은 0 V가 100%라 쓰지 않는 편이 낫다.

### Gaps

- 한국 법규에서 감광 품목을 어떻게 다루는지: 이번 범위에서 출처 못 찾음.
- 5 mW 30° StingRay의 IEC 라벨: Edmund는 CDRH만 적었다.
- ZX20·정렬 다이오드의 감광 범위: 자료 없음.

## 4. 실제 선 품질·기계 비전 사용 독립 보고

### Takeaway

독립 측정은 사실상 없다. 일화 1건(SNF 가는 선으로 교체 후 측정 개선)과 다른 용도 논문 1건(LGL160은 입력 빔이 0.4 mm보다 작아야 고르다)이 전부다. 이 둘은 선 두께 선택과 입력 빔 맞춤이 중요하다는 점만 말해 준다.

### Cited Findings

- DMC(2010)는 SICK Ranger 구성에서 표준 SNF를 같은 모델의 얇은 선 옵션으로 바꾸자 다른 변경 없이 측정 품질이 크게 나아졌다고 썼다. 수치는 없다 — [I1].
- IceCube LOMlogger는 405 nm 다이오드, Thorlabs 시준 튜브, 핀홀, LGL160을 썼다. 고른 분포를 얻으려면 입력 빔이 0.4 mm보다 작아야 해서 핀홀을 넣었다 — [I2].
- 같은 논문은 얇은 축 발산각을 0.06(1)°로 측정했다 — [I2]. 삼각측량 용도는 아니다.
- `[벤더주장]` StingRay µFocus는 표준 대비 40% 좁고 최소 20 µm, 균일도 ±5% — [P3] 스니펫. 독립 검증을 못 찾았다.
- `[벤더주장]` T-MFL은 9.0 µm 텔레센트릭 라인 — [P1] 스니펫. 오래된 보도 자료다.
- `[벤더주장]` Coherent Powell은 팬 100%에서 성능을 보증하고 경쟁사는 중앙 80%뿐이라고 적었다 — [S7]. Thorlabs LGL 표기는 실제로 중앙 80% 기준이다 — [T1] 스니펫.
- StingRay 라인을 측정한 동료 심사 논문은 두 번의 검색에서 찾지 못했다.
- Thorlabs는 ED1-L4100이 실험 시험을 거치지 않았다고 적었다 — [T7] 스니펫.

### Inferences

- [추론] IceCube 사례를 그대로 옮기면 LGL 렌즈를 Thorlabs PL·CPS의 3 mm 빔에 바로 붙이면 안 된다. 핀홀로 줄이면 출력 대부분을 버리므로 1 mW 모듈과의 조합은 불리하다.
- [추론] `#52-896`, `#37-029`+`#37-094`의 실제 선 품질은 어떤 자료로도 확인되지 않았다. 구입 후 첫 점검 항목은 70 mm에서의 선폭, 시야 20 mm 안 균일도, 온도별 이동량이어야 한다.

### Gaps

- 저가 후보의 실측 사례: 없음.
- Mini·LG3의 기계 비전 사용 보고: 못 찾음.

#### 후보 요약표

금액은 전원·필터를 뺀 착지가(원)이고 [계산]이다. 단위 생략 시 원이다.

| ID | 제조사 | 제품·품번 | 파장 nm | 출력 mW | 등급(근거) | 팬각 | 최소 초점 | 무게 | 온도 상한 | 제어 | 착지가 | 판정 | 이유 한 줄 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| C-01 | Coherent | StingRay 405·450 L01 | 405, 450 | 10~100 | 미상 | 30° 등, 20° 불가 | 50 mm | <70 g | 40 °C(450) | A·T·FT | 미상, 스니펫 235만+ | 부적합 | 40 °C, 10 mW부터, 무게·가격 |
| C-02 | Coherent | StingRay 639·655 1·5 mW (`1285005`, 1 mW는 조합) | 639, 655 | 1, 5 | 1 mW는 II 범위[추론] | 20·30° | 50 mm | <70 g | 50 °C | A·T·FT | 미상 | 조건부 | 광학 최상, 가격·무게 절충 |
| C-03 | Coherent | StingRay 640·660·685 (`1255565` 등) | 640~685 | 10~180 | 미상 | 20·30° 등 | 50 mm | <70 g | 50 °C | A·T·FT | 미상 | 부적합 | 등급·무게·예산 |
| C-04 | Coherent | StingRay 520·525 (`1286584` 등) | 520, 525 | 5~75 | 20 mW 75°가 II(DS) | 20·30° 등 | 50 mm | <70 g | 40 °C | A·T·FT | 미상 | 부적합 | 40 °C, 예산 |
| C-05 | Coherent | StingRay µFocus | 520~785 | 미상 | 미상 | 30·45·60° | 미상 | <70 g | 40~50 °C | A·T·FT | 미상 | 부적합 | 지나치게 얇은 선, 가격 미상 |
| C-06 | Coherent | Developer's Kit `1263022` | 660, 520 | 100, 50 | IIIB(DS) | 5·30·45·60° | 미상 | 미상 | 미상 | 리모트 | 미상 | 부적합 | 3B 평가 키트 |
| C-07 | Coherent | BioRay `1264214` 등 | 405~640 | 20~50 | 미상 | 라인 아님 | 해당 없음 | 미상 | 40~50 °C | A | 199만+ | 부적합 | 점빔 |
| C-08 | Coherent | Mini 640·660 1 mW (조합) | 640, 660 | 1~35 | 미상 | 20·30° 등 | 그래프상 근거리 가능 | 미상 | 50 °C | 분리 드라이버 시 T 10 kHz | 미상 | 조건부 | 기하 최적, 현행 판매 미확인 |
| C-09 | Coherent | LG3 시리즈 `0222-037-00` 등 | 635, 670 | 0.8~3.8 | II(DS) | 30·40·60·85° | 미상 | 미상 | 미상 | CW | 미상 | 조건부 | 작고 Class II, 선폭 1 mm 확인 필요 |
| C-10 | Coherent 전신 | Lasiris SNF (조합) | 660 등 | 1~100 | 추정표 | 5~75° | 근거리 그래프 | 미상 | 48 °C | S 10 kHz | 미상 | 부적합 | 현행 판매 근거 없음 |
| C-11 | Coherent 전신 | T-MFL, PowerLine, Magnum II | 미상 | 고출력 | 미상 | 미상 | 미상 | 미상 | 미상 | 미상 | 미상 | 부적합 | 구형, 고출력·극세 |
| C-12 | Coherent | Powell 단품 `1280681`, `1223392` 등 | 400~850 | 해당 없음 | 해당 없음 | 1~75° | 해당 없음 | 미상 | 미상 | 해당 없음 | 미상 | 조건부 | 조합 부품, 빔 지름 맞춤 필요 |
| E-01 | Edmund | VLM2 `#52-896` | 635 | 1.1 | IIIa(페이지) | 30° | 모듈 면 표기 | 28 g | 40 °C | 전원 스위칭 | 472,120~509,890 | 조건부 | 예산 안 유일 초점 라인, 40 °C 한계 |
| E-02 | Edmund | `#37-029`+`#37-094` | 635 | 1 | 본체 IIIa(페이지) | 30° | 미상 | 미상 | 50 °C | TTL 10 kHz | 569,470~615,028 | 조건부 | 예산 상한, 머리 품질 미상 |
| E-03 | Edmund | `#37-023`+`#37-092` | 405 | 1 | 미상 | 30° | 미상 | 미상 | 미상 | TTL 10 kHz | 727,320~785,506 | 조건부 | 선호 파장, 예산 초과 |
| E-04 | Edmund | `#19-463` (머리 없음) | 450 | 1 | IIIa(페이지) | 라인 아님 | 미상 | 미상 | 50 °C | TTL 10 kHz | 422,730~456,548 | 조건부 | 450 nm 머리 미확인 |
| E-05 | Edmund | Micro VLM `#52-268` 등 | 670 | 1.6~4 | II(페이지) | 30·60·85° | 미상 | 미상 | 40 °C | CW | 349,360~377,309 | 부적합 | 품절, 선폭 1 mm |
| E-06 | Edmund | StingRay `#86-857`, `#86-863` 등 | 640, 655 | 5 | II(페이지) | 30·45·60° | 50 mm(DS) | <70 g | 50 °C | A 500 kHz | 1,132,450~1,317,848 | 조건부 | 예산 2배 이상, 저렴한 쪽 품절 |
| E-07 | Edmund | StingRay `#86-851` 등 | 520 | 5 | 미상 | 30·45·60° | 50 mm(DS) | <70 g | 40 °C | A | 1,961,850~2,118,798 | 부적합 | 40 °C, 예산 |
| E-08 | Edmund | StingRay 35 mW+ `#86-860` 등 | 520~785 | 35~100 | IIIb(페이지) | 30·45·60° | 50 mm(DS) | <70 g | 40~50 °C | A | 1,268,080 이상 | 부적합 | 3B, 예산 |
| E-09 | Edmund | 본체+머리 `#86-849`+`#89-575` 등 | 514~655 | 5 | 미상 | 30° | 미상 | <70 g | 40~50 °C | A | 1,331,880~2,323,847 | 부적합 | 일체형보다 비쌈 |
| E-10 | Edmund | ZX20 `#19-427` 등 | 405, 450 | 20~160 | 3B(페이지) | 20·30·45·60° | 100 mm | 90 g | 50 °C | 400 kHz | 2,045,560 이상 | 부적합 | 최소 초점 100 mm |
| E-11 | Edmund | ZX20 `#19-430` 등 | 520~660 | 5~100 | 미상 | 30~90° | 100 mm | 90 g | 50 °C | 400 kHz | 1,335,070 이상 | 부적합 | 최소 초점 100 mm |
| E-12 | Edmund | Z-Laser Green `#63-874` 등 | 532 | 1~40 | 미상 | 30·90° | 200 mm | 87 g | 35 °C | 미상 | 1,148,400 이상 | 부적합 | 200 mm, 35 °C |
| E-13 | Edmund | Dev Kit `#72-690` | 660 | 35 | 미상 | 머리 6종 | 미상 | 미상 | 미상 | 미상 | 2,552,000~2,756,160 | 부적합 | 평가 키트 |
| E-14 | Edmund | Cameo `#72-684` 등 | 635~670 | 0.8, 2.8 | 미상 | 라인 아님 | 25 mm | 15 g | 55 °C | TTL 100 kHz | 175,450~189,486 | 조건부 | 최상 몸체, 라인 광학 별도 |
| E-15 | Edmund | 점빔 묶음 `#57-100` 등 | 405~1,064 | 0.6~100 | 미상 | 라인 아님 | 20~50 mm | 3 g~ | 35~45 °C | 품목별 | 252,010 이상 | 부적합 | 라인 아님 |
| E-16 | Edmund | `#43-475`, `#54-190`, Acylinder | 해당 없음 | 해당 없음 | 해당 없음 | 60°, 3선 | 해당 없음 | 미상 | 미상 | 해당 없음 | 298,210 이상 | 부적합 | 30° Powell 없음 |
| E-17 | Edmund | ZAT `#19-540-RCD-05P` | 635 | 5 | 미상 | 60° 십자 | 고정 | 미상 | 미상 | 없음 | 428,560~462,845 | 부적합 | 십자선, 배터리 |
| T-01 | Thorlabs | PL205·201·202 + LGL130 (조합) | 405, 520, 635 | 0.9 | Class 2(스니펫) | 렌즈 30° | 미상 | 미상 | 미상 | USB 전원만 | 723,569~781,455 | 부적합 | 빔 불일치, 예산 초과 |
| T-02 | Thorlabs | CPS450 등 + LGL130 (조합) | 405~635 | 4.5 | 3R(스니펫) | 렌즈 30° | 고정 | 미상 | 미상 | 미상 | 768,445~829,920 | 부적합 | 3R, 빔 불일치 |
| T-03 | Thorlabs | CPS635R, CPS532-C2 | 635, 532 | 1.2, 0.9 | 3R, 2(스니펫) | 라인 아님 | 미상 | 미상 | 미상 | 미상 | 미상 | 부적합 | 라인 아님 |
| T-04 | Thorlabs | LDM405·635 등 | 405~1550 | 4 | 3R(스니펫) | 라인 아님 | 미상 | 미상 | 미상 | 셔터 | 미상 | 부적합 | 벤치용 |
| T-05 | Thorlabs | LGL130·145·160·175 | 633 설계 | 해당 없음 | 해당 없음 | 30·45·60·75° | 해당 없음 | 미상 | 미상 | 해당 없음 | 343,697~371,193 | 조건부 | 렌즈 단품, 작은 입력 빔 필요 |
| T-06 | Thorlabs | FLG10FC-633 | 633 | 광원 별도 | 미상 | 23°(99%) | 시준 | 미상 | 미상 | 광원 따라 | 265,434~312,881 | 부적합 | 선폭 약 1 mm[계산], 광섬유 |
| T-07 | Thorlabs | ED1-L4100, PBG90120A | 해당 없음 | 해당 없음 | 해당 없음 | 100° | 해당 없음 | 미상 | 미상 | 해당 없음 | 미상 | 부적합 | 100°, 두꺼운 선 |
