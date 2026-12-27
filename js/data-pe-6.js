/* 대수 코넬 노트 데이터 (pe6) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "pe-inverse-square-models",
 "s": "pe",
 "area": "유리·근호·부등식",
 "title": "반비례·역제곱 모델과 유리함수 응용",
 "kw": [
  "inverse variation",
  "constant of variation",
  "inverse square law",
  "intensity",
  "average cost",
  "horizontal asymptote",
  "concentration",
  "mixture"
 ],
 "cues": [
  [
   "x가 2배가 될 때 직접 변동, 반비례, 역제곱 관계에서 y는 각각 몇 배가 되나?",
   "직접 변동(y = kx)은 2배, 반비례(inverse variation, y = k/x)는 1/2배, 역제곱(y = k/x²)은 1/4배가 된다. 일반적으로 y = k/xⁿ이면 x가 c배일 때 y는 1/cⁿ배다."
  ],
  [
   "역제곱 관계 문제를 받았을 때 첫 수로 고를 수 있는 두 방법과 선택 기준은?",
   "① 한 쌍의 값으로 비례상수(constant of variation) k를 구해 식을 세우는 방법, ② I₂/I₁ = (d₁/d₂)² 비율법이다. 같은 k로 여러 값을 물으면 ①, 두 상태 비교만 묻거나 k의 단위가 복잡하면 ②가 빠르다."
  ],
  [
   "이상적인 점음원의 세기가 거리 제곱에 반비례하는 이유는?",
   "출력 P가 모든 방향으로 퍼지면 거리 r에서 그 에너지가 구의 겉넓이 4πr²에 고르게 분포하므로 세기 I = P/(4πr²)이다. 넓이가 r²에 비례해 커지기 때문에 세기는 r²에 반비례한다."
  ],
  [
   "평균 비용 함수 C̄(x) = (5000 + 12x)/x의 수평 점근선(horizontal asymptote)은 무엇이고 현실에서 무엇을 뜻하나?",
   "C̄(x) = 12 + 5000/x이므로 x → ∞일 때 C̄ → 12, 즉 y = 12가 수평 점근선이다. 아무리 많이 생산해도 평균 비용은 단위당 변동비 12 아래로 내려가지 않고, 고정비 5000이 점점 많은 단위에 나뉠 뿐이라는 뜻이다."
  ],
  [
   "출력이 일정할 때 초음파 빔 지름이 절반이 되면 세기(intensity)는 몇 배가 되나?",
   "세기 = 출력/빔 넓이이고 넓이 π(d/2)²는 지름 제곱에 비례하므로, 지름이 1/2이면 넓이는 1/4, 세기는 4배가 된다. 빔 지름에 대한 역제곱 관계다."
  ],
  [
   "물을 더해 용액을 희석하는 문제의 첫 수는 무엇이고, 그 원리는?",
   "용질의 양이 변하지 않는다는 보존식을 먼저 쓴다. 용질량 = 농도 × 부피이므로 C(x) = (용질량)/(처음 부피 + x)라는 유리함수가 되고, 원하는 농도와 같다고 놓아 푼다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 반비례(inverse variation): y = k/x, 즉 **xy = k(일정)**. \"y varies inversely as x\".\n- 역제곱(inverse square): y = k/x². \"y varies inversely as the square of x\". x가 2배면 y는 1/4배.\n- 이 관계들은 모두 **유리함수(rational function)** 다. 그래프에는 x = 0(수직 점근선)과 y = 0(수평 점근선)이 있고, 응용에서는 점근선이 **물리적·경제적 의미**를 가진다.\n- 응용 유형: 세기와 거리(inverse square law), 세기 = 출력/넓이, 파장과 주파수(λ = c/f), 평균 비용(average cost), 농도 희석(mixture), 작업 속도(work rate).\n- 변동의 기본(직접·역·결합 변동 정의와 k 구하기)은 '일차 모델과 변화(직접·역·결합 변동)' 주제에서 다룬다. 여기서는 유리함수 관점과 응용 해석에 집중한다.\n\n## 2. 원리\n### 왜 역제곱인가\n- 이상적인 점음원(point source)이 출력 P를 모든 방향으로 고르게 내보내면, 거리 r에서 에너지는 구 겉넓이 4πr²에 퍼진다: **I = P/(4πr²)**.\n- 일반 원리는 **세기(intensity) = 출력(power) / 넓이(area)**. 넓이가 길이의 제곱으로 늘어나는 상황이면 언제나 역제곱이 나온다.\n- 두 상태 비교: I₁ = k/d₁², I₂ = k/d₂²를 나누면 k가 지워져 **I₂/I₁ = (d₁/d₂)²**. 단위 걱정 없이 비율만으로 풀 수 있다.\n\n| 관계 | 식 | x가 2배일 때 y | x가 3배일 때 y | 일정한 양 |\n|---|---|---|---|---|\n| 직접 변동 | y = kx | 2배 | 3배 | y/x |\n| 반비례 | y = k/x | 1/2배 | 1/3배 | xy |\n| 역제곱 | y = k/x² | 1/4배 | 1/9배 | x²y |\n| 제곱 변동 | y = kx² | 4배 | 9배 | y/x² |\n\n### 유리함수 응용에서 점근선 읽기\n| 모델 | 식(예시) | 점근선 | 의미 |\n|---|---|---|---|\n| 평균 비용 | C̄(x) = (5000 + 12x)/x | y = 12 | 대량 생산해도 단위 변동비 아래로는 안 내려감 |\n| 희석 | C(x) = 20/(200 + x) | y = 0 | 물을 계속 더하면 농도는 0에 가까워짐(0은 아님) |\n| 파장 | λ = 1.54/f | λ = 0 | 주파수를 올릴수록 파장은 짧아짐 |\n| 역제곱 세기 | I = k/d² | I = 0 | 멀어질수록 세기는 빠르게 0에 가까워짐 |\n\n## 3. 풀이 절차\n~~~text\n[방법 A: k 구하기]  \"I varies inversely as the square of d. I = 80 when d = 2. Find I when d = 5.\"\n① 식: I = k/d²\n② k: 80 = k/2² → k = 320\n③ 대입: I = 320/25 = 12.8\n\n[방법 B: 비율법]\n① I₂/I₁ = (d₁/d₂)² = (2/5)² = 4/25\n② I₂ = 80 × 4/25 = 12.8\n③ 감각 검산: 거리가 2.5배 → 세기는 1/6.25배 → 80/6.25 = 12.8 ✓\n\n[희석]  10% 용액 200 mL에 물 x mL를 더해 4%로 만들기\n① 용질량 보존: 0.10 × 200 = 20 (mL 상당)\n② C(x) = 20/(200 + x) = 0.04\n③ 200 + x = 500 → x = 300 mL\n~~~\n\n## 4. 파이썬으로 검산\n~~~python\nfrom fractions import Fraction as F\nI1, d1 = 80, 2\nk = I1 * d1**2                      # I = k/d²\nprint('k =', k, '\\n d(m)      I')\nfor d in (1, 2, 4, 5, 8):\n    print(f'{d:>4}  {float(F(k, d**2)):9.2f}')\nassert F(k, 4**2) == F(I1, 4)       # 거리 2배 → 세기 1/4\nassert F(k, 5**2) == F(64, 5)       # 12.8\n~~~\n~~~python\nimport math\nP = 20                              # mW, 가상의 출력\nfor dmm in (4, 2):\n    A = math.pi * (dmm / 20) ** 2   # 지름 mm → 반지름 cm\n    print(f'지름 {dmm} mm: 넓이 {A:.4f} cm², 세기 {P / A:.1f} mW/cm²')\nassert math.isclose((P / (math.pi * 0.1**2)) / (P / (math.pi * 0.2**2)), 4)\navg = lambda x: (5000 + 12 * x) / x\nfor x in (100, 625, 10_000, 1_000_000):\n    print(f'x = {x:>9,}: 평균 비용 {avg(x):.4f}')\nassert math.isclose(avg(625), 20)\n~~~\n- 평균 비용 값이 12에 다가가기만 하고 닿지 않는 것이 출력으로 보인다. 점근선을 \"도달하지 않는 한계\"로 체감하는 데 유용하다.\n\n## 5. 흔한 실수와 함정\n- **역제곱을 반비례로 착각**: 거리 2배 → 세기 1/2배라고 답함. 정답 1/4배.\n- **비율을 거꾸로**: I₂ = I₁(d₂/d₁)²로 계산하면 멀어졌는데 세기가 커지는 모순. 감각 검산(멀어지면 작아져야)으로 잡는다.\n- **반비례를 \"같은 양만큼 감소\"로 이해**: x가 3 → 9(+6)일 때 y가 12 → 6으로 같은 폭 감소한다고 생각. 반비례는 곱이 일정한 관계라 y = 4.\n- **지름과 반지름 혼동**: 넓이 공식 πr²에 지름을 넣으면 넓이가 4배 크게 나온다. 단위(mm → cm)도 함께 변환.\n- **점근선을 도달값으로 해석**: \"충분히 생산하면 평균 비용이 0이 된다\"(틀림, 12에 접근) 또는 \"물을 충분히 넣으면 농도 0\"(0에 접근할 뿐).\n- **희석을 퍼센트 뺄셈으로**: 10% → 4%이니 6%만큼 물을 넣는다는 식의 계산. 반드시 용질량 보존식으로.\n\n## 6. 초음파·의료 맥락 (자연스러울 때만)\n- **세기 = 출력 / 빔 넓이**: 출력이 같을 때 빔을 좁히면(지름 1/2) 세기는 4배. 집속(focusing)이 그 부위 세기를 높이는 이유를 대수로 설명할 수 있다. 위 계산의 출력·지름은 가상의 예시 값이다.\n- **파장과 주파수**: 연부조직 평균 음속 c = 1.54 mm/μs가 일정하면 λ = c/f는 반비례. 3.5 MHz → λ = 0.44 mm, 주파수 2배 → 파장 1/2.\n- **주의**: 역제곱 법칙은 자유 공간의 이상적 점음원 모델이다. 실제 초음파 빔은 집속되고 조직에서 지수적으로 감쇠하므로 이 식을 그대로 적용하지 않는다(감쇠는 '초음파 감쇠: 지수·로그로 읽기' 주제).\n- 비율 계산 연습(예: 희석)은 가상의 예이며 실제 약물 조제 지침이 아니다.\n\n> 메타인지 포인트: 변동 문제에서 답을 낸 뒤 \"x가 커졌으니 y는 커져야 하나 작아져야 하나, 몇 배쯤이어야 하나\"를 먼저 말해 보고 계산 결과와 대조한다. 이 감각 검산 없이 공식만 대입했다면 비율을 거꾸로 넣은 실수를 스스로 발견할 수 없다.",
 "sum": "반비례(inverse variation)는 y = k/x로 곱 xy가 일정하고, 역제곱(inverse square law)은 y = k/x²로 x가 2배면 y가 1/4배가 된다. 세기 = 출력/넓이 원리에서 역제곱이 나오며, 평균 비용·희석 같은 유리함수 응용에서는 수평 점근선(horizontal asymptote)이 \"도달하지 않는 한계\"라는 현실적 의미를 가진다.",
 "terms": [
  {
   "en": "inverse variation",
   "ko": "반비례(역변동)",
   "d": "y = k/x. 문제 문장 \"y varies inversely as x\" 또는 \"y is inversely proportional to x\""
  },
  {
   "en": "constant of variation",
   "ko": "비례상수",
   "d": "k. \"Find the constant of variation\"이 첫 소문항으로 자주 나옴"
  },
  {
   "en": "varies inversely as the square of",
   "ko": "~의 제곱에 반비례하다",
   "d": "y = k/x². 역제곱 관계를 나타내는 시험 문장"
  },
  {
   "en": "inverse square law",
   "ko": "역제곱 법칙",
   "d": "세기가 거리 제곱에 반비례한다는 법칙(이상적 점원)"
  },
  {
   "en": "intensity",
   "ko": "세기",
   "d": "단위 넓이당 출력. 초음파에서 W/cm², mW/cm² 단위"
  },
  {
   "en": "average cost function",
   "ko": "평균 비용 함수",
   "d": "C̄(x) = C(x)/x. 수평 점근선이 단위 변동비"
  },
  {
   "en": "horizontal asymptote",
   "ko": "수평 점근선",
   "d": "x → ±∞에서 그래프가 다가가는 수평선 (AS-im-tote)"
  },
  {
   "en": "concentration",
   "ko": "농도",
   "d": "용질량/전체 부피. 희석·혼합(mixture) 문제의 핵심 양"
  },
  {
   "en": "wavelength",
   "ko": "파장",
   "d": "λ. 음속이 일정하면 주파수와 반비례 (λ = c/f)"
  },
  {
   "en": "proportional reasoning",
   "ko": "비례 추론",
   "d": "k를 구하지 않고 비율로 푸는 방법"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "y varies inversely as x, and y = 12 when x = 3. Find y when x = 9.",
   "steps": [
    "① y = k/x",
    "② k = xy = 3 × 12 = 36",
    "③ y = 36/9 = 4",
    "④ 감각 검산: x가 3배 → y는 1/3배 → 12/3 = 4 ✓"
   ],
   "ans": "y = 4",
   "py": "from fractions import Fraction as F\nk = 3 * 12\ny = F(k, 9)\nassert y == 4 and y == F(12, 3)\nprint('y =', y)"
  },
  {
   "lvl": 1,
   "q": "연부조직(c = 1.54 mm/μs)에서 주파수 f = 3.5 MHz일 때 파장 λ = c/f를 mm 단위로 구하라. 소수 셋째 자리까지.",
   "steps": [
    "① 단위: (mm/μs) ÷ (1/μs) = mm  (MHz = 백만 번/초 = 1회/μs)",
    "② λ = 1.54/3.5",
    "③ λ = 0.440 mm"
   ],
   "ans": "λ = 0.440 mm",
   "py": "import math\nlam = 1.54 / 3.5\nassert math.isclose(lam, 0.44)\nprint(f'{lam:.3f} mm')"
  },
  {
   "lvl": 2,
   "q": "The intensity I of a point source varies inversely as the square of the distance d. If I = 80 units at d = 2 m, find I at d = 5 m.",
   "steps": [
    "① 비율법: I₂/I₁ = (d₁/d₂)² = (2/5)² = 4/25",
    "② I₂ = 80 × 4/25",
    "③ I₂ = 12.8 units",
    "④ 검산: k = 80 × 4 = 320, 320/25 = 12.8 ✓"
   ],
   "ans": "I = 12.8 units",
   "py": "from fractions import Fraction as F\nI2 = 80 * F(2, 5) ** 2\nassert I2 == F(320, 25) == F(64, 5)\nprint(float(I2))"
  },
  {
   "lvl": 2,
   "q": "A transducer delivers a constant power of 20 mW (hypothetical). Intensity = power ÷ beam area, with a circular beam. Find the intensity in mW/cm² when the beam diameter is 4 mm and when it is 2 mm. Round to the nearest tenth.",
   "steps": [
    "① 지름 4 mm → 반지름 0.2 cm, 넓이 A = π(0.2)² ≈ 0.1257 cm²",
    "② I = 20/0.1257 ≈ 159.2 mW/cm²",
    "③ 지름 2 mm → 반지름 0.1 cm, A = π(0.1)² ≈ 0.0314 cm²",
    "④ I = 20/0.0314 ≈ 636.6 mW/cm²  (지름 1/2 → 세기 4배)"
   ],
   "ans": "159.2 mW/cm² (4 mm), 636.6 mW/cm² (2 mm)",
   "py": "import math\nI4 = 20 / (math.pi * 0.2**2)\nI2 = 20 / (math.pi * 0.1**2)\nassert round(I4, 1) == 159.2 and round(I2, 1) == 636.6\nassert math.isclose(I2 / I4, 4)\nprint(round(I4, 1), round(I2, 1))"
  },
  {
   "lvl": 2,
   "q": "A company has fixed costs of $5,000 and a variable cost of $12 per unit. (a) Write the average cost function C̄(x). (b) How many units must be produced so that the average cost is at most $20? (c) What is the horizontal asymptote and what does it mean?",
   "steps": [
    "① (a) C̄(x) = (5000 + 12x)/x, x > 0",
    "② (b) (5000 + 12x)/x ≤ 20, x > 0라 양변 × x 가능: 5000 + 12x ≤ 20x",
    "③ 5000 ≤ 8x → x ≥ 625",
    "④ (c) C̄(x) = 12 + 5000/x → y = 12: 평균 비용은 $12에 다가가지만 그 아래로는 안 내려감"
   ],
   "ans": "(a) C̄(x) = (5000 + 12x)/x  (b) x ≥ 625 units  (c) y = 12",
   "py": "from fractions import Fraction as F\navg = lambda x: F(5000 + 12 * x, x)\nassert avg(625) == 20 and avg(624) > 20\nassert all((avg(x) <= 20) == (x >= 625) for x in range(1, 3000))\nprint('x >= 625, asymptote y = 12')"
  },
  {
   "lvl": 3,
   "q": "10% 소독액 200 mL에 물 x mL를 더해 4% 용액을 만들려 한다(가상의 희석 예). (a) 농도 C(x)를 x의 유리함수로 써라. (b) x를 구하라. (c) x → ∞일 때 C(x)는?",
   "steps": [
    "① 용질량 보존: 0.10 × 200 = 20",
    "② (a) C(x) = 20/(200 + x)",
    "③ (b) 20/(200 + x) = 0.04 → 200 + x = 500 → x = 300 mL",
    "④ (c) C(x) → 0 (수평 점근선 y = 0, 0에 도달하지는 않음)"
   ],
   "ans": "(a) C(x) = 20/(200 + x)  (b) x = 300 mL  (c) 0에 접근",
   "py": "from fractions import Fraction as F\nC = lambda x: F(20, 200 + x)\nassert C(300) == F(4, 100)\nassert C(10**9) < F(1, 10**6) and C(10**9) > 0\nprint('x = 300 mL')"
  }
 ],
 "traps": [
  {
   "wrong": "거리가 2배가 되면 세기는 역제곱이므로 1/2배가 된다.",
   "why": "역제곱은 거리의 \"제곱\"에 반비례한다. 거리 2배 → 제곱 4배 → 세기 1/4배. 1/2배는 단순 반비례일 때다.",
   "fix": "I₂/I₁ = (d₁/d₂)² = (1/2)² = 1/4. 세기는 1/4배."
  },
  {
   "wrong": "I = 80 (d = 2 m), d = 5 m에서: I₂ = I₁ × (d₂/d₁)² = 80 × (5/2)² = 500",
   "why": "비율을 거꾸로 넣었다. 멀어졌는데 세기가 커진 결과는 반비례 관계와 모순이다. 감각 검산을 건너뜀.",
   "fix": "I₂ = I₁ × (d₁/d₂)² = 80 × (2/5)² = 12.8",
   "py": "assert abs(80 * (2/5)**2 - 12.8) < 1e-12\nprint(12.8)"
  },
  {
   "wrong": "y가 x에 반비례하고 x = 3일 때 y = 12. x가 9로 6만큼 커지면 y도 6만큼 줄어 y = 6",
   "why": "반비례를 \"같은 폭만큼 감소하는 관계(음의 기울기 직선)\"로 오해했다. 반비례는 곱 xy가 일정한 관계다.",
   "fix": "k = 36, y = 36/9 = 4"
  },
  {
   "wrong": "평균 비용 C̄(x) = (5000 + 12x)/x 이므로 충분히 많이 생산하면 평균 비용은 0에 가까워진다.",
   "why": "5000/x 항만 0으로 가고 12는 남는다. 수평 점근선은 y = 0이 아니라 y = 12이다(분자·분모 차수가 같으면 최고차 계수의 비).",
   "fix": "C̄(x) = 12 + 5000/x → 12에 접근. 평균 비용은 단위당 $12 아래로 내려가지 않는다."
  },
  {
   "wrong": "10% 용액 200 mL를 4%로 만들려면 10 − 4 = 6% 이므로 200 mL의 6%인 12 mL의 물을 넣는다.",
   "why": "농도는 부피에 반비례하는 비율이라 퍼센트 포인트 뺄셈으로 계산할 수 없다. 용질량 보존을 쓰지 않았다.",
   "fix": "20/(200 + x) = 0.04 → x = 300 mL",
   "py": "assert abs(20 / (200 + 300) - 0.04) < 1e-12\nprint('300 mL')"
  }
 ],
 "essay": {
  "q": "반비례와 역제곱 관계를 비교 설명하고, 세기와 거리(또는 빔 넓이)의 관계가 역제곱이 되는 원리와 유리함수 응용에서 수평 점근선의 의미를 예와 함께 서술하라.",
  "intro": "반비례와 역제곱은 한 양이 커질 때 다른 양이 일정한 규칙으로 작아지는 유리함수 관계이며, 그 차이는 \"몇 제곱에 반비례하는가\"에 있다.",
  "body": [
   "반비례(inverse variation) y = k/x는 곱 xy가 일정해 x가 2배면 y는 1/2배, 역제곱 y = k/x²는 x²y가 일정해 x가 2배면 y는 1/4배이다. 비례상수(constant of variation)는 한 쌍의 값으로 구한다.",
   "역제곱의 원리: 세기(intensity) = 출력/넓이이고, 점음원의 에너지는 겉넓이 4πr²에 퍼지므로 I = P/(4πr²)이다. 빔 넓이도 지름 제곱에 비례하므로 출력이 같을 때 지름이 1/2이면 세기는 4배가 된다.",
   "비율법 I₂/I₁ = (d₁/d₂)²를 쓰면 k 없이 두 상태를 비교할 수 있고, \"멀어지면 작아진다\"는 감각 검산으로 비율을 거꾸로 넣는 실수를 막는다.",
   "평균 비용 C̄(x) = (5000 + 12x)/x의 수평 점근선(horizontal asymptote) y = 12는 단위 변동비라는 넘을 수 없는 한계를, 희석 C(x) = 20/(200 + x)의 y = 0은 농도가 0에 접근만 한다는 사실을 뜻한다."
  ],
  "concl": "역관계 모델은 식의 지수로 변화의 배율을 예측하고 점근선으로 장기 행동을 해석할 수 있어야 응용 문제를 검산하고 설명할 수 있다.",
  "kw": [
   "inverse variation",
   "inverse square",
   "constant of variation",
   "intensity",
   "horizontal asymptote",
   "average cost",
   "비율",
   "넓이"
  ]
 },
 "rel": [
  "fn-linear-models",
  "pe-rational-functions",
  "el-attenuation"
 ],
 "runs": [
  "k = 320 \n d(m)      I\n   1     320.00\n   2      80.00\n   4      20.00\n   5      12.80\n   8       5.00",
  "지름 4 mm: 넓이 0.1257 cm², 세기 159.2 mW/cm²\n지름 2 mm: 넓이 0.0314 cm², 세기 636.6 mW/cm²\nx =       100: 평균 비용 62.0000\nx =       625: 평균 비용 20.0000\nx =    10,000: 평균 비용 12.5000\nx = 1,000,000: 평균 비용 12.0050"
 ]
},
{
 "id": "pe-optimization",
 "s": "pe",
 "area": "유리·근호·부등식",
 "title": "다항·이차 모델 최적화 응용",
 "kw": [
  "optimization",
  "objective function",
  "constraint",
  "vertex",
  "maximum value",
  "revenue",
  "volume",
  "domain"
 ],
 "cues": [
  [
   "최적화 word problem을 읽은 직후 첫 수는 무엇인가?",
   "그림을 그리고 변수를 단위와 함께 정의한 뒤, 최대·최소로 만들 양(목적함수, objective function)과 주어진 조건(제약식, constraint)을 각각 식으로 쓴다. 그다음 제약식으로 변수를 하나로 줄여 목적함수를 한 변수 함수로 만든다."
  ],
  [
   "이차함수 f(x) = ax² + bx + c의 최대·최소가 꼭짓점(vertex)에서 생기는 이유는?",
   "완전제곱식으로 바꾸면 f(x) = a(x − h)² + k이고, (x − h)² ≥ 0이므로 a < 0이면 x = h에서 최댓값 k, a > 0이면 최솟값 k가 된다. h = −b/(2a)이다."
  ],
  [
   "둘레가 고정된 직사각형의 넓이가 정사각형일 때 최대인 이유를 대수로 설명하면?",
   "둘레 2P이면 가로 x, 세로 P − x, 넓이 A = x(P − x) = −(x − P/2)² + P²/4이다. 따라서 x = P/2, 즉 가로 = 세로일 때 최대이며, 정사각형에서 벗어난 만큼 (x − P/2)²이 넓이를 깎는다."
  ],
  [
   "12 in × 12 in 판에서 모서리를 x만큼 잘라 만든 상자 V = x(12 − 2x)²의 정의역은 왜 0 < x < 6인가?",
   "높이 x는 양수여야 하고, 바닥 한 변 12 − 2x도 양수여야 하므로 x < 6이다. 이 정의역 밖에서는 식의 값이 의미가 없으므로 \"x → ∞에서 V가 무한히 커진다\"는 그래프 행동은 무관하다."
  ],
  [
   "수요가 q = 600 − 20p일 때 가격을 올리면 수익이 무한히 늘지 않는 이유는?",
   "수익 R = p·q = p(600 − 20p) = −20p² + 600p는 아래로 열린 이차함수다. 가격을 올리면 단가는 늘지만 판매량이 줄어 어느 지점(p = 15)부터는 감소 효과가 더 크다. 최대 수익은 4500이다."
  ],
  [
   "\"Find the maximum area\"와 \"Find the dimensions that maximize the area\"는 답이 어떻게 다른가?",
   "앞은 최댓값(maximum value) 자체, 즉 넓이 수치(예: 7200 ft²)를 묻고, 뒤는 그 최대를 만드는 입력값, 즉 가로·세로 길이(예: 60 ft × 120 ft)를 묻는다. 꼭짓점 x좌표만 쓰고 끝내면 앞 질문에 틀린 답이 된다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 최적화(optimization): 조건(제약식, constraint) 아래에서 어떤 양(목적함수, objective function)을 최대 또는 최소로 만드는 입력을 찾는 문제.\n- College Algebra에서의 도구: **이차 모델은 꼭짓점 공식 x = −b/(2a)로 정확히**, **삼차 이상 모델은 그래프·표(Desmos, 수치 탐색)로 근사**. 미분은 쓰지 않는다(Calculus의 영역).\n- ACC MATH 1314 강의계획서는 Desmos 계산기를 권장하고 시험 중 휴대용 계산기는 쓰지 못하게 한다. 그래서 \"식을 세워 Desmos에서 그래프의 최고점 확인\"이 실전 흐름이다. Desmos 그래프에서 극대·극소점(회색 점)을 클릭하면 좌표가 표시된다.\n- 핵심은 계산이 아니라 **모델 세우기**: 변수 정의 → 제약식 → 목적함수를 한 변수로 → 정의역 → 최적화 → 질문에 맞게 단위와 함께 답.\n\n## 2. 원리\n### 꼭짓점이 최댓값인 이유\n- f(x) = ax² + bx + c = a(x − h)² + k (h = −b/(2a), k = f(h)).\n- (x − h)² ≥ 0이므로 a < 0이면 f(x) ≤ k, 등호는 x = h. 즉 **아래로 열린 포물선의 꼭짓점이 최댓값**.\n- 직관: 포물선은 꼭짓점 기준 좌우 대칭이라, 두 영점의 한가운데가 꼭짓점이다. 영점이 쉬우면 \"두 근의 평균\"으로 h를 바로 얻는다. 예: A = x(240 − 2x)의 영점 0, 120 → h = 60.\n\n### 대표 유형 정리\n| 유형 | 목적함수 | 제약식 | 한 변수 모델 | 도구 |\n|---|---|---|---|---|\n| 울타리 넓이(한 면 벽) | A = xy | 2x + y = 240 | A = x(240 − 2x) | 꼭짓점 |\n| 수익 최대 | R = p·q | q = 600 − 20p | R = p(600 − 20p) | 꼭짓점 |\n| 투사체 최고 높이 | h(t) | 없음 | h = −16t² + v₀t + h₀ | 꼭짓점 |\n| 뚜껑 없는 상자 부피 | V = lwh | l = w = 12 − 2x, h = x | V = x(12 − 2x)² | 그래프·표 |\n| 이익 최대 | P = R − C | 수요식·비용식 | 이차식 | 꼭짓점 |\n\n- 미국 교재의 투사체 식 h(t) = −16t² + v₀t + h₀는 피트(ft) 단위에서 쓰는 형태다(미터 단위면 −4.9t²). 문제의 단위를 먼저 확인한다.\n\n## 3. 풀이 절차\n~~~text\n예: 240 ft 울타리로 강가(울타리 불필요)에 직사각형 목장을 만든다. 최대 넓이는?\n① 그림·변수: 강에 수직인 변 x ft, 강에 평행한 변 y ft\n② 제약식: 2x + y = 240 → y = 240 − 2x\n③ 목적함수: A = xy = x(240 − 2x) = −2x² + 240x\n④ 정의역: x > 0, y > 0 → 0 < x < 120\n⑤ 꼭짓점: x = −240/(2·(−2)) = 60 → y = 120\n⑥ 최댓값: A = 60 × 120 = 7200\n⑦ 질문에 답: 60 ft × 120 ft, 최대 넓이 7,200 ft²\n~~~\n~~~text\n예: 12 in × 12 in 판의 네 모서리에서 x in 정사각형을 잘라 뚜껑 없는 상자\n① V(x) = x(12 − 2x)², 정의역 0 < x < 6\n② Desmos에 y = x(12 − 2x)^2 입력, 창 0 ≤ x ≤ 6\n③ 극대점 클릭 → (2, 128)\n④ 답: x = 2 in, 최대 부피 128 in³ (상자 8 × 8 × 2)\n~~~\n\n## 4. 파이썬으로 검산\n~~~python\nfrom fractions import Fraction as F\ndef vertex(a, b, c):\n    h = F(-b, 2 * a)\n    return h, a * h * h + b * h + c\nh, k = vertex(-2, 12, 5)\nprint(f'f(x) = −2x² + 12x + 5 → 꼭짓점 ({h}, {k})')\nh, A = vertex(-2, 240, 0)          # 울타리: A = −2x² + 240x\nprint(f'x = {h} ft, y = {240 - 2*h} ft, 최대 넓이 {A} ft²')\nassert (h, A) == (60, 7200)\np, R = vertex(-20, 600, 0)         # 수익: R = −20p² + 600p\nprint(f'가격 {p}, 최대 수익 {R}')\nassert (p, R) == (15, 4500)\n~~~\n~~~python\nV = lambda x: x * (12 - 2 * x) ** 2\nprint('  x     V(x)')\nfor x in (1, 1.5, 2, 2.5, 3, 4, 5):\n    print(f'{x:4.1f}  {V(x):7.2f}')\nbest_v, best_x = max((V(k / 1000), k / 1000) for k in range(1, 6000))\nprint('세밀 탐색 최대:', best_x, round(best_v, 3))\nassert abs(best_x - 2) < 1e-3 and abs(best_v - 128) < 1e-6\n~~~\n- 값 표(table of values)는 Desmos 표 기능과 같은 역할을 한다. 표에서 최대 근처를 찾고, 간격을 좁혀 다시 탐색하는 것이 수치 최적화의 기본 아이디어다.\n\n## 5. 흔한 실수와 함정\n- **꼭짓점 공식 부호**: x = b/(2a)로 써서 반대편 점을 계산. 정답 x = −b/(2a).\n- **질문과 다른 답**: \"maximum area\"를 묻는데 x = 60을 답함. 최댓값은 A(60) = 7200 ft².\n- **제약식 잘못 세움**: 강가(한 면 불필요)인데 네 변 모두 울타리로 계산 → 2x + 2y = 240.\n- **정의역 무시**: 삼차 부피 함수는 x → ∞에서 커지지만 실제 정의역은 0 < x < 6. 끝점 x = 0, 6에서는 부피 0.\n- **수요가 아닌 가격·판매량을 최대화**: 판매량 최대(p = 0)는 수익 0. 목적함수는 R = p·q.\n- **단위 누락**: 넓이는 ft², 부피는 in³, 수익은 달러. 미국 시험은 단위가 빠지면 감점하는 경우가 많다.\n- **a의 부호 확인 누락**: a > 0이면 꼭짓점은 최솟값이다. \"최대\"를 물었는데 위로 열린 포물선이면 모델을 다시 본다.\n\n## 6. 초음파·의료 맥락 (자연스러울 때만)\n- 초음파 물리 계산 자체에는 이차 최적화가 자주 나오지 않는다. 이 주제는 MATH 1314 시험의 전형 응용(넓이·수익·투사체·상자)을 정확히 푸는 데 집중한다.\n- 굳이 의료 맥락으로 옮기면 \"가상의 클리닉이 검사 가격을 올릴수록 예약 수가 선형으로 줄 때 수익이 최대가 되는 가격\"처럼 수익 모델과 같은 구조가 된다.\n\n> 메타인지 포인트: 최적화 문제에서 막히는 지점은 대부분 계산이 아니라 \"목적함수와 제약식을 구분해 한 변수 함수로 만드는 단계\"다. 스스로 점검: 내 식의 변수가 무엇을 뜻하는지 단위와 함께 말할 수 있나? 정의역을 적었나? 답이 질문(최댓값인지, 최대를 만드는 입력인지)과 맞나?",
 "sum": "최적화는 제약식(constraint)으로 변수를 하나로 줄여 목적함수(objective function)를 만들고, 이차 모델이면 꼭짓점(vertex) x = −b/(2a)에서, 삼차 이상이면 Desmos 그래프나 값 표로 정의역 안의 최대·최소를 찾는다. 답은 질문이 최댓값(maximum value)인지 그 입력인지 구분해 단위와 함께 쓴다.",
 "terms": [
  {
   "en": "optimization",
   "ko": "최적화",
   "d": "최대·최소를 찾는 응용 문제. 교재에서 \"maximum/minimum problems\""
  },
  {
   "en": "objective function",
   "ko": "목적함수",
   "d": "최대 또는 최소로 만들 양을 나타낸 식"
  },
  {
   "en": "constraint",
   "ko": "제약식(제약 조건)",
   "d": "변수 사이의 고정 조건. 예: 울타리 총길이"
  },
  {
   "en": "vertex",
   "ko": "꼭짓점",
   "d": "포물선의 최고점 또는 최저점. 복수형 vertices (VUR-teks)"
  },
  {
   "en": "maximum value",
   "ko": "최댓값",
   "d": "함수가 가지는 가장 큰 출력값. \"Where does it occur?\"와 구분"
  },
  {
   "en": "revenue",
   "ko": "수익(매출)",
   "d": "R = 가격 × 판매량. profit(이익) = revenue − cost"
  },
  {
   "en": "demand equation",
   "ko": "수요식",
   "d": "가격과 판매량의 관계식. 예: q = 600 − 20p"
  },
  {
   "en": "dimensions",
   "ko": "치수",
   "d": "가로·세로·높이. \"Find the dimensions\"는 길이들을 답하라는 뜻"
  },
  {
   "en": "open-top box",
   "ko": "뚜껑 없는 상자",
   "d": "모서리를 잘라 접는 부피 최대화의 대표 문제"
  },
  {
   "en": "projectile",
   "ko": "투사체",
   "d": "던진 물체. h(t) = −16t² + v₀t + h₀ (ft 단위)"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Find the maximum value of f(x) = −2x² + 12x + 5 and where it occurs.",
   "steps": [
    "① a = −2 < 0 → 최댓값 존재",
    "② x = −b/(2a) = −12/(−4) = 3",
    "③ f(3) = −18 + 36 + 5 = 23"
   ],
   "ans": "maximum value 23 at x = 3",
   "py": "f = lambda x: -2*x**2 + 12*x + 5\nassert f(3) == 23\nassert all(f(k / 100) <= 23 for k in range(-1000, 1001))\nprint('max 23 at x = 3')"
  },
  {
   "lvl": 2,
   "q": "A farmer has 240 ft of fencing to enclose a rectangular field along a straight river. No fencing is needed along the river. Find the dimensions that maximize the area and the maximum area.",
   "steps": [
    "① 강에 수직인 변 x, 평행한 변 y: 2x + y = 240 → y = 240 − 2x",
    "② A(x) = x(240 − 2x) = −2x² + 240x, 0 < x < 120",
    "③ x = −240/(−4) = 60 → y = 120",
    "④ A = 60 × 120 = 7200"
   ],
   "ans": "60 ft × 120 ft, maximum area 7,200 ft²",
   "py": "A = lambda x: x * (240 - 2*x)\nassert A(60) == 7200\nassert max(A(k / 10) for k in range(1, 1200)) == 7200\nprint('60 ft x 120 ft, 7200 ft^2')"
  },
  {
   "lvl": 2,
   "q": "수요식이 q = 600 − 20p (p는 달러 가격, q는 판매량, 가상의 예)일 때 수익을 최대로 하는 가격과 최대 수익, 그때의 판매량을 구하라.",
   "steps": [
    "① R = p·q = p(600 − 20p) = −20p² + 600p",
    "② p = −600/(2·(−20)) = 15",
    "③ R(15) = −4500 + 9000 = 4500",
    "④ q = 600 − 300 = 300"
   ],
   "ans": "p = $15, 최대 수익 $4,500, 판매량 300",
   "py": "R = lambda p: p * (600 - 20*p)\nassert R(15) == 4500 and 600 - 20*15 == 300\nassert all(R(k / 100) <= 4500 for k in range(0, 3001))\nprint('p = 15, R = 4500')"
  },
  {
   "lvl": 2,
   "q": "A ball is thrown upward so that its height in feet after t seconds is h(t) = −16t² + 48t + 6. Find the maximum height and the time it occurs.",
   "steps": [
    "① t = −48/(2·(−16)) = 1.5 s",
    "② h(1.5) = −16(2.25) + 72 + 6",
    "③ = −36 + 78 = 42 ft"
   ],
   "ans": "maximum height 42 ft at t = 1.5 s",
   "py": "h = lambda t: -16*t**2 + 48*t + 6\nassert h(1.5) == 42\nassert all(h(k / 100) <= 42 for k in range(0, 400))\nprint('42 ft at 1.5 s')"
  },
  {
   "lvl": 3,
   "q": "An open-top box is made from a 12 in by 12 in sheet by cutting equal squares of side x from each corner and folding up the sides. (a) Write V(x) and its domain. (b) Use a graph or table to find the x that maximizes the volume and the maximum volume.",
   "steps": [
    "① 바닥 (12 − 2x) × (12 − 2x), 높이 x",
    "② (a) V(x) = x(12 − 2x)², 정의역 0 < x < 6",
    "③ 표: V(1) = 100, V(1.5) = 121.5, V(2) = 128, V(2.5) = 122.5, V(3) = 108",
    "④ Desmos 극대점 (2, 128)로 확인",
    "⑤ (b) x = 2 in, 최대 부피 128 in³ (8 × 8 × 2)"
   ],
   "ans": "(a) V(x) = x(12 − 2x)², 0 < x < 6  (b) x = 2 in, V = 128 in³",
   "py": "V = lambda x: x * (12 - 2*x) ** 2\nassert V(2) == 128\nbest_v, best_x = max((V(k / 1000), k / 1000) for k in range(1, 6000))\nassert abs(best_x - 2) < 1e-3 and abs(best_v - 128) < 1e-6\nprint('x = 2, V = 128')"
  }
 ],
 "traps": [
  {
   "wrong": "f(x) = −2x² + 12x + 5의 최대: x = b/(2a) = 12/(−4) = −3 → f(−3) = −18 − 36 + 5 = −49. 최댓값 −49",
   "why": "꼭짓점 공식의 부호를 빠뜨렸다(x = −b/(2a)). −49는 최댓값이 아니라 그래프 위의 한 점일 뿐이다. f(0) = 5 > −49라는 것만 봐도 모순.",
   "fix": "x = −12/(−4) = 3, 최댓값 f(3) = 23",
   "py": "f = lambda x: -2*x**2 + 12*x + 5\nassert f(3) == 23 and f(0) > f(-3)\nprint(23)"
  },
  {
   "wrong": "울타리 문제: A(x) = −2x² + 240x, 꼭짓점 x = 60. 답: maximum area = 60",
   "why": "꼭짓점의 x좌표(최대를 만드는 입력)를 최댓값(넓이)으로 답했다. 단위도 없다.",
   "fix": "최대 넓이는 A(60) = 7,200 ft², 치수는 60 ft × 120 ft"
  },
  {
   "wrong": "강가 울타리 240 ft: 2x + 2y = 240 → y = 120 − x → A = x(120 − x) → x = 60, A = 3600 ft²",
   "why": "강 쪽 변에는 울타리가 필요 없다는 조건을 무시하고 네 변 모두 울타리로 제약식을 세웠다.",
   "fix": "2x + y = 240 → A = x(240 − 2x) → 최대 7,200 ft²",
   "py": "A = lambda x: x * (240 - 2*x)\nassert A(60) == 7200 > 3600\nprint(7200)"
  },
  {
   "wrong": "상자 V(x) = x(12 − 2x)²는 삼차함수라 x → ∞에서 무한히 커지므로 최대 부피는 없다.",
   "why": "물리적 정의역 0 < x < 6을 무시했다. 그 구간 안에서 V는 올라갔다 내려오는 모양이고 극대가 있다.",
   "fix": "정의역 0 < x < 6에서 그래프·표로 확인: x = 2 in, 최대 부피 128 in³"
  },
  {
   "wrong": "수요식 q = 600 − 20p에서 판매량이 가장 많을 때 수익도 최대이므로 p = 0으로 정한다.",
   "why": "목적함수를 수익 R = p·q가 아니라 판매량 q로 잘못 잡았다. p = 0이면 수익은 0이다.",
   "fix": "R = −20p² + 600p → p = $15에서 최대 수익 $4,500",
   "py": "R = lambda p: p * (600 - 20*p)\nassert R(0) == 0 and R(15) == 4500\nprint('p = 15')"
  }
 ],
 "essay": {
  "q": "College Algebra 수준에서 최적화 응용 문제를 푸는 모델 세우기 절차를 설명하고, 이차 모델(꼭짓점)과 삼차 모델(그래프·표)의 해법 차이를 예와 함께 서술하라.",
  "intro": "최적화 문제의 핵심은 계산보다 모델 세우기이며, 제약식으로 변수를 줄여 한 변수 목적함수를 만들면 이차식은 꼭짓점으로, 삼차식은 그래프와 표로 최대를 찾는다.",
  "body": [
   "절차: 그림을 그리고 변수를 단위와 함께 정의한 뒤 목적함수(objective function)와 제약식(constraint)을 구분해 쓰고, 제약식으로 한 변수를 소거하며 정의역을 적는다.",
   "이차 모델: 240 ft 울타리 강가 문제는 A = x(240 − 2x) = −2x² + 240x이고, 완전제곱식 a(x − h)² + k에서 a < 0이므로 꼭짓점(vertex) x = −b/(2a) = 60에서 최대 7,200 ft²이다.",
   "삼차 모델: 상자 V = x(12 − 2x)²는 꼭짓점 공식이 없으므로 정의역 0 < x < 6에서 Desmos 그래프의 극대점이나 값 표로 x = 2, V = 128 in³를 찾는다.",
   "답하기: \"maximum value\"는 출력값, \"dimensions\"나 \"where\"는 입력값을 묻는다. 단위를 붙이고 정의역·a의 부호로 결과가 합리적인지 확인한다."
  ],
  "concl": "변수의 의미·정의역·질문의 요구를 명확히 하는 습관이 있으면 최적화 문제는 꼭짓점 공식과 그래프 확인이라는 단순한 도구로 해결된다.",
  "kw": [
   "objective function",
   "constraint",
   "vertex",
   "domain",
   "maximum value",
   "Desmos",
   "단위",
   "revenue"
  ]
 },
 "rel": [
  "pe-quadratic-functions",
  "pe-discriminant-models",
  "pe-poly-graphs"
 ],
 "runs": [
  "f(x) = −2x² + 12x + 5 → 꼭짓점 (3, 23)\nx = 60 ft, y = 120 ft, 최대 넓이 7200 ft²\n가격 15, 최대 수익 4500",
  "x     V(x)\n 1.0   100.00\n 1.5   121.50\n 2.0   128.00\n 2.5   122.50\n 3.0   108.00\n 4.0    64.00\n 5.0    20.00\n세밀 탐색 최대: 2.0 128.0"
 ]
},
{
 "id": "pe-equation-strategy",
 "s": "pe",
 "area": "유리·근호·부등식",
 "title": "방정식 유형 판별과 풀이 전략 총정리",
 "kw": [
  "equation type",
  "extraneous solution",
  "lose solutions",
  "u-substitution",
  "check",
  "exact answer",
  "domain",
  "equivalent equation"
 ],
 "cues": [
  [
   "처음 보는 방정식을 만나면 어떤 순서로 유형을 판별하나?",
   "① 미지수가 어디에 있나(분모, 근호, 절댓값, 지수, 로그 안)를 보고 ② 최고차수와 이차형 구조(x⁴과 x², x^(2/3)과 x^(1/3))를 확인하고 ③ 정의역 제한을 먼저 적는다. 위치가 유형을 정하고, 유형이 첫 수를 정한다."
  ],
  [
   "해를 늘리는(외근을 만드는) 조작과 해를 잃는 조작을 각각 들면?",
   "늘리는 조작: 양변에 변수식 곱하기(유리방정식), 짝수 거듭제곱(근호방정식), 로그 합치기(정의역 확장), 절댓값 경우 나누기 후 우변이 변수식일 때. 잃는 조작: 양변을 변수식으로 나누기, 제곱근을 씌우며 ± 빠뜨리기, 공통인수 약분."
  ],
  [
   "|x − 1| = 2x + 4처럼 우변에 변수가 있는 절댓값 방정식은 왜 검산이 필요한가?",
   "경우를 나누면 각 경우에 \"절댓값 = 우변 ≥ 0\"이라는 조건이 숨어 있는데, 경우별 일차방정식은 그 조건을 모르기 때문이다. 실제로 x = −5는 우변 −6이 음수라 버려지고 해는 x = −1뿐이다."
  ],
  [
   "x⁴ − 5x² + 4 = 0과 x^(2/3) − x^(1/3) − 6 = 0의 공통 첫 수는?",
   "이차형(quadratic in form) 구조라 u-치환(u-substitution)을 한다. 각각 u = x², u = x^(1/3)로 두면 u² − 5u + 4 = 0, u² − u − 6 = 0이 되고, u를 구한 뒤 반드시 원래 변수로 되돌린다."
  ],
  [
   "미국 시험 지시어 \"Solve\", \"Simplify\", \"exact answer\", \"Round to the nearest hundredth\"는 각각 무엇을 요구하나?",
   "Solve는 등식을 만족하는 값(해집합)을, Simplify는 식을 간단히 할 뿐 해를 구하지 않는 것을 요구한다. exact answer는 log₂5 − 1, √3처럼 반올림하지 않은 형태, Round to the nearest hundredth는 소수 둘째 자리 근사값을 뜻한다."
  ],
  [
   "log₂x + log₂(x − 2) = 3을 log₂(x(x − 2)) = 3으로 합치면 왜 외근이 생기나?",
   "원래 식은 x > 0이면서 x − 2 > 0, 즉 x > 2에서만 정의되지만, 합친 식은 x(x − 2) > 0이면 정의되어 x < 0도 허용한다. 정의역이 넓어진 만큼 x = −2 같은 후보가 끼어들므로 원래 정의역으로 걸러야 한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 방정식 풀이의 실력은 개별 기법보다 **유형 판별 → 첫 수 선택 → 위험 조작 인식 → 검산**이라는 메타 절차에서 갈린다.\n- 판별 질문 세 개: **미지수가 어디에 있나**(분모·근호·절댓값·지수·로그·다항) / **이차형 구조가 보이나** / **정의역 제한은 무엇인가**.\n- 위험 조작은 두 종류뿐이다: **해를 늘리는 조작(외근)** 과 **해를 잃는 조작**. 이 목록을 알면 검산이 필요한 순간을 스스로 알 수 있다.\n- 이 주제는 총정리다. 각 유형의 상세는 '유리방정식과 외근', '근호 방정식과 외근', '이차형 방정식과 고차 방정식의 인수분해 풀이', '지수·로그 방정식' 주제에서 다룬다.\n\n## 2. 유형별 첫 수\n| 유형 | 알아보는 신호 | 첫 수 | 위험 |\n|---|---|---|---|\n| 일차 | x의 최고차 1 | 이항·정리 | 거의 없음 |\n| 이차 | x² 항 | 0으로 정리 후 인수분해, 안 되면 근의 공식 | 제곱근 시 ± 누락 |\n| 고차 다항 | x³ 이상 | 0으로 정리, 공통인수·묶음·유리근 정리 | 변수로 나누어 해 손실 |\n| 이차형 | x⁴와 x², x^(2/3)와 x^(1/3) | u-치환 | u에서 멈추고 x로 안 돌아감 |\n| 유리 | 분모에 x | 제외값 기록 → LCD 곱하기 | 외근 |\n| 근호 | √, ∛ 안에 x | 근호 고립 → 거듭제곱 | 짝수 거듭제곱 외근 |\n| 절댓값 | 절댓값 안에 x | 고립 → 두 경우 | 우변이 변수식이면 외근 |\n| 지수 | 지수에 x | 같은 밑 또는 양변 로그 | 반올림 시점 |\n| 로그 | log 안에 x | 합치기 → 지수형 변환 | 정의역 확장 외근 |\n\n### 해집합을 바꾸는 조작 목록\n| 조작 | 효과 | 예 | 대응 |\n|---|---|---|---|\n| 양변에 변수식 곱하기 | 외근 가능 | LCD (x − 3) 곱하기 | 제외값 대조 |\n| 짝수 거듭제곱 | 외근 가능 | √(x + 7) = x − 5 제곱 | 원래 식 대입 |\n| 로그 합치기 | 외근 가능 | log x + log(x − 2) | 원래 정의역 확인 |\n| 절댓값 경우 나누기(우변 변수식) | 외근 가능 | 절댓값(x − 1) = 2x + 4 | 우변 ≥ 0 확인 |\n| 양변을 변수식으로 나누기 | 해 손실 | 2x³ = 8x를 x로 나눔 | 모아서 인수분해 |\n| 제곱근 씌우기(± 누락) | 해 손실 | (x − 2)² = 16 → x − 2 = 4 | ± 붙이기 |\n\n- 동치 변형(equivalent equation)만 썼다면 검산은 계산 실수 확인용이고, 위 표의 조작을 썼다면 검산은 **풀이의 일부**다.\n\n## 3. 풀이 전략 흐름\n~~~text\n① 정의역 메모: 분모 ≠ 0, 짝수 근호 안 ≥ 0, 로그 안 > 0\n② 유형 판별 → 첫 수\n③ 위험 조작을 썼다면 표시(★)\n④ 후보 구하기\n⑤ ★가 있으면 원래 식에 대입 / 정의역 대조\n⑥ 지시어에 맞게 답: exact 또는 rounded, 해집합 또는 interval notation\n⑦ (선택) Desmos에서 y = 좌변, y = 우변 교점으로 그래프 확인\n~~~\n### 미국 시험 지시어\n| 지시어 | 뜻 | 답 형식 |\n|---|---|---|\n| Solve | 해를 구하라 | x = … 또는 해집합 { } |\n| Simplify | 식을 간단히 하라(해 아님) | 식 |\n| Find all real solutions | 실수해만 | 복소수해 제외 |\n| Find all solutions | 복소수해 포함일 수 있음 | a ± bi 포함 |\n| Give the exact answer | 반올림 금지 | log₂5 − 1, √3 등 |\n| Round to the nearest hundredth | 소수 둘째 자리 | 1.32 |\n\n## 4. 파이썬으로 검산\n~~~python\nimport math\ndef verify(cands, lhs, rhs, domain=lambda x: True):\n    keep = []\n    for x in cands:\n        ok = domain(x) and math.isclose(lhs(x), rhs(x), abs_tol=1e-9)\n        tag = '해' if ok else '버림'\n        print(f'  x = {x}: {tag}')\n        if ok:\n            keep.append(x)\n    return keep\nprint('log₂x + log₂(x − 2) = 3')\ns1 = verify([4, -2], lambda x: math.log2(x) + math.log2(x - 2), lambda x: 3, lambda x: x > 2)\nprint('|x − 1| = 2x + 4')\ns2 = verify([-5, -1], lambda x: abs(x - 1), lambda x: 2*x + 4)\nassert s1 == [4] and s2 == [-1]\n~~~\n~~~python\nimport math\nfor x in (27, -8):                  # x^(2/3) − x^(1/3) − 6 = 0, u = ∛x\n    u = math.cbrt(x)\n    print(f'x = {x:>3}: u = {u:.0f}, 좌변 = {u*u - u - 6:.1f}')\n    assert math.isclose(u*u - u - 6, 0, abs_tol=1e-9)\nx = math.log(5) / math.log(2) - 1   # 2^(x+1) = 5 의 exact 해 log₂5 − 1\nprint(f'2^(x+1) = 5 → x = log₂5 − 1 ≈ {x:.4f} ≈ {x:.2f}')\nassert math.isclose(2 ** (x + 1), 5)\n~~~\n- verify 함수처럼 \"후보 → 정의역 → 원래 식 대입\"을 하나의 습관으로 만들면 유형이 달라도 검산 절차는 같다.\n\n## 5. 흔한 실수와 함정\n- **변수로 나누기**: 2x³ = 8x → x² = 4 → x = ±2. x = 0을 잃었다. 정답 {−2, 0, 2}.\n- **± 누락**: (x − 2)² = 16 → x = 6만. 정답 {−2, 6}.\n- **정의역 확장 외근을 그대로 답함**: 로그방정식의 x = −2.\n- **절댓값 경우 나누기 후 검산 생략**: |x − 1| = 2x + 4의 x = −5.\n- **제외값과 같은 후보를 답함**: x/(x − 3) = 3/(x − 3) + 2를 풀어 x = 3이라고 답함. 3은 제외값이라 해 없음(∅).\n- **u-치환 후 되돌리기 누락**: u = 3, −2를 답으로 적음. x = u³으로 되돌려 27, −8.\n- **중간 반올림**: 지수방정식에서 log 값을 중간에 1.3으로 반올림하면 최종 답이 달라질 수 있다. 끝에서 한 번만 반올림.\n- **지시어 무시**: exact를 요구했는데 1.32만 쓰거나, Solve를 Simplify처럼 처리.\n\n## 6. 초음파·의료 맥락 (자연스러울 때만)\n- 초음파 물리 공식(c = fλ, 거리 = 속도 × 시간/2, dB 식)을 특정 변수에 대해 푸는 문제도 결국 이 표의 한 유형이다. 예: 10·log₁₀(I₂/I₁) = 3을 I₂/I₁에 대해 풀면 로그방정식 → 10^0.3 ≈ 2(3 dB ≈ 2배). 상세는 '로그 척도: 데시벨과 비율' 주제.\n- 물리량은 양수라는 정의역이 외근을 거르는 추가 필터가 된다.\n\n> 메타인지 포인트: 풀이가 끝났을 때 \"내가 쓴 조작 중 해집합을 바꾸는 것이 있었나?\"를 표 기준으로 점검한다. 있었다면 검산은 의무이고, 없었다면 검산은 계산 확인이다. 이 구분을 말로 설명할 수 있어야 시험에서 시간을 어디에 쓸지 스스로 결정할 수 있다.",
 "sum": "방정식은 미지수의 위치(분모·근호·절댓값·지수·로그)와 이차형 구조, 정의역으로 유형을 판별해 첫 수를 고른다. 변수식 곱하기·짝수 거듭제곱·로그 합치기·우변이 변수식인 절댓값 경우 나누기는 외근(extraneous solution)을 만들고, 변수식으로 나누기·± 누락은 해를 잃게(lose solutions) 하므로, 이런 조작 뒤에는 원래 식 검산과 정의역 대조가 풀이의 일부다.",
 "terms": [
  {
   "en": "equivalent equation",
   "ko": "동치 방정식",
   "d": "해집합이 같은 방정식. 동치 변형만 쓰면 외근이 생기지 않음"
  },
  {
   "en": "extraneous solution",
   "ko": "외근",
   "d": "변형 과정에서 생겼지만 원래 식을 만족하지 않는 값"
  },
  {
   "en": "quadratic in form",
   "ko": "이차형",
   "d": "au² + bu + c = 0 꼴로 바꿀 수 있는 방정식. \"equations quadratic in form\""
  },
  {
   "en": "u-substitution",
   "ko": "u-치환",
   "d": "반복되는 식을 u로 두는 기법. 끝에 원래 변수로 되돌려야 함"
  },
  {
   "en": "exact answer",
   "ko": "정확한 답",
   "d": "반올림하지 않은 형태. \"Give the exact answer\" 지시"
  },
  {
   "en": "approximate answer",
   "ko": "근사값",
   "d": "\"Round to the nearest tenth/hundredth\" 지시에 맞춘 소수"
  },
  {
   "en": "solution set",
   "ko": "해집합",
   "d": "{−2, 0, 2}처럼 모든 해의 집합. 해가 없으면 ∅"
  },
  {
   "en": "check (verify) the solution",
   "ko": "해를 검산하다",
   "d": "원래 식에 대입해 확인. \"Check your answers in the original equation\""
  },
  {
   "en": "real solution",
   "ko": "실수해",
   "d": "\"Find all real solutions\"는 복소수해 제외"
  },
  {
   "en": "domain restriction",
   "ko": "정의역 제한",
   "d": "분모 ≠ 0, 짝수 근호 안 ≥ 0, 로그 안 > 0 같은 조건"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Solve: x⁴ − 5x² + 4 = 0",
   "steps": [
    "① 이차형 → u = x²: u² − 5u + 4 = 0",
    "② (u − 1)(u − 4) = 0 → u = 1, 4",
    "③ x² = 1 → x = ±1, x² = 4 → x = ±2",
    "④ 해집합 {−2, −1, 1, 2}"
   ],
   "ans": "x = −2, −1, 1, 2",
   "py": "sols = [-2, -1, 1, 2]\nassert all(x**4 - 5*x**2 + 4 == 0 for x in sols)\nassert [x for x in range(-50, 51) if x**4 - 5*x**2 + 4 == 0] == sols\nprint(sols)"
  },
  {
   "lvl": 2,
   "q": "Solve: 2x³ = 8x",
   "steps": [
    "① 나누지 말고 0으로 정리: 2x³ − 8x = 0",
    "② 공통인수: 2x(x² − 4) = 0",
    "③ 2x(x − 2)(x + 2) = 0",
    "④ x = 0, 2, −2"
   ],
   "ans": "x = −2, 0, 2",
   "py": "sols = [-2, 0, 2]\nassert all(2*x**3 == 8*x for x in sols)\nassert [x for x in range(-50, 51) if 2*x**3 == 8*x] == sols\nprint(sols)"
  },
  {
   "lvl": 2,
   "q": "Solve and check: |x − 1| = 2x + 4",
   "steps": [
    "① 숨은 조건: 우변 2x + 4 ≥ 0 → x ≥ −2",
    "② 경우 1: x − 1 = 2x + 4 → x = −5",
    "③ 경우 2: −(x − 1) = 2x + 4 → −x + 1 = 2x + 4 → x = −1",
    "④ 검산: x = −5 → |−6| = 6, 우변 −6 ✗ / x = −1 → |−2| = 2, 우변 2 ✓"
   ],
   "ans": "x = −1",
   "py": "cands = [-5, -1]\ngood = [x for x in cands if abs(x - 1) == 2*x + 4]\nassert good == [-1]\nprint(good)"
  },
  {
   "lvl": 2,
   "q": "Solve: log₂x + log₂(x − 2) = 3",
   "steps": [
    "① 정의역: x > 0이고 x − 2 > 0 → x > 2",
    "② 합치기: log₂(x(x − 2)) = 3",
    "③ 지수형: x(x − 2) = 2³ = 8 → x² − 2x − 8 = 0",
    "④ (x − 4)(x + 2) = 0 → 후보 4, −2",
    "⑤ 정의역 대조: −2 버림 → x = 4"
   ],
   "ans": "x = 4",
   "py": "import math\nx = 4\nassert math.isclose(math.log2(x) + math.log2(x - 2), 3)\nassert not (-2 > 2)\nprint('x =', x)"
  },
  {
   "lvl": 3,
   "q": "Find all real solutions: x^(2/3) − x^(1/3) − 6 = 0",
   "steps": [
    "① 이차형 → u = x^(1/3): u² − u − 6 = 0",
    "② (u − 3)(u + 2) = 0 → u = 3, −2",
    "③ 되돌리기: x = u³ → x = 27, x = −8",
    "④ 검산: ∛27 = 3 → 9 − 3 − 6 = 0 ✓ / ∛(−8) = −2 → 4 + 2 − 6 = 0 ✓"
   ],
   "ans": "x = −8 또는 x = 27",
   "py": "import math\nsols = [-8, 27]\nfor x in sols:\n    u = math.cbrt(x)\n    assert math.isclose(u*u - u - 6, 0, abs_tol=1e-9)\nprint(sols)"
  },
  {
   "lvl": 3,
   "q": "Solve 2^(x+1) = 5. Give the exact answer, then round to the nearest hundredth.",
   "steps": [
    "① 같은 밑으로 못 바꿈 → 양변 로그(또는 로그 정의)",
    "② x + 1 = log₂5",
    "③ exact: x = log₂5 − 1 = (ln 5)/(ln 2) − 1",
    "④ 계산: ln 5/ln 2 ≈ 2.3219 → x ≈ 1.3219 → 1.32 (끝에서 한 번만 반올림)"
   ],
   "ans": "x = log₂5 − 1 ≈ 1.32",
   "py": "import math\nx = math.log(5) / math.log(2) - 1\nassert math.isclose(2 ** (x + 1), 5)\nassert round(x, 2) == 1.32\nprint(f'{x:.4f} -> {x:.2f}')"
  }
 ],
 "traps": [
  {
   "wrong": "2x³ = 8x → 양변 ÷ 2x: x² = 4 → x = ±2. 답 {−2, 2}",
   "why": "2x가 0일 수 있는데(x = 0) 그 식으로 나누어 해 x = 0을 잃었다. 2·0³ = 8·0 = 0이므로 0도 해다.",
   "fix": "2x³ − 8x = 0 → 2x(x − 2)(x + 2) = 0 → {−2, 0, 2}",
   "py": "assert 2*0**3 == 8*0\nprint([-2, 0, 2])"
  },
  {
   "wrong": "(x − 2)² = 16 → 양변 제곱근: x − 2 = 4 → x = 6",
   "why": "제곱근을 씌울 때 √(A²) = |A|이므로 x − 2 = ±4여야 한다. 음수 쪽 해를 잃었다.",
   "fix": "x − 2 = ±4 → x = 6 또는 x = −2",
   "py": "assert all((x - 2)**2 == 16 for x in (6, -2))\nprint([-2, 6])"
  },
  {
   "wrong": "log₂x + log₂(x − 2) = 3 → x² − 2x − 8 = 0 → x = 4, −2. 답 x = 4, −2",
   "why": "로그를 합치면서 정의역이 x > 2에서 x(x − 2) > 0으로 넓어졌다. x = −2에서는 log₂(−2)가 정의되지 않는다.",
   "fix": "원래 정의역 x > 2로 대조 → x = 4만 해"
  },
  {
   "wrong": "|x − 1| = 2x + 4 → x − 1 = 2x + 4 또는 x − 1 = −(2x + 4) → x = −5, −1. 답 {−5, −1}",
   "why": "우변이 변수식이라 우변 ≥ 0 조건이 숨어 있는데 검산하지 않았다. x = −5이면 우변이 −6으로 음수, 절댓값과 같을 수 없다.",
   "fix": "검산으로 x = −5를 버림 → x = −1",
   "py": "assert abs(-5 - 1) != 2*(-5) + 4 and abs(-1 - 1) == 2*(-1) + 4\nprint(-1)"
  },
  {
   "wrong": "x/(x − 3) = 3/(x − 3) + 2 → 양변 × (x − 3): x = 3 + 2(x − 3) → x = 2x − 3 → x = 3. 답 x = 3",
   "why": "처음에 제외값 x ≠ 3을 적지 않았다. x = 3이면 분모가 0이라 원래 식이 정의되지 않는다.",
   "fix": "유일한 후보가 제외값이므로 해 없음(no solution, ∅)"
  }
 ],
 "essay": {
  "q": "방정식의 유형을 판별해 첫 수를 고르는 전략을 정리하고, 외근을 만드는 조작과 해를 잃는 조작을 구분해 설명한 뒤, 유형과 관계없이 적용되는 검산 절차를 제시하라.",
  "intro": "방정식 풀이는 개별 공식보다 유형 판별, 위험 조작 인식, 검산이라는 공통 절차를 갖추었는지가 정확도를 결정한다.",
  "body": [
   "유형 판별: 미지수가 분모·근호·절댓값·지수·로그·다항 중 어디에 있는지, 이차형(quadratic in form) 구조가 있는지, 정의역 제한이 무엇인지를 보고 첫 수(LCD 곱하기, 근호 고립, 경우 나누기, u-치환, 로그 변환)를 정한다.",
   "외근을 만드는 조작: 변수식 곱하기, 짝수 거듭제곱, 로그 합치기, 우변이 변수식인 절댓값 경우 나누기는 원래 식보다 넓은 해집합을 만든다. 예로 |x − 1| = 2x + 4의 x = −5는 외근(extraneous solution)이다.",
   "해를 잃는 조작: 2x³ = 8x를 x로 나누거나 (x − 2)² = 16에서 ±를 빠뜨리면 x = 0, x = −2를 잃는다. 나누기 대신 인수분해, 제곱근에는 ±가 원칙이다.",
   "공통 검산 절차: 정의역을 먼저 메모하고, 위험 조작을 표시해 두었다가 후보를 원래 식에 대입하고 정의역과 대조한 뒤, exact answer와 반올림 지시에 맞게 답한다. Desmos 교점으로 그래프 확인도 가능하다."
  ],
  "concl": "해집합을 바꾸는 조작의 목록을 기준으로 검산의 필요성을 판단하면, 어떤 유형이든 같은 절차로 빠짐없이 정확한 해를 얻을 수 있다.",
  "kw": [
   "extraneous",
   "lose solutions",
   "u-substitution",
   "domain",
   "check",
   "exact answer",
   "equivalent",
   "인수분해"
  ]
 },
 "rel": [
  "pe-rational-equations",
  "pe-radical-equations",
  "el-exp-log-equations"
 ],
 "runs": [
  "log₂x + log₂(x − 2) = 3\n  x = 4: 해\n  x = -2: 버림\n|x − 1| = 2x + 4\n  x = -5: 버림\n  x = -1: 해",
  "x =  27: u = 3, 좌변 = 0.0\nx =  -8: u = -2, 좌변 = 0.0\n2^(x+1) = 5 → x = log₂5 − 1 ≈ 1.3219 ≈ 1.32"
 ]
}
);
