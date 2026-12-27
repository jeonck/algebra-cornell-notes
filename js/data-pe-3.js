/* 대수 코넬 노트 데이터 (pe3) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "pe-division",
 "s": "pe",
 "area": "다항함수",
 "title": "다항식 나눗셈·조립제법·나머지정리·인수정리",
 "kw": [
  "long division",
  "synthetic division",
  "Remainder Theorem",
  "Factor Theorem",
  "quotient",
  "remainder",
  "divisor",
  "placeholder"
 ],
 "cues": [
  [
   "다항식을 x − c로 나눌 때와 x² + 1로 나눌 때, 각각 첫 수로 어떤 방법을 고르나? 2x − 3으로 나누면?",
   "나누는 식이 x − c(일차, 최고차 계수 1)면 조립제법(synthetic division)이 가장 빠르다. x² + 1처럼 이차 이상이면 조립제법을 쓸 수 없으니 long division을 쓴다. 2x − 3이면 c = 3/2로 조립제법을 한 뒤 몫의 계수를 모두 2로 나누면 된다(나머지는 그대로)."
  ],
  [
   "나머지정리(Remainder Theorem)가 왜 성립하는가?",
   "나눗셈 정리(division algorithm)로 f(x) = (x − c)·q(x) + r이고, 나누는 식이 일차라 나머지 r은 상수다. 양변에 x = c를 넣으면 (x − c)가 0이 되어 f(c) = r. 즉 f(c)를 구하는 것과 x − c로 나눈 나머지를 구하는 것은 같은 계산이다."
  ],
  [
   "조립제법이 long division의 \"압축판\"이라고 하는 이유는? 왜 빼기 대신 더하기를 하나?",
   "long division에서 매 단계 쓰는 x의 거듭제곱은 자리(계수 위치)로 정해지므로 지우고 계수만 남긴다. 또 x − c로 나누면 매번 −c를 곱해 빼야 하는데, 부호를 미리 바꿔 c를 곱해 더하면 같은 결과가 나온다. 그래서 x + 3으로 나눌 때는 c = −3을 쓴다."
  ],
  [
   "x³ − 8을 x − 2로 조립제법으로 나눌 때 계수 줄을 어떻게 쓰나? 이 규칙을 빠뜨리면 무슨 일이 생기나?",
   "빠진 차수에 0을 자리 채움(placeholder)으로 넣어 1, 0, 0, −8로 쓴다. 0을 빠뜨리면 계수가 한 자리씩 당겨져 다른 다항식을 나눈 셈이 되고, 몫과 나머지가 모두 틀린다. 바른 결과는 몫 x² + 2x + 4, 나머지 0이다."
  ],
  [
   "f(x) = x³ + 3x² − 4x − 12에서 x + 2가 인수(factor)인지 가장 빨리 확인하는 방법은?",
   "인수정리(Factor Theorem): x − c가 인수 ⇔ f(c) = 0. x + 2는 c = −2이므로 f(−2) = −8 + 12 + 8 − 12 = 0, 따라서 인수다. 조립제법으로 나누면 몫 x² + x − 6 = (x + 3)(x − 2)까지 한 번에 얻어 완전 인수분해 (x + 2)(x + 3)(x − 2)가 된다."
  ],
  [
   "미국 문제의 dividend, divisor, quotient, remainder는 각각 무엇이며, \"Write the answer in the form q(x) + r(x)/d(x)\"는 무엇을 요구하나?",
   "dividend는 나뉘는 식 f(x), divisor는 나누는 식 d(x), quotient는 몫 q(x), remainder는 나머지 r(x)다. 그 지시는 f(x)/d(x) = q(x) + r(x)/d(x) 꼴로 쓰라는 뜻이라, 나머지를 그냥 더하지 말고 반드시 나누는 식 위에 올려 써야 한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 다항식 나눗셈은 정수 나눗셈과 같은 구조다: **f(x) = d(x)·q(x) + r(x)**, 단 r의 차수 < d의 차수(division algorithm).\n- 나누는 식이 **x − c**이면 조립제법(synthetic division), 그 밖(이차 이상)이면 long division.\n- **Remainder Theorem**: f(x)를 x − c로 나눈 나머지 = f(c).\n- **Factor Theorem**: x − c가 f(x)의 인수 ⇔ f(c) = 0. 다음 주제(유리근 정리)의 \"근 찾기 → 차수 낮추기\" 엔진이다.\n\n| 영어 | 한국어 | 기호 | 예: (x³ + 2x² − 5x + 7) ÷ (x² + 1) |\n|---|---|---|---|\n| dividend | 피제식(나뉘는 식) | f(x) | x³ + 2x² − 5x + 7 |\n| divisor | 제식(나누는 식) | d(x) | x² + 1 |\n| quotient | 몫 | q(x) | x + 2 |\n| remainder | 나머지 | r(x) | −6x + 5 |\n\n## 2. 원리\n### 나눗셈 정리와 나머지의 차수\n- 몫을 한 단계씩 정할 때마다 dividend의 최고차항을 지운다. 남은 식의 차수가 divisor보다 작아지면 더 이상 지울 수 없으므로 멈춘다 — 그래서 **나머지 차수 < 나누는 식 차수**.\n- x − c(일차)로 나누면 나머지는 상수. 여기에 x = c를 대입하면 f(c) = 0·q(c) + r = r. 이것이 나머지정리의 전부다.\n### 조립제법 = Horner 법\n- f(c)를 Horner 법으로 계산하면 ((a₃·c + a₂)·c + a₁)·c + a₀. 이 중간값들이 조립제법 아래 줄과 **정확히 같다**. 즉 조립제법 한 번으로 몫의 계수(중간값)와 f(c)(마지막 값)를 동시에 얻는다.\n- 부호: x − c로 나눌 때 매번 \"−c를 곱해 빼기\" 대신 \"c를 곱해 더하기\". 그래서 x + 3이면 c = −3.\n\n| 상황 | 첫 수 | 주의 |\n|---|---|---|\n| x − c로 나누기 | 조립제법 | 빠진 차수에 0, c의 부호 |\n| ax − b로 나누기 | c = b/a로 조립제법 | 몫 계수를 a로 나누기, 나머지는 그대로 |\n| 이차 이상으로 나누기 | long division | 매 단계 괄호 전체를 빼기 |\n| f(c) 값만 필요 | 조립제법(나머지정리) | 큰 지수·음수 c에서 대입보다 실수 적음 |\n| x − c가 인수인지 | f(c) = 0 확인 | 0이면 몫이 곧 \"축소된 다항식\" |\n\n## 3. 풀이 절차\n~~~text\nlong division: (x³ + 2x² − 5x + 7) ÷ (x² + 1)\n① 내림차순 정렬, 빠진 차수 0: x³ + 2x² − 5x + 7, divisor x² + 0x + 1\n② x³ ÷ x² = x  → x(x² + 1) = x³ + x 를 빼기 → 2x² − 6x + 7\n③ 2x² ÷ x² = 2 → 2(x² + 1) = 2x² + 2 를 빼기 → −6x + 5\n④ 차수 1 < 2 이므로 멈춤: q = x + 2, r = −6x + 5\n⑤ 답: x + 2 + (−6x + 5)/(x² + 1)\n\nsynthetic division: (2x³ − 3x² + 4x − 5) ÷ (x − 2)\n  2 |  2   −3    4   −5\n    |       4    2   12\n    ------------------\n       2    1    6 |  7     → q = 2x² + x + 6, r = 7 = f(2)\n~~~\n\n## 4. 파이썬으로 검산\n~~~python\nfrom fractions import Fraction as F\n\ndef synth(coeffs, c):\n    c = F(c); row = [F(coeffs[0])]\n    for a in coeffs[1:]:\n        row.append(a + row[-1] * c)\n    return row[:-1], row[-1]          # 몫 계수, 나머지\n\ndef horner(coeffs, x):\n    v = 0\n    for a in coeffs:\n        v = v * x + a\n    return v\n\nf = [2, -3, 4, -5]\nq, r = synth(f, 2)\nprint('몫 계수:', [int(a) for a in q], '나머지:', r)\nprint('f(2) =', horner(f, 2))\nassert [int(a) for a in q] == [2, 1, 6] and r == horner(f, 2) == 7\n~~~\n~~~python\nfrom fractions import Fraction as F\n\ndef pdiv(n, d):                       # 내림차순 계수 리스트\n    n = [F(a) for a in n]; q = []\n    while len(n) >= len(d):\n        k = n[0] / d[0]; q.append(k)\n        n = [a - k * b for a, b in zip(n, list(d) + [0] * (len(n) - len(d)))][1:]\n    return q, n\n\nq, r = pdiv([1, 2, -5, 7], [1, 0, 1])\nprint('q =', [str(a) for a in q], ' r =', [str(a) for a in r])\nfor x in range(-3, 4):                # 항등식 f = d·q + r 확인\n    assert x**3 + 2*x**2 - 5*x + 7 == (x**2 + 1) * (x + 2) + (-6*x + 5)\nprint('f(x) = (x² + 1)(x + 2) + (−6x + 5) 확인')\n~~~\n\n## 5. 흔한 실수와 함정\n- **자리 채움 0 누락**: x⁴ − 3x + 1은 1, 0, 0, −3, 1. 나누는 식에도 빠진 차수가 있으면 long division에서 x² + 0x + 1처럼 적어 두면 줄이 맞는다.\n- **c의 부호**: x + 3 → c = −3. \"보이는 숫자\"를 그대로 쓰는 실수가 가장 흔하다.\n- **괄호 전체 빼기**: long division에서 (x² − x)를 뺄 때 두 번째 항도 부호가 바뀐다(3x − (−x) = 4x).\n- **2x − 1로 나눌 때**: c = 1/2로 조립제법 후 몫을 2로 나누지 않으면 몫이 2배가 된다.\n- **답 형식**: 나머지를 q(x) + 2처럼 그냥 더하면 틀린다. q(x) + 2/(x − 3).\n- **나머지 0의 의미**: 나머지가 0이면 \"divides evenly\" — 인수를 찾았다는 뜻. 몫(depressed polynomial)으로 다음 근을 찾는다.\n\n## 6. 초음파·의료 맥락 (자연스러울 때만)\n- 직접 쓰이는 일은 드물다. 다만 상자 부피 V(x)와 한 변 길이 x + 3이 주어지면 나머지 면적 = V(x) ÷ (x + 3)처럼 \"곱으로 된 모델을 분해\"하는 응용 문제로 나온다(가상의 예).\n- PHYS 1410·초음파 물리에서는 식을 한 변수로 정리하는 대수가 더 자주 쓰인다 — 상세는 \"초음파 물리 공식의 대수: c=fλ·거리 방정식·펄스\" 주제.\n\n> 메타인지 포인트: 조립제법 \"손동작\"은 금방 익지만 왜 c를 곱해 더하는지, 왜 나머지가 f(c)인지 말로 설명하지 못하면 2x − 1·x + 3·빠진 차수 같은 변형에서 무너진다. 풀고 나면 f(c)를 직접 대입해 나머지와 같은지 10초 검산하라.",
 "sum": "다항식 나눗셈은 f(x) = d(x)·q(x) + r(x)(나머지 차수 < 나누는 식 차수)라는 division algorithm이며, x − c로 나눌 때는 계수만 쓰는 synthetic division(=Horner 법)이 빠르다. Remainder Theorem은 나머지 = f(c), Factor Theorem은 f(c) = 0 ⇔ x − c가 인수라는 뜻이고, 이 둘이 고차방정식에서 근을 찾고 차수를 낮추는 핵심 도구다.",
 "terms": [
  {
   "en": "long division",
   "ko": "다항식 긴 나눗셈",
   "d": "정수 세로 나눗셈과 같은 방식. \"Use long division to divide…\"는 나누는 식이 이차 이상일 때 주로 나옴"
  },
  {
   "en": "synthetic division",
   "ko": "조립제법",
   "d": "x − c로 나눌 때 계수만으로 계산하는 방법. 발음 sin-THET-ik"
  },
  {
   "en": "dividend / divisor",
   "ko": "피제식 / 제식",
   "d": "나뉘는 식 / 나누는 식. 정수 나눗셈 용어 그대로"
  },
  {
   "en": "quotient",
   "ko": "몫",
   "d": "발음 KWOH-shunt. \"Find the quotient and remainder\""
  },
  {
   "en": "remainder",
   "ko": "나머지",
   "d": "차수가 나누는 식보다 작은 남은 식"
  },
  {
   "en": "Remainder Theorem",
   "ko": "나머지정리",
   "d": "f(x)를 x − c로 나눈 나머지는 f(c). \"Use the Remainder Theorem to evaluate f(−2)\""
  },
  {
   "en": "Factor Theorem",
   "ko": "인수정리",
   "d": "x − c가 인수 ⇔ f(c) = 0. \"Show that x + 2 is a factor of…\""
  },
  {
   "en": "divides evenly",
   "ko": "나누어떨어진다",
   "d": "나머지가 0. \"x − 3 divides f(x) evenly\""
  },
  {
   "en": "depressed polynomial",
   "ko": "축소된 다항식",
   "d": "근 하나로 나눈 뒤 남은 몫. 차수가 하나 낮아 다음 근 찾기에 사용"
  },
  {
   "en": "placeholder (zero coefficient)",
   "ko": "자리 채움 0",
   "d": "빠진 차수 자리에 쓰는 0. \"Be sure to insert zeros for missing terms\""
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Use synthetic division to divide x³ − 4x² + 2x + 5 by x − 3. State the quotient and remainder.",
   "steps": [
    "① c = 3, 계수 줄: 1, −4, 2, 5",
    "② 1 내림 → 1·3 = 3, −4 + 3 = −1",
    "③ −1·3 = −3, 2 + (−3) = −1",
    "④ −1·3 = −3, 5 + (−3) = 2 (나머지)",
    "⑤ 몫 x² − x − 1, 나머지 2. 검산: f(3) = 27 − 36 + 6 + 5 = 2 ✓"
   ],
   "ans": "quotient x² − x − 1, remainder 2",
   "py": "def synth(c, coeffs):\n    row = [coeffs[0]]\n    for a in coeffs[1:]:\n        row.append(a + row[-1] * c)\n    return row[:-1], row[-1]\nq, r = synth(3, [1, -4, 2, 5])\nassert q == [1, -1, -1] and r == 2\nassert 3**3 - 4*3**2 + 2*3 + 5 == r\nprint('q =', q, 'r =', r)"
  },
  {
   "lvl": 2,
   "q": "Divide 2x⁴ + 3x² − x + 1 by x² − x + 1. Write the answer in the form q(x) + r(x)/d(x).",
   "steps": [
    "① 자리 채움: 2x⁴ + 0x³ + 3x² − x + 1",
    "② 2x⁴ ÷ x² = 2x², 2x²(x² − x + 1)를 빼면 2x³ + x² − x + 1",
    "③ 2x³ ÷ x² = 2x, 2x(x² − x + 1)를 빼면 3x² − 3x + 1",
    "④ 3x² ÷ x² = 3, 3(x² − x + 1)를 빼면 −2",
    "⑤ q = 2x² + 2x + 3, r = −2"
   ],
   "ans": "2x² + 2x + 3 − 2/(x² − x + 1)",
   "py": "for x in range(-5, 6):\n    f = 2*x**4 + 3*x**2 - x + 1\n    d = x**2 - x + 1\n    assert f == d * (2*x**2 + 2*x + 3) + (-2)\nprint('2x^4 + 3x^2 - x + 1 = (x^2 - x + 1)(2x^2 + 2x + 3) - 2')"
  },
  {
   "lvl": 2,
   "q": "Use the Remainder Theorem and synthetic division to find f(−2) for f(x) = x⁵ − 3x³ + 2x − 7.",
   "steps": [
    "① 계수(자리 채움 포함): 1, 0, −3, 0, 2, −7, c = −2",
    "② 아래 줄: 1, −2, 1, −2, 6",
    "③ 마지막: −7 + 6·(−2) = −19",
    "④ 직접 대입 검산: −32 + 24 − 4 − 7 = −19 ✓"
   ],
   "ans": "f(−2) = −19",
   "py": "coeffs = [1, 0, -3, 0, 2, -7]\nrow = [coeffs[0]]\nfor a in coeffs[1:]:\n    row.append(a + row[-1] * (-2))\nf = lambda x: x**5 - 3*x**3 + 2*x - 7\nassert row[-1] == f(-2) == -19\nprint('bottom row:', row)"
  },
  {
   "lvl": 2,
   "q": "Show that x + 2 is a factor of f(x) = x³ + 3x² − 4x − 12. Then factor f(x) completely.",
   "steps": [
    "① Factor Theorem: c = −2, f(−2) = −8 + 12 + 8 − 12 = 0 → 인수",
    "② 조립제법(c = −2): 1, 3, −4, −12 → 1, 1, −6 | 0",
    "③ 몫 x² + x − 6 = (x + 3)(x − 2)",
    "④ f(x) = (x + 2)(x + 3)(x − 2)"
   ],
   "ans": "f(x) = (x + 2)(x + 3)(x − 2)",
   "py": "f = lambda x: x**3 + 3*x**2 - 4*x - 12\nassert f(-2) == 0\nfor x in range(-6, 7):\n    assert f(x) == (x + 2) * (x + 3) * (x - 2)\nprint('f(-2) =', f(-2), '-> (x+2)(x+3)(x-2)')"
  },
  {
   "lvl": 3,
   "q": "Find k so that x − 2 is a factor of 2x³ + kx² − 5x + 2.",
   "steps": [
    "① 인수 조건: f(2) = 0",
    "② f(2) = 16 + 4k − 10 + 2 = 4k + 8",
    "③ 4k + 8 = 0 → k = −2",
    "④ 검산: 2x³ − 2x² − 5x + 2를 x − 2로 나누면 2, 2, −1 | 0 ✓"
   ],
   "ans": "k = −2",
   "py": "k = -2\nf = lambda x: 2*x**3 + k*x**2 - 5*x + 2\nassert f(2) == 0\nrow = [2]\nfor a in [k, -5, 2]:\n    row.append(a + row[-1] * 2)\nassert row == [2, 2, -1, 0]\nprint('k =', k, 'bottom row', row)"
  },
  {
   "lvl": 3,
   "q": "Divide 6x³ − 7x² + 4x − 1 by 2x − 1. (조립제법을 쓰되 나누는 식의 최고차 계수 2를 처리하라)",
   "steps": [
    "① 2x − 1 = 2(x − 1/2) → c = 1/2로 조립제법",
    "② 6, −7, 4, −1 → 6, −4, 2 | 0",
    "③ (x − 1/2)(6x² − 4x + 2) = (2x − 1)·(6x² − 4x + 2)/2",
    "④ 몫 = 3x² − 2x + 1, 나머지 0"
   ],
   "ans": "quotient 3x² − 2x + 1, remainder 0",
   "py": "from fractions import Fraction as F\nc = F(1, 2)\nrow = [F(6)]\nfor a in [-7, 4, -1]:\n    row.append(a + row[-1] * c)\nq = [a / 2 for a in row[:-1]]\nassert q == [3, -2, 1] and row[-1] == 0\nfor x in range(-4, 5):\n    assert 6*x**3 - 7*x**2 + 4*x - 1 == (2*x - 1) * (3*x**2 - 2*x + 1)\nprint('quotient coeffs', [int(a) for a in q], 'remainder', row[-1])"
  }
 ],
 "traps": [
  {
   "wrong": "(x³ − 8) ÷ (x − 2): 계수 1, −8로 조립제법 → 1, −6 → 몫 1, 나머지 −6",
   "why": "x², x 항이 빠졌는데 0을 넣지 않아 x − 8을 나눈 꼴이 되었다",
   "fix": "계수 1, 0, 0, −8 → 1, 2, 4 | 0. 몫 x² + 2x + 4, 나머지 0 (세제곱 차 공식과 일치)",
   "py": "row = [1]\nfor a in [0, 0, -8]:\n    row.append(a + row[-1] * 2)\nassert row == [1, 2, 4, 0]\nprint(row)"
  },
  {
   "wrong": "(x² + 5x + 6) ÷ (x + 3): c = 3으로 조립제법 → 1, 8 | 30 → \"x + 3은 인수가 아니다\"",
   "why": "x + 3 = x − (−3)이므로 c = −3이어야 한다. 보이는 숫자의 부호를 그대로 씀",
   "fix": "c = −3: 1, 2 | 0 → 몫 x + 2, 나머지 0. x + 3은 인수 ((x + 3)(x + 2))",
   "py": "f = lambda x: x**2 + 5*x + 6\nassert f(-3) == 0 and f(3) == 30\nprint('f(-3) =', f(-3))"
  },
  {
   "wrong": "(x² + 3x − 4) ÷ (x − 1): x(x − 1) = x² − x를 빼서 3x − x = 2x, 이어서 2(x − 1)을 빼서 나머지 −2. 답 x + 2 − 2/(x − 1)",
   "why": "괄호 전체를 빼야 하는데 −x의 부호를 바꾸지 않았다. 3x − (−x) = 4x",
   "fix": "x² + 3x − 4 − (x² − x) = 4x − 4, 4(x − 1)을 빼면 0. 몫 x + 4, 나머지 0",
   "py": "for x in range(-5, 6):\n    assert x**2 + 3*x - 4 == (x - 1) * (x + 4)\nprint('x^2 + 3x - 4 = (x - 1)(x + 4)')"
  },
  {
   "wrong": "(6x³ − 7x² + 4x − 1) ÷ (2x − 1): c = 1/2로 조립제법 → 6, −4, 2 | 0, 몫 6x² − 4x + 2",
   "why": "c = 1/2로 나눈 것은 x − 1/2로 나눈 것. 2x − 1 = 2(x − 1/2)이므로 몫은 2로 더 나눠야 한다",
   "fix": "몫 = 3x² − 2x + 1 (나머지는 0 그대로). 검산 (2x − 1)(3x² − 2x + 1) = 6x³ − 7x² + 4x − 1"
  },
  {
   "wrong": "x³ − 4x² + 2x + 5를 x − 3으로 나눠 몫 x² − x − 1, 나머지 2 → 답: x² − x − 1 + 2",
   "why": "나머지는 나누는 식으로 나눈 꼴로 붙여야 한다. \"+2\"는 다른 식이 된다",
   "fix": "(x³ − 4x² + 2x + 5)/(x − 3) = x² − x − 1 + 2/(x − 3)"
  }
 ],
 "essay": {
  "q": "나머지정리·인수정리·조립제법의 관계를 설명하고, 고차방정식 x³ + 3x² − 4x − 12 = 0을 푸는 데 이 셋을 어떻게 연결해 쓰는지 서술하라.",
  "intro": "세 도구는 모두 나눗셈 정리 f(x) = (x − c)q(x) + r 하나에서 나오며, 조립제법은 그 계산을 가장 빠르게 수행하는 절차다.",
  "body": [
   "나머지정리: x = c를 대입하면 f(c) = r이므로 나머지는 함숫값과 같다. 조립제법의 아래 줄은 Horner 법의 중간값이어서 마지막 칸이 곧 f(c)다.",
   "인수정리: r = f(c) = 0이면 f(x) = (x − c)q(x)이므로 x − c가 인수이고 c는 영점(zero)이다. 역도 성립한다.",
   "연결: 후보 c를 조립제법으로 시험해 나머지가 0이면 근을 찾은 것이고, 같은 계산으로 얻은 몫(depressed polynomial)은 차수가 하나 낮다. 이차가 될 때까지 반복한 뒤 인수분해나 근의 공식으로 마무리한다.",
   "예: c = −2에서 1, 3, −4, −12 → 1, 1, −6 | 0. 몫 x² + x − 6 = (x + 3)(x − 2)이므로 해는 −2, −3, 2. 마지막에 원식 대입으로 검산한다."
  ],
  "concl": "결국 \"나머지 = 함숫값 = 0이면 인수\"라는 한 줄 원리를 조립제법으로 빠르게 계산하는 것이 고차방정식 풀이의 기본 루프다.",
  "kw": [
   "Remainder Theorem",
   "Factor Theorem",
   "synthetic division",
   "f(c)",
   "depressed",
   "나머지",
   "인수",
   "Horner"
  ]
 },
 "rel": [
  "pe-rational-zeros",
  "pe-poly-graphs",
  "fn-factoring"
 ],
 "runs": [
  "몫 계수: [2, 1, 6] 나머지: 7\nf(2) = 7",
  "q = ['1', '2']  r = ['-6', '5']\nf(x) = (x² + 1)(x + 2) + (−6x + 5) 확인"
 ]
},
{
 "id": "pe-rational-zeros",
 "s": "pe",
 "area": "다항함수",
 "title": "유리근 정리와 근 찾기 전략",
 "kw": [
  "Rational Zero Theorem",
  "possible rational zeros",
  "Descartes' Rule of Signs",
  "upper bound",
  "lower bound",
  "leading coefficient",
  "constant term",
  "depressed polynomial"
 ],
 "cues": [
  [
   "유리근 정리(Rational Zero Theorem)는 왜 성립하나? 후보가 p/q 꼴이 되는 이유를 설명하라.",
   "기약분수 p/q가 정수 계수 다항식의 근이라 하고 대입한 뒤 양변에 qⁿ을 곱하면 aₙpⁿ + … + a₀qⁿ = 0이다. a₀qⁿ을 빼고 나머지 항이 모두 p의 배수이므로 p는 a₀qⁿ을 나누고, p와 q가 서로소라 p는 상수항 a₀의 약수다. 같은 논리로 q는 최고차 계수 aₙ의 약수다."
  ],
  [
   "유리근 정리가 보장하지 않는 것은? 후보를 다 시험해도 근이 없다면 무엇을 결론 내려야 하나?",
   "후보 목록은 \"유리수 근이라면 이 중에 있다\"는 필요조건일 뿐, 근이 존재한다는 보장이 아니다. 후보가 모두 실패하면 \"유리수 근이 없다\"는 뜻이지 근이 없다는 뜻이 아니다. 무리근(√2 등)이나 허근은 이 정리로 찾을 수 없고 근의 공식·그래프 근사가 필요하다."
  ],
  [
   "후보가 20개 넘게 나올 때 첫 수는? 시험 순서를 어떻게 정하나?",
   "먼저 상수항이 0이면 x를 묶어 차수를 낮춘다. 그다음 Descartes 부호 규칙으로 양·음 근 개수를 보고, 값 표나 그래프(Desmos)로 x축과 만나는 근처의 후보부터 시험한다. 쉬운 ±1을 먼저 확인하고, 근을 하나 찾으면 즉시 몫(depressed polynomial)으로 바꿔 이차식이 될 때까지 줄인다."
  ],
  [
   "Descartes' Rule of Signs로 양의 실근과 음의 실근 개수를 어떻게 판단하나? 왜 '또는 2개 적게'인가?",
   "f(x)의 계수 부호 변화 횟수가 양의 실근 개수의 최댓값이고, 실제 개수는 그보다 짝수만큼 작을 수 있다. 음의 실근은 f(−x)의 부호 변화로 같은 방식으로 센다. 짝수 차이가 생기는 이유는 실계수 다항식의 허근이 켤레 쌍으로 두 개씩 생겨 실근 자리를 대신하기 때문이며, 0인 계수는 건너뛰고 중복근은 중복도만큼 센다."
  ],
  [
   "f(x) = 2x³ − 3x² − 11x + 6의 가능한 유리근(possible rational zeros)을 모두 쓰고 실제 근을 구하라.",
   "p는 6의 약수 ±1, ±2, ±3, ±6, q는 2의 약수 1, 2이므로 후보는 ±1, ±2, ±3, ±6, ±1/2, ±3/2(12개)다. f(3) = 0이고 몫은 2x² + 3x − 2 = (2x − 1)(x + 2)이므로 근은 3, 1/2, −2다."
  ],
  [
   "upper bound test와 lower bound test는 무엇이며, 탐색에 어떻게 도움이 되나?",
   "c > 0으로 조립제법을 했을 때 아래 줄이 모두 0 이상이면 c보다 큰 실근은 없다(upper bound). c < 0일 때 아래 줄 부호가 번갈아 나오면(0은 어느 부호로 봐도 됨) c보다 작은 실근은 없다(lower bound). 경계 밖의 후보를 시험 목록에서 지울 수 있어 시간이 줄어든다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 정수 계수 다항식 f(x) = aₙxⁿ + … + a₁x + a₀(a₀ ≠ 0)의 **유리수 근은 반드시 ±(a₀의 약수)/(aₙ의 약수)** 꼴이다 — Rational Zero Theorem(교재에 따라 Rational Root Theorem).\n- 이 정리는 \"후보 목록\"을 줄 뿐이다. 실제 근 찾기는 **후보 고르기 → 조립제법 → 몫으로 축소 → 이차가 되면 근의 공식**의 반복이다.\n- 보조 도구: **Descartes' Rule of Signs**(양·음 근 개수), **upper/lower bound test**(탐색 범위), 그래프·값 표(어느 후보가 그럴듯한지).\n- SLO ④ \"evaluate all roots of higher degree polynomial\"의 중심 주제다.\n\n## 2. 원리\n### 왜 p/q인가 (요약 증명)\n- 기약분수 p/q를 대입해 qⁿ을 곱하면: aₙpⁿ + aₙ₋₁pⁿ⁻¹q + … + a₀qⁿ = 0.\n- a₀qⁿ = −p(aₙpⁿ⁻¹ + … ) → p가 a₀qⁿ을 나눔, gcd(p, q) = 1 → **p는 a₀의 약수**.\n- aₙpⁿ = −q(…) → 같은 논리로 **q는 aₙ의 약수**.\n- 그래서 최고차 계수가 1(monic)이면 유리근은 모두 **정수**이고 상수항의 약수다.\n### Descartes' Rule of Signs\n- f(x)의 계수 부호 변화 수 = V⁺ → 양의 실근은 V⁺, V⁺ − 2, V⁺ − 4, … (0 이상) 중 하나.\n- f(−x)의 부호 변화 수 = V⁻ → 음의 실근 개수도 같은 방식.\n- 짝수 차이의 이유: 실계수 다항식의 허근은 켤레 쌍(상세는 \"대수학의 기본정리와 복소근\" 주제).\n\n| f(x) = x⁴ − 3x³ + 2x² + x − 5 | 부호 | 변화 수 | 가능한 개수 |\n|---|---|---|---|\n| f(x) | + − + + − | 3 | 양의 근 3 또는 1 |\n| f(−x) = x⁴ + 3x³ + 2x² − x − 5 | + + + − − | 1 | 음의 근 1 |\n| 허근 | — | — | 0 또는 2 (합이 4가 되도록) |\n\n### bound test가 통하는 이유\n- c > 0에서 아래 줄이 모두 0 이상이면, c보다 큰 x에서는 몫과 나머지가 모두 양수라 f(x) = (x − c)q(x) + r > 0. 근이 있을 수 없다.\n\n## 3. 모든 근 찾기 절차\n~~~text\n① 정리: 내림차순, 공통인수·x 묶기(상수항 0이면 x = 0이 근)\n② 후보: ±(상수항 약수)/(최고차 계수 약수), 중복 제거\n③ 개수 예측: Descartes(양/음), 차수 n = 실근 + 허근(중복도 포함)\n④ 후보 고르기: 값 표·Desmos 그래프에서 x축 근처, 쉬운 ±1 먼저\n⑤ 조립제법: 나머지 0 → 근, 몫(depressed polynomial)으로 교체\n   (같은 근을 몫에 다시 시험 — 중복근 확인)\n⑥ 이차가 되면: 인수분해 또는 quadratic formula (무리근·허근 포함)\n⑦ 검산: 근의 개수 = 차수, 원식 대입 또는 근과 계수 관계\n~~~\n\n| 단계 | 도구 | 줄여 주는 것 |\n|---|---|---|\n| 후보 목록 | Rational Zero Theorem | 무한 → 유한 개 |\n| 개수 예측 | Descartes | 양/음 쪽 탐색 우선순위 |\n| 범위 | upper/lower bound | 경계 밖 후보 제거 |\n| 시험 | synthetic division | 대입 + 차수 낮추기 동시에 |\n| 마무리 | quadratic formula | 유리근이 아닌 근 |\n\n## 4. 파이썬으로 검산\n~~~python\nfrom fractions import Fraction as F\n\ndef candidates(coeffs):\n    divs = lambda n: [d for d in range(1, abs(n) + 1) if n % d == 0]\n    s = {F(sg * p, q) for p in divs(coeffs[-1]) for q in divs(coeffs[0]) for sg in (1, -1)}\n    return sorted(s)\n\ndef ev(coeffs, x):\n    v = 0\n    for a in coeffs:\n        v = v * x + a\n    return v\n\nf = [2, -3, -11, 6]\nc = candidates(f)\nroots = [x for x in c if ev(f, x) == 0]\nprint(len(c), '개 후보 중 근:', [str(r) for r in roots])\nassert roots == [-2, F(1, 2), 3]\n~~~\n~~~python\ndef sign_changes(coeffs):\n    s = [a for a in coeffs if a != 0]\n    return sum(1 for a, b in zip(s, s[1:]) if a * b < 0)\n\nf = [1, -3, 2, 1, -5]                       # x⁴ − 3x³ + 2x² + x − 5\nfneg = [a * (-1) ** (len(f) - 1 - i) for i, a in enumerate(f)]\nprint('양의 근 최대', sign_changes(f), '/ 음의 근 최대', sign_changes(fneg))\nassert (sign_changes(f), sign_changes(fneg)) == (3, 1)\nxs = [i / 100 + 0.0037 for i in range(-500, 500)]   # 격자점에 근이 걸리지 않게 살짝 이동\nev = lambda x: x**4 - 3*x**3 + 2*x**2 + x - 5\ncross = sum(1 for a, b in zip(xs, xs[1:]) if ev(a) * ev(b) < 0)\nprint('구간 [−5, 5]에서 부호가 바뀌는 횟수(실근 수):', cross)\nassert cross == 2 and ev(-1) == 0             # 음의 근은 정확히 −1, 허근 2\n~~~\n\n## 5. 흔한 실수와 함정\n- **p와 q를 뒤집기**: 분자는 상수항, 분모는 최고차 계수. \"p for the constant, q for the leading\" 순서로 외워 두자.\n- **±를 빠뜨리기**: 음의 후보를 잊으면 음의 근을 영영 못 찾는다.\n- **후보 실패 = 근 없음?** 아니다. x² − 2 = 0은 후보 ±1, ±2가 모두 실패하지만 근은 ±√2.\n- **Descartes를 \"정확한 개수\"로 읽기**: 3이면 3 또는 1.\n- **찾은 근을 원식에 계속 시험**: 몫(depressed polynomial)으로 바꾸지 않으면 중복근을 놓치거나 같은 근을 두 번 센다.\n- **정수 계수가 아닐 때**: 분수 계수는 먼저 LCD를 곱해 정수 계수로 만든 뒤 정리를 적용.\n\n## 6. 초음파·의료 맥락 (자연스러울 때만)\n- 응용 문제는 주로 부피 모델: 가상의 보관 케이스 치수가 x, x + 2, x + 5 cm이고 부피가 120 cm³이면 x³ + 7x² + 10x − 120 = 0을 유리근 정리로 푼다(x = 3, 나머지 근은 허근이라 의미 없음).\n- 해석 습관: 근이 여러 개면 **물리적으로 가능한 값(양수 길이 등)만** 답으로 고른다.\n\n> 메타인지 포인트: 후보 목록을 쓰는 것은 기계적이라 \"할 줄 안다\"고 느끼기 쉽다. 진짜 실력은 ① 후보 중 무엇부터 시험할지 판단하고 ② 찾은 뒤 즉시 차수를 낮추고 ③ 유리근이 없을 때 다른 도구로 넘어가는 전환이다. 풀이 후 \"근의 개수 = 차수\"를 세어 보라.",
 "sum": "Rational Zero Theorem은 정수 계수 다항식의 유리수 근이 ±(상수항 약수)/(최고차 계수 약수) 꼴임을 보장하지만, 근의 존재나 무리근·허근은 알려 주지 않는다. Descartes' Rule of Signs와 upper/lower bound test로 탐색을 좁히고, synthetic division으로 근을 찾을 때마다 depressed polynomial로 차수를 낮춰 이차식에서 quadratic formula로 마무리하는 것이 모든 근 찾기의 표준 절차다.",
 "terms": [
  {
   "en": "Rational Zero Theorem",
   "ko": "유리근 정리",
   "d": "교재에 따라 Rational Root Theorem. \"List all possible rational zeros\"로 출제"
  },
  {
   "en": "possible rational zeros",
   "ko": "가능한 유리근(후보)",
   "d": "±p/q 목록. 실제 근이 아니라 후보임에 주의"
  },
  {
   "en": "Descartes' Rule of Signs",
   "ko": "데카르트 부호 규칙",
   "d": "발음 day-KART. 부호 변화 수로 양·음 실근 개수를 예측"
  },
  {
   "en": "variation in sign",
   "ko": "부호 변화",
   "d": "이웃한 0이 아닌 계수의 부호가 바뀌는 곳"
  },
  {
   "en": "upper bound / lower bound",
   "ko": "상한 / 하한",
   "d": "\"Show that 3 is an upper bound for the real zeros\""
  },
  {
   "en": "leading coefficient",
   "ko": "최고차 계수",
   "d": "발음 koh-uh-FISH-uhnt. q의 후보가 이 수의 약수"
  },
  {
   "en": "constant term",
   "ko": "상수항",
   "d": "p의 후보가 이 수의 약수"
  },
  {
   "en": "monic polynomial",
   "ko": "최고차 계수가 1인 다항식",
   "d": "이때 유리근은 모두 정수"
  },
  {
   "en": "irrational zero",
   "ko": "무리수 근",
   "d": "유리근 정리로는 찾을 수 없음. 근의 공식·그래프 근사로 구함"
  },
  {
   "en": "Find all zeros",
   "ko": "모든 근을 구하라",
   "d": "실근뿐 아니라 허근까지 요구하는 경우가 많음. \"real zeros\"면 실근만"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "List all possible rational zeros of f(x) = 3x³ − 2x² + 7x − 4.",
   "steps": [
    "① p: 상수항 −4의 약수 ±1, ±2, ±4",
    "② q: 최고차 계수 3의 약수 1, 3",
    "③ p/q: ±1, ±2, ±4, ±1/3, ±2/3, ±4/3 (12개)"
   ],
   "ans": "±1, ±2, ±4, ±1/3, ±2/3, ±4/3",
   "py": "from fractions import Fraction as F\ndivs = lambda n: [d for d in range(1, abs(n) + 1) if n % d == 0]\ncand = {F(s * p, q) for p in divs(-4) for q in divs(3) for s in (1, -1)}\nexpect = {F(s * a, b) for a, b in [(1, 1), (2, 1), (4, 1), (1, 3), (2, 3), (4, 3)] for s in (1, -1)}\nassert cand == expect and len(cand) == 12\nprint(sorted(str(c) for c in cand))"
  },
  {
   "lvl": 2,
   "q": "Find all zeros of f(x) = 2x³ + x² − 13x + 6.",
   "steps": [
    "① 후보: ±1, ±2, ±3, ±6, ±1/2, ±3/2",
    "② f(2) = 16 + 4 − 26 + 6 = 0 → x = 2",
    "③ 조립제법(c = 2): 2, 1, −13, 6 → 2, 5, −3 | 0",
    "④ 2x² + 5x − 3 = (2x − 1)(x + 3)",
    "⑤ 근: 2, 1/2, −3"
   ],
   "ans": "x = −3, 1/2, 2",
   "py": "from fractions import Fraction as F\nf = lambda x: 2*x**3 + x**2 - 13*x + 6\nroots = [F(-3), F(1, 2), F(2)]\nassert all(f(r) == 0 for r in roots)\nprint('zeros:', [str(r) for r in roots])"
  },
  {
   "lvl": 2,
   "q": "Use Descartes' Rule of Signs to determine the possible numbers of positive and negative real zeros of f(x) = x⁴ − 3x³ + 2x² + x − 5.",
   "steps": [
    "① f(x) 부호: + − + + − → 변화 3번 → 양의 근 3 또는 1",
    "② f(−x) = x⁴ + 3x³ + 2x² − x − 5 → + + + − − → 변화 1번 → 음의 근 1",
    "③ 차수 4이므로 허근은 4 − (양 + 음) = 0 또는 2"
   ],
   "ans": "positive: 3 or 1; negative: 1",
   "py": "def sc(c):\n    s = [a for a in c if a != 0]\n    return sum(1 for a, b in zip(s, s[1:]) if a * b < 0)\nf = [1, -3, 2, 1, -5]\nfneg = [1, 3, 2, -1, -5]\nassert sc(f) == 3 and sc(fneg) == 1\nprint('positive max', sc(f), 'negative max', sc(fneg))"
  },
  {
   "lvl": 2,
   "q": "Show that 3 is an upper bound and −2 is a lower bound for the real zeros of f(x) = x³ − 2x² − 3x + 5.",
   "steps": [
    "① c = 3 조립제법: 1, −2, −3, 5 → 1, 1, 0, 5",
    "② 아래 줄 모두 0 이상 → 3은 upper bound",
    "③ c = −2 조립제법: 1, −4, 5, −5",
    "④ 부호가 + − + − 번갈아 → −2는 lower bound"
   ],
   "ans": "3 is an upper bound; −2 is a lower bound",
   "py": "def row(c, co):\n    r = [co[0]]\n    for a in co[1:]:\n        r.append(a + r[-1] * c)\n    return r\nco = [1, -2, -3, 5]\nup, lo = row(3, co), row(-2, co)\nassert up == [1, 1, 0, 5] and all(v >= 0 for v in up)\nassert lo == [1, -4, 5, -5] and all(lo[i] * lo[i + 1] < 0 for i in range(3))\nprint(up, lo)"
  },
  {
   "lvl": 3,
   "q": "Find all real zeros of f(x) = 2x⁴ − 9x³ + 5x² + 11x + 3. Give exact values.",
   "steps": [
    "① 후보: ±1, ±3, ±1/2, ±3/2",
    "② f(3) = 162 − 243 + 45 + 33 + 3 = 0 → 조립제법: 2, −3, −4, −1 | 0",
    "③ 몫 2x³ − 3x² − 4x − 1에 c = −1/2: 2, −4, −2 | 0",
    "④ 2x² − 4x − 2 = 2(x² − 2x − 1) → x = 1 ± √2 (유리근 아님)",
    "⑤ 실근 4개: 3, −1/2, 1 + √2, 1 − √2"
   ],
   "ans": "x = 3, −1/2, 1 + √2, 1 − √2",
   "py": "import math\nf = lambda x: 2*x**4 - 9*x**3 + 5*x**2 + 11*x + 3\nroots = [3, -0.5, 1 + math.sqrt(2), 1 - math.sqrt(2)]\nfor r in roots:\n    assert math.isclose(f(r), 0, abs_tol=1e-9)\nprint('real zeros:', [round(r, 4) for r in roots])"
  },
  {
   "lvl": 3,
   "q": "(가상의 예) A rectangular storage case for an ultrasound probe has dimensions x cm, (x + 2) cm, and (x + 5) cm. Its volume is 120 cm³. Find x.",
   "steps": [
    "① x(x + 2)(x + 5) = 120 → x³ + 7x² + 10x − 120 = 0",
    "② 양의 후보(길이 > 0): 120의 약수. Descartes: 부호 변화 1번 → 양의 근 정확히 1개",
    "③ x = 3 시험: 조립제법 1, 7, 10, −120 → 1, 10, 40 | 0",
    "④ x² + 10x + 40: 판별식 100 − 160 < 0 → 실근 없음",
    "⑤ x = 3 cm (치수 3 × 5 × 8 cm)"
   ],
   "ans": "x = 3 cm",
   "py": "x = 3\nassert x * (x + 2) * (x + 5) == 120\nassert 10**2 - 4 * 1 * 40 < 0\nprint('dimensions:', x, x + 2, x + 5)"
  }
 ],
 "traps": [
  {
   "wrong": "f(x) = 2x³ + 5x² − x + 3의 후보: ±1, ±2, ±1/3, ±2/3 (최고차 계수 약수/상수항 약수)",
   "why": "p와 q를 뒤집었다. 분자 p는 상수항의 약수, 분모 q는 최고차 계수의 약수",
   "fix": "후보: ±1, ±3, ±1/2, ±3/2 (±(3의 약수)/(2의 약수))"
  },
  {
   "wrong": "x² − 2 = 0: 후보 ±1, ±2가 모두 0이 안 됨 → \"해가 없다(no real solution)\"",
   "why": "유리근 정리는 유리수 근만 다룬다. 후보 실패는 \"유리수 근이 없다\"는 뜻일 뿐",
   "fix": "x² = 2 → x = ±√2. 실근 두 개(무리수)",
   "py": "import math\nfor r in (math.sqrt(2), -math.sqrt(2)):\n    assert math.isclose(r * r - 2, 0, abs_tol=1e-12)\nprint('roots: ±', round(math.sqrt(2), 4))"
  },
  {
   "wrong": "Descartes' Rule로 f(x)의 부호 변화가 3번 → 양의 실근은 정확히 3개",
   "why": "부호 변화 수는 최댓값이다. 허근이 켤레 쌍으로 두 개씩 실근을 대신할 수 있어 2씩 줄어들 수 있다",
   "fix": "양의 실근은 3개 또는 1개. 실제 개수는 근을 찾거나 그래프로 확인"
  },
  {
   "wrong": "x³ − 3x + 2: f(1) = 0, f(−2) = 0을 찾음 → \"근은 1, −2뿐이고 셋째 근은 허근\"",
   "why": "찾은 근으로 나눈 몫(depressed polynomial)을 확인하지 않아 중복근을 놓쳤다. 실계수 삼차식에서 허근은 쌍으로만 생기므로 허근 하나는 불가능",
   "fix": "1로 나누면 x² + x − 2 = (x − 1)(x + 2) → f(x) = (x − 1)²(x + 2). 근 1(중복도 2), −2",
   "py": "for x in range(-5, 6):\n    assert x**3 - 3*x + 2 == (x - 1)**2 * (x + 2)\nprint('x^3 - 3x + 2 = (x - 1)^2 (x + 2)')"
  }
 ],
 "essay": {
  "q": "정수 계수 고차 다항식의 모든 근을 찾는 전략을 유리근 정리의 원리와 한계, 보조 도구(Descartes 부호 규칙·상하한)와 함께 단계별로 서술하라.",
  "intro": "고차 다항식은 일반 공식으로 풀기 어렵기 때문에, 유리근 정리로 후보를 유한하게 만들고 조립제법으로 차수를 낮춰 이차식까지 줄이는 전략을 쓴다.",
  "body": [
   "원리: 기약분수 p/q가 근이면 qⁿ을 곱한 식에서 p는 상수항을, q는 최고차 계수를 나누어야 한다. 그래서 후보는 ±(상수항 약수)/(최고차 계수 약수)로 유한하다.",
   "한계: 이는 필요조건일 뿐이라 후보가 모두 실패해도 근이 없다는 뜻이 아니며, 무리근·허근은 찾지 못한다.",
   "보조 도구: Descartes' Rule of Signs로 양·음 실근 개수의 상한을 보고(짝수만큼 작을 수 있음), upper/lower bound test로 범위를 좁히며, 그래프로 그럴듯한 후보부터 시험한다.",
   "실행: synthetic division으로 나머지 0인 후보를 찾으면 몫(depressed polynomial)으로 바꾸고 같은 근을 다시 시험해 중복도를 확인한다. 이차식이 되면 quadratic formula로 무리근·허근까지 구한다.",
   "검산: 근의 개수(중복도 포함)가 차수와 같은지, 원식 대입이 0인지 확인한다."
  ],
  "concl": "유리근 정리는 \"어디를 찾을지\"를 알려 줄 뿐이며, 차수 낮추기와 도구 전환 판단이 모든 근 찾기의 핵심이다.",
  "kw": [
   "Rational Zero Theorem",
   "p/q",
   "Descartes",
   "upper bound",
   "synthetic division",
   "depressed polynomial",
   "quadratic formula",
   "중복"
  ]
 },
 "rel": [
  "pe-division",
  "pe-fta",
  "pe-poly-graphs"
 ],
 "runs": [
  "12 개 후보 중 근: ['-2', '1/2', '3']",
  "양의 근 최대 3 / 음의 근 최대 1\n구간 [−5, 5]에서 부호가 바뀌는 횟수(실근 수): 2"
 ]
},
{
 "id": "pe-fta",
 "s": "pe",
 "area": "다항함수",
 "title": "대수학의 기본정리와 복소근",
 "kw": [
  "Fundamental Theorem of Algebra",
  "Linear Factorization Theorem",
  "complex zero",
  "Conjugate Pairs Theorem",
  "multiplicity",
  "irreducible quadratic",
  "real coefficients"
 ],
 "cues": [
  [
   "대수학의 기본정리(FTA)는 정확히 무엇을 말하며, \"n차 다항식은 근이 n개\"라는 말은 어떤 조건에서 맞나?",
   "FTA는 차수 n ≥ 1인 (복소 계수) 다항식은 복소수 범위에서 적어도 하나의 근을 가진다는 정리다. 근 하나로 나누면 n − 1차가 되므로 반복하면 n개의 일차 인수로 완전히 분해된다(Linear Factorization Theorem). 따라서 \"근이 n개\"는 복소근까지 포함하고 중복근을 중복도만큼 셀 때 맞다."
  ],
  [
   "켤레근 정리(Conjugate Pairs Theorem)는 왜 실계수 조건이 필요한가?",
   "실계수 다항식에서 f(a + bi) = 0의 양변에 켤레를 취하면, 계수의 켤레는 자기 자신이므로 f(a − bi) = 0이 된다. 계수가 복소수면 이 논리가 깨진다. 예를 들어 f(x) = x − i는 근이 i 하나뿐이고 −i는 근이 아니다."
  ],
  [
   "\"주어진 근을 갖는 실계수 다항식을 구하라\" 문제의 첫 수와 순서는?",
   "먼저 실계수 요구가 있으면 허근의 켤레를 근 목록에 추가하고, 유리계수 요구가 있으면 a + √b의 짝 a − √b도 추가한다. 각 근 r에 대해 인수 (x − r)을 중복도만큼 쓰고, 켤레 쌍은 먼저 곱해 실계수 이차식으로 만든다. 마지막으로 주어진 점(예: f(0) = 10)이 있으면 최고차 계수 a를 결정한다."
  ],
  [
   "실계수 삼차다항식은 왜 항상 실근을 적어도 하나 가지나? 5차라면?",
   "실계수이면 허근은 켤레 쌍으로 두 개씩 생기므로 허근 개수는 짝수다. 삼차는 근이 3개(중복도 포함)이므로 허근은 0개 또는 2개, 따라서 실근이 1개 이상 남는다. 5차도 허근이 0, 2, 4개뿐이라 실근이 최소 1개다. 일반적으로 홀수 차수 실계수 다항식은 실근을 반드시 가진다."
  ],
  [
   "(x − (2 + i))(x − (2 − i))를 전개하라. 왜 결과가 실계수인가?",
   "(x − 2 − i)(x − 2 + i) = (x − 2)² − i² = x² − 4x + 4 + 1 = x² − 4x + 5. 켤레 쌍의 합 4와 곱 (2 + i)(2 − i) = 5가 모두 실수이므로 x² − (합)x + (곱)이 실계수가 된다."
  ],
  [
   "\"factor over the real numbers\"와 \"factor completely over the complex numbers\"의 차이를 x⁴ − 16으로 설명하라.",
   "실수 범위 인수분해는 실계수 인수만 허용하므로 x² + 4처럼 실근이 없는 이차식(irreducible quadratic)은 그대로 둔다: (x − 2)(x + 2)(x² + 4). 복소수 범위에서는 모든 인수를 일차로 쪼갠다: (x − 2)(x + 2)(x − 2i)(x + 2i). 같은 다항식이라도 지시어에 따라 정답 형태가 다르다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **Fundamental Theorem of Algebra(FTA)**: 차수 n ≥ 1인 다항식은 복소수 범위에서 적어도 하나의 근(zero)을 가진다.\n- **Linear Factorization Theorem**: 따라서 f(x) = a(x − c₁)(x − c₂)…(x − cₙ). 근은 중복도를 포함해 정확히 n개.\n- **Conjugate Pairs Theorem**: 계수가 모두 실수이면 a + bi가 근일 때 a − bi도 근(b ≠ 0).\n- 유리 계수이면 a + √b(√b 무리수)가 근일 때 a − √b도 근(radical conjugate).\n- FTA는 **존재**를 보장할 뿐, 근을 찾는 방법은 주지 않는다 — 찾는 방법은 \"유리근 정리와 근 찾기 전략\" 주제.\n\n## 2. 원리\n### n개인 이유\n- FTA로 근 c₁ 하나 존재 → 인수정리로 f(x) = (x − c₁)q₁(x), q₁은 n − 1차 → q₁에 다시 FTA … n번 반복하면 상수 a만 남는다.\n- 중복도(multiplicity): (x − c)ᵏ가 인수이면 c를 k번 센다. 예: x³(x − 1)²은 5차, 근 0(3번), 1(2번).\n### 켤레 쌍의 이유\n- 켤레(conjugate)는 덧셈·곱셈과 순서를 바꿔도 된다: conj(z + w) = conj(z) + conj(w), conj(zw) = conj(z)·conj(w).\n- 실계수 a̅ = a이므로 f(z̄) = conj(f(z)) = conj(0) = 0.\n- 쌍을 곱하면 (x − (a + bi))(x − (a − bi)) = x² − 2ax + (a² + b²) — 실수 범위에서 더 쪼개지지 않는 **irreducible quadratic**.\n\n| 계수 조건 | 짝으로 따라오는 근 | 예 |\n|---|---|---|\n| 실계수 | a + bi → a − bi | 3i → −3i |\n| 유리계수 | a + √b → a − √b | 1 + √3 → 1 − √3 |\n| 복소계수 | 보장 없음 | x − i의 근은 i뿐 |\n\n| 차수(실계수) | 가능한 허근 수 | 실근 최소 |\n|---|---|---|\n| 2 | 0, 2 | 0 |\n| 3 | 0, 2 | 1 |\n| 4 | 0, 2, 4 | 0 |\n| 5 | 0, 2, 4 | 1 |\n\n## 3. 주어진 근으로 다항식 만들기\n~~~text\n문제: 실계수, 4차, 근 1(중복도 2)과 1 + 2i, f(0) = 10\n① 켤레 추가: 1 + 2i → 1 − 2i  (근 목록: 1, 1, 1 + 2i, 1 − 2i → 4개 ✓)\n② 켤레 쌍 곱: x² − 2x + 5   (합 2, 곱 1 + 4 = 5)\n③ f(x) = a(x − 1)²(x² − 2x + 5)\n④ f(0) = a·1·5 = 10 → a = 2\n⑤ 전개: 2x⁴ − 8x³ + 20x² − 24x + 10\n~~~\n\n## 4. 파이썬으로 검산\n~~~python\ndef from_roots(roots, a=1):\n    c = [complex(a)]                      # 내림차순 계수\n    for r in roots:\n        c = [x - r * y for x, y in zip(c + [0], [0] + c)]\n    return c\n\nc = from_roots([1, 1, 1 + 2j, 1 - 2j], a=2)\nreal = [round(z.real, 9) for z in c]\nprint('계수:', real, ' 허수부 최대:', max(abs(z.imag) for z in c))\nassert real == [2, -8, 20, -24, 10] and all(abs(z.imag) < 1e-12 for z in c)\n~~~\n~~~python\n# Durand–Kerner: n개의 복소근을 동시에 근사 (FTA가 보장하는 n개를 눈으로 확인)\ncoef = [1, -3, 1, 5]                       # x³ − 3x² + x + 5 (monic)\nf = lambda z: ((z + coef[1]) * z + coef[2]) * z + coef[3]\nzs = [(0.4 + 0.9j) ** k for k in range(3)]\nfor _ in range(100):\n    new = []\n    for i, z in enumerate(zs):\n        den = 1\n        for j, w in enumerate(zs):\n            if j != i:\n                den *= z - w\n        new.append(z - f(z) / den)\n    zs = new\nroots = sorted((complex(round(z.real, 6), round(z.imag, 6)) for z in zs), key=lambda z: (z.real, z.imag))\nprint('근:', roots)\nassert any(abs(r - (-1)) < 1e-6 for r in roots) and any(abs(r - (2 + 1j)) < 1e-6 for r in roots)\n~~~\n\n## 5. 흔한 실수와 함정\n- **켤레를 빼먹기**: \"실계수, 근 2와 3i\"에서 (x − 2)(x − 3i)만 쓰면 계수에 i가 남는다. −3i를 추가해 (x − 2)(x² + 9).\n- **i² = 1로 계산**: (x − 2 − i)(x − 2 + i) = (x − 2)² − i² = (x − 2)² + 1. 빼기가 더하기로 바뀐다.\n- **근의 부호**: 근 −3의 인수는 (x + 3). (x − 근) 형태로 쓰고 나서 정리.\n- **켤레 정리를 복소계수에 적용**: 계수가 실수인지 먼저 확인.\n- **\"서로 다른 근\"과 \"근\"의 혼동**: FTA의 n개는 중복도 포함. 서로 다른(distinct) 근은 n개보다 적을 수 있다.\n- **지시어**: \"over the reals\"는 irreducible quadratic을 남기고, \"linear factors\"나 \"completely\"(복소)는 모두 일차로.\n- **최고차 계수 잊기**: \"leading coefficient 1\"이 없고 점 조건(f(0) = 10 등)이 있으면 a를 반드시 구한다. a를 빼면 근은 맞아도 다른 다항식이다.\n\n### 그래프와의 연결 (판단 기준)\n| 근의 종류 | 그래프에서 | 인수 |\n|---|---|---|\n| 실근, 홀수 중복도 | x축을 가로지름 | (x − c), (x − c)³ |\n| 실근, 짝수 중복도 | x축에 닿고 되돌아감 | (x − c)² |\n| 허근 쌍 | x절편 없음 | irreducible quadratic |\n- 그래서 Desmos 그래프의 x절편 수만 세면 허근을 놓친다. \"근 n개 = 보이는 x절편(중복도 포함) + 허근\"으로 셈을 맞춰라 — 상세는 \"다항함수 그래프: 끝 행동·영점·중복도\" 주제.\n\n## 6. 초음파·의료 맥락 (자연스러울 때만)\n- 직접 응용은 거의 없다. 이 주제는 PHYS 1410보다는 MATH 1314 시험의 \"Find a polynomial with the given zeros\"와 \"Find all complex zeros\" 유형 대비가 목적이다.\n- 대신 \"근이 실수인가 허수인가 → 그래프가 x축과 만나는가\"의 연결이 모델 해석에 쓰인다: 허근은 물리량으로 의미가 없으므로, 응용 문제에서 허근만 남으면 \"조건을 만족하는 값이 없다\"로 해석한다.\n\n> 메타인지 포인트: \"n차면 근 n개\"를 외웠다면, 중복도와 복소근을 빼고 셌을 때 왜 틀리는지 설명해 보라. 다항식을 만들었으면 python이나 직접 대입으로 계수가 실수인지, 주어진 점을 지나는지 꼭 확인하라.",
 "sum": "Fundamental Theorem of Algebra는 차수 n ≥ 1 다항식이 복소수 범위에서 근을 가진다는 존재 정리이고, 반복 적용하면 n개의 일차 인수(중복도 포함 n개의 근)로 분해된다(Linear Factorization Theorem). 계수가 실수이면 허근은 켤레 쌍으로 나타나 곱하면 실계수 irreducible quadratic이 되며, 그래서 홀수 차수 실계수 다항식은 실근을 반드시 가진다.",
 "terms": [
  {
   "en": "Fundamental Theorem of Algebra (FTA)",
   "ko": "대수학의 기본정리",
   "d": "차수 1 이상 다항식은 복소수 근을 적어도 하나 가짐"
  },
  {
   "en": "Linear Factorization Theorem",
   "ko": "일차 인수 분해 정리",
   "d": "f(x) = a(x − c₁)…(x − cₙ). \"Write f as a product of linear factors\""
  },
  {
   "en": "complex zero",
   "ko": "복소수 근",
   "d": "실근도 복소수의 일부(b = 0). \"Find all complex zeros\"는 실근+허근 모두"
  },
  {
   "en": "imaginary zero / nonreal zero",
   "ko": "허근",
   "d": "b ≠ 0인 복소근. 그래프의 x절편으로 보이지 않음"
  },
  {
   "en": "complex conjugate",
   "ko": "켤레복소수",
   "d": "a + bi ↔ a − bi. 발음 KON-juh-git"
  },
  {
   "en": "Conjugate Pairs Theorem",
   "ko": "켤레근 정리",
   "d": "실계수이면 허근이 켤레 쌍으로 나타남"
  },
  {
   "en": "multiplicity",
   "ko": "중복도",
   "d": "(x − c)ᵏ의 k. \"zero 1 with multiplicity 2\""
  },
  {
   "en": "irreducible quadratic",
   "ko": "기약 이차식",
   "d": "실수 범위에서 더 인수분해되지 않는 이차식(판별식 < 0). 발음 ir-ri-DOO-suh-bul"
  },
  {
   "en": "factor over the reals",
   "ko": "실수 범위 인수분해",
   "d": "실계수 인수만 사용 — irreducible quadratic은 그대로 둠"
  },
  {
   "en": "distinct zeros",
   "ko": "서로 다른 근",
   "d": "중복을 한 번만 센 근. FTA의 n개와 구별"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Find a polynomial f(x) of degree 3 with real coefficients and leading coefficient 1 that has zeros 2 and 3i.",
   "steps": [
    "① 실계수 → 3i의 켤레 −3i도 근: 근 2, 3i, −3i",
    "② (x − 3i)(x + 3i) = x² + 9",
    "③ f(x) = (x − 2)(x² + 9) = x³ − 2x² + 9x − 18"
   ],
   "ans": "f(x) = x³ − 2x² + 9x − 18",
   "py": "f = lambda x: x**3 - 2*x**2 + 9*x - 18\nfor r in (2, 3j, -3j):\n    assert abs(f(r)) < 1e-12\nprint('f(2) =', f(2), ' f(3i) =', f(3j))"
  },
  {
   "lvl": 2,
   "q": "Find a polynomial f(x) of degree 4 with real coefficients such that 1 is a zero of multiplicity 2, 1 + 2i is a zero, and f(0) = 10.",
   "steps": [
    "① 켤레 추가: 1 − 2i → 근 1, 1, 1 + 2i, 1 − 2i",
    "② 켤레 쌍 곱: x² − 2x + 5",
    "③ f(x) = a(x − 1)²(x² − 2x + 5)",
    "④ f(0) = 5a = 10 → a = 2",
    "⑤ f(x) = 2x⁴ − 8x³ + 20x² − 24x + 10"
   ],
   "ans": "f(x) = 2(x − 1)²(x² − 2x + 5) = 2x⁴ − 8x³ + 20x² − 24x + 10",
   "py": "f = lambda x: 2*x**4 - 8*x**3 + 20*x**2 - 24*x + 10\nassert f(0) == 10 and f(1) == 0\nassert abs(f(1 + 2j)) < 1e-9 and abs(f(1 - 2j)) < 1e-9\nfor x in range(-4, 5):\n    assert f(x) == 2 * (x - 1)**2 * (x**2 - 2*x + 5)\nprint('f(0) =', f(0))"
  },
  {
   "lvl": 2,
   "q": "Given that 2 − i is a zero of f(x) = x³ − 3x² + x + 5, find all zeros of f.",
   "steps": [
    "① 실계수 → 2 + i도 근",
    "② (x − (2 − i))(x − (2 + i)) = x² − 4x + 5",
    "③ (x³ − 3x² + x + 5) ÷ (x² − 4x + 5) = x + 1, 나머지 0",
    "④ 근: 2 − i, 2 + i, −1"
   ],
   "ans": "x = −1, 2 + i, 2 − i",
   "py": "f = lambda x: x**3 - 3*x**2 + x + 5\nfor r in (-1, 2 + 1j, 2 - 1j):\n    assert abs(f(r)) < 1e-12\nfor x in range(-4, 5):\n    assert f(x) == (x**2 - 4*x + 5) * (x + 1)\nprint('zeros: -1, 2+i, 2-i')"
  },
  {
   "lvl": 2,
   "q": "Factor f(x) = x⁴ − 16 (a) over the real numbers and (b) completely as a product of linear factors. List all zeros.",
   "steps": [
    "① 제곱차: x⁴ − 16 = (x² − 4)(x² + 4)",
    "② (a) 실수 범위: (x − 2)(x + 2)(x² + 4) — x² + 4는 irreducible",
    "③ (b) x² + 4 = (x − 2i)(x + 2i)",
    "④ 근: ±2, ±2i (4차 → 4개)"
   ],
   "ans": "(a) (x − 2)(x + 2)(x² + 4); (b) (x − 2)(x + 2)(x − 2i)(x + 2i); zeros ±2, ±2i",
   "py": "f = lambda x: x**4 - 16\nfor r in (2, -2, 2j, -2j):\n    assert abs(f(r)) < 1e-12\nfor x in range(-4, 5):\n    assert f(x) == (x - 2) * (x + 2) * (x**2 + 4)\nprint('zeros: 2, -2, 2i, -2i')"
  },
  {
   "lvl": 3,
   "q": "Find a polynomial of lowest degree with rational coefficients and leading coefficient 1 that has zeros √3 and 1 − i.",
   "steps": [
    "① 유리계수 → √3의 짝 −√3, 실계수 → 1 − i의 켤레 1 + i",
    "② (x − √3)(x + √3) = x² − 3",
    "③ (x − (1 − i))(x − (1 + i)) = x² − 2x + 2",
    "④ (x² − 3)(x² − 2x + 2) = x⁴ − 2x³ − x² + 6x − 6 (최저 차수 4)"
   ],
   "ans": "f(x) = x⁴ − 2x³ − x² + 6x − 6",
   "py": "import math\nf = lambda x: x**4 - 2*x**3 - x**2 + 6*x - 6\nfor r in (math.sqrt(3), -math.sqrt(3), 1 - 1j, 1 + 1j):\n    assert abs(f(r)) < 1e-9\nfor x in range(-4, 5):\n    assert f(x) == (x**2 - 3) * (x**2 - 2*x + 2)\nprint('f(sqrt3) ~', round(f(math.sqrt(3)), 12))"
  }
 ],
 "traps": [
  {
   "wrong": "실계수 3차 다항식, 근 2와 3i → f(x) = (x − 2)(x − 3i) = x² − (2 + 3i)x + 6i",
   "why": "실계수 조건이면 3i의 켤레 −3i도 근이어야 하고, 차수도 3이어야 한다. 결과에 i가 남은 것이 신호",
   "fix": "f(x) = (x − 2)(x − 3i)(x + 3i) = (x − 2)(x² + 9) = x³ − 2x² + 9x − 18"
  },
  {
   "wrong": "(x − (2 + i))(x − (2 − i)) = (x − 2)² − i² = x² − 4x + 4 − 1 = x² − 4x + 3",
   "why": "i² = −1이므로 −i² = +1. i²을 1로 계산했다",
   "fix": "(x − 2)² + 1 = x² − 4x + 5 (합 4, 곱 (2 + i)(2 − i) = 5로 검산)",
   "py": "r1, r2 = 2 + 1j, 2 - 1j\nassert (r1 + r2, r1 * r2) == (4, 5)\nprint('sum', r1 + r2, 'product', r1 * r2)"
  },
  {
   "wrong": "f(x) = x² − (1 + i)x + i의 근이 i이므로, 켤레근 정리에 의해 −i도 근이다",
   "why": "켤레근 정리는 계수가 모두 실수일 때만 성립. 이 다항식은 계수에 i가 있다",
   "fix": "f(x) = (x − 1)(x − i), 근은 1과 i뿐. f(−i) = −1 + i + i² + i = −2 + 2i ≠ 0",
   "py": "f = lambda x: x**2 - (1 + 1j) * x + 1j\nassert abs(f(1j)) < 1e-12 and abs(f(1)) < 1e-12 and abs(f(-1j)) > 1\nprint('f(-i) =', f(-1j))"
  },
  {
   "wrong": "f(x) = x³(x − 1)²의 근은 0과 1, 두 개뿐 → 5차인데 근이 2개이니 FTA와 모순",
   "why": "FTA의 n개는 중복도를 포함해 센다. 서로 다른(distinct) 근의 개수와 혼동",
   "fix": "근 0(중복도 3), 1(중복도 2) → 3 + 2 = 5개. FTA와 일치"
  }
 ],
 "essay": {
  "q": "대수학의 기본정리와 켤레근 정리를 설명하고, \"주어진 근을 갖는 실계수 다항식 만들기\" 문제를 푸는 절차와 검산 방법을 예와 함께 서술하라.",
  "intro": "Fundamental Theorem of Algebra는 다항식의 근이 복소수 범위에서 항상 존재함을, Conjugate Pairs Theorem은 실계수일 때 허근이 짝으로 나타남을 보장하며, 둘을 합치면 근으로부터 다항식을 재구성할 수 있다.",
  "body": [
   "FTA: 차수 n ≥ 1 다항식은 근을 하나 가지며, 인수정리로 반복하면 f(x) = a(x − c₁)…(x − cₙ)이 되어 근은 중복도(multiplicity) 포함 정확히 n개다.",
   "Conjugate Pairs Theorem: 실계수이면 f(z̄) = conj(f(z))이므로 a + bi가 근이면 a − bi도 근이다. 그래서 허근 수는 짝수이고 홀수 차수 실계수 다항식은 실근을 반드시 가진다.",
   "절차: ① 켤레 근 추가(유리계수면 radical conjugate도) ② 인수 (x − r)을 중복도만큼 ③ 켤레 쌍을 먼저 곱해 x² − (합)x + (곱)의 실계수 irreducible quadratic 만들기 ④ 주어진 점으로 최고차 계수 결정.",
   "예: 근 1(중복도 2), 1 + 2i, f(0) = 10 → a(x − 1)²(x² − 2x + 5), 5a = 10에서 a = 2.",
   "검산: 계수에 i가 남지 않았는지, 차수가 요구와 같은지, 각 근과 주어진 점을 대입해 확인한다."
  ],
  "concl": "FTA는 존재를, 켤레근 정리는 짝을 보장하므로 \"근 목록 완성 → 인수 곱 → 계수 결정 → 대입 검산\" 순서를 지키면 어떤 근 조건에서도 다항식을 정확히 만들 수 있다.",
  "kw": [
   "Fundamental Theorem of Algebra",
   "conjugate",
   "multiplicity",
   "linear factor",
   "irreducible",
   "real coefficients",
   "켤레",
   "중복도"
  ]
 },
 "rel": [
  "pe-rational-zeros",
  "pe-complex-numbers",
  "pe-division"
 ],
 "runs": [
  "계수: [2.0, -8.0, 20.0, -24.0, 10.0]  허수부 최대: 0.0",
  "근: [(-1+0j), (2-1j), (2+1j)]"
 ]
}
);
