/* 대수 코넬 노트 데이터 (el3) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "el-decibels",
 "s": "el",
 "area": "지수·로그",
 "title": "로그 척도: 데시벨과 비율",
 "kw": [
  "decibel",
  "intensity ratio",
  "amplitude ratio",
  "logarithmic scale",
  "gain",
  "dynamic range",
  "pH",
  "Richter scale"
 ],
 "cues": [
  [
   "세기(intensity)에는 10·log₁₀, 진폭(amplitude)에는 20·log₁₀을 쓰는 이유는?",
   "세기는 진폭의 제곱에 비례한다(I ∝ A²). 그래서 10·log₁₀(I₂/I₁) = 10·log₁₀((A₂/A₁)²) = 20·log₁₀(A₂/A₁)이 되어, 같은 변화를 진폭으로 쓰면 앞의 계수가 20이 된다. 같은 dB 값이 세기와 진폭에서 서로 다른 배수를 뜻하는 이유다."
  ],
  [
   "데시벨은 왜 \"곱셈을 덧셈으로\" 바꾸나? 신호 경로 계산에서 어떤 이점이 있나?",
   "log(ab) = log a + log b(product rule)이므로 비율을 곱하는 일이 dB를 더하는 일로 바뀐다. 감쇠 −30 dB, 증폭 +40 dB처럼 여러 단계를 거치는 경로의 순이득을 덧셈 한 번(+10 dB = 10배)으로 구할 수 있다."
  ],
  [
   "문제에 \"intensity decreased by 9 dB\"가 나오면 첫 수는? 암산과 정확한 계산을 둘 다 말하라.",
   "역변환 I₂/I₁ = 10^(dB/10)을 쓴다. 정확히는 10^(−0.9) ≈ 0.126이고, 암산으로는 −9 = −3 −3 −3이라 1/2 × 1/2 × 1/2 = 1/8 ≈ 0.125로 확인한다. 질문이 세기인지 진폭인지부터 확인하는 것이 먼저다."
  ],
  [
   "0 dB, −3 dB, −10 dB는 각각 세기가 몇 배라는 뜻인가?",
   "0 dB는 비율 1(변화 없음)이지 신호가 없다는 뜻이 아니다. −3 dB는 약 0.5배(10·log₁₀2 ≈ 3.01이라 근사), −10 dB는 정확히 0.1배다. 음수 dB도 세기 자체는 양수이고, 줄었다는 뜻일 뿐이다."
  ],
  [
   "dB 계산과 pH·리히터 규모(Richter scale)는 무엇이 같고 무엇이 다른가?",
   "셋 다 10배를 일정한 간격으로 바꾸는 로그 척도(logarithmic scale)다. dB는 10배마다 10 dB, pH와 리히터 규모는 10배마다 1씩 변한다. pH = −log₁₀[H⁺]는 부호가 반대라 pH가 1 낮으면 [H⁺]가 10배 크다."
  ],
  [
   "초음파 장비의 dynamic range가 60 dB라는 말을 비율로 바꾸면? 판단할 때 무엇을 먼저 정해야 하나?",
   "세기 비로 보면 10^(60/10) = 10⁶, 즉 가장 강한 신호가 가장 약한 신호의 백만 배다. 진폭(전압) 비로 보면 10^(60/20) = 10³이다. 그래서 무엇의 비율인지(세기인지 진폭인지)를 먼저 정해야 한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 데시벨(decibel, dB)은 절대량이 아니라 **두 양의 비(ratio)를 로그로 줄여 쓴 값**이다. \"기준보다 몇 배인가\"를 말한다.\n- 세기(intensity)·출력(power): **dB = 10·log₁₀(I₂/I₁)**\n- 진폭(amplitude)·전압(voltage): **dB = 20·log₁₀(A₂/A₁)**\n- 비율을 곱하면 dB는 더해진다. 그래서 신호가 지나는 길의 이득(gain)과 손실(loss)을 덧셈·뺄셈으로 처리한다.\n- 앵커 값: +3 dB ≈ 2배, +10 dB = 10배, 0 dB = 1배(변화 없음), −3 dB ≈ 1/2, −10 dB = 1/10.\n\n## 2. 원리: 왜 로그 척도인가\n- 귀나 초음파 수신기가 다루는 신호 세기는 수백만 배에 걸친다. 선형 눈금에서는 작은 신호가 모두 0 근처에 몰려 구분이 안 된다. 로그는 **배수를 간격으로** 바꿔 넓은 범위를 한 눈금에 담는다.\n- log₁₀10 = 1이므로 10배마다 1 bel(B). 1 B를 10으로 나눈 단위가 deci-bel이라 공식 앞에 10이 붙는다.\n- 세기는 진폭의 제곱에 비례한다(I ∝ A²). 10·log₁₀(A²) = 20·log₁₀A 이므로 진폭 공식의 계수는 20이다. 같은 6 dB가 세기로는 약 4배, 진폭으로는 약 2배다.\n- 역변환은 로그의 정의 그대로: **I₂/I₁ = 10^(dB/10)**, **A₂/A₁ = 10^(dB/20)**. 상세는 \"로그의 정의와 로그함수 그래프\" 주제, 곱→합 규칙은 \"로그 법칙과 밑 변환\" 주제.\n\n| dB 변화 | 세기 비 I₂/I₁ | 진폭 비 A₂/A₁ | 기억법 |\n|---|---|---|---|\n| +10 | 10 | 약 3.16 | 열 배 |\n| +6 | 약 4 | 약 2 | 진폭 두 배 |\n| +3 | 약 2 | 약 1.41 | 세기 두 배 |\n| 0 | 1 | 1 | 변화 없음 |\n| −3 | 약 0.5 | 약 0.71 | 절반 |\n| −10 | 0.1 | 약 0.316 | 십분의 일 |\n| −20 | 0.01 | 0.1 | 백분의 일 |\n| −60 | 10⁻⁶ | 10⁻³ | 백만분의 일(세기) |\n\n- 3 dB가 \"약 2배\"인 이유: 10·log₁₀2 = 3.0103… 이라 정확히 3이 아니다. 미국 교재·강의는 이것을 \"rule of thumb\" 또는 \"approximately\"로 표현한다.\n\n## 3. 계산 패턴\n~~~text\n[비율 → dB]   dB = 10·log₁₀(I₂/I₁)\n  예) 2 mW → 50 mW : 비 25 → 10·log₁₀25 ≈ 13.98 dB\n[dB → 비율]   I₂/I₁ = 10^(dB/10)\n  예) −9 dB → 10^(−0.9) ≈ 0.126   (암산: −3 −3 −3 → 1/8)\n[암산 분해]   13 dB = 10 + 3     → 10 × 2 = 20배 (정확히 19.95)\n              −16 dB = −10 −3 −3 → 0.1 × 0.5 × 0.5 = 0.025\n[절대 레벨]   기준 I₀를 정하면 dB가 절대량처럼 쓰임\n  공기 중 소리 세기 레벨 L = 10·log₁₀(I/I₀), I₀ = 10⁻¹² W/m²\n~~~\n- **첫 수 판단**: ① 주어진 것이 비율인지 dB인지 ② 세기(power, intensity)인지 진폭(amplitude, voltage, pressure)인지 ③ 증가인지 감소(부호)인지. 이 세 가지를 정하면 공식은 저절로 정해진다.\n\n### 다른 로그 척도와 비교\n| 척도 | 정의 | 10배 변화 | 주의 |\n|---|---|---|---|\n| 데시벨 | 10·log₁₀(I₂/I₁) | 10 dB | 진폭이면 20 |\n| pH | −log₁₀[H⁺] | 1 | 부호 반대: pH가 작을수록 [H⁺]가 큼 |\n| 리히터 규모 | 지진계 진폭의 log₁₀ | 1 | 규모 1 차이 = 진폭 10배 |\n\n## 4. 파이썬으로 검산\n~~~python\nimport math\ndef db_power(r): return 10 * math.log10(r)\ndef db_amp(r): return 20 * math.log10(r)\nfor d in (10, 6, 3, 0, -3, -10, -20):\n    print(f'{d:>4} dB  세기 {10**(d/10):9.4f}배  진폭 {10**(d/20):7.4f}배')\nassert math.isclose(db_power(2), 3.0103, abs_tol=1e-4)\nassert math.isclose(db_amp(2), db_power(4))\nassert math.isclose(10**(-0.9), 0.1259, abs_tol=1e-4)\n~~~\n~~~python\nimport math\n# 신호 경로: dB는 더하고, 비율은 곱한다 (가상의 예시 값)\nstages = {'조직 감쇠': -30, '수신 증폭(gain)': 40}\nnet_db = sum(stages.values())\nratio = math.prod(10 ** (v / 10) for v in stages.values())\nprint('순이득', net_db, 'dB →', round(ratio, 6), '배')\nassert math.isclose(ratio, 10 ** (net_db / 10))\n~~~\n\n## 5. 초음파·의료 맥락\n- **수신 증폭(receiver gain)**: 장비의 gain 조절이 dB 단위라면 같은 규칙으로 읽는다. +6 dB는 진폭(전압) 약 2배, 세기로는 약 4배다.\n- **출력(output power)**: 출력을 최대값 대비 dB로 나타낸다면 −3 dB는 최대의 약 절반 세기, −10 dB는 1/10 세기다.\n- **dynamic range**: 다룰 수 있는 가장 큰 신호와 가장 작은 신호의 비를 dB로 나타낸 값이다. 예시 값 60 dB는 세기 비 10⁶이다.\n- **감쇠(attenuation)**: 조직을 지날수록 잃는 세기를 dB로 더한다. 상세는 \"초음파 감쇠: 지수·로그로 읽기\" 주제.\n- pH(예시 값 7.0과 7.4)는 0.4 차이지만 [H⁺]로는 10^0.4 ≈ 2.5배 차이다. 작은 숫자 차이가 큰 배수 차이라는 점이 dB와 같다.\n\n## 6. 흔한 실수와 함정\n- **진폭에 10을 씀**: 진폭 2배를 3 dB라고 답함. 진폭은 20·log₁₀2 ≈ 6 dB.\n- **dB를 비율처럼 곱하거나, 비율을 dB처럼 더함**: −10 dB를 두 번 겪으면 −20 dB = 1/100이지 1/20이 아니다.\n- **0 dB = 신호 없음**이라는 오해: 0 dB는 비율 1. 절대 레벨이면 \"기준값과 같다\"는 뜻.\n- **log(I₂ − I₁)**: 차이가 아니라 **비**에 로그를 씌운다. 단위가 같은 두 값의 비라서 단위가 사라진다.\n- **ln과 log 혼동**: Desmos와 대부분 미국 교재에서 log는 밑 10, ln은 밑 e. dB에는 log₁₀만 쓴다.\n- **부호 해석**: \"a loss of 9 dB\"는 −9 dB로 넣는다. \"decrease by\"·\"attenuate by\"·\"loss\" 뒤의 수는 이미 양수로 쓰여 있으니 부호를 직접 붙여야 한다.\n\n> 메타인지 포인트: 공식을 외웠다고 안심하지 말고 \"6 dB는 세기로 몇 배, 진폭으로 몇 배?\"를 3초 안에 답할 수 있는지 점검하라. 막히면 3 dB·10 dB 앵커로 분해(6 = 3 + 3)하는 습관이 아직 없는 것이다. 마지막으로 답의 크기가 상식에 맞는지(손실인데 1보다 큰 배수가 나오지 않았는지) 확인한다.",
 "sum": "데시벨은 두 양의 비를 로그로 나타낸 척도로, 세기·출력은 10·log₁₀(I₂/I₁), 진폭은 I ∝ A²이므로 20·log₁₀(A₂/A₁)을 쓴다. 비율의 곱이 dB의 합이 되어 이득과 감쇠를 더하기로 처리하며, 3 dB ≈ 2배·10 dB = 10배 앵커로 암산과 검산을 한다. 역변환은 10^(dB/10)이고, pH·리히터 규모도 10배를 일정 간격으로 바꾸는 같은 원리의 로그 척도다.",
 "terms": [
  {
   "en": "decibel (dB)",
   "ko": "데시벨",
   "d": "두 세기(또는 진폭)의 비를 로그로 나타낸 단위. 1 bel = 10 dB"
  },
  {
   "en": "intensity",
   "ko": "세기",
   "d": "단위 면적당 출력(W/cm² 등). dB 공식에서 10·log₁₀를 쓰는 양"
  },
  {
   "en": "amplitude",
   "ko": "진폭",
   "d": "파동의 최대 변위·압력·전압. 세기는 진폭의 제곱에 비례하여 20·log₁₀를 씀"
  },
  {
   "en": "ratio",
   "ko": "비, 비율",
   "d": "dB는 차이가 아니라 비에 로그를 씌운 값. \"intensity ratio\"로 자주 나옴"
  },
  {
   "en": "gain",
   "ko": "이득, 증폭",
   "d": "신호를 키우는 정도를 dB로 나타냄. 초음파 장비의 receiver gain 조절"
  },
  {
   "en": "attenuation",
   "ko": "감쇠",
   "d": "신호가 약해지는 정도. dB로 표시하면 음수(또는 \"loss of … dB\")"
  },
  {
   "en": "dynamic range",
   "ko": "동적 범위",
   "d": "다룰 수 있는 최대 신호와 최소 신호의 비를 dB로 나타낸 값"
  },
  {
   "en": "logarithmic scale",
   "ko": "로그 척도",
   "d": "10배 변화를 일정 간격으로 표시하는 눈금. dB, pH, Richter scale"
  },
  {
   "en": "rule of thumb",
   "ko": "어림 규칙",
   "d": "\"3 dB is approximately a doubling\"처럼 근사로 쓰는 경험칙"
  },
  {
   "en": "pH",
   "ko": "수소이온 지수",
   "d": "pH = −log₁₀[H⁺]. 1 낮아지면 수소이온 농도는 10배"
  },
  {
   "en": "Richter scale",
   "ko": "리히터 규모",
   "d": "지진계 진폭의 상용로그 척도. 규모 1 차이 = 진폭 10배. 발음 RIK-ter"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "The intensity of a beam increases from 2 mW/cm² to 20 mW/cm². Find the change in decibels.",
   "steps": [
    "① 비율: I₂/I₁ = 20/2 = 10",
    "② dB = 10·log₁₀(10) = 10·1",
    "③ 증가이므로 +10 dB"
   ],
   "ans": "+10 dB",
   "py": "import math\ndb = 10 * math.log10(20 / 2)\nassert math.isclose(db, 10)\nprint('change =', db, 'dB')"
  },
  {
   "lvl": 2,
   "q": "A signal loses 9 dB of intensity. What fraction of the original intensity remains? Round to three decimal places.",
   "steps": [
    "① 손실이므로 −9 dB",
    "② I₂/I₁ = 10^(−9/10) = 10^(−0.9)",
    "③ 계산: ≈ 0.12589",
    "④ 암산 검산: −3 −3 −3 → (1/2)³ = 0.125 ✓"
   ],
   "ans": "약 0.126 (약 1/8)",
   "py": "frac = 10 ** (-9 / 10)\nassert round(frac, 3) == 0.126\nassert abs(frac - 1/8) < 0.002\nprint(round(frac, 3))"
  },
  {
   "lvl": 2,
   "q": "The amplitude of an echo doubles. By how many decibels did it change? Round to the nearest tenth.",
   "steps": [
    "① 진폭이므로 20·log₁₀ 사용",
    "② 20·log₁₀(2) = 20 × 0.30103",
    "③ ≈ 6.02 dB → 6.0 dB",
    "④ 세기로 보면 2² = 4배 = 10·log₁₀4 ≈ 6.02 dB로 일치 ✓"
   ],
   "ans": "약 6.0 dB",
   "py": "import math\ndb = 20 * math.log10(2)\nassert round(db, 1) == 6.0\nassert math.isclose(db, 10 * math.log10(4))\nprint(round(db, 1), 'dB')"
  },
  {
   "lvl": 3,
   "q": "(가상의 예) 초음파 장비에서 receiver gain을 12 dB 올렸다. 수신 신호의 세기와 진폭은 각각 약 몇 배가 되나? 소수 첫째 자리까지.",
   "steps": [
    "① 세기: 10^(12/10) = 10^1.2 ≈ 15.85",
    "② 암산: 12 = 3+3+3+3 → 2⁴ = 16배 ✓",
    "③ 진폭: 10^(12/20) = 10^0.6 ≈ 3.98",
    "④ 진폭² = 세기 확인: 3.98² ≈ 15.85 ✓"
   ],
   "ans": "세기 약 15.8배, 진폭 약 4.0배",
   "py": "import math\nI = 10 ** (12 / 10)\nA = 10 ** (12 / 20)\nassert round(I, 1) == 15.8 and round(A, 1) == 4.0\nassert math.isclose(A ** 2, I)\nprint(round(I, 1), round(A, 1))"
  },
  {
   "lvl": 3,
   "q": "Sound intensity level is L = 10·log₁₀(I/I₀) with I₀ = 10⁻¹² W/m². Find I when L = 85 dB. Write in scientific notation rounded to two significant figures.",
   "steps": [
    "① 85 = 10·log₁₀(I/10⁻¹²)",
    "② log₁₀(I/10⁻¹²) = 8.5",
    "③ I/10⁻¹² = 10^8.5",
    "④ I = 10^(8.5 − 12) = 10^(−3.5) ≈ 3.16 × 10⁻⁴",
    "⑤ 유효숫자 2개: 3.2 × 10⁻⁴ W/m²"
   ],
   "ans": "I ≈ 3.2 × 10⁻⁴ W/m²",
   "py": "import math\nI = 1e-12 * 10 ** 8.5\nassert math.isclose(I, 10 ** -3.5)\nassert math.isclose(10 * math.log10(I / 1e-12), 85)\nprint(f'{I:.1e} W/m^2')"
  }
 ],
 "traps": [
  {
   "wrong": "진폭이 2배가 되었으므로 10·log₁₀2 ≈ 3 dB 증가",
   "why": "진폭에는 20·log₁₀를 써야 한다. 10·log₁₀는 세기(출력)용 공식이다. 세기가 진폭의 제곱이라는 사실을 빠뜨림",
   "fix": "20·log₁₀2 ≈ 6.0 dB. 세기로 바꿔 생각해도 4배 → 10·log₁₀4 ≈ 6.0 dB",
   "py": "import math\nassert round(20 * math.log10(2), 1) == 6.0\nprint('6.0 dB')"
  },
  {
   "wrong": "−10 dB 손실을 두 번 겪었으니 세기는 1/10 + 1/10 → 1/20로 줄었다",
   "why": "dB는 더하고 비율은 곱해야 한다. 비율을 더하거나 1/10을 두 번 \"나누기 2\"처럼 처리함",
   "fix": "−10 + (−10) = −20 dB → 10^(−2) = 1/100. 비율로는 0.1 × 0.1 = 0.01",
   "py": "import math\nassert math.isclose(10 ** (-20 / 10), 0.1 * 0.1)\nprint(10 ** (-20 / 10))"
  },
  {
   "wrong": "측정값이 0 dB이므로 신호가 전혀 없다",
   "why": "dB는 비율의 로그다. 0 dB는 log₁₀(비) = 0, 즉 비율이 1(기준과 같음)이라는 뜻",
   "fix": "0 dB = 기준과 같은 세기(변화 없음). 신호가 없으면 비율이 0이고 log₁₀0은 정의되지 않는다(→ −∞ dB)",
   "py": "import math\nassert 10 * math.log10(1) == 0\nprint('0 dB -> ratio', 10 ** 0)"
  },
  {
   "wrong": "I₁ = 2, I₂ = 52일 때 dB = 10·log₁₀(52 − 2) = 10·log₁₀50 ≈ 17 dB",
   "why": "dB는 두 세기의 차이가 아니라 비(ratio)에 로그를 씌운다",
   "fix": "10·log₁₀(52/2) = 10·log₁₀26 ≈ 14.1 dB",
   "py": "import math\nassert round(10 * math.log10(52 / 2), 1) == 14.1\nprint(round(10 * math.log10(26), 1))"
  }
 ],
 "essay": {
  "q": "데시벨이 비율을 나타내는 로그 척도인 이유와 세기·진폭 공식의 차이를 설명하고, 초음파 신호 경로(감쇠와 증폭)를 dB로 계산하는 방법을 예와 함께 제시하라.",
  "intro": "데시벨은 신호의 절대량이 아니라 기준 대비 비율을 10을 밑으로 하는 로그로 나타낸 척도로, 수백만 배에 걸친 범위를 덧셈이 가능한 작은 수로 바꾼다.",
  "body": [
   "세기·출력의 비는 10·log₁₀(I₂/I₁)로 쓰고, 세기가 진폭의 제곱에 비례하므로 진폭 비는 20·log₁₀(A₂/A₁)로 쓴다. 따라서 진폭 2배는 약 6 dB, 세기 2배는 약 3 dB다.",
   "product rule(log ab = log a + log b) 덕분에 비율의 곱은 dB의 합이 된다. 예시 값으로 조직 감쇠 −30 dB와 receiver gain +40 dB를 거치면 순이득은 +10 dB, 즉 세기 10배다.",
   "역변환은 10^(dB/10)이고, 3 dB ≈ 2배·10 dB = 10배 앵커로 분해하면 −9 dB ≈ 1/8처럼 암산 검산이 된다.",
   "흔한 오류는 진폭에 10을 쓰는 것, 비율을 더하는 것, 0 dB를 신호 없음으로 읽는 것, 차이에 로그를 씌우는 것이다."
  ],
  "concl": "결국 dB 문제는 비율인지·세기인지 진폭인지·부호가 무엇인지를 먼저 정하고, 앵커 값으로 답의 크기를 검산하는 판단 문제다.",
  "kw": [
   "decibel",
   "ratio",
   "10·log",
   "20·log",
   "amplitude",
   "intensity",
   "gain",
   "attenuation"
  ]
 },
 "rel": [
  "el-attenuation",
  "el-log-properties",
  "el-sono-physics-math"
 ],
 "runs": [
  "10 dB  세기   10.0000배  진폭  3.1623배\n   6 dB  세기    3.9811배  진폭  1.9953배\n   3 dB  세기    1.9953배  진폭  1.4125배\n   0 dB  세기    1.0000배  진폭  1.0000배\n  -3 dB  세기    0.5012배  진폭  0.7079배\n -10 dB  세기    0.1000배  진폭  0.3162배\n -20 dB  세기    0.0100배  진폭  0.1000배",
  "순이득 10 dB → 10.0 배"
 ]
},
{
 "id": "el-attenuation",
 "s": "el",
 "area": "지수·로그",
 "title": "초음파 감쇠: 지수·로그로 읽기",
 "kw": [
  "attenuation",
  "attenuation coefficient",
  "half-value layer",
  "exponential decay",
  "round trip",
  "frequency",
  "penetration",
  "TGC"
 ],
 "cues": [
  [
   "감쇠를 dB로 쓰면 깊이에 대해 직선(1차식)인데, 세기로 쓰면 지수함수가 되는 이유는?",
   "1 cm마다 같은 dB를 잃는다는 것은 1 cm마다 세기에 같은 비율을 곱한다는 뜻이다. 같은 비율을 반복해서 곱하면 등비(지수) 감소가 되고, 그 로그(dB)는 일정하게 줄어드는 1차식이 된다. I = I₀·10^(−αfL/10)의 로그를 취하면 −αfL로 선형이다."
  ],
  [
   "연부조직에서 감쇠량(dB)을 구하는 식과 각 기호의 단위는?",
   "감쇠(dB) = α × f × L. α는 감쇠계수(attenuation coefficient)로 연부조직에서 약 0.5 dB/cm/MHz인 근사값, f는 주파수(MHz), L은 음파가 실제로 지난 경로 길이(cm)다. 단위를 곱하면 dB/cm/MHz × MHz × cm = dB로 맞아떨어진다."
  ],
  [
   "반사체 깊이가 주어진 영상 문제에서 L에 무엇을 넣어야 하나? 판단 기준은?",
   "펄스-에코 영상은 송신 펄스가 반사체까지 갔다가 돌아오므로 경로 L = 2 × 깊이(round trip)를 넣는다. 문제가 \"한 방향 투과(one way)\"나 \"두께 몇 cm 통과\"를 말할 때만 깊이(두께)를 그대로 쓴다."
  ],
  [
   "반값층(half-value layer, HVL)은 무엇이고 연부조직에서 어림식은?",
   "세기가 절반이 되는 조직 두께로, 3 dB(정확히 약 3.01 dB) 손실에 해당한다. HVL = 3/(αf)이고 α ≈ 0.5를 넣으면 HVL ≈ 6/f(MHz) cm다. n개 HVL을 지나면 세기는 (1/2)ⁿ이 된다."
  ],
  [
   "주파수를 2배로 올리면 같은 깊이에서 dB 손실과 남는 세기는 어떻게 되나?",
   "이 근사 모델에서 감쇠는 주파수에 비례하므로 dB 손실이 2배가 된다. 남는 세기 비율은 10^(−dB/10)이라 원래 비율의 제곱이 된다(예: 0.1 → 0.01). 그래서 고주파는 분해능이 좋지만 투과(penetration)가 얕다."
  ],
  [
   "TGC(time gain compensation)가 깊이에 비례해 증폭을 늘리는 대수적 근거는?",
   "왕복 감쇠는 αf·2d로 깊이 d의 1차식이다. 깊은 곳의 에코일수록 더 늦게 도착하고 그만큼 dB를 많이 잃었으므로, 도착 시간(=깊이)에 비례하는 dB 이득을 더하면 같은 반사체가 깊이와 관계없이 비슷한 밝기로 보인다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 감쇠(attenuation): 초음파가 조직을 지나면서 세기가 줄어드는 현상. 흡수(absorption), 산란(scattering), 반사(reflection)가 합쳐진 결과다.\n- dB 모델: **감쇠(dB) = α × f × L**\n  - α: 감쇠계수(attenuation coefficient). 연부조직 평균 **약 0.5 dB/cm/MHz**(근사값. 실제 값은 조직마다 다름)\n  - f: 주파수(MHz), L: 실제 지나간 경로 길이(cm)\n- 펄스-에코 영상에서는 **왕복(round trip)**: L = 2 × 반사체 깊이.\n- 같은 현상을 **dB로 보면 직선, 세기로 보면 지수 감쇠(exponential decay)**다. 이 대응을 이해하는 것이 이 주제의 핵심이다.\n\n## 2. 원리: 직선이 지수가 되는 이유\n- \"1 cm마다 1 dB 손실\"은 \"1 cm마다 세기에 10^(−0.1) ≈ 0.794를 곱한다\"와 같은 말이다. 같은 수를 반복해서 곱하면 등비수열 → 지수함수.\n- 세기 식: **I(L) = I₀ · 10^(−αfL/10)**\n- 밑을 e로 바꾸면: I(L) = I₀ · e^(−kL), **k = (ln 10 / 10) · αf ≈ 0.2303 · αf** (단위 1/cm). 밑 변환은 \"로그 법칙과 밑 변환\" 주제.\n- 양변에 10·log₁₀(I/I₀)를 취하면 **−αfL**: 경로 길이에 대한 1차식(기울기 −αf). 세미로그(semi-log) 그래프에서 직선이 되는 이유이고, \"데이터 모델링: 모델 선택과 회귀\" 주제의 로그 변환 직선화와 같은 원리다.\n- 지수 성장·감쇠 일반론(A = A₀e^(kt), 반감기)은 \"지수 성장·감쇠 모델과 반감기\" 주제. 감쇠의 반값층은 그 반감기의 공간판이다.\n\n| 주파수 f (MHz) | 1 cm당 손실 (dB) | 반값층 HVL (cm) | 깊이 5 cm 왕복 손실 (dB) |\n|---|---|---|---|\n| 2 | 1.0 | 약 3.0 | 10 |\n| 3.5 | 1.75 | 약 1.7 | 17.5 |\n| 5 | 2.5 | 약 1.2 | 25 |\n| 7.5 | 3.75 | 약 0.8 | 37.5 |\n| 10 | 5.0 | 약 0.6 | 50 |\n(α = 0.5 dB/cm/MHz 근사로 계산한 예시 표)\n\n## 3. 반값층(half-value layer)\n- 세기가 **절반**이 되는 두께. 절반 = 10·log₁₀2 ≈ 3.01 dB 손실이므로 **HVL = 3/(αf)**, 연부조직 근사 **HVL ≈ 6/f(MHz) cm**.\n- n개 HVL을 지나면 세기 = (1/2)ⁿ. 2개면 1/4이지 0이 아니다.\n- 주파수가 높을수록 HVL이 얇아져 깊이 들어가지 못한다(penetration 감소). 대신 고주파는 분해능(resolution)이 좋다. 그래서 얕은 구조는 고주파, 깊은 구조는 저주파 탐촉자(transducer)를 고르는 trade-off가 생긴다. 분해능 계산은 \"초음파 물리 공식의 대수\" 주제.\n\n## 4. 풀이 절차\n~~~text\n① 한 방향인가, 왕복인가?  반사체 깊이 d → L = 2d\n② dB 손실 = α · f · L     (α ≈ 0.5 dB/cm/MHz, 근사임을 명시)\n③ 남는 세기 비 = 10^(−dB/10)\n④ 검산: 3 dB ≈ 1/2, 10 dB = 1/10 앵커로 크기 확인\n⑤ 역문제(최대 깊이·최대 주파수): dB 예산 ≥ α·f·2d 부등식으로 풀기\n예) 4 MHz, 깊이 3 cm → L = 6 cm → 0.5·4·6 = 12 dB → 10^(−1.2) ≈ 0.063 (약 6.3%)\n~~~\n\n## 5. 파이썬으로 검산\n~~~python\nimport math\nalpha = 0.5  # dB/cm/MHz, 연부조직 근사값\nprint(' f(MHz)  dB/cm   HVL(cm)')\nfor f in (2, 3.5, 5, 7.5, 10):\n    hvl = 10 * math.log10(2) / (alpha * f)\n    print(f'{f:6}  {alpha*f:5.2f}  {hvl:7.2f}')\n    # HVL만큼 지나면 세기가 정확히 절반\n    assert math.isclose(10 ** (-alpha * f * hvl / 10), 0.5)\n~~~\n~~~python\nimport math\n# dB 모델과 e 지수 모델이 같은 값을 주는지 확인 (2 MHz, 5 cm 한 방향)\nalpha, f, L = 0.5, 2, 5\nby_db = 10 ** (-alpha * f * L / 10)\nk = math.log(10) / 10 * alpha * f\nby_exp = math.exp(-k * L)\nprint('k =', round(k, 4), '/cm  남는 세기:', round(by_db, 4), round(by_exp, 4))\nassert math.isclose(by_db, by_exp)\n# TGC: 같은 반사체를 깊이마다 같은 밝기로 만들 보상 dB (5 MHz 예시)\nfor d in (1, 2, 4, 8):\n    print(f'depth {d} cm -> 보상 {alpha*5*2*d:.0f} dB')\n~~~\n\n## 6. 흔한 실수와 함정\n- **왕복을 빠뜨림**: 깊이 4 cm 반사체인데 L = 4를 넣음. 영상(펄스-에코)은 L = 8.\n- **퍼센트 손실을 더함**: 1 cm마다 약 20.6%를 잃는다고 5 cm에 103%를 잃는다고 계산. 비율은 곱한다: 0.794⁵ ≈ 0.316.\n- **HVL을 뺄셈으로 생각**: \"절반 + 절반 = 전부 사라짐\"이 아니라 1/2 × 1/2 = 1/4.\n- **주파수가 오르면 감쇠가 준다고 착각**: 이 모델에서 감쇠는 f에 비례한다. 주파수 2배 → dB 2배 → 남는 비율은 제곱.\n- **α를 정확한 상수로 취급**: 0.5 dB/cm/MHz는 연부조직 평균의 근사다. 답에 \"approximately\"를 붙이고, 문제에서 다른 α를 주면 그 값을 쓴다.\n- **dB와 세기를 섞어 씀**: \"12 dB 남았다\"처럼 손실 dB를 남은 양처럼 읽음. 손실 dB → 10^(−dB/10)로 바꿔야 남는 비율이다.\n\n## 7. 초음파 맥락에서 읽는 법\n### dB 예산으로 주파수 고르기 (가상의 예)\n~~~text\n조건: 왕복 손실이 B dB 이하일 때 에코를 쓸 수 있다고 가정\n  0.5 · f · 2d ≤ B   →   f · d ≤ B   (α = 0.5일 때)\nB = 60 dB 예시:\n  d = 15 cm가 필요 → f ≤ 4 MHz\n  d = 4 cm면 충분 → f ≤ 15 MHz까지 가능 → 분해능을 위해 높은 주파수 선택\n해석: f와 d는 반비례(inverse variation) 관계 → \"반비례·역제곱 모델\" 주제와 같은 꼴\n~~~\n- 부등식을 풀 때 f, d가 양수라는 조건이 있어 부등호 방향이 바뀌지 않는다. 음수로 나누는 상황이 아닌지 늘 확인하는 습관은 \"일차·복합·절댓값 방정식과 부등식\" 주제와 연결된다.\n- 깊은 장기를 볼 때 저주파를 고르는 이유, 영상 아래쪽이 어두워지면 TGC를 올리는 이유가 모두 αf·2d라는 1차식 하나로 설명된다.\n- 시험·실습 문제는 대개 \"주파수·깊이·α → dB → 비율\" 또는 \"dB 예산 → 최대 깊이\"의 두 방향이다.\n\n> 메타인지 포인트: \"감쇠는 지수\"와 \"감쇠는 dB로 직선\"이 같은 말이라는 것을 설명할 수 있는지 점검하라. 숫자 문제를 풀고 나서 ① 왕복을 넣었는지 ② 남는 비율이 0과 1 사이인지 ③ 주파수를 올렸을 때 손실이 커지는 방향인지 세 가지를 확인하는 습관이 있으면 이 주제는 안다고 할 수 있다.",
 "sum": "감쇠는 dB로 쓰면 α·f·L의 1차식이고, 세기로 쓰면 I₀·10^(−αfL/10) = I₀e^(−kL)의 지수 감쇠다. 연부조직 감쇠계수는 약 0.5 dB/cm/MHz(근사)이며 펄스-에코에서는 왕복 경로 L = 2d를 쓴다. 반값층 HVL ≈ 3/(αf) ≈ 6/f cm로, 고주파일수록 얇아져 투과가 줄고 TGC는 깊이에 비례한 dB 보상이다.",
 "terms": [
  {
   "en": "attenuation",
   "ko": "감쇠",
   "d": "초음파 세기가 조직을 지나며 줄어드는 것. 흡수·산란·반사의 합"
  },
  {
   "en": "attenuation coefficient",
   "ko": "감쇠계수",
   "d": "단위 길이·단위 주파수당 dB 손실. 연부조직 약 0.5 dB/cm/MHz(근사)"
  },
  {
   "en": "half-value layer (HVL)",
   "ko": "반값층",
   "d": "세기가 절반이 되는 두께(3 dB 손실). half-value layer thickness라고도 함"
  },
  {
   "en": "exponential decay",
   "ko": "지수 감쇠",
   "d": "같은 비율로 반복 감소. I = I₀e^(−kL)"
  },
  {
   "en": "round trip",
   "ko": "왕복",
   "d": "펄스가 반사체까지 갔다 돌아오는 경로. 경로 길이 = 2 × depth"
  },
  {
   "en": "penetration",
   "ko": "투과 깊이",
   "d": "초음파가 의미 있는 에코를 얻을 수 있는 깊이. 고주파일수록 얕음"
  },
  {
   "en": "frequency",
   "ko": "주파수",
   "d": "MHz 단위. 감쇠는 주파수에 비례(근사 모델)"
  },
  {
   "en": "absorption",
   "ko": "흡수",
   "d": "음파 에너지가 열로 바뀌는 감쇠 성분"
  },
  {
   "en": "scattering",
   "ko": "산란",
   "d": "작은 구조에 부딪혀 여러 방향으로 흩어지는 감쇠 성분"
  },
  {
   "en": "time gain compensation (TGC)",
   "ko": "시간 이득 보상",
   "d": "늦게 돌아오는(깊은) 에코일수록 더 증폭해 감쇠를 보상하는 조절"
  },
  {
   "en": "semi-log graph",
   "ko": "세미로그 그래프",
   "d": "한 축만 로그 눈금. 지수 감쇠가 직선으로 보임"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A 5 MHz beam travels 4 cm (one way) through soft tissue. Using 0.5 dB/cm/MHz, find the attenuation in dB and the fraction of intensity remaining.",
   "steps": [
    "① 한 방향이므로 L = 4 cm",
    "② dB = 0.5 × 5 × 4 = 10 dB",
    "③ 남는 비율 = 10^(−10/10) = 0.1"
   ],
   "ans": "10 dB, 세기의 0.1(10%)",
   "py": "db = 0.5 * 5 * 4\nfrac = 10 ** (-db / 10)\nassert db == 10 and abs(frac - 0.1) < 1e-12\nprint(db, 'dB', frac)"
  },
  {
   "lvl": 2,
   "q": "A reflector is 3 cm deep. A 4 MHz transducer is used (0.5 dB/cm/MHz). Find the round-trip attenuation and the percent of intensity that returns. Round to the nearest tenth of a percent.",
   "steps": [
    "① 왕복: L = 2 × 3 = 6 cm",
    "② dB = 0.5 × 4 × 6 = 12 dB",
    "③ 비율 = 10^(−1.2) ≈ 0.0631",
    "④ 백분율 ≈ 6.3%",
    "⑤ 앵커 검산: 12 dB ≈ 1/16 ≈ 6.25% ✓"
   ],
   "ans": "12 dB, 약 6.3%",
   "py": "db = 0.5 * 4 * (2 * 3)\npct = 100 * 10 ** (-db / 10)\nassert db == 12 and round(pct, 1) == 6.3\nprint(db, 'dB', round(pct, 1), '%')"
  },
  {
   "lvl": 2,
   "q": "Find the half-value layer in soft tissue for a 3 MHz beam (α = 0.5 dB/cm/MHz). Round to the nearest tenth of a cm. What fraction of intensity remains after 3 half-value layers?",
   "steps": [
    "① 절반 = 10·log₁₀2 ≈ 3.01 dB 손실",
    "② HVL = 3.01 / (0.5 × 3) ≈ 2.007 cm → 2.0 cm",
    "③ 어림식 6/f = 6/3 = 2 cm ✓",
    "④ 3 HVL 후: (1/2)³ = 1/8"
   ],
   "ans": "HVL ≈ 2.0 cm, 3 HVL 후 1/8",
   "py": "import math\nhvl = 10 * math.log10(2) / (0.5 * 3)\nassert round(hvl, 1) == 2.0\nremain = 10 ** (-0.5 * 3 * 3 * hvl / 10)\nassert math.isclose(remain, 1 / 8)\nprint(round(hvl, 1), 'cm', remain)"
  },
  {
   "lvl": 3,
   "q": "(가상의 예) 어떤 장비가 왕복 감쇠 60 dB까지 의미 있는 에코를 표시한다고 하자. 7.5 MHz 탐촉자(α = 0.5 dB/cm/MHz)로 볼 수 있는 최대 깊이는? 같은 조건에서 3 MHz라면?",
   "steps": [
    "① 조건: 0.5 · f · 2d ≤ 60 → f·d ≤ 60",
    "② 7.5 MHz: d ≤ 60/7.5 = 8 cm",
    "③ 3 MHz: d ≤ 60/3 = 20 cm",
    "④ 해석: 주파수와 최대 깊이는 반비례(inverse variation)"
   ],
   "ans": "7.5 MHz: 최대 8 cm, 3 MHz: 최대 20 cm",
   "py": "def max_depth(f, budget=60, alpha=0.5):\n    return budget / (alpha * f * 2)\nassert max_depth(7.5) == 8 and max_depth(3) == 20\nassert max_depth(7.5) * 7.5 == max_depth(3) * 3\nprint(max_depth(7.5), max_depth(3))"
  },
  {
   "lvl": 3,
   "q": "At 2 MHz in soft tissue (α = 0.5 dB/cm/MHz), write intensity as I = I₀e^(−kL). Find k to four decimal places, then find the fraction remaining after 5 cm (one way) to three decimal places.",
   "steps": [
    "① 1 cm당 dB = 0.5 × 2 = 1 dB",
    "② 10^(−L/10) = e^(−kL) → k = ln10/10",
    "③ k ≈ 0.2303 /cm",
    "④ e^(−0.2303 × 5) = e^(−1.1513) ≈ 0.316",
    "⑤ 검산: 5 dB 손실 → 10^(−0.5) ≈ 0.316 ✓"
   ],
   "ans": "k ≈ 0.2303 /cm, 약 0.316",
   "py": "import math\nk = math.log(10) / 10 * 0.5 * 2\nfrac = math.exp(-k * 5)\nassert round(k, 4) == 0.2303 and round(frac, 3) == 0.316\nassert math.isclose(frac, 10 ** (-0.5))\nprint(round(k, 4), round(frac, 3))"
  }
 ],
 "traps": [
  {
   "wrong": "깊이 4 cm 반사체, 5 MHz: 감쇠 = 0.5 × 5 × 4 = 10 dB",
   "why": "펄스-에코 영상은 왕복 경로다. 깊이를 경로 길이로 그대로 넣음",
   "fix": "L = 2 × 4 = 8 cm → 0.5 × 5 × 8 = 20 dB, 남는 세기 1/100",
   "py": "assert 0.5 * 5 * (2 * 4) == 20\nprint(10 ** (-20 / 10))"
  },
  {
   "wrong": "2 MHz에서 1 cm마다 약 20.6%를 잃으므로 5 cm 뒤에는 103%를 잃어 신호가 없다",
   "why": "퍼센트 손실은 더하는 것이 아니라 남는 비율을 곱한다(등비). 100%를 넘는 손실은 불가능",
   "fix": "1 cm당 남는 비율 10^(−0.1) ≈ 0.794 → 0.794⁵ ≈ 0.316, 즉 약 68.4% 손실(5 dB)",
   "py": "r = 10 ** (-0.1)\nassert round(1 - r, 3) == 0.206\nassert round(r ** 5, 3) == 0.316\nprint(round(r ** 5, 3))"
  },
  {
   "wrong": "반값층 2개를 지나면 절반 + 절반이 사라져 세기가 0이 된다",
   "why": "각 반값층은 그 시점의 세기를 절반으로 만든다. 처음 세기의 절반을 두 번 빼는 것이 아님",
   "fix": "(1/2) × (1/2) = 1/4 남음. 6 dB 손실",
   "py": "import math\nassert math.isclose(10 ** (-2 * 10 * math.log10(2) / 10), 0.25)\nprint(0.25)"
  },
  {
   "wrong": "주파수를 5 MHz에서 10 MHz로 올리면 파장이 짧아져 감쇠가 절반이 된다",
   "why": "근사 모델에서 감쇠(dB)는 주파수에 비례한다. 주파수를 올리면 감쇠가 커진다",
   "fix": "같은 경로에서 dB 손실은 2배, 남는 세기 비율은 원래 값의 제곱(예: 0.1 → 0.01)",
   "py": "import math\na5 = 0.5 * 5 * 4\na10 = 0.5 * 10 * 4\nassert a10 == 2 * a5\nassert math.isclose(10 ** (-a10 / 10), (10 ** (-a5 / 10)) ** 2)\nprint(a5, a10)"
  }
 ],
 "essay": {
  "q": "초음파 감쇠를 dB 모델과 지수 모델로 각각 표현하고 두 모델이 같은 이유를 설명하라. 왕복 경로, 반값층, 주파수 선택(투과와 분해능), TGC를 이 식으로 해석하라.",
  "intro": "초음파 감쇠는 경로 길이에 따라 세기가 일정한 비율로 줄어드는 현상이므로, dB로는 1차식, 세기로는 지수함수로 표현되는 같은 모델이다.",
  "body": [
   "dB 모델은 감쇠 = α·f·L이며 연부조직 α는 약 0.5 dB/cm/MHz인 근사값이다. 세기로 바꾸면 I = I₀·10^(−αfL/10) = I₀e^(−kL), k = (ln10/10)·αf이고, 로그를 취하면 다시 −αfL의 직선이 된다.",
   "펄스-에코 영상에서는 경로가 round trip이므로 L = 2d를 넣는다. 예를 들어 4 MHz, 깊이 3 cm면 12 dB 손실, 남는 세기는 약 6.3%다.",
   "반값층은 3 dB 손실 두께로 HVL ≈ 3/(αf) ≈ 6/f cm이며, n개 HVL 뒤에는 (1/2)ⁿ이 남는다. 주파수가 높으면 HVL이 얇아져 penetration은 줄지만 분해능은 좋아지는 trade-off가 생긴다.",
   "TGC는 깊이에 비례해 커지는 왕복 dB 손실 αf·2d를 시간(=깊이)에 비례하는 이득으로 보상하는 조절로 해석된다."
  ],
  "concl": "감쇠 문제는 경로(한 방향·왕복)를 먼저 정하고 dB와 비율을 오가며 앵커 값으로 검산하면, 장비 조작의 이유까지 한 식으로 설명할 수 있다.",
  "kw": [
   "attenuation coefficient",
   "exponential",
   "round trip",
   "half-value layer",
   "frequency",
   "penetration",
   "TGC",
   "dB"
  ]
 },
 "rel": [
  "el-decibels",
  "el-growth-decay",
  "el-sono-physics-math"
 ],
 "runs": [
  "f(MHz)  dB/cm   HVL(cm)\n     2   1.00     3.01\n   3.5   1.75     1.72\n     5   2.50     1.20\n   7.5   3.75     0.80\n    10   5.00     0.60",
  "k = 0.2303 /cm  남는 세기: 0.3162 0.3162\ndepth 1 cm -> 보상 5 dB\ndepth 2 cm -> 보상 10 dB\ndepth 4 cm -> 보상 20 dB\ndepth 8 cm -> 보상 40 dB"
 ]
},
{
 "id": "el-linear-systems",
 "s": "el",
 "area": "연립·행렬",
 "title": "연립일차방정식: 대입·소거·해의 종류",
 "kw": [
  "system of linear equations",
  "substitution",
  "elimination",
  "consistent",
  "inconsistent",
  "dependent",
  "ordered pair",
  "ordered triple"
 ],
 "cues": [
  [
   "연립방정식 y = 2x − 1, 3x + 4y = 18과 4x + 3y = 10, 6x − 5y = −42 중 대입법(substitution)과 소거법(elimination)은 각각 어디에 먼저 쓰나?",
   "첫 번째는 y가 이미 고립되어 있어 대입법이 바로 통한다. 두 번째는 고립된 변수가 없고 계수가 정수라, 대입하면 분수가 생기므로 계수를 맞춰 더하는 소거법이 유리하다. 판단 기준은 \"이미 고립된 변수가 있는가, 분수를 피할 수 있는가\"다."
  ],
  [
   "소거법에서 두 방정식을 더하거나 빼도 해집합이 바뀌지 않는 이유는?",
   "두 식이 모두 참인 (x, y)라면 그 두 식의 선형결합(상수배를 더한 것)도 참이다. 반대로 원래 식 하나와 결합식이 있으면 다시 빼서 원래 식을 되살릴 수 있으므로(가역), 새 연립방정식과 원래 연립방정식의 해집합이 같다. 0을 곱하면 되돌릴 수 없어 정보가 사라진다."
  ],
  [
   "풀이 중 0 = 0이 나올 때와 0 = 5가 나올 때 각각 결론과 영어 용어는?",
   "0 = 0은 한 식이 다른 식의 배수라 두 직선이 일치하므로 해가 무수히 많다(consistent, dependent). 0 = 5 같은 거짓 문장은 두 직선이 평행해 공통점이 없으므로 해가 없다(inconsistent, ∅). 어느 쪽도 \"x = 0\"이라는 뜻이 아니다."
  ],
  [
   "2원 연립일차방정식의 세 가지 해 유형을 그래프로 설명하라.",
   "두 직선이 한 점에서 만나면 해가 하나(consistent, independent), 기울기가 같고 절편이 다르면 평행이라 해가 없음(inconsistent), 같은 직선이면 모든 점이 해라 무수히 많음(dependent)이다. 기울기와 절편을 비교하면 풀지 않고도 유형을 판정할 수 있다."
  ],
  [
   "3원 연립방정식을 소거법으로 풀 때의 전략과 흔한 실수는?",
   "같은 변수 하나를 정해 두 쌍의 식에서 각각 소거해 2원 연립방정식을 만들고, 풀어서 두 변수를 얻은 뒤 원래 식에 넣어 세 번째 변수를 구한다. 흔한 실수는 두 쌍에서 서로 다른 변수를 소거해 미지수가 줄지 않는 것이다. 답은 ordered triple (x, y, z)로 쓴다."
  ],
  [
   "해가 무수히 많을 때 미국 교재는 답을 어떻게 쓰나?",
   "집합-조건 표기로 {(x, y) | x − 2y = 3}처럼 쓰거나, 한 변수를 매개변수로 두어 (x, (x − 3)/2) 또는 (2t + 3, t)처럼 쓴다. \"infinitely many solutions\"라고만 쓰면 감점될 수 있으니 해의 형태까지 적는다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 연립일차방정식(system of linear equations): 여러 일차방정식을 **동시에** 만족하는 값을 찾는 문제. 해는 순서쌍(ordered pair) (x, y), 3원이면 순서쌍 세 개짜리(ordered triple) (x, y, z).\n- 풀이 방법: 대입법(substitution), 소거법(elimination, addition method), 그래프(graphing), 행렬(matrix, 다음 주제들).\n- 결과는 반드시 셋 중 하나: **해 하나 / 해 없음 / 해 무수히 많음**. 일차식이라 \"해가 두 개\"는 불가능하다.\n\n## 2. 해의 종류: 그래프와 대수 신호\n| 결과 | 2원(직선 두 개) | 3원(평면 세 개) | 풀이 중 신호 | 용어 |\n|---|---|---|---|---|\n| 해 하나 | 한 점에서 교차 | 한 점에서 만남 | x = 값, y = 값 | consistent, independent |\n| 해 없음 | 평행(기울기 같고 절편 다름) | 공통점 없음 | 0 = 5 같은 거짓 문장 | inconsistent |\n| 무수히 많음 | 같은 직선 | 직선 또는 평면을 공유 | 0 = 0 | consistent, dependent |\n\n- 2원은 풀지 않고도 판정 가능: a₁x + b₁y = c₁, a₂x + b₂y = c₂에서\n  - a₁/a₂ ≠ b₁/b₂ → 해 하나\n  - a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → 해 없음\n  - a₁/a₂ = b₁/b₂ = c₁/c₂ → 무수히 많음\n- 이 판정은 행렬식(determinant) a₁b₂ − a₂b₁ ≠ 0 여부와 같다. 상세는 \"역행렬·행렬식·크래머 공식\" 주제.\n\n## 3. 방법 선택(첫 수 판단)\n| 상황 | 첫 수 | 이유 |\n|---|---|---|\n| 한 변수가 이미 고립(y = 2x − 1) | substitution | 바로 대입, 계산 최소 |\n| 계수 1인 변수가 있음 | 그 변수를 고립해 substitution | 분수가 안 생김 |\n| 고립 안 됨, 정수 계수 | elimination | 최소공배수로 계수 맞추기, 분수 회피 |\n| 분수·소수 계수 | 먼저 LCD·10의 거듭제곱 곱해 정수화 | 실수 감소 |\n| 3원 이상, 여러 문제 | 첨가행렬 + 가우스 소거 | 절차가 기계적. \"첨가행렬과 가우스(-조르당) 소거\" 주제 |\n| 근사·확인 | Desmos 그래프 교점 | 답 검산용 |\n\n## 4. 원리: 소거가 정당한 이유\n- 두 식이 참인 (x, y)에서는 k₁·(식1) + k₂·(식2)도 참이다(선형결합). 그래서 결합식은 원래 해를 잃지 않는다.\n- 원래 식 하나를 남기고 다른 식을 결합식으로 **바꾸면**, 결합식에서 다시 빼서 원래 식을 되살릴 수 있다(가역). 그래서 새 해가 끼어들지도 않는다 → 해집합 동일.\n- 0을 곱하면 되돌릴 수 없다. 행 연산에서 \"0이 아닌 수로만 곱한다\"는 규칙이 여기서 나온다.\n\n## 5. 풀이 절차\n~~~text\n[소거법, 2원]\n  4x + 3y = 10      ×5 → 20x + 15y = 50\n  6x − 5y = −42     ×3 → 18x − 15y = −126\n  더하기: 38x = −76 → x = −2\n  대입: 4(−2) + 3y = 10 → y = 6      답 (−2, 6)\n  검산: 6(−2) − 5(6) = −42 ✓\n\n[3원 전략]\n  ① 소거할 변수 하나 정하기(예: z)\n  ② (식1, 식2)에서 z 소거 → 식A\n  ③ (식1, 식3) 또는 (식2, 식3)에서 같은 z 소거 → 식B\n  ④ 식A, 식B로 2원 풀기 → x, y\n  ⑤ 원래 식에 넣어 z → 세 식 모두 검산\n~~~\n\n## 6. 파이썬으로 검산\n~~~python\nfrom fractions import Fraction as F\ndef solve2(a1, b1, c1, a2, b2, c2):\n    D = a1 * b2 - a2 * b1\n    if D != 0:\n        return ('one', (F(c1 * b2 - c2 * b1, D), F(a1 * c2 - a2 * c1, D)))\n    # D = 0: 비례 관계 확인 (교차곱이 모두 0이면 같은 직선)\n    if a1 * c2 - a2 * c1 == 0 and b1 * c2 - b2 * c1 == 0:\n        return ('infinite', None)\n    return ('none', None)\nfor sys_ in [(4, 3, 10, 6, -5, -42), (2, -4, 6, -1, 2, -3), (2, -4, 6, -1, 2, 5)]:\n    kind, sol = solve2(*sys_)\n    print(sys_, '->', kind, tuple(str(v) for v in sol) if sol else '')\nassert solve2(4, 3, 10, 6, -5, -42) == ('one', (-2, 6))\nassert solve2(2, -4, 6, -1, 2, -3)[0] == 'infinite'\nassert solve2(2, -4, 6, -1, 2, 5)[0] == 'none'\n~~~\n\n## 7. 흔한 실수와 함정\n- **빼기의 분배 누락**: (식1) − (식2)에서 둘째 식의 모든 항 부호를 바꾸지 않음. 안전책: 빼지 말고 −1을 곱한 뒤 **더한다**.\n- **0 = 0을 \"x = 0\" 또는 \"해 없음\"으로 읽음**: 0 = 0은 무수히 많은 해, 0 = 5가 해 없음.\n- **한 변수만 구하고 멈춤**: 답은 순서쌍. \"x = 2\"만 쓰면 미완성.\n- **3원에서 서로 다른 변수를 소거**: 두 결합식에서 같은 변수를 없애야 2원 문제가 된다.\n- **검산을 한 식에만**: 대입한 식은 당연히 맞는다. **다른 식**에 넣어 확인해야 의미가 있다.\n- **응용문제에서 단위 불일치**: 분과 시간을 섞으면 식은 풀려도 답이 틀린다. 식을 세우기 전에 단위를 하나로.\n\n## 8. 분수·소수 계수와 영어 문장 번역\n- 분수 계수는 각 식에 LCD를 곱해 정수로 만든 뒤 푼다. 예: x/2 + y/3 = 4 → ×6 → 3x + 2y = 24. 소수 계수 0.2x + 0.05y = 1.3은 ×100 → 20x + 5y = 130.\n- 한 식 전체에 곱해야 한다. 우변이나 한 항에만 곱하면 다른 방정식이 된다.\n\n| 영어 표현 | 식 | 주의 |\n|---|---|---|\n| The total is 30 | a + b = 30 | 개수의 합 |\n| twice as many A as B | A = 2B | 순서 바꾸기 쉬움 |\n| A is 5 more than B | A = B + 5 | A − 5 = B와 같음 |\n| A exceeds B by 5 | A − B = 5 | exceed = 초과 |\n| 20% solution | 0.20 × 양 | 농도 × 양 = 용질 |\n\n- \"twice as many A as B\"를 2A = B로 쓰는 실수가 흔하다. B = 1을 넣어 \"A가 2인가?\"로 확인한다.\n\n## 9. 응용 맛보기 (가상의 예)\n- 영상검사실 하루 일정: 복부 검사 45분, 산과 검사 30분(예시 값), 총 30건, 총 19.5시간이면 a + b = 30, 45a + 30b = 1170(분). 시간을 분으로 통일하는 것이 첫 수다. 혼합·투자·곡선 맞추기 등 더 많은 모델은 \"연립방정식 응용 모델\" 주제.\n\n> 메타인지 포인트: 풀기 전에 \"이 연립방정식은 해가 몇 개일까?\"를 계수 비로 먼저 예측해 보고, 풀이 결과와 맞는지 비교하라. 예측과 결과가 어긋나면 계산 실수를 찾을 단서가 된다. 그리고 검산은 대입하지 않은 식으로 한다는 원칙을 지키는지 스스로 점검하라.",
 "sum": "연립일차방정식의 해는 해 하나(consistent, independent)·해 없음(inconsistent)·무수히 많음(dependent) 중 하나이며, 풀이 중 0 = 5는 해 없음, 0 = 0은 무수한 해를 뜻한다. 고립된 변수가 있으면 substitution, 정수 계수면 elimination을 먼저 고르고, 소거는 가역적인 선형결합이라 해집합을 보존한다. 3원은 같은 변수를 두 번 소거해 2원으로 줄이고, 답은 순서쌍으로 쓰며 대입하지 않은 식으로 검산한다.",
 "terms": [
  {
   "en": "system of linear equations",
   "ko": "연립일차방정식",
   "d": "둘 이상의 일차방정식을 동시에 만족하는 해를 찾는 문제"
  },
  {
   "en": "substitution method",
   "ko": "대입법",
   "d": "한 식을 한 변수에 대해 풀어 다른 식에 넣는 방법"
  },
  {
   "en": "elimination method",
   "ko": "소거법(가감법)",
   "d": "계수를 맞춰 더하거나 빼서 변수를 없애는 방법. addition method라고도 함"
  },
  {
   "en": "ordered pair",
   "ko": "순서쌍",
   "d": "(x, y) 형태의 해. 답은 반드시 순서쌍으로 씀"
  },
  {
   "en": "ordered triple",
   "ko": "세 수의 순서쌍",
   "d": "3원 연립방정식의 해 (x, y, z)"
  },
  {
   "en": "consistent",
   "ko": "해가 있는",
   "d": "해가 하나 이상 있는 연립방정식"
  },
  {
   "en": "inconsistent",
   "ko": "해가 없는(모순)",
   "d": "공통 해가 없는 연립방정식. 답은 no solution 또는 ∅"
  },
  {
   "en": "dependent",
   "ko": "종속(무수한 해)",
   "d": "한 식이 다른 식들의 결합이라 해가 무수히 많음"
  },
  {
   "en": "independent",
   "ko": "독립",
   "d": "각 식이 새 정보를 줌. 2원에서는 해가 정확히 하나"
  },
  {
   "en": "linear combination",
   "ko": "선형결합",
   "d": "식에 상수를 곱해 더한 것. 소거법의 원리"
  },
  {
   "en": "back-substitution",
   "ko": "역대입",
   "d": "구한 값을 앞 식에 넣어 나머지 변수를 구하는 과정"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Solve by substitution: y = 2x − 1 and 3x + y = 9.",
   "steps": [
    "① 대입: 3x + (2x − 1) = 9",
    "② 5x − 1 = 9 → x = 2",
    "③ y = 2(2) − 1 = 3",
    "④ 검산(둘째 식): 3(2) + 3 = 9 ✓"
   ],
   "ans": "(2, 3)",
   "py": "x = 2\ny = 2 * x - 1\nassert 3 * x + y == 9\nprint((x, y))"
  },
  {
   "lvl": 2,
   "q": "Solve by elimination: 4x + 3y = 10 and 6x − 5y = −42.",
   "steps": [
    "① 첫 식 ×5: 20x + 15y = 50",
    "② 둘째 식 ×3: 18x − 15y = −126",
    "③ 더하기: 38x = −76 → x = −2",
    "④ 4(−2) + 3y = 10 → y = 6",
    "⑤ 검산: 6(−2) − 5(6) = −42 ✓"
   ],
   "ans": "(−2, 6)",
   "py": "x, y = -2, 6\nassert 4 * x + 3 * y == 10\nassert 6 * x - 5 * y == -42\nprint((x, y))"
  },
  {
   "lvl": 2,
   "q": "Determine whether each system is consistent or inconsistent, and dependent or independent. Give the solution set. (a) 2x − 4y = 6, −x + 2y = −3  (b) 2x − 4y = 6, −x + 2y = 5",
   "steps": [
    "① (a) 둘째 식 ×2 후 더하기: 0 = 0",
    "② (a) 같은 직선 → consistent, dependent, 해 {(x, y) | x − 2y = 3}",
    "③ (b) 둘째 식 ×2 후 더하기: 0 = 16",
    "④ (b) 거짓 → inconsistent, 해 ∅"
   ],
   "ans": "(a) 무수히 많은 해 {(x, y) | x − 2y = 3}, (b) 해 없음 ∅",
   "py": "# (a) 매개변수 해 (2t + 3, t)가 두 식 모두 만족\nfor t in range(-5, 6):\n    x, y = 2 * t + 3, t\n    assert 2 * x - 4 * y == 6 and -x + 2 * y == -3\n# (b) 첫 식 ×1 + 둘째 식 ×2 → 0x + 0y = 6 + 10 → 0 = 16 (거짓)\nassert (2 + 2 * (-1), -4 + 2 * 2, 6 + 2 * 5) == (0, 0, 16)\nprint('a: infinite, b: none')"
  },
  {
   "lvl": 3,
   "q": "Solve the system: x + y + z = 6, 2x − y + z = 3, x + 2y − z = 2.",
   "steps": [
    "① z 소거: (식1)+(식3) → 2x + 3y = 8 …A",
    "② z 소거: (식2)+(식3) → 3x + y = 5 …B",
    "③ B에서 y = 5 − 3x, A에 대입: 2x + 15 − 9x = 8 → x = 1",
    "④ y = 5 − 3 = 2",
    "⑤ 식1: 1 + 2 + z = 6 → z = 3",
    "⑥ 세 식 모두 검산 ✓"
   ],
   "ans": "(1, 2, 3)",
   "py": "x, y, z = 1, 2, 3\nassert x + y + z == 6\nassert 2 * x - y + z == 3\nassert x + 2 * y - z == 2\nprint((x, y, z))"
  },
  {
   "lvl": 3,
   "q": "(가상의 예) An imaging center scheduled 30 exams in one day. Each abdominal exam takes 45 minutes and each obstetric exam takes 30 minutes. Total scanning time was 19.5 hours. How many of each exam were scheduled?",
   "steps": [
    "① 변수: a = 복부, b = 산과",
    "② 단위 통일: 19.5 시간 = 1170 분",
    "③ a + b = 30, 45a + 30b = 1170",
    "④ 대입: 45a + 30(30 − a) = 1170 → 15a = 270 → a = 18",
    "⑤ b = 12, 검산: 45·18 + 30·12 = 810 + 360 = 1170 ✓"
   ],
   "ans": "복부 18건, 산과 12건",
   "py": "a, b = 18, 12\nassert a + b == 30\nassert 45 * a + 30 * b == 19.5 * 60\nprint(a, b)"
  }
 ],
 "traps": [
  {
   "wrong": "(3x + 2y = 7) − (x − 2y = 1) → 2x + 0y = 6 → x = 3",
   "why": "빼기를 할 때 둘째 식의 −2y 부호를 바꾸지 않았다. −(−2y) = +2y라서 y가 소거되지 않고 4y가 남는다",
   "fix": "3x + 2y − x + 2y = 7 − 1 → 2x + 4y = 6. 여기서는 빼기 대신 그냥 더하면 y가 소거: 4x = 8 → x = 2, y = 1/2. 답 (2, 1/2)",
   "py": "from fractions import Fraction as F\nx, y = 2, F(1, 2)\nassert 3 * x + 2 * y == 7 and x - 2 * y == 1\nprint((x, y))"
  },
  {
   "wrong": "x + y = 4, 2x + 2y = 8 → 둘째 식 − 2×첫째 식: 0 = 0. 따라서 x = 0, y = 0",
   "why": "0 = 0은 변수가 모두 사라진 항등식으로, 두 식이 같은 직선이라는 신호다. 특정 값을 뜻하지 않는다. (0, 0)은 x + y = 4를 만족하지도 않음",
   "fix": "해가 무수히 많음: {(x, y) | x + y = 4}, 매개변수로 (t, 4 − t)",
   "py": "for t in range(-3, 4):\n    assert t + (4 - t) == 4 and 2 * t + 2 * (4 - t) == 8\nassert 0 + 0 != 4\nprint('infinitely many')"
  },
  {
   "wrong": "x + y + z = 6, 2x − y + z = 3, x + 2y − z = 2 → (식1)+(식3)으로 z 소거, (식1)+(식2)로 y 소거 → 2x + 3y = 8, 3x + 2z = 9 → 막힘",
   "why": "두 쌍에서 서로 다른 변수를 소거해서 두 결합식에 여전히 미지수가 세 개(x, y, z) 남았다",
   "fix": "같은 변수 z를 두 번 소거: (식1)+(식3) → 2x + 3y = 8, (식2)+(식3) → 3x + y = 5 → (1, 2, 3)",
   "py": "x, y, z = 1, 2, 3\nassert 2 * x + 3 * y == 8 and 3 * x + y == 5\nprint((x, y, z))"
  },
  {
   "wrong": "2x + y = 7, x − y = 2 → 더해서 3x = 9 → x = 3. 답: x = 3",
   "why": "한 변수만 구하고 멈췄다. 연립방정식의 해는 순서쌍이며 미국 시험은 \"(x, y)\" 형태를 요구",
   "fix": "x = 3을 대입하면 y = 1. 답 (3, 1), 검산은 대입하지 않은 식으로: 2(3) + 1 = 7 ✓",
   "py": "x, y = 3, 1\nassert 2 * x + y == 7 and x - y == 2\nprint((x, y))"
  }
 ],
 "essay": {
  "q": "연립일차방정식의 세 가지 해 유형을 그래프와 대수적 신호로 설명하고, 대입법과 소거법 중 하나를 고르는 기준과 소거법이 해집합을 보존하는 이유를 서술하라.",
  "intro": "연립일차방정식은 각 식이 직선(또는 평면)을 나타내므로, 해는 그 도형들의 공통점이며 결과는 해 하나·해 없음·무수히 많음 셋 중 하나다.",
  "body": [
   "두 직선이 한 점에서 만나면 consistent·independent, 평행하면 inconsistent(풀이 중 0 = 5 같은 거짓), 일치하면 dependent(0 = 0)이며, 계수 비 a₁/a₂, b₁/b₂, c₁/c₂ 비교로 미리 판정할 수 있다.",
   "한 변수가 이미 고립되었거나 계수가 1이면 substitution, 고립된 변수가 없고 정수 계수라 분수를 피하고 싶으면 elimination을 고른다.",
   "소거법은 두 식의 linear combination을 만드는 것이고, 원래 식으로 되돌릴 수 있으므로 해를 잃지도 새로 만들지도 않는다. 0을 곱하는 것만 가역이 아니라 금지된다.",
   "3원은 같은 변수를 두 쌍에서 소거해 2원으로 줄이고, 답은 ordered triple로 쓰며, 대입하지 않은 식으로 검산한다."
  ],
  "concl": "따라서 연립방정식은 해의 개수를 먼저 예측하고, 가역적인 조작으로 풀고, 다른 식으로 검산하는 세 단계 판단으로 다루어야 한다.",
  "kw": [
   "consistent",
   "inconsistent",
   "dependent",
   "substitution",
   "elimination",
   "ordered pair",
   "linear combination",
   "검산"
  ]
 },
 "rel": [
  "el-gaussian-elimination",
  "el-system-applications",
  "el-nonlinear-systems"
 ],
 "runs": [
  "(4, 3, 10, 6, -5, -42) -> one ('-2', '6')\n(2, -4, 6, -1, 2, -3) -> infinite \n(2, -4, 6, -1, 2, 5) -> none"
 ]
}
);
