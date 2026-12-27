/* 대수 코넬 노트 데이터 (pe4) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "pe-power-functions",
 "s": "pe",
 "area": "다항함수",
 "title": "거듭제곱 함수와 근호 함수",
 "kw": [
  "power function",
  "square root function",
  "cube root function",
  "rational exponent",
  "inverse square law",
  "domain",
  "even root",
  "odd root"
 ],
 "cues": [
  [
   "f(x) = x^(m/n)(기약분수)의 정의역을 판단할 때 첫 수는? 지수가 음수면 무엇이 더해지나?",
   "분모 n(근호의 지수, index)이 짝수인지 홀수인지 먼저 본다. 짝수면 짝수 제곱근 아래가 0 이상이어야 하므로 x ≥ 0, 홀수면 음수의 세제곱근도 실수라 모든 실수다. 지수가 음수면 x^(−p) = 1/xᵖ이므로 x ≠ 0이 추가된다."
  ],
  [
   "0 < x < 1에서 x³ < x² < x이고 x > 1에서는 x < x² < x³인 이유는?",
   "1보다 작은 양수를 곱하면 값이 작아지고, 1보다 큰 수를 곱하면 커지기 때문이다. 그래서 거듭제곱 함수 그래프들은 모두 (0, 0)과 (1, 1)을 지나며, 그 사이에서는 지수가 클수록 아래, x > 1에서는 지수가 클수록 위에 있다. √x = x^(1/2)는 반대로 (0, 1)에서 x보다 위에 있다."
  ],
  [
   "양의 정수 n에 대해 y = xⁿ 그래프가 n이 짝수면 y축 대칭, 홀수면 원점 대칭인 이유는?",
   "(−x)ⁿ은 n이 짝수면 xⁿ, 홀수면 −xⁿ이다. 그래서 짝수 거듭제곱은 even function(f(−x) = f(x))이라 y축 대칭 U자 모양이고, 홀수 거듭제곱은 odd function(f(−x) = −f(x))이라 원점 대칭 S자 모양이다. ∛x도 홀수 근이라 원점 대칭이다."
  ],
  [
   "역제곱 법칙(inverse square law) 문제에서 첫 수는? 비례상수 k를 꼭 구해야 하나?",
   "I = k/d²이면 같은 k를 공유하므로 비율 I₂/I₁ = (d₁/d₂)²로 바로 푼다. 거리를 2배로 하면 세기는 1/4, 3배면 1/9이다. k는 구하지 않아도 되며, 비율로 풀면 단위 실수도 줄어든다."
  ],
  [
   "Find the domain of f(x) = √(6 − 2x). Write your answer in interval notation.",
   "짝수 제곱근 아래가 0 이상이어야 하므로 6 − 2x ≥ 0, 양변을 −2로 나누면 부등호가 뒤집혀 x ≤ 3이다. 끝점 3은 √0 = 0으로 정의되므로 포함해 (−∞, 3]이다."
  ],
  [
   "같은 출력(power)에서 초음파 빔 지름을 절반으로 줄이면 세기(intensity)는 몇 배가 되나?",
   "세기는 출력 ÷ 면적(I = P/A)이고 원형 빔 면적 A = π(d/2)²은 지름의 제곱에 비례한다. 지름이 1/2이면 면적은 1/4이므로 세기는 4배가 된다. 이는 지름에 대한 역제곱 관계 I ∝ 1/d²이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **power function**: f(x) = k·xᵖ (k, p는 상수). 지수 p가 변수가 아니라 **상수**라는 점이 지수함수 b^x와의 차이다.\n- p가 양의 정수 → 다항식의 기본 블록(x², x³). p = 1/2, 1/3 → **근호 함수** √x, ∛x. p = −1, −2 → 반비례·**역제곱**.\n- 이 과목에서 자주 묻는 것: **정의역(interval notation)**, 그래프 모양·대칭, (0, 1)과 (1, ∞)에서의 크기 비교, 두 점으로 k·p 결정, 역제곱 비율 문제.\n\n| 지수 p | 예 | 정의역 | 모양·대칭 |\n|---|---|---|---|\n| 양의 짝수 | x², x⁴ | 모든 실수 | U자, y축 대칭(even) |\n| 양의 홀수 | x³, x⁵ | 모든 실수 | S자, 원점 대칭(odd) |\n| 1/2 (짝수 근) | √x | [0, ∞) | 반쪽 포물선, 증가 |\n| 1/3 (홀수 근) | ∛x | 모든 실수 | 원점 대칭, 증가 |\n| −1 | 1/x | x ≠ 0 | 쌍곡선, 원점 대칭 |\n| −2 | 1/x² | x ≠ 0 | 양쪽 모두 양수, y축 대칭 |\n\n## 2. 원리\n### 유리지수와 근호\n- x^(m/n) = (ⁿ√x)ᵐ = ⁿ√(xᵐ). **분모 n이 근의 지수(index)**, 분자 m이 거듭제곱.\n- 짝수 index: 음수의 실수 제곱근이 없으므로 아래 식 ≥ 0. 분모에 있으면 > 0.\n- 홀수 index: ∛(−8) = −2처럼 음수도 가능. 그래서 정의역이 모든 실수.\n- 주의: √(x²) = 절댓값 x(=|x|)이지 x가 아니다. x = −3이면 √9 = 3.\n### 크기 비교와 (1, 1)\n- 모든 xᵖ(p > 0)은 (0, 0)과 (1, 1)을 지난다. (0, 1)에서 지수가 클수록 작고, (1, ∞)에서 지수가 클수록 크다.\n- 끝 행동: x → ∞일 때 p > 0이면 ∞, p < 0이면 0으로 (x축이 수평 점근선).\n### 역제곱(inverse square)\n- 점에서 사방으로 퍼지는 에너지는 반지름 d인 구 표면(4πd²)에 나뉘므로 이상적 조건에서 I ∝ 1/d².\n- 초음파에서는 **세기 = 출력 ÷ 빔 면적**(W/cm²)이 기본 정의다. 원형 빔이면 A = π(d/2)²라 같은 출력에서 I ∝ 1/(지름)².\n\n| 변화 | 역제곱 I ∝ 1/d² | 반비례 I ∝ 1/d | 제곱 I ∝ d² |\n|---|---|---|---|\n| d × 2 | I × 1/4 | I × 1/2 | I × 4 |\n| d × 3 | I × 1/9 | I × 1/3 | I × 9 |\n| d × 1/2 | I × 4 | I × 2 | I × 1/4 |\n\n## 3. 풀이 절차\n~~~text\n정의역 (근호 함수)\n① 짝수 근 아래 ≥ 0 (분모에 있으면 > 0), 홀수 근은 제한 없음\n② 분모 ≠ 0, 음의 지수 → 밑 ≠ 0\n③ 조건들을 모두 만족하는 교집합 → interval notation\n\n두 점으로 y = k·xᵖ 결정: (1, 3), (4, 24)\n① x = 1 대입 → k = 3\n② 24 = 3·4ᵖ → 4ᵖ = 8 → 2^(2p) = 2³ → p = 3/2\n③ y = 3x^(3/2), 검산 x = 4: 3·8 = 24 ✓\n~~~\n### 변환된 근호 함수의 정의역·치역\n- f(x) = a√(x − h) + k는 √x를 오른쪽 h, 위로 k 이동(a < 0이면 x축 대칭). 출발점(endpoint)이 (h, k)로 옮겨진다.\n- 정의역은 x ≥ h → [h, ∞). 치역은 a > 0이면 [k, ∞), a < 0이면 (−∞, k].\n- √(−x)는 y축 대칭이라 정의역이 (−∞, 0]. \"음수 부호가 근호 안에 있으면 왼쪽으로 뻗는다\"로 기억.\n~~~text\nf(x) = −2√(x + 1) + 3\n① 출발점: x + 1 = 0 → (−1, 3)\n② 정의역: x + 1 ≥ 0 → [−1, ∞)\n③ a = −2 < 0 → 아래로 뻗음 → 치역 (−∞, 3]\n④ 점 하나 검산: x = 3 → −2·2 + 3 = −1 (치역 안 ✓)\n~~~\n- 영어 word problem 표현: \"y varies directly as the square root of x\" → y = k√x, \"varies inversely as the cube of x\" → y = k/x³. 동사 뒤 \"the square of\"가 지수를 정한다 — 상세는 \"일차 모델과 변화(직접·역·결합 변동)\" 주제.\n\n## 4. 파이썬으로 검산\n~~~python\nxs = [0.25, 0.5, 1, 2, 4]\nprint(' x      √x      x      x²      x³')\nfor x in xs:\n    print(f'{x:<6} {x**0.5:<7.3f} {x:<6} {x**2:<7.3f} {x**3:.3f}')\nassert all(x**3 < x**2 < x < x**0.5 for x in (0.25, 0.5))\nassert all(x**0.5 < x < x**2 < x**3 for x in (2, 4))\n~~~\n~~~python\nimport math\nprint('(-8) ** (1/3) =', (-8) ** (1/3))       # 파이썬은 복소수 주근을 돌려줌\nprint('math.cbrt(-8) =', math.cbrt(-8))        # 실수 세제곱근\nassert math.cbrt(-8) == -2\nP = 0.020                                      # 가상의 출력 20 mW = 0.020 W\nfor d_mm in (4, 2):\n    A = math.pi * (d_mm / 10 / 2) ** 2         # cm²\n    print(f'지름 {d_mm} mm → 세기 {P / A:.2f} W/cm²')\nassert math.isclose((P / (math.pi * 0.1**2)) / (P / (math.pi * 0.2**2)), 4)\n~~~\n\n## 5. 흔한 실수와 함정\n- **계산기·파이썬의 음수 유리지수**: (−8)^(1/3)을 파이썬은 복소수로 계산한다. 교재의 실수 세제곱근은 −2. Desmos 등에서도 표기를 ∛로 쓰면 안전하다.\n- **√(x²) = x**: 틀림. 절댓값 x.\n- **끝점 포함 여부**: √(x − 3)은 [3, ∞), 1/√(x − 3)은 (3, ∞).\n- **부등호 뒤집기**: 6 − 2x ≥ 0에서 −2로 나누면 x ≤ 3.\n- **역제곱을 반비례로**: 거리 2배 → 세기 1/2(틀림), 1/4(맞음).\n- **\"지수가 크면 항상 크다\"**: (0, 1)에서는 반대.\n- **power function과 exponential function 혼동**: x²(지수 고정)과 2^x(밑 고정)는 다른 함수 — 상세는 \"지수함수와 그래프\" 주제.\n\n## 6. 초음파·의료 맥락 (자연스러울 때만)\n- 세기 I = P/A: 빔을 집속해 면적을 줄이면 같은 출력에서 세기가 커진다(초점 부위). 지름 비율의 제곱으로 판단.\n- 역제곱 법칙은 점광원 복사(빛·X선 등)의 이상적 모델에서 쓰이는 일반 물리 관계이며, 이 과목에서는 비율 계산 연습용이다. 실제 임상 선량 판단에는 쓰지 않는다.\n\n> 메타인지 포인트: \"√x의 정의역은 x ≥ 0\"을 외웠어도 √(6 − 2x), ∛x, 1/√x처럼 형태가 바뀌면 틀리기 쉽다. 정의역을 쓴 뒤 경계값과 경계 밖 값 하나를 대입해 정의되는지 직접 확인하라.",
 "sum": "Power function f(x) = k·xᵖ는 지수 p가 상수인 함수로, p가 양의 정수면 다항식 블록, 1/2·1/3이면 √x·∛x 근호 함수, 음수면 1/x·1/x² 같은 반비례·역제곱이 된다. 정의역은 근의 index가 짝수인지(x ≥ 0)와 음의 지수(x ≠ 0)로 판단하고, inverse square law I ∝ 1/d²는 비율 (d₁/d₂)²로 풀며 초음파 세기 I = P/A에서도 같은 관계가 나타난다.",
 "terms": [
  {
   "en": "power function",
   "ko": "거듭제곱 함수",
   "d": "f(x) = kxᵖ. 지수가 고정, 밑이 변수 — exponential function과 반대"
  },
  {
   "en": "square root function",
   "ko": "제곱근 함수",
   "d": "f(x) = √x. 정의역 [0, ∞)"
  },
  {
   "en": "cube root function",
   "ko": "세제곱근 함수",
   "d": "f(x) = ∛x. 정의역·치역 모두 실수 전체"
  },
  {
   "en": "radicand",
   "ko": "근호 안의 식",
   "d": "√ 아래 식. \"the radicand must be nonnegative\""
  },
  {
   "en": "index (of a radical)",
   "ko": "근의 지수",
   "d": "ⁿ√x의 n. 짝수 index면 음수 불가"
  },
  {
   "en": "rational exponent",
   "ko": "유리지수",
   "d": "x^(m/n) = (ⁿ√x)ᵐ"
  },
  {
   "en": "inverse square law",
   "ko": "역제곱 법칙",
   "d": "I = k/d². \"If the distance is doubled, the intensity is quartered\""
  },
  {
   "en": "vary inversely as the square",
   "ko": "제곱에 반비례하다",
   "d": "word problem 표현. \"I varies inversely as the square of d\""
  },
  {
   "en": "nonnegative",
   "ko": "음이 아닌(0 이상)",
   "d": "\"positive\"(> 0)와 구별. 정의역 조건에서 자주 나옴"
  },
  {
   "en": "intensity",
   "ko": "세기",
   "d": "초음파에서 출력 ÷ 면적(W/cm²)"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Find the domain of f(x) = √(6 − 2x). Write your answer in interval notation.",
   "steps": [
    "① 짝수 근: 6 − 2x ≥ 0",
    "② −2x ≥ −6 → 음수로 나누니 부등호 반전: x ≤ 3",
    "③ 끝점 3 포함: (−∞, 3]"
   ],
   "ans": "(−∞, 3]",
   "py": "import math\nf = lambda x: math.sqrt(6 - 2 * x)\nassert f(3) == 0 and f(-10) > 0\ntry:\n    f(3.01); ok = True\nexcept ValueError:\n    ok = False\nassert not ok\nprint('domain: (-inf, 3]')"
  },
  {
   "lvl": 2,
   "q": "Find the domain of g(x) = ∛(x − 4) + 1/√(x + 2). Write your answer in interval notation.",
   "steps": [
    "① ∛(x − 4): 홀수 근 → 제한 없음",
    "② 1/√(x + 2): 짝수 근이 분모 → x + 2 > 0 → x > −2",
    "③ 교집합: (−2, ∞)"
   ],
   "ans": "(−2, ∞)",
   "py": "import math\ng = lambda x: math.cbrt(x - 4) + 1 / math.sqrt(x + 2)\nassert math.isclose(g(-1.99), math.cbrt(-5.99) + 1 / math.sqrt(0.01))\nfor bad in (-2, -3):\n    try:\n        g(bad); raise SystemExit('should fail')\n    except (ValueError, ZeroDivisionError):\n        pass\nprint('domain: (-2, inf)')"
  },
  {
   "lvl": 2,
   "q": "Evaluate f(x) = x^(2/3) at x = −8 and at x = 27 without a calculator.",
   "steps": [
    "① x^(2/3) = (∛x)²",
    "② f(−8) = (∛(−8))² = (−2)² = 4",
    "③ f(27) = (∛27)² = 3² = 9"
   ],
   "ans": "f(−8) = 4, f(27) = 9",
   "py": "import math\nf = lambda x: math.cbrt(x) ** 2\nassert math.isclose(f(-8), 4) and math.isclose(f(27), 9)\nprint('f(-8) =', round(f(-8), 9), ' f(27) =', round(f(27), 9))"
  },
  {
   "lvl": 2,
   "q": "The intensity I of a light source varies inversely as the square of the distance d. If I = 36 units at d = 2 m, find I at d = 6 m.",
   "steps": [
    "① I = k/d² → 비율 I₂/I₁ = (d₁/d₂)²",
    "② (2/6)² = 1/9",
    "③ I₂ = 36 × 1/9 = 4 units",
    "④ (확인) k = 36·4 = 144, 144/36 = 4 ✓"
   ],
   "ans": "I = 4 units",
   "py": "k = 36 * 2**2\nI6 = k / 6**2\nassert I6 == 36 * (2 / 6) ** 2 == 4\nprint('k =', k, ' I(6) =', I6)"
  },
  {
   "lvl": 3,
   "q": "(가상의 값) An ultrasound beam has power 20 mW. Find the intensity in W/cm² when the beam diameter is 4 mm and when it is 2 mm. Round to the nearest hundredth.",
   "steps": [
    "① I = P/A, P = 0.020 W, A = π(d/2)² (cm 단위로 변환)",
    "② d = 4 mm = 0.4 cm → A = π(0.2)² ≈ 0.1257 cm² → I ≈ 0.16 W/cm²",
    "③ d = 2 mm = 0.2 cm → A = π(0.1)² ≈ 0.0314 cm² → I ≈ 0.64 W/cm²",
    "④ 지름 1/2 → 면적 1/4 → 세기 4배 (0.16 × 4 ≈ 0.64) ✓"
   ],
   "ans": "≈ 0.16 W/cm² (4 mm), ≈ 0.64 W/cm² (2 mm)",
   "py": "import math\nP = 0.020\nI = {d: P / (math.pi * (d / 10 / 2) ** 2) for d in (4, 2)}\nassert round(I[4], 2) == 0.16 and round(I[2], 2) == 0.64\nassert math.isclose(I[2] / I[4], 4)\nprint({d: round(v, 4) for d, v in I.items()})"
  },
  {
   "lvl": 3,
   "q": "A power function y = kxᵖ passes through (1, 3) and (4, 24). Find k and p, then find y when x = 9.",
   "steps": [
    "① (1, 3): 3 = k·1ᵖ → k = 3",
    "② (4, 24): 24 = 3·4ᵖ → 4ᵖ = 8",
    "③ 2^(2p) = 2³ → p = 3/2",
    "④ y(9) = 3·9^(3/2) = 3·27 = 81"
   ],
   "ans": "k = 3, p = 3/2, y(9) = 81",
   "py": "import math\nk, p = 3, 1.5\ny = lambda x: k * x ** p\nassert math.isclose(y(1), 3) and math.isclose(y(4), 24) and math.isclose(y(9), 81)\nprint('y(9) =', y(9))"
  }
 ],
 "traps": [
  {
   "wrong": "파이썬으로 (−8) ** (1/3)을 계산하니 복소수가 나왔다 → \"∛(−8)은 실수가 아니다\"",
   "why": "파이썬의 ** 는 음수 밑에 분수 지수를 주면 복소수 주근(principal root)을 돌려준다. 실수 범위의 세제곱근은 존재한다",
   "fix": "∛(−8) = −2 ((−2)³ = −8). 파이썬에서는 math.cbrt(−8) 사용",
   "py": "import math\nassert math.cbrt(-8) == -2 and (-2) ** 3 == -8\nprint(math.cbrt(-8))"
  },
  {
   "wrong": "√(x²) = x이므로 √((−5)²) = −5",
   "why": "√는 0 이상의 주제곱근(principal square root)만 돌려준다. √25 = 5",
   "fix": "√(x²) = |x|. √((−5)²) = 5"
  },
  {
   "wrong": "f(x) = 1/√(x − 3)의 정의역: [3, ∞)",
   "why": "x = 3이면 분모가 √0 = 0이 되어 정의되지 않는다. 근호가 분모에 있으면 등호를 뺀다",
   "fix": "x − 3 > 0 → (3, ∞)"
  },
  {
   "wrong": "광원에서 거리를 2배로 하면 세기는 절반이 된다 (I ∝ 1/d²)",
   "why": "역제곱이므로 2배의 제곱 4로 나눠야 한다. 반비례(1/d)와 혼동",
   "fix": "I₂ = I₁·(1/2)² = I₁/4",
   "py": "I1 = 100\nassert I1 * (1 / 2) ** 2 == 25\nprint('I2 =', I1 * (1 / 2) ** 2)"
  },
  {
   "wrong": "지수가 클수록 값이 크니까 x = 0.5에서 x³ > x²",
   "why": "0 < x < 1이면 곱할수록 작아진다. 0.5³ = 0.125 < 0.5² = 0.25",
   "fix": "(0, 1)에서는 x³ < x² < x, (1, ∞)에서만 x < x² < x³"
  }
 ],
 "essay": {
  "q": "거듭제곱 함수 kxᵖ의 지수 p에 따라 정의역·그래프 모양·끝 행동이 어떻게 달라지는지 체계적으로 설명하고, 역제곱 관계를 비율로 푸는 방법을 초음파 세기 예와 함께 서술하라.",
  "intro": "Power function kxᵖ는 지수 p 하나로 정의역·대칭·증가 양상이 결정되므로, p를 \"양의 정수, 유리수(근호), 음수\" 세 갈래로 나눠 판단하면 된다.",
  "body": [
   "양의 정수: 짝수면 even function(y축 대칭 U자), 홀수면 odd function(원점 대칭 S자)이며 정의역은 모든 실수다.",
   "유리지수 x^(m/n): index n이 짝수면 radicand ≥ 0(분모면 > 0), 홀수면 제한이 없다. √x는 [0, ∞), ∛x는 실수 전체이고 √(x²) = |x|에 주의한다.",
   "음의 지수: x ≠ 0이고 x → ∞에서 0으로 가며(수평 점근선 y = 0), 1/x²은 inverse square 관계다.",
   "역제곱 비율: I = k/d²이면 I₂/I₁ = (d₁/d₂)²이므로 k 없이 푼다. 초음파 세기 I = P/A에서 원형 빔 면적은 지름 제곱에 비례하므로, 같은 출력에서 지름을 절반으로 하면 세기는 4배다."
  ],
  "concl": "지수 p의 종류로 정의역과 모양을 먼저 판단하고, 비례 관계는 비율로 풀어 대입 검산하는 습관이 이 주제의 핵심이다.",
  "kw": [
   "power function",
   "domain",
   "even",
   "odd",
   "index",
   "inverse square",
   "intensity",
   "정의역"
  ]
 },
 "rel": [
  "pe-poly-graphs",
  "pe-inverse-square-models",
  "fn-exponents-radicals"
 ],
 "runs": [
  "x      √x      x      x²      x³\n0.25   0.500   0.25   0.062   0.016\n0.5    0.707   0.5    0.250   0.125\n1      1.000   1      1.000   1.000\n2      1.414   2      4.000   8.000\n4      2.000   4      16.000  64.000",
  "(-8) ** (1/3) = (1.0000000000000002+1.7320508075688772j)\nmath.cbrt(-8) = -2.0\n지름 4 mm → 세기 0.16 W/cm²\n지름 2 mm → 세기 0.64 W/cm²"
 ]
},
{
 "id": "pe-rational-functions",
 "s": "pe",
 "area": "유리·근호·부등식",
 "title": "유리함수 그래프: 점근선과 구멍",
 "kw": [
  "rational function",
  "vertical asymptote",
  "horizontal asymptote",
  "oblique asymptote",
  "hole",
  "removable discontinuity",
  "end behavior",
  "intercept"
 ],
 "cues": [
  [
   "유리함수 그래프 문제에서 가장 먼저 할 일은? 왜 그 순서가 중요한가?",
   "분자와 분모를 인수분해하고, 공통인수를 약분하기 전에 정의역(분모 ≠ 0)을 먼저 기록한다. 약분되는 인수가 만드는 0은 구멍(hole)이고, 약분 후에도 분모에 남는 인수의 0만 수직 점근선(vertical asymptote)이다. 순서를 바꾸면 구멍을 놓치거나 점근선으로 잘못 판단한다."
  ],
  [
   "분자·분모 차수가 같을 때 수평 점근선이 최고차 계수의 비 a/b가 되는 이유는?",
   "분자와 분모를 모두 xⁿ으로 나누면 낮은 차수 항은 a₁/x, a₀/xⁿ처럼 되어 |x| → ∞일 때 0으로 간다. 남는 것은 aₙ/bₙ이므로 f(x) → a/b다. 분자 차수가 더 작으면 분자 쪽이 모두 0으로 가서 y = 0이 된다."
  ],
  [
   "그래프가 수평 점근선은 가로지를 수 있지만 수직 점근선은 가로지를 수 없는 이유는?",
   "수평 점근선은 |x|가 매우 클 때의 끝 행동(end behavior)만 설명하므로, 중간 x에서는 f(x)가 그 값을 가져도 된다. 수직 점근선 x = a는 함수가 정의되지 않고 |f(x)| → ∞인 곳이라 그 x에서 그래프 점이 있을 수 없다."
  ],
  [
   "사선 점근선(oblique/slant asymptote)은 언제 생기며 어떻게 구하나?",
   "분자 차수가 분모 차수보다 정확히 1 클 때 생긴다. long division(분모가 x − c면 조립제법)으로 나눈 몫 mx + b가 점근선이고, 나머지 항 r/d(x)는 |x| → ∞에서 0이 되므로 버린다. 차수가 2 이상 크면 직선 점근선이 없다."
  ],
  [
   "f(x) = (x² − 9)/(x² − x − 6)의 구멍, 수직·수평 점근선, 절편을 구하라.",
   "(x − 3)(x + 3)/((x − 3)(x + 2))이므로 x = 3에서 구멍이 생기고 약분식 (x + 3)/(x + 2)에 넣으면 구멍은 (3, 6/5)다. 수직 점근선은 x = −2, 차수가 같아 수평 점근선은 y = 1이다. x절편은 −3, y절편은 f(0) = −9/−6 = 3/2다."
  ],
  [
   "\"As x → −2⁺, f(x) → ?\"는 무엇을 묻나? f(x) = (x + 3)/(x + 2)로 답하라.",
   "x가 −2보다 큰 쪽(오른쪽)에서 −2에 다가갈 때 f(x)가 어디로 가는지 묻는다. 분자는 1에 가깝고 분모 x + 2는 아주 작은 양수이므로 f(x) → +∞다. 왼쪽(x → −2⁻)에서는 분모가 아주 작은 음수라 −∞이며, 이렇게 부호를 따져 점근선 근처 모양을 정한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **rational function**: f(x) = p(x)/q(x), p·q는 다항식, q ≠ 0. 정의역은 q(x) = 0인 x를 뺀 모든 실수.\n- 그래프의 뼈대는 **구멍(hole) → 수직 점근선(VA) → 수평/사선 점근선(HA/OA) → 절편 → 부호** 순서로 잡는다.\n- 핵심 판단 두 가지: ① 분모의 0이 **구멍인가 점근선인가**(약분 여부) ② **차수 비교**로 끝 행동 결정.\n\n| 차수 비교 (분자 n, 분모 m) | 끝 행동 | 예 |\n|---|---|---|\n| n < m | HA y = 0 | (3x² + 1)/(x³ − 2) |\n| n = m | HA y = aₙ/bₘ | (2x + 1)/(x − 3) → y = 2 |\n| n = m + 1 | OA y = 몫 (나눗셈) | (x² + 3x − 1)/(x − 2) → y = x + 5 |\n| n > m + 1 | 직선 점근선 없음 | x³/(x − 1) |\n\n## 2. 원리\n### 구멍 vs 수직 점근선\n- (x − 3)이 분자·분모에 모두 있으면 약분 후 식은 x = 3 근처에서 유한한 값으로 다가간다 → 그 한 점만 빠진 **removable discontinuity(구멍)**. 좌표는 약분식에 x = 3을 넣어 구한다.\n- 약분 후에도 분모에 남은 (x + 2)는 x → −2에서 분모 → 0, 분자 ≠ 0 → |f| → ∞ → **VA x = −2**.\n- 같은 인수가 분자에 더 많으면 구멍(그래프는 그 점에서 0에 다가감), 분모에 더 많으면 점근선.\n### 끝 행동\n- 분자·분모를 최고차 xᵐ으로 나누면 1/x, 1/x² 꼴 항은 0으로 간다 → 남는 계수의 비.\n- 사선: f(x) = 몫 + 나머지/분모, 나머지 차수 < 분모 차수이므로 그 분수 → 0.\n### VA 근처 모양 (중복도)\n- 분모 인수 (x − a)ᵏ: k 홀수 → 양쪽 부호가 반대(한쪽 +∞, 한쪽 −∞), k 짝수 → 양쪽 같은 부호.\n\n| 특징 | 찾는 방법 | 그래프에서 |\n|---|---|---|\n| hole | 약분되는 인수 = 0 | 빈 동그라미 한 점 |\n| VA | 약분 후 분모 = 0 | 세로 점선, 가로지르지 않음 |\n| HA / OA | 차수 비교 / 나눗셈 | 끝에서 다가감, 중간에서 가로지를 수 있음 |\n| x절편 | 약분 후 분자 = 0 | x축과 만남 |\n| y절편 | f(0) (0이 정의역에 있을 때) | y축과 만남 |\n\n## 3. 그래프 스케치 절차\n~~~text\nf(x) = (x² − 9)/(x² − x − 6)\n① 인수분해: (x − 3)(x + 3) / ((x − 3)(x + 2)),  정의역 x ≠ 3, −2\n② 구멍: x = 3 → 약분식 (x + 3)/(x + 2)에 대입 → (3, 6/5)\n③ VA: x = −2\n④ HA: 차수 같음 → y = 1/1 = 1\n⑤ 절편: x절편 −3, y절편 f(0) = 3/2\n⑥ 부호표: 구간 (−∞, −3), (−3, −2), (−2, ∞)에서 시험값 → +, −, +\n⑦ HA 교차 여부: (x + 3)/(x + 2) = 1 → 3 = 2 모순 → 교차 없음\n~~~\n### 정의역과 VA 근처 부호를 영어로 답하기\n- 정의역 interval notation: 위 예는 (−∞, −2) ∪ (−2, 3) ∪ (3, ∞). 구멍 x = 3도 빠진다.\n- \"Describe the behavior near the vertical asymptote\" → 네 가지를 답한다: x → −2⁻일 때와 x → −2⁺일 때 각각 +∞인지 −∞인지.\n- 판단법: 약분식 (x + 3)/(x + 2)에 −2보다 약간 작은 값(−2.01)과 큰 값(−1.99)을 넣어 부호만 본다. 분자 부호(+)와 분모 부호(−, +)를 곱하면 −∞, +∞.\n~~~text\nf(x) = (x² + 3x − 1)/(x − 2)  (사선 점근선 예)\n① 정의역 x ≠ 2, VA x = 2 (분자에 x = 2 넣으면 9 ≠ 0 → 약분 안 됨)\n② 조립제법 → f(x) = x + 5 + 9/(x − 2) → OA y = x + 5\n③ x → ∞: 9/(x − 2) > 0 → 그래프는 점근선 위쪽 / x → −∞: 아래쪽\n④ y절편 f(0) = 1/2, x절편 x² + 3x − 1 = 0 → x = (−3 ± √13)/2\n~~~\n\n## 4. 파이썬으로 검산\n~~~python\nfrom fractions import Fraction as F\nf = lambda x: F(x**2 - 9, x**2 - x - 6)\ng = lambda x: F(x + 3, x + 2)                  # 약분식\nprint('구멍 근처:', [float(f(F(3) + F(s, 1000))) for s in (-1, 1)], '→ 6/5 =', float(g(3)))\nassert g(3) == F(6, 5) and f(0) == F(3, 2)\nfor x in (-2.1, -2.01, -1.99, -1.9):\n    print(f'x = {x:<6} f(x) = {(x + 3) / (x + 2):9.2f}')\nprint('x = 1e6 →', round((1e12 - 9) / (1e12 - 1e6 - 6), 6), '(HA y = 1)')\n~~~\n~~~python\n# 사선 점근선: (x² + 3x − 1)/(x − 2) = x + 5 + 9/(x − 2)\nrow = [1]\nfor a in (3, -1):\n    row.append(a + row[-1] * 2)\nprint('조립제법 아래 줄:', row)                  # 몫 1, 5 / 나머지 9\nassert row == [1, 5, 9]\nfor x in (10, 100, 1000):\n    gap = (x**2 + 3*x - 1) / (x - 2) - (x + 5)\n    print(f'x = {x:<5} f(x) − (x + 5) = {gap:.4f}')\n~~~\n\n## 5. 흔한 실수와 함정\n- **약분 후 제한을 잊기**: (x² − 4)/(x − 2) = x + 2는 x ≠ 2일 때만. 그래프는 (2, 4)에 구멍.\n- **원래 분모로 VA 판단**: 약분되는 인수의 0은 VA가 아니다.\n- **\"점근선은 절대 안 닿는다\"**: 수평 점근선은 가로지를 수 있다. f(x) = c를 풀어 확인.\n- **차수 비교를 거꾸로**: 분자 차수가 작으면 y = 0. 계수비는 차수가 같을 때만.\n- **사선 점근선에 나머지 포함**: y = 몫만. 나머지/분모는 점근선 식에 넣지 않는다.\n- **interval notation으로 정의역**: (−∞, −2) ∪ (−2, 3) ∪ (3, ∞)처럼 구멍 값도 뺀다.\n\n## 6. 초음파·의료 맥락 (자연스러울 때만)\n- **평균 비용 모델(가상의 예)**: 장비 고정비 50,000달러, 검사당 변동비 40달러면 평균 비용 A(x) = (50,000 + 40x)/x. HA y = 40은 \"검사를 아무리 많이 해도 평균 비용은 40달러 아래로 내려가지 않는다\"는 해석이다.\n- 농도·혼합 모델도 같은 구조 — 상세는 \"반비례·역제곱 모델과 유리함수 응용\" 주제.\n\n> 메타인지 포인트: 점근선 공식을 외워도 \"구멍인지 점근선인지\"를 약분 순서로 설명하지 못하면 시험에서 무너진다. 그래프를 그린 뒤 Desmos로 확인하되, 구멍은 Desmos에도 잘 안 보이므로 약분식에 대입한 좌표를 직접 표시하라.",
 "sum": "Rational function p(x)/q(x)는 인수분해 후 약분되는 인수의 0이 hole(removable discontinuity), 약분 후 분모에 남는 인수의 0이 vertical asymptote가 된다. 끝 행동은 차수 비교로 정해져 분자 차수가 작으면 y = 0, 같으면 최고차 계수의 비가 horizontal asymptote, 1 크면 나눗셈 몫이 oblique asymptote이며, 수평 점근선은 가로지를 수 있지만 수직 점근선은 가로지를 수 없다.",
 "terms": [
  {
   "en": "rational function",
   "ko": "유리함수",
   "d": "다항식 ÷ 다항식. 발음 RASH-uh-nul"
  },
  {
   "en": "asymptote",
   "ko": "점근선",
   "d": "발음 AS-im-tote(p 묵음). 그래프가 끝없이 다가가는 직선"
  },
  {
   "en": "vertical asymptote",
   "ko": "수직 점근선",
   "d": "약분 후 분모 = 0인 x. \"Find all vertical asymptotes\""
  },
  {
   "en": "horizontal asymptote",
   "ko": "수평 점근선",
   "d": "|x| → ∞일 때 f(x)가 다가가는 y값. 가로지를 수 있음"
  },
  {
   "en": "oblique (slant) asymptote",
   "ko": "사선 점근선",
   "d": "분자 차수 = 분모 차수 + 1일 때 나눗셈 몫"
  },
  {
   "en": "hole / removable discontinuity",
   "ko": "구멍 / 제거 가능 불연속",
   "d": "약분되는 인수로 생기는 빠진 한 점. \"Find any holes\""
  },
  {
   "en": "end behavior",
   "ko": "끝 행동",
   "d": "x → ±∞일 때 그래프의 모양"
  },
  {
   "en": "as x → a⁺",
   "ko": "x가 오른쪽에서 a로 갈 때",
   "d": "\"x approaches a from the right\". a⁻는 왼쪽"
  },
  {
   "en": "x-intercept / y-intercept",
   "ko": "x절편 / y절편",
   "d": "f(x) = 0인 x / f(0)"
  },
  {
   "en": "lowest terms",
   "ko": "기약 형태",
   "d": "\"Write f in lowest terms first\" — 약분 완료 상태"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Find the vertical and horizontal asymptotes of f(x) = (2x + 1)/(x − 3).",
   "steps": [
    "① 약분할 공통인수 없음",
    "② 분모 x − 3 = 0 → VA x = 3",
    "③ 차수 같음(1 = 1) → HA y = 2/1 = 2"
   ],
   "ans": "VA: x = 3, HA: y = 2",
   "py": "f = lambda x: (2 * x + 1) / (x - 3)\nassert abs(f(1e9) - 2) < 1e-6\nassert f(3 + 1e-9) > 1e6 and f(3 - 1e-9) < -1e6\nprint('f(1e9) =', round(f(1e9), 6))"
  },
  {
   "lvl": 2,
   "q": "For f(x) = (x² − 4)/(x² + x − 6), find any holes, vertical asymptotes, the horizontal asymptote, and the intercepts.",
   "steps": [
    "① (x − 2)(x + 2)/((x + 3)(x − 2)), 정의역 x ≠ 2, −3",
    "② 구멍: x = 2 → 약분식 (x + 2)/(x + 3)에 대입 → (2, 4/5)",
    "③ VA: x = −3",
    "④ HA: 차수 같음 → y = 1",
    "⑤ x절편 −2, y절편 f(0) = −4/−6 = 2/3"
   ],
   "ans": "hole (2, 4/5); VA x = −3; HA y = 1; x-int (−2, 0); y-int (0, 2/3)",
   "py": "from fractions import Fraction as F\ng = lambda x: F(x + 2, x + 3)\nf = lambda x: F(x**2 - 4, x**2 + x - 6)\nassert g(2) == F(4, 5) and f(0) == F(2, 3) and g(-2) == 0\nfor x in (-10, 0, 1, 5):\n    assert f(x) == g(x)\nprint('hole (2,', g(2), ') y-int', f(0))"
  },
  {
   "lvl": 2,
   "q": "Find the oblique asymptote of f(x) = (x² + 3x − 1)/(x − 2).",
   "steps": [
    "① 분자 차수 2 = 분모 차수 1 + 1 → 사선 점근선",
    "② 조립제법(c = 2): 1, 3, −1 → 1, 5 | 9",
    "③ f(x) = x + 5 + 9/(x − 2)",
    "④ 사선 점근선 y = x + 5 (나머지 항은 0으로 감)"
   ],
   "ans": "y = x + 5",
   "py": "for x in (-7, -1, 0, 5, 11):\n    assert abs((x**2 + 3*x - 1) / (x - 2) - (x + 5 + 9 / (x - 2))) < 1e-12\ngap = (1e6**2 + 3e6 - 1) / (1e6 - 2) - (1e6 + 5)\nassert abs(gap) < 1e-4\nprint('f(x) - (x+5) at 1e6:', gap)"
  },
  {
   "lvl": 2,
   "q": "Describe the behavior of f(x) = 3/(x − 1)² as x → 1⁻ and as x → 1⁺. State the horizontal asymptote and the range.",
   "steps": [
    "① 분모 (x − 1)²은 x ≠ 1에서 항상 양수",
    "② x → 1⁻, x → 1⁺ 모두 분모 → 0⁺ → f(x) → +∞ (짝수 중복도)",
    "③ 분자 차수 0 < 분모 차수 2 → HA y = 0",
    "④ f(x) > 0이고 0에 한없이 가까워지며 무한히 커짐 → range (0, ∞)"
   ],
   "ans": "x → 1⁻: +∞, x → 1⁺: +∞; HA y = 0; range (0, ∞)",
   "py": "f = lambda x: 3 / (x - 1) ** 2\nassert f(1 - 1e-4) > 1e7 and f(1 + 1e-4) > 1e7\nassert 0 < f(1e4) < 1e-7\nprint('f(0.9999) =', round(f(0.9999)), ' f(1.0001) =', round(f(1.0001)))"
  },
  {
   "lvl": 3,
   "q": "(가상의 예) A clinic buys an ultrasound machine for $50,000. Each scan costs $40 in supplies and staff time. The average cost per scan is A(x) = (50,000 + 40x)/x. (a) Find A(500). (b) How many scans are needed for the average cost to be at most $60? (c) Interpret the horizontal asymptote.",
   "steps": [
    "① (a) A(500) = 50,000/500 + 40 = 100 + 40 = $140",
    "② (b) (50,000 + 40x)/x ≤ 60, x > 0이므로 양변 × x: 50,000 + 40x ≤ 60x",
    "③ 50,000 ≤ 20x → x ≥ 2,500",
    "④ (c) 차수 같음 → HA y = 40: 검사 수가 늘수록 평균 비용은 $40에 다가가지만 그 아래로는 내려가지 않음"
   ],
   "ans": "(a) $140 (b) at least 2,500 scans (c) y = 40: average cost approaches $40 per scan",
   "py": "A = lambda x: (50000 + 40 * x) / x\nassert A(500) == 140\nassert A(2500) == 60 and A(2499) > 60\nassert 40 < A(10**8) < 40.001\nprint('A(500) =', A(500), ' A(2500) =', A(2500))"
  }
 ],
 "traps": [
  {
   "wrong": "f(x) = (x² − 4)/(x − 2) = x + 2이므로 그래프는 직선 y = x + 2 전체",
   "why": "약분은 x ≠ 2일 때만 성립한다. 원래 함수는 x = 2에서 정의되지 않는다",
   "fix": "그래프는 y = x + 2에서 (2, 4) 한 점이 빠진 직선(hole at (2, 4))"
  },
  {
   "wrong": "f(x) = (x² − 4)/(x² + x − 6)의 수직 점근선은 x = 2와 x = −3",
   "why": "x − 2는 분자와 약분되므로 x = 2는 점근선이 아니라 구멍이다",
   "fix": "VA는 x = −3뿐, x = 2에는 구멍 (2, 4/5)"
  },
  {
   "wrong": "f(x) = (2x² + x)/(x² + 1)의 HA는 y = 2이므로 그래프는 y = 2와 절대 만나지 않는다",
   "why": "수평 점근선은 끝 행동만 말한다. 중간에서는 가로지를 수 있다",
   "fix": "2x² + x = 2(x² + 1) → x = 2. 그래프는 (2, 2)에서 HA를 가로지른다",
   "py": "f = lambda x: (2 * x**2 + x) / (x**2 + 1)\nassert f(2) == 2\nprint('f(2) =', f(2))"
  },
  {
   "wrong": "f(x) = (3x² + 1)/(x³ − 2)의 수평 점근선은 최고차 계수비 y = 3",
   "why": "계수비는 차수가 같을 때만. 분자 차수 2 < 분모 차수 3",
   "fix": "HA y = 0",
   "py": "f = lambda x: (3 * x**2 + 1) / (x**3 - 2)\nassert abs(f(1e6)) < 1e-5\nprint('f(1e6) =', f(1e6))"
  },
  {
   "wrong": "(x² + 3x − 1)/(x − 2)의 사선 점근선: y = x + 5 + 9/(x − 2)",
   "why": "그것은 f(x) 자체를 다시 쓴 것이다. 점근선은 직선이며 나머지 항은 |x| → ∞에서 0이 되어 버린다",
   "fix": "사선 점근선 y = x + 5"
  }
 ],
 "essay": {
  "q": "유리함수의 그래프를 그리는 절차를 구멍과 수직 점근선의 구별, 차수 비교에 따른 수평·사선 점근선 원리와 함께 서술하고, 예를 하나 들어 적용하라.",
  "intro": "Rational function의 그래프는 분모가 0이 되는 곳과 |x|가 커질 때의 끝 행동이 뼈대를 이루므로, 인수분해와 차수 비교 두 판단으로 대부분이 결정된다.",
  "body": [
   "먼저 분자·분모를 인수분해하고 원래 분모로 정의역을 기록한다. 약분되는 인수의 0은 hole(removable discontinuity)이며 좌표는 약분식에 대입해 구한다.",
   "약분 후 분모에 남는 인수의 0이 vertical asymptote다. 그 근처에서 분자는 0이 아니고 분모만 0에 가까워져 |f(x)| → ∞가 되며, 중복도가 짝수면 양쪽 부호가 같다.",
   "끝 행동은 최고차로 나누어 낮은 차수 항이 0으로 가는 원리로 정한다. 분자 차수가 작으면 y = 0, 같으면 계수비, 1 크면 나눗셈 몫이 oblique asymptote다. 수평 점근선은 중간에서 가로지를 수 있다.",
   "예: (x² − 9)/(x² − x − 6) = (x − 3)(x + 3)/((x − 3)(x + 2)) → hole (3, 6/5), VA x = −2, HA y = 1, x절편 −3, y절편 3/2, 부호표로 구간별 위치를 확인한다."
  ],
  "concl": "\"정의역 기록 → 약분 → 구멍·VA → 차수 비교 → 절편·부호\"의 순서를 지키면 어떤 유리함수도 체계적으로 스케치하고 검산할 수 있다.",
  "kw": [
   "vertical asymptote",
   "horizontal asymptote",
   "hole",
   "oblique",
   "degree",
   "end behavior",
   "약분",
   "정의역"
  ]
 },
 "rel": [
  "pe-rational-equations",
  "pe-poly-rational-inequalities",
  "fn-rational-expressions"
 ],
 "runs": [
  "구멍 근처: [1.2000400080016003, 1.1999600079984003] → 6/5 = 1.2\nx = -2.1   f(x) =     -9.00\nx = -2.01  f(x) =    -99.00\nx = -1.99  f(x) =    101.00\nx = -1.9   f(x) =     11.00\nx = 1e6 → 1.000001 (HA y = 1)",
  "조립제법 아래 줄: [1, 5, 9]\nx = 10    f(x) − (x + 5) = 1.1250\nx = 100   f(x) − (x + 5) = 0.0918\nx = 1000  f(x) − (x + 5) = 0.0090"
 ]
},
{
 "id": "pe-rational-equations",
 "s": "pe",
 "area": "유리·근호·부등식",
 "title": "유리방정식과 외근",
 "kw": [
  "rational equation",
  "LCD",
  "extraneous solution",
  "domain restriction",
  "cross-multiplication",
  "work rate",
  "no solution"
 ],
 "cues": [
  [
   "유리방정식의 양변에 LCD를 곱하면 왜 외근(extraneous solution)이 생길 수 있나?",
   "양변에 (x − 2) 같은 식을 곱하면 x = 2일 때는 양변에 0을 곱한 것이 되어 동치 변형이 아니다. 그래서 정리한 방정식은 원래 정의되지 않던 x = 2를 해로 가질 수 있다. 이 값은 원래 식의 분모를 0으로 만들어 해가 될 수 없으므로 반드시 제외해야 한다."
  ],
  [
   "유리방정식 풀이에서 곱하기 전에 반드시 먼저 적어야 하는 것은? 그 이유는?",
   "모든 분모를 0으로 만드는 값, 즉 제외값(restrictions)을 먼저 적는다. LCD를 곱한 뒤에는 분모가 사라져 어떤 값이 금지였는지 보이지 않기 때문이다. 마지막에 후보 해를 이 목록과 대조해 외근을 버린다."
  ],
  [
   "교차 곱셈(cross-multiplication)은 언제 쓸 수 있고, 언제 LCD 방법을 써야 하나?",
   "양변이 각각 분수 하나인 비례식 a/b = c/d일 때만 ad = bc로 교차 곱셈할 수 있다. 1/x + 1/2 = 3/4처럼 한쪽에 항이 여러 개면 교차 곱셈이 성립하지 않으므로 LCD를 모든 항에 곱하거나 먼저 한쪽을 분수 하나로 합친다."
  ],
  [
   "\"Solve 1/x + 1/(x + 1) = 0\"과 \"Simplify 1/x + 1/(x + 1)\"의 차이는? LCD의 쓰임이 어떻게 다른가?",
   "Solve는 방정식이라 양변에 LCD를 곱해 분모를 없앨 수 있고 답은 x값이다(여기서는 x = −1/2). Simplify는 식이라 등호가 없어 분모를 없앨 수 없고, LCD로 통분해 (2x + 1)/(x(x + 1)) 같은 식이 답이다. 식에 LCD를 곱해 분모를 지우는 것은 값을 바꾸는 오류다."
  ],
  [
   "혼자 하면 3시간, 6시간 걸리는 두 사람이 함께 하면 몇 시간 걸리나? 이 모델은 왜 시간이 아니라 속도를 더하나?",
   "각자 시간당 1/3, 1/6씩 일하므로 함께하면 1/3 + 1/6 = 1/2, 즉 시간당 절반이라 2시간이 걸린다. 시간은 더할 수 있는 양이 아니고, 같은 시간 동안 한 일의 양(작업 속도, rate)이 더해지기 때문이다. 그래서 1/t₁ + 1/t₂ = 1/t라는 유리방정식이 된다."
  ],
  [
   "거리-속도-시간 문제에서 유리방정식이 생기는 이유와, 풀고 나서 해를 고르는 기준은?",
   "d = rt에서 시간 t = d/r이므로 \"총시간\"이나 \"시간이 같다\"는 조건이 r이 분모에 있는 식이 된다. 풀면 이차방정식이 나오는 경우가 많고, 음수 속도처럼 맥락상 불가능한 해는 버린다. 그다음 원래 문장 조건(총시간 등)에 대입해 검산한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **rational equation**: 변수가 분모에 있는 방정식. 기본 전략은 **제외값 기록 → LCD를 모든 항에 곱하기 → 다항방정식 풀기 → 제외값과 대조·검산**.\n- LCD 곱하기는 분모가 0이 되는 x에서 \"0을 곱하는\" 비동치 변형이라 **extraneous solution(외근)**이 생길 수 있다.\n- 응용: 작업량(work rate), 거리-속도-시간, 비례식, 공식 변형(1/R = 1/R₁ + 1/R₂).\n- 미국 교재 지시어 주의: **Solve**(방정식, 답은 값)와 **Simplify**(식, 답은 식)는 LCD의 쓰임이 다르다.\n\n## 2. 원리\n### 동치 변형과 외근\n- 양변에 0이 아닌 수를 곱하는 것은 동치. 그러나 (x − 2)를 곱하면 x = 2에서 0을 곱하는 셈 → 해 집합이 **늘어날 수** 있다(줄지는 않는다).\n- 그래서 외근 검사는 \"선택\"이 아니라 절차의 일부다. 근호 방정식(양변 제곱)도 같은 이유로 외근이 생긴다 — 상세는 \"근호 방정식과 외근\" 주제.\n\n| 조작 | 동치인가 | 외근 위험 |\n|---|---|---|\n| 양변에 0이 아닌 상수 곱하기 | 예 | 없음 |\n| 양변에 x를 포함한 식(LCD) 곱하기 | 아닐 수 있음 | 있음 — 분모 0 값 |\n| 양변 제곱 | 아닐 수 있음 | 있음 — 부호가 다른 값 |\n| 양변을 x를 포함한 식으로 나누기 | 아닐 수 있음 | 해를 잃을 수 있음 |\n### 작업량 모델\n- 일 전체 = 1, 혼자 t시간이면 속도 1/t(일/시간). 같은 시간 동안 함께 하면 속도가 더해짐: 1/t₁ + 1/t₂ = 1/T.\n- 결과 검산: 함께 하는 시간 T는 **둘 중 빠른 사람 혼자 시간보다 짧아야** 한다.\n\n| 문제 유형 | 기본 관계 | 생기는 방정식 |\n|---|---|---|\n| 작업량 | 속도 = 1/시간 | 1/t₁ + 1/t₂ = 1/T |\n| 거리-속도 | t = d/r | d/r₁ + d/r₂ = 총시간 |\n| 비례식 | a/b = c/d | ad = bc (분수 하나씩일 때만) |\n| 병렬 공식 | 1/R = 1/R₁ + 1/R₂ | R₂ = R·R₁/(R₁ − R) |\n\n## 3. 풀이 절차\n~~~text\nSolve: x/(x − 1) − 2/(x + 1) = 4/(x² − 1)\n① 인수분해: x² − 1 = (x − 1)(x + 1),  제외값 x ≠ 1, x ≠ −1\n② LCD = (x − 1)(x + 1)을 모든 항에 곱하기:\n   x(x + 1) − 2(x − 1) = 4\n③ 정리: x² − x − 2 = 0 → (x − 2)(x + 1) = 0 → 후보 x = 2, −1\n④ 제외값과 대조: x = −1 버림(외근)\n⑤ 검산 x = 2: 2/1 − 2/3 = 4/3,  4/3 ✓  → 해 {2}\n~~~\n### 해의 세 가지 결말\n| 정리한 결과 | 의미 | 답 쓰는 법 |\n|---|---|---|\n| 후보가 있고 제외값 아님 | 보통의 해 | {4} 또는 x = 4 |\n| 후보가 모두 제외값 | 외근만 나옴 | no solution, ∅ |\n| 0 = 0 같은 항등식 | 제외값 빼고 모두 해 | {x ∈ ℝ, x ≠ 1} |\n~~~text\nSolve: (x² − 1)/(x − 1) = x + 1\n① 제외값 x ≠ 1\n② 양변 × (x − 1): x² − 1 = (x + 1)(x − 1) = x² − 1 → 0 = 0 (항등식)\n③ 해: 1을 뺀 모든 실수 → (−∞, 1) ∪ (1, ∞)\n~~~\n- 교훈: \"항등식이면 모든 실수\"라고 쓰면 틀린다. 제외값은 항등식에서도 빠진다.\n### 첫 수 고르기 (판단 기준)\n- 양변이 분수 하나씩 → 교차 곱셈이 가장 빠르다(그래도 제외값은 적는다).\n- 항이 여럿 → 분모를 모두 인수분해해 LCD를 정하고, 모든 항에 곱한다.\n- 분모에 x² − 4, x² − x − 6 같은 이차식 → 인수분해하면 다른 분모와 공통인수가 보이는 경우가 많다(LCD가 작아져 계산이 줄어듦).\n- 정리 결과가 이차식이면 외근 하나 + 진짜 해 하나인 경우가 시험에 가장 흔하다.\n\n## 4. 파이썬으로 검산\n~~~python\nfrom fractions import Fraction as F\n\ndef lhs(x): return F(x, x - 1) - F(2, x + 1)\ndef rhs(x): return F(4, x * x - 1)\n\nfor cand in (2, -1):\n    try:\n        print(f'x = {cand}:', lhs(cand) == rhs(cand))\n    except ZeroDivisionError:\n        print(f'x = {cand}: 분모 0 → 외근(extraneous)')\nassert lhs(2) == rhs(2) == F(4, 3)\n~~~\n~~~python\nfrom fractions import Fraction as F\n# 작업량: 1/3 + 1/6 = 1/T\nrate = F(1, 3) + F(1, 6)\nT = 1 / rate\nprint('함께 걸리는 시간 T =', T, '시간')\nassert T == 2 and T < 3\n# 거리-속도 (가상의 예): 60 mi 왕복, 복귀 속도 +10 mph, 총 2.7 h\nr = 40\nprint('왕복 시간 =', 60 / r + 60 / (r + 10), 'h')\nassert abs(60 / r + 60 / (r + 10) - 2.7) < 1e-12\n~~~\n~~~python\nfrom fractions import Fraction as F\n# 항등식 결말: (x² − 1)/(x − 1) = x + 1 은 x = 1만 빼고 모두 성립\nok = [x for x in range(-5, 6) if x != 1 and F(x * x - 1, x - 1) == x + 1]\nprint('성립하는 정수 x:', ok)\nassert ok == [-5, -4, -3, -2, -1, 0, 2, 3, 4, 5]\n# 비례식(가상의 농도): 2 mg / 1 mL = 15 mg / x mL\nx = F(15, 2)\nprint('x =', float(x), 'mL')\nassert F(2, 1) == F(15) / x\n~~~\n\n## 5. 흔한 실수와 함정\n- **제외값 확인 생략**: 후보가 분모를 0으로 만들면 버린다. 후보가 모두 버려지면 답은 **no solution(∅)**.\n- **일부 항에만 LCD 곱하기**: 분수가 아닌 항(정수 1, x 등)에도 곱해야 한다.\n- **합이 있는 식에서 교차 곱셈**: 1/x + 1/2 = 3/4에서 분자끼리·분모끼리 더하는 것은 분수 덧셈이 아니다.\n- **Simplify 문제에서 분모 지우기**: 식에는 등호가 없으므로 LCD를 \"곱해 없앨\" 수 없다.\n- **작업량에서 시간을 더하거나 평균 내기**: 3시간 + 6시간 → 4.5시간(틀림). 속도를 더한다.\n- **맥락상 불가능한 해**: 음수 속도·음수 시간은 버린다. 두 개의 수학적 해 중 하나만 답이 되는 경우가 많다.\n\n## 6. 초음파·의료 맥락 (자연스러울 때만)\n- 비율·비례식은 단위 환산과 가상의 용량 비율 연습에 쓰인다(예: 가상의 농도 2 mg/mL에서 15 mg이 필요하면 x mL: 2/1 = 15/x → x = 7.5 mL). 실제 투약 계산 지침이 아니라 대수 연습이다.\n- 이동형(mobile) 초음파 검사 출장처럼 \"왕복 거리 + 속도 차 + 총시간\" 문장은 전형적인 거리-속도 유리방정식이다(가상의 예).\n\n> 메타인지 포인트: 유리방정식은 계산 자체보다 \"곱하기 전에 제외값을 적었나, 끝에 대조했나\"에서 점수가 갈린다. 답을 쓰기 전에 후보를 원래 식에 넣어 분모가 0이 되지 않는지, 양변이 같은지 매번 확인하라.",
 "sum": "Rational equation은 제외값(분모가 0이 되는 값)을 먼저 적고 LCD를 모든 항에 곱해 다항방정식으로 바꿔 푼다. LCD 곱하기는 분모 0 값에서 비동치 변형이라 extraneous solution이 생길 수 있으므로 후보를 제외값과 대조·검산하고, 모두 버려지면 no solution이다. 작업량(1/t₁ + 1/t₂ = 1/T)과 거리-속도(t = d/r) 응용도 같은 구조이며 맥락상 불가능한 해를 버린다.",
 "terms": [
  {
   "en": "rational equation",
   "ko": "유리방정식",
   "d": "분모에 변수가 있는 방정식"
  },
  {
   "en": "LCD (least common denominator)",
   "ko": "최소공분모",
   "d": "\"Multiply both sides by the LCD to clear the fractions\""
  },
  {
   "en": "clear the fractions",
   "ko": "분모를 없애다",
   "d": "LCD를 곱해 분수를 없애는 단계를 부르는 표현"
  },
  {
   "en": "extraneous solution",
   "ko": "외근(무연근)",
   "d": "풀이 과정에서 생겼지만 원래 방정식을 만족하지 않는 값. 발음 ek-STRAY-nee-us. \"Check for extraneous solutions\""
  },
  {
   "en": "restriction / excluded value",
   "ko": "제외값",
   "d": "분모를 0으로 만드는 값. \"State any restrictions on the variable\""
  },
  {
   "en": "cross-multiplication",
   "ko": "교차 곱셈",
   "d": "비례식 a/b = c/d → ad = bc. 양변이 분수 하나씩일 때만"
  },
  {
   "en": "no solution (∅)",
   "ko": "해 없음",
   "d": "후보가 모두 외근일 때. \"empty set\"이라고도 함"
  },
  {
   "en": "work rate",
   "ko": "작업 속도",
   "d": "단위 시간당 한 일의 양 = 1/(혼자 걸리는 시간)"
  },
  {
   "en": "proportion",
   "ko": "비례식",
   "d": "두 비가 같다는 식. 단위 환산·용량 비율 문제에 사용"
  },
  {
   "en": "literal equation",
   "ko": "문자 방정식(공식)",
   "d": "여러 문자 중 하나에 대해 정리. \"Solve for R₂\""
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Solve: 5/(x + 1) = 2/(x − 2)",
   "steps": [
    "① 제외값: x ≠ −1, x ≠ 2",
    "② 양변이 분수 하나씩 → 교차 곱셈: 5(x − 2) = 2(x + 1)",
    "③ 5x − 10 = 2x + 2 → 3x = 12 → x = 4",
    "④ 검산: 5/5 = 1, 2/2 = 1 ✓ (제외값 아님)"
   ],
   "ans": "x = 4",
   "py": "from fractions import Fraction as F\nx = 4\nassert x not in (-1, 2)\nassert F(5, x + 1) == F(2, x - 2) == 1\nprint('x =', x)"
  },
  {
   "lvl": 2,
   "q": "Solve: 1/(x − 2) + 1/(x + 2) = 4/(x² − 4)",
   "steps": [
    "① x² − 4 = (x − 2)(x + 2), 제외값 x ≠ 2, −2",
    "② LCD를 곱함: (x + 2) + (x − 2) = 4",
    "③ 2x = 4 → x = 2",
    "④ x = 2는 제외값 → 외근",
    "⑤ 해 없음 (no solution, ∅)"
   ],
   "ans": "no solution (∅)",
   "py": "from fractions import Fraction as F\nsols = []\nfor x in range(-50, 51):\n    if x in (2, -2):\n        continue\n    if F(1, x - 2) + F(1, x + 2) == F(4, x * x - 4):\n        sols.append(x)\nassert sols == []\n# 유일한 후보 x = 2는 분모를 0으로 만든다\nassert (2 - 2) * (2 + 2) == 0\nprint('no solution:', sols)"
  },
  {
   "lvl": 2,
   "q": "Solve: x/(x − 1) − 2/(x + 1) = 4/(x² − 1)",
   "steps": [
    "① 제외값 x ≠ 1, −1",
    "② LCD (x − 1)(x + 1): x(x + 1) − 2(x − 1) = 4",
    "③ x² − x − 2 = 0 → (x − 2)(x + 1) = 0",
    "④ 후보 2, −1 → −1은 제외값(외근)",
    "⑤ 검산 x = 2: 2 − 2/3 = 4/3 = 4/3 ✓"
   ],
   "ans": "x = 2",
   "py": "from fractions import Fraction as F\nx = 2\nassert F(x, x - 1) - F(2, x + 1) == F(4, x * x - 1)\nassert (-1) ** 2 - 1 == 0\nprint('x =', x, '(x = -1 is extraneous)')"
  },
  {
   "lvl": 2,
   "q": "Solve for R₂: 1/R = 1/R₁ + 1/R₂",
   "steps": [
    "① 1/R₂ = 1/R − 1/R₁",
    "② 우변 통분: 1/R₂ = (R₁ − R)/(R·R₁)",
    "③ 역수: R₂ = R·R₁/(R₁ − R)  (R₁ ≠ R)",
    "④ 숫자 검산: R₁ = 6, R₂ = 3이면 R = 2 → 2·6/(6 − 2) = 3 ✓"
   ],
   "ans": "R₂ = R·R₁/(R₁ − R)",
   "py": "from fractions import Fraction as F\nfor R1, R2 in [(6, 3), (10, 15), (4, 4)]:\n    R = 1 / (F(1, R1) + F(1, R2))\n    assert R * R1 / (R1 - R) == R2\nprint('formula checked')"
  },
  {
   "lvl": 3,
   "q": "(가상의 예) Working together, two sonographers can finish a batch of image reports in 2.4 hours. Working alone, one of them takes 4 hours. How long would the other take alone?",
   "steps": [
    "① 속도: 1/4 + 1/t = 1/2.4 (= 5/12)",
    "② 1/t = 5/12 − 3/12 = 2/12 = 1/6",
    "③ t = 6시간",
    "④ 검산: 1/4 + 1/6 = 5/12 → 12/5 = 2.4 h ✓, 2.4 < 4 타당"
   ],
   "ans": "6 hours",
   "py": "from fractions import Fraction as F\nt = 6\nT = 1 / (F(1, 4) + F(1, t))\nassert T == F(12, 5) == F('2.4')\nprint('together:', float(T), 'h')"
  },
  {
   "lvl": 3,
   "q": "(가상의 예) A mobile sonographer drives 60 miles to a clinic and 60 miles back. The return trip averages 10 mph faster, and the total driving time is 2.7 hours. Find both speeds.",
   "steps": [
    "① 갈 때 속도 r → 60/r + 60/(r + 10) = 2.7, 제외값 r ≠ 0, −10",
    "② LCD r(r + 10): 60(r + 10) + 60r = 2.7r(r + 10)",
    "③ 120r + 600 = 2.7r² + 27r → 2.7r² − 93r − 600 = 0 → ×10/3: 9r² − 310r − 2000 = 0",
    "④ (r − 40)(9r + 50) = 0 → r = 40 또는 −50/9",
    "⑤ 속도는 양수 → r = 40: 갈 때 40 mph, 올 때 50 mph",
    "⑥ 검산: 1.5 h + 1.2 h = 2.7 h ✓"
   ],
   "ans": "40 mph going, 50 mph returning",
   "py": "from fractions import Fraction as F\nr = 40\nassert F(60, r) + F(60, r + 10) == F(27, 10)\nassert 9 * r**2 - 310 * r - 2000 == 0\nneg = F(-50, 9)\nassert 9 * neg**2 - 310 * neg - 2000 == 0 and neg < 0\nprint('speeds:', r, r + 10)"
  }
 ],
 "traps": [
  {
   "wrong": "x/(x − 3) = 3/(x − 3) + 2 → 양변 × (x − 3): x = 3 + 2(x − 3) → x = 3. 답 x = 3",
   "why": "x = 3은 분모를 0으로 만드는 제외값이다. 곱하기 전에 제외값을 적지 않아 외근을 답으로 썼다",
   "fix": "처음에 x ≠ 3을 적고 대조 → 후보가 버려지므로 해 없음(no solution, ∅)",
   "py": "from fractions import Fraction as F\nsols = [x for x in range(-100, 101) if x != 3 and F(x, x - 3) == F(3, x - 3) + 2]\nassert sols == []\nprint('no solution')"
  },
  {
   "wrong": "2/x + 1 = 5/x → 양변 × x: 2 + 1 = 5 → 3 = 5 모순 → 해 없음",
   "why": "분수가 아닌 항 1에도 x를 곱해야 한다. 1 × x = x를 빠뜨렸다",
   "fix": "2 + x = 5 → x = 3 (x ≠ 0 확인). 검산 2/3 + 1 = 5/3 ✓",
   "py": "from fractions import Fraction as F\nassert F(2, 3) + 1 == F(5, 3)\nprint('x = 3')"
  },
  {
   "wrong": "1/x + 1/2 = 3/4 → (1 + 1)/(x + 2) = 3/4 → 8 = 3x + 6 → x = 2/3",
   "why": "분수의 덧셈은 분자끼리·분모끼리 더하는 것이 아니다. 합이 있는 변에 교차 곱셈을 적용함",
   "fix": "1/x = 3/4 − 1/2 = 1/4 → x = 4. 검산 1/4 + 1/2 = 3/4 ✓",
   "py": "from fractions import Fraction as F\nassert F(1, 4) + F(1, 2) == F(3, 4)\nassert F(3, 2) + F(1, 2) != F(3, 4)\nprint('x = 4')"
  },
  {
   "wrong": "혼자 3시간, 6시간 걸리는 두 사람이 함께 하면 (3 + 6)/2 = 4.5시간",
   "why": "시간을 평균 냈다. 함께 하면 빠른 사람 혼자(3시간)보다도 빨라야 한다. 더해지는 것은 작업 속도",
   "fix": "1/3 + 1/6 = 1/2 → 2시간"
  },
  {
   "wrong": "Simplify 1/x + 1/(x + 1): 양변에 x(x + 1)을 곱해 (x + 1) + x = 2x + 1. 답 2x + 1",
   "why": "Simplify는 식이라 등호가 없다. LCD를 곱하면 원래 식의 값이 x(x + 1)배로 바뀐다",
   "fix": "통분만 한다: (x + 1 + x)/(x(x + 1)) = (2x + 1)/(x(x + 1))",
   "py": "from fractions import Fraction as F\nfor x in (1, 2, 5):\n    assert F(1, x) + F(1, x + 1) == F(2 * x + 1, x * (x + 1)) != 2 * x + 1\nprint('ok')"
  }
 ],
 "essay": {
  "q": "유리방정식에서 외근이 생기는 원리를 동치 변형 관점에서 설명하고, 풀이·검산 절차를 예와 함께 제시하라. 작업량 문제가 왜 유리방정식이 되는지도 포함하라.",
  "intro": "유리방정식은 분모를 없애기 위해 변수가 든 식(LCD)을 곱하는데, 이 조작이 항상 동치 변형은 아니라는 점이 외근의 근원이다.",
  "body": [
   "원리: 양변에 (x − a)를 곱하면 x = a에서 0을 곱한 것과 같아 해 집합이 늘어날 수 있다. 새로 생긴 값은 원래 식의 분모를 0으로 만들어 extraneous solution이 된다.",
   "절차: ① 분모를 인수분해해 제외값(restrictions)을 적고 ② LCD를 분수가 아닌 항까지 모든 항에 곱해 다항방정식으로 바꾸고 ③ 풀어서 후보를 얻은 뒤 ④ 제외값과 대조하고 원식에 대입해 검산한다.",
   "예: x/(x − 1) − 2/(x + 1) = 4/(x² − 1)은 x² − x − 2 = 0에서 후보 2, −1이 나오지만 −1은 제외값이므로 해는 {2}다. 후보가 모두 버려지면 no solution이다.",
   "작업량: 혼자 t시간이면 속도 1/t이고 함께 일하면 속도가 더해져 1/t₁ + 1/t₂ = 1/T라는 유리방정식이 된다. 결과는 빠른 사람 혼자 시간보다 짧아야 타당하다."
  ],
  "concl": "LCD 곱하기는 비동치 변형이므로 \"제외값 먼저, 대조와 대입 검산은 끝에\"를 절차의 일부로 삼아야 외근 실수를 막을 수 있다.",
  "kw": [
   "extraneous solution",
   "LCD",
   "restriction",
   "동치",
   "no solution",
   "work rate",
   "검산",
   "제외값"
  ]
 },
 "rel": [
  "pe-radical-equations",
  "pe-rational-functions",
  "pe-equation-strategy"
 ],
 "runs": [
  "x = 2: True\nx = -1: 분모 0 → 외근(extraneous)",
  "함께 걸리는 시간 T = 2 시간\n왕복 시간 = 2.7 h",
  "성립하는 정수 x: [-5, -4, -3, -2, -1, 0, 2, 3, 4, 5]\nx = 7.5 mL"
 ]
}
);
